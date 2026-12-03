"use server";

import "server-only";
import { idSchema } from "@/app/(shared)/_schemas/idSchema";
import { AppServerError } from "@/lib/appServerError";
import prisma from "@/lib/prisma";
import { actionClient } from "@/lib/safe-action";
import z from "zod";
import { isItemSelectable } from "../selectors/selectCartGroups";
import { getCart } from "../server";

const MAX_CART_ITEM_QUANTITY = 999;

const updateCartQuantitySchema = z.object({
  itemId: idSchema.max(64),
  quantity: z.int().min(1).max(MAX_CART_ITEM_QUANTITY),
});

type UpdatedCartItemRow = {
  id: string;
  finalQuantity: number;
  stockAtWrite: number;
};

const updateCartQuantity = actionClient
  .inputSchema(updateCartQuantitySchema)
  .action(async ({ parsedInput: { itemId, quantity }, ctx }) => {
    const userId = ctx.user.id;
    const now = new Date();

    const updatedRows = await prisma.$queryRaw<UpdatedCartItemRow[]>`
      UPDATE "CartItem" AS ci
      SET
        "quantity" = LEAST(${quantity}::int, pv."stock"),
        "updatedAt" = ${now}
      FROM "cart" AS c,
           "ProductVariant" AS pv
           INNER JOIN "Product" AS p ON p."id" = pv."productId"
           INNER JOIN "Merchant" AS m ON m."id" = p."merchantId"
      WHERE ci."id" = ${itemId}
        AND ci."cartId" = c."id"
        AND c."userId" = ${userId}
        AND pv."id" = ci."variantId"
        AND pv."stock" > 0
        AND m."status" = 'ACTIVE'::"MerchantStatus"
        AND (m."ordersPausedUntil" IS NULL OR m."ordersPausedUntil" <= ${now})
      RETURNING
        ci."id",
        ci."quantity" AS "finalQuantity",
        pv."stock" AS "stockAtWrite"
    `;

    const updated = updatedRows[0];

    if (!updated) {
      const existing = await prisma.cartItem.findFirst({
        where: { id: itemId, cart: { userId } },
        select: {
          variant: {
            select: {
              stock: true,
              product: {
                select: {
                  merchant: {
                    select: { status: true, ordersPausedUntil: true },
                  },
                },
              },
            },
          },
        },
      });

      if (!existing) {
        throw new AppServerError("CART_ITEM_NOT_FOUND", "Cart item not found.");
      }

      const { merchant } = existing.variant.product;
      const isMerchantUnavailable =
        merchant.status !== "ACTIVE" ||
        (merchant.ordersPausedUntil !== null &&
          merchant.ordersPausedUntil > now);

      if (isMerchantUnavailable) {
        throw new AppServerError(
          "OUT_OF_STOCK",
          "This store is currently unavailable."
        );
      }

      throw new AppServerError("OUT_OF_STOCK", "Item is out of stock.");
    }

    // Post-commit cache invalidation seam: invalidate Redis cart/voucher evaluation context here once enabled.
    const cart = await getCart(userId);

    const evaluatedItem = cart?.items.find((item) => item.id === itemId);
    const isEvaluatedSelectable =
      evaluatedItem !== undefined && isItemSelectable(evaluatedItem);
    const effectiveQuantity = evaluatedItem?.quantity ?? updated.finalQuantity;
    const effectiveStock =
      evaluatedItem?.availability.state === "QUANTITY_ADJUSTED"
        ? evaluatedItem.availability.availableStock
        : (evaluatedItem?.selectedVariant.stock ?? updated.stockAtWrite);

    return {
      cart,
      isAdjusted: isEvaluatedSelectable && effectiveQuantity !== quantity,
      availableStock: effectiveStock,
    };
  });

export default updateCartQuantity;
