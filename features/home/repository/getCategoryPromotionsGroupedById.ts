import prisma from "@/lib/prisma";
import "server-only";
import {
  buildEligiblePromotionWhere,
  buildPromotionFieldsSelect,
} from "../utils/promotionQuery";

export default async function getCategoryPromotionsByIds(
  categoryIds: string[],
  userId: string | null
) {
  return await prisma.promotion.findMany({
    where: {
      ...buildEligiblePromotionWhere(userId),
      scope: "CATEGORY",
      promoCategory: "PRICE_DISCOUNT",
      category: { id: { in: categoryIds } },
    },
    select: buildPromotionFieldsSelect(userId),
  });
}
