"use server";

import "server-only";
import { idSchema } from "@/app/(shared)/_schemas/idSchema";
import prisma from "@/lib/prisma";
import { actionClient } from "@/lib/safe-action";
import { z } from "zod";
import { getCart } from "../server";

export const deleteCartItems = actionClient
  .inputSchema(z.array(idSchema).min(1))
  .action(async ({ parsedInput: cartItemIdList, ctx }) => {
    const userId = ctx.user.id;

    await prisma.cartItem.deleteMany({
      where: {
        id: { in: cartItemIdList },
        cart: { userId },
      },
    });

    return await getCart(userId);
  });

export default deleteCartItems;
