import {
  buildEligiblePromotionWhere,
  buildPromotionFieldsSelect,
} from "@/features/home/utils/promotionQuery";
import prisma from "@/lib/prisma";
import "server-only";
import { ProductPromotion } from "../domain/types";

/**
 * Queries active `PRICE_DISCOUNT` promotions (`FLASH_SALE` and `VOUCHER`) that may match the given targets.
 *
 * @remarks
 * Performs coarse candidate narrowing over variant, category, merchant, and unrestricted
 * site-wide promotions. Exact combined `(merchant AND category AND variant)` target matching
 * is enforced in the domain layer.
 *
 * @param variantIds - Distinct product variant IDs to match.
 * @param categoryIds - Distinct category hierarchy IDs to match.
 * @param merchantIds - Distinct merchant IDs to match.
 * @param userId - Authenticated buyer ID for per-user usage lookups, or `null` for guests.
 * @returns Object containing the candidate `pricePromotions` list.
 */
export default async function findActiveProductPromotions(
  variantIds: string[],
  categoryIds: string[],
  merchantIds: string[],
  userId: string | null
): Promise<ProductPromotion[]> {
  const pricePromotions = await prisma.promotion.findMany({
    where: {
      promoCategory: "PRICE_DISCOUNT",
      AND: [
        buildEligiblePromotionWhere(userId),
        {
          OR: [
            {
              variants: {
                some: {
                  productVariantId: { in: variantIds },
                },
              },
            },
            { categoryId: { in: categoryIds } },
            { merchantId: { in: merchantIds } },
            {
              merchantId: null,
              categoryId: null,
              variants: { none: {} },
            },
          ],
        },
      ],
    },
    select: buildPromotionFieldsSelect(userId),
  });

  return pricePromotions;
}
