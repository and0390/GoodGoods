"use server";

import { idSchema } from "@/app/(shared)/_schemas/idSchema";
import prisma from "@/lib/prisma";
import { actionClient } from "@/lib/safe-action";

const addToFavorites = actionClient
  .inputSchema(idSchema)
  .action(async ({ parsedInput: productId, ctx }) => {
    const userId = ctx.user.id;

    await prisma.favorite.upsert({
      where: {
        userId_productId: { userId, productId },
      },
      create: {
        userId,
        productId,
      },
      update: {},
    });

    return { isFavoritedByUser: true };
  });

export default addToFavorites;
