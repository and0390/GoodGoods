"use server";

import { idSchema } from "@/app/(shared)/_schemas/idSchema";
import prisma from "@/lib/prisma";
import { actionClient } from "@/lib/safe-action";

const deleteFromFavorites = actionClient
  .inputSchema(idSchema)
  .action(async ({ parsedInput: productId, ctx }) => {
    const userId = ctx.user.id;

    await prisma.favorite.deleteMany({
      where: {
        userId,
        productId,
      },
    });

    return { isFavoritedByUser: false };
  });

export default deleteFromFavorites;
