import prisma from "@/lib/prisma";
import "server-only";
import { ACTIVE_PROMOTIONS_CRITERIA } from "../utils/promotionQuery";

export default async function getApplicableShippingPromotions(
  productIds: string[],
  categoryIds: string[]
) {
  return await prisma.promotion.findMany({
    where: {
      ...ACTIVE_PROMOTIONS_CRITERIA,
      promoCategory: "FREE_SHIPPING",
      scope: "PLATFORM_WIDE",
      source: "VOUCHER",
      OR: [
        {
          scope: "PRODUCT",
          products: { some: { id: { in: productIds } } },
        },
        { scope: "CATEGORY", categoryId: { in: categoryIds } },
      ],
    },
    select: {
      scope: true,
      categoryId: true,
      products: { select: { id: true } },
    },
  });
}
