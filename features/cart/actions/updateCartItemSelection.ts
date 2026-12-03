"use server";

import "server-only";
import prisma from "@/lib/prisma";
import { actionClient } from "@/lib/safe-action";
import z from "zod";
import { getCart } from "../server";

const updateCartItemSelectionSchema = z.object({
  itemIds: z.array(z.string()).min(1),
  selected: z.boolean(),
});

/**
 * Authenticated Server Action that toggles the `selected` flag on one or more cart items
 * and returns the freshly evaluated {@link Cart} view model.
 *
 * @remarks
 * When `selected === true`, restricts the database `updateMany` filter to items whose
 * variant has positive stock (`stock > 0`) and whose merchant is currently `"ACTIVE"`
 * and not paused (`ordersPausedUntil <= now`). This prevents "Select All" from marking
 * out-of-stock or closed-store rows as `selected: true` in PostgreSQL.
 */
const updateCartItemSelection = actionClient
  .inputSchema(updateCartItemSelectionSchema)
  .action(async ({ parsedInput: { itemIds, selected }, ctx }) => {
    const userId = ctx.user.id;
    const now = new Date();

    await prisma.cartItem.updateMany({
      where: {
        id: { in: itemIds },
        cart: { userId },
        ...(selected && {
          variant: {
            stock: { gt: 0 },
            product: {
              merchant: {
                status: "ACTIVE",
                OR: [
                  { ordersPausedUntil: null },
                  { ordersPausedUntil: { lte: now } },
                ],
              },
            },
          },
        }),
      },
      data: { selected },
    });

    return await getCart(userId);
  });

export default updateCartItemSelection;
