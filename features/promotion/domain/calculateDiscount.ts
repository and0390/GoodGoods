import type { DiscountType } from "./types";

export type DiscountablePromotion = {
  type: DiscountType;
  value: number;
  maxDiscount: number | null;
};

/**
 * Calculates the floored integer discount amount in IDR for a promotion against a base price.
 *
 * @param promotion - Promotion defining discount `type`, `value`, and optional `maxDiscount` cap in IDR.
 * @param basePrice - Remaining eligible base amount in IDR.
 * @returns Floored integer discount amount in IDR, clamped so it never exceeds `basePrice` or `maxDiscount`.
 */
export function calculateDiscountAmount(
  promotion: DiscountablePromotion,
  basePrice: number
) {
  const rawPrice =
    promotion.type === "PERCENTAGE"
      ? Math.min(
          basePrice * (promotion.value / 100),
          promotion.maxDiscount ?? basePrice
        )
      : Math.min(promotion.value, basePrice);

  return Math.floor(rawPrice);
}

/**
 * Enriches a promotion with its computed `discountPrice` and clamped `finalPrice` in IDR.
 *
 * @typeParam T - Promotion shape extending {@link DiscountablePromotion}.
 * @param promotion - Promotion to price.
 * @param basePrice - Original or remaining base amount in IDR.
 * @returns Shallow copy of `promotion` augmented with `discountPrice` and `finalPrice` (`>= 0`).
 */
export function calculateFinalPrice<T extends DiscountablePromotion>(
  promotion: T,
  basePrice: number
) {
  const discountPrice = calculateDiscountAmount(promotion, basePrice);

  return {
    ...promotion,
    discountPrice,
    finalPrice: Math.max(0, basePrice - discountPrice),
  };
}

/**
 * Scores and sorts promotions in ascending order of `finalPrice` (best discount first).
 *
 * @typeParam T - Promotion shape extending {@link DiscountablePromotion}.
 * @param promotions - Candidate promotions to score.
 * @param basePrice - Base amount in IDR to evaluate each promotion against.
 * @returns New array of scored promotions ordered from lowest `finalPrice` to highest.
 */
export function sortPromotionByBest<T extends DiscountablePromotion>(
  promotions: T[],
  basePrice: number
) {
  return promotions
    .map((promotion) => calculateFinalPrice(promotion, basePrice))
    .sort((promoA, promoB) => promoA.finalPrice - promoB.finalPrice);
}

/**
 * Selects the single promotion yielding the lowest `finalPrice` for a given base amount.
 *
 * @typeParam T - Promotion shape extending {@link DiscountablePromotion}.
 * @param promotions - Candidate promotions to compare.
 * @param basePrice - Base amount in IDR.
 * @returns The best scored promotion, or `null` when `promotions` is empty.
 */
export function getBestPromotion<T extends DiscountablePromotion>(
  promotions: T[],
  basePrice: number
) {
  return (sortPromotionByBest(promotions, basePrice)[0] ?? null) as
    | (T & {
        discountPrice: number;
        finalPrice: number;
      })
    | null;
}
