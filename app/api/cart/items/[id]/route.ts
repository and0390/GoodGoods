import { getSession } from "@/app/(shared)/_lib/getSession";
import { getCart } from "@/features/cart/server";
import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import z from "zod";

const cartItemBodySchema = z.object({
  variantId: z.string(),
});

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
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

    const { id: cartItemId } = await params;

    const body = await req.json();
    const parsedBody = cartItemBodySchema.safeParse(body);

    if (!parsedBody.success) {
      return NextResponse.json(
        {
          success: false,
          code: "VALIDATION_ERROR",
          message: "Invalid request body",
          error: z.flattenError(parsedBody.error),
        },
        { status: 400 }
      );
    }

    const existingCartItem = await prisma.cartItem.findFirst({
      where: { id: cartItemId, cart: { userId: session.user.id } },
      select: {
        variant: { select: { productId: true } },
        cartId: true,
        quantity: true,
      },
    });

    if (!existingCartItem) {
      return NextResponse.json(
        {
          success: false,
          code: "CART_ITEM_NOT_FOUND",
          message: "Cart item not found.",
          error: null,
        },
        { status: 404 }
      );
    }

    const { variantId } = parsedBody.data;

    const targetVariant = await prisma.productVariant.findUnique({
      where: { id: variantId },
      select: { productId: true, stock: true },
    });

    if (!targetVariant) {
      return NextResponse.json(
        {
          success: false,
          code: "VARIANT_NOT_FOUND",
          message: "Target variant could not be found or is unavailable.",
          error: null,
        },
        { status: 404 }
      );
    }

    if (targetVariant.productId !== existingCartItem.variant.productId) {
      return NextResponse.json(
        {
          success: false,
          code: "BAD_REQUEST",
          message: "Target variant does not belong to the same product.",
          error: null,
        },
        { status: 400 }
      );
    }

    const adjustedQuantity = Math.min(
      existingCartItem.quantity,
      targetVariant.stock
    );

    if (adjustedQuantity === 0) {
      return NextResponse.json(
        {
          success: false,
          code: "OUT_OF_STOCK",
          message: "Selected variant is currently out of stock.",
          error: null,
        },
        { status: 422 }
      );
    }

    await prisma.$transaction(async (tx) => {
      const duplicateCartItems = await tx.$queryRaw<
        Array<{ id: string; quantity: number }>
      >`
      SELECT id, quantity FROM "CartItem"
      WHERE "cartId" = ${existingCartItem.cartId}
        AND "variantId" = ${variantId}
        AND "id" != ${cartItemId}
      FOR UPDATE
    `;

      const duplicateCartItem = duplicateCartItems[0];

      if (duplicateCartItem) {
        await tx.cartItem.update({
          where: { id: duplicateCartItem.id },
          data: {
            quantity: Math.min(
              duplicateCartItem.quantity + adjustedQuantity,
              targetVariant.stock
            ),
          },
        });
        await tx.cartItem.delete({ where: { id: cartItemId } });
      } else {
        await tx.cartItem.update({
          where: { id: cartItemId },
          data: { variantId, quantity: adjustedQuantity },
        });
      }
    });

    const cart = await getCart(session.user.id);

    if (!cart) {
      return Response.json(
        {
          success: false,
          code: "CART_NOT_FOUND",
          message: "Cart not found.",
          error: null,
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        code: "SUCCESS",
        message: "Cart fetched successfully.",
        body: cart,
      },
      {
        status: 200,
      }
    );
  } catch (err) {
    console.error("[PATCH /api/items/:id]:", err);
    return NextResponse.json(
      {
        success: false,
        code: "INTERNAL_SERVER_ERROR",
        message: "Something went wrong.",
        ...(process.env.NODE_ENV === "development" && {
          error: err instanceof Error ? err.message : String(err),
        }),
      },
      {
        status: 500,
      }
    );
  }
}
