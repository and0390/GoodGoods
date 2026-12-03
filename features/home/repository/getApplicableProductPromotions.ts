import prisma from "@/lib/prisma";
import "server-only";
import {
  AUTO_APPLY_PROMOTIONS_CRITERIA,
  BEST_PROMOTION_REQUIRED_FIELDS,
} from "../utils/promotionQuery";

export default async function getApplicableProductPromotions(
  categoryIds: string[]
) {
  return await prisma.promotion.findMany({
    where: {
      ...AUTO_APPLY_PROMOTIONS_CRITERIA,
      promoCategory: "PRICE_DISCOUNT",
      OR: [
        { scope: "CATEGORY", category: { id: { in: categoryIds } } },
        { scope: "PLATFORM_WIDE" },
      ],
    },
    select: {
      ...BEST_PROMOTION_REQUIRED_FIELDS,
      categoryId: true,
      scope: true,
    },
  });
}
