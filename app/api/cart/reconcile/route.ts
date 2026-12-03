import { getSession } from "@/app/(shared)/_lib/getSession";
import type {
  AdjustNotice,
  DeselectedItemNotice,
} from "@/features/cart/domain/types";
import { getCart } from "@/features/cart/server";
import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

/**
 * Reconciles persisted cart items against live variant stock and merchant operational status,
 * then returns the updated {@link Cart} view model alongside structured adjustment notices.
 *
 * @remarks
 * - **Non-destructive unavailability handling:** Out-of-stock (`stock <= 0`) and
 *   unavailable-merchant (`status !== "ACTIVE"` or `ordersPausedUntil > now`) items are
 *   persisted with `selected: false` rather than deleted, preserving saved cart items so
 *   buyers can switch variants or wait for restock.
 * - **Optimistic concurrency guard:** Quantity reductions (`quantity > stock`) match
 *   `quantity: previousQuantity` in `updateMany` to avoid clobbering concurrent user updates.
 *
 * @param req - Incoming Next.js HTTP request.
 * @returns JSON response containing the reconciled `cart`, `hasChanges` flag, and `notices`.
 */
export async function POST(req: NextRequest) {
  try {
    const session = await getSession();

    if (!session) {
      return NextResponse.json(
        {
          success: false,
          code: "UNAUTHORIZED",
          message: "Authentication is required to access this resource.",
          error: null,
        },
        { status: 401 }
      );
    }

    const userId = session.user.id;
    const now = new Date();

    const rawCart = await prisma.cart.findUnique({
      where: { userId },
      select: {
        id: true,
        items: {
          select: {
            id: true,
            quantity: true,
            selected: true,
            variant: {
              select: {
                id: true,
                stock: true,
                sku: true,
                product: {
                  select: {
                    name: true,
                    merchant: {
                      select: {
                        status: true,
                        ordersPausedUntil: true,
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!rawCart) {
      return NextResponse.json(
        {
          success: false,
          code: "CART_NOT_FOUND",
          message: "Cart not found.",
          error: null,
        },
        { status: 404 }
      );
    }

    const itemsToDeselect: string[] = [];
    const deselectedNotices: DeselectedItemNotice[] = [];
    const itemsToAdjust: {
      id: string;
      previousQuantity: number;
      newQuantity: number;
    }[] = [];
    const adjustedNotices: AdjustNotice[] = [];

    for (const item of rawCart.items) {
      const { merchant } = item.variant.product;
      const isMerchantUnavailable =
        merchant.status !== "ACTIVE" ||
        (merchant.ordersPausedUntil !== null &&
          merchant.ordersPausedUntil > now);

      if (isMerchantUnavailable) {
        if (item.selected) {
          itemsToDeselect.push(item.id);
          deselectedNotices.push({
            productName: item.variant.product.name,
            previousQuantity: item.quantity,
            variantSku: item.variant.sku,
            reason: "MERCHANT_UNAVAILABLE",
          });
        }
      } else if (item.variant.stock <= 0) {
        if (item.selected) {
          itemsToDeselect.push(item.id);
          deselectedNotices.push({
            productName: item.variant.product.name,
            previousQuantity: item.quantity,
            variantSku: item.variant.sku,
            reason: "OUT_OF_STOCK",
          });
        }
      } else if (item.quantity > item.variant.stock) {
        itemsToAdjust.push({
          id: item.id,
          previousQuantity: item.quantity,
          newQuantity: item.variant.stock,
        });
        adjustedNotices.push({
          previousQuantity: item.quantity,
          variantSku: item.variant.sku,
          productName: item.variant.product.name,
          newQuantity: item.variant.stock,
        });
      }
    }

    const hasChanges = itemsToDeselect.length > 0 || itemsToAdjust.length > 0;

    if (hasChanges) {
      await prisma.$transaction(async (tx) => {
        if (itemsToDeselect.length > 0) {
          await tx.cartItem.updateMany({
            where: {
              id: { in: itemsToDeselect },
              cart: { userId },
            },
            data: { selected: false },
          });
        }

        if (itemsToAdjust.length > 0) {
          await Promise.all(
            itemsToAdjust.map(({ id, previousQuantity, newQuantity }) =>
              tx.cartItem.updateMany({
                where: {
                  id,
                  cart: { userId },
                  quantity: previousQuantity,
                },
                data: { quantity: newQuantity },
              })
            )
          );
        }
      });
    }

    const cart = await getCart(userId);

    const message = hasChanges
      ? "Cart items reconciled due to stock or store updates."
      : "Cart is up to date.";

    return NextResponse.json(
      {
        success: true,
        code: "SUCCESS",
        message,
        body: {
          cart,
          hasChanges,
          notices: {
            deselectedItems: deselectedNotices,
            removedItems: [],
            adjustedItems: adjustedNotices,
          },
        },
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[POST /api/cart/reconcile]:", err);
    return NextResponse.json(
      {
        success: false,
        code: "INTERNAL_SERVER_ERROR",
        message: "Something went wrong while reconciling cart.",
        ...(process.env.NODE_ENV === "development" && {
          error: err instanceof Error ? err.message : String(err),
        }),
      },
      { status: 500 }
    );
  }
}
