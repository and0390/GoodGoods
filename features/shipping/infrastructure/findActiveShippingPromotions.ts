import {
  buildActivePromotionCriteriaWhere,
  buildEligiblePromotionWhere,
  buildPromotionFieldsSelect,
} from "@/features/home/utils/promotionQuery";
import prisma from "@/lib/prisma";
import "server-only";
import { ShippingPromotion } from "../domain/types";

/**
 * Queries active `FREE_SHIPPING` vouchers that may apply to the given cart items.
 *
 * @remarks
 * Performs a coarse database pre-filter over variant, category, merchant, and site-wide
 * targets without filtering by `issuerType` or `issuerMerchantId`. Exact combined
 * `(merchant AND category AND variant)` target matching is enforced in the domain layer.
 *
 * @param params - Filter context containing user ID and distinct item target identifiers.
 * @param params.userId - Authenticated buyer ID for per-user usage lookups, or `null` for guests.
 * @param params.variantIds - Distinct product variant IDs present in the cart.
 * @param params.categoryIds - Distinct category hierarchy IDs present in the cart.
 * @param params.merchantIds - Distinct merchant IDs owning items in the cart.
 * @returns Candidate active `FREE_SHIPPING` promotion records with usage counts.
 */
export default async function findActiveShippingPromotions({
  userId,
  variantIds,
  categoryIds,
  merchantIds,
}: {
  userId: string | null;
  variantIds: string[];
  categoryIds: string[];
  merchantIds: string[];
}): Promise<ShippingPromotion[]> {
  return prisma.promotion.findMany({
    where: {
      promoCategory: "FREE_SHIPPING",
      source: "VOUCHER",
      AND: [
        buildEligiblePromotionWhere(userId),
        {
          OR: [
            { variants: { some: { productVariantId: { in: variantIds } } } },
            { categoryId: { in: categoryIds } },
            { merchantId: { in: merchantIds } },
            { merchantId: null, categoryId: null, variants: { none: {} } },
          ],
        },
      ],
    },
    select: buildPromotionFieldsSelect(userId),
  });
}
