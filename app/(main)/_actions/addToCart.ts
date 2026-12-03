"use server";

import prisma from "@/lib/prisma";
import { actionClient } from "@/lib/safe-action";
import { AppServerError } from "@/lib/appServerError";
import { z } from "zod";

const addToCartSchema = z.object({
  variantId: z.string(),
  increment: z.int().nonnegative().default(1),
});

export const addToCart = actionClient
  .inputSchema(addToCartSchema)
  .action(async ({ parsedInput: { increment, variantId }, ctx }) => {
    const quantity = await prisma.$transaction(async (tx) => {
      const carts = await tx.$queryRaw<{ id: string }[]>`
        SELECT id FROM cart WHERE "userId" = ${ctx.user.id} FOR UPDATE
      `;

      const cart =
        carts[0] ??
        (await tx.cart.upsert({
          where: { userId: ctx.user.id },
          create: { userId: ctx.user.id },
          update: {},
          select: { id: true },
        }));

      const variant = await tx.productVariant.findUnique({
        where: { id: variantId },
        select: { stock: true },
      });

      if (!variant)
        throw new AppServerError("VARIANT_NOT_FOUND", "Product is unavailable");

      const cartItem = await tx.cartItem.findUnique({
        where: { cartId_variantId: { cartId: cart.id, variantId } },
        select: { quantity: true },
      });

      const currentQuantity = cartItem?.quantity ?? 0;
      const nextQuantity = currentQuantity + increment;

      if (nextQuantity > variant.stock) {
        throw new AppServerError("OUT_OF_STOCK", "Stock is not sufficient");
      }

      const res = await tx.cartItem.upsert({
        where: { cartId_variantId: { cartId: cart.id, variantId } },
        create: { cartId: cart.id, variantId, quantity: increment },
        update: { quantity: { increment: increment } },
        select: {
          quantity: true,
        },
      });

      return res.quantity;
    });

    return {
      quantity,
    };
  });
