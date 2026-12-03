import type { PromotionRestrictionFailure } from "./decision";

/**
 * Target restriction fields of a promotion.
 *
 * By design, this type does NOT include `issuerType` or `issuerMerchantId`.
 * Issuer and target are strictly independent in GoodGoods: a voucher issued by
 * merchant A may target products sold by merchant B.
 */
export type PromotionTargetRestrictions = {
  merchantId: string | null;
  categoryId: string | null;
  variants: { productVariant: { id: string } }[];
};

export type TargetMatchableItem = {
  id: string;
  variantId: string;
  merchantId: string;
  categoryIds: string[];
};

/**
 * Evaluates whether a single item satisfies a promotion's target restrictions.
 *
 * @remarks
 * Inspects only target restrictions (`merchantId`, `categoryId`, and `variants`).
 * Issuer fields (`issuerType` and `issuerMerchantId`) are intentionally excluded from
 * the parameter type so target eligibility remains strictly independent of the issuer.
 *
 * @param promotion - Promotion target restriction fields.
 * @param item - Cart or shipment line item to test against the restrictions.
 * @returns Match status and the list of item-level restriction failure codes (empty when matched).
 */
export function evaluatePromotionRestrictionMatch(
  promotion: PromotionTargetRestrictions,
  item: TargetMatchableItem
): {
  matches: boolean;
  failures: PromotionRestrictionFailure[];
} {
  const failures: PromotionRestrictionFailure[] = [];

  if (promotion.merchantId && promotion.merchantId !== item.merchantId) {
    failures.push({
      itemId: item.id,
      code: "MERCHANT_MISMATCH",
    });
  }

  if (
    promotion.categoryId &&
    !item.categoryIds.includes(promotion.categoryId)
  ) {
    failures.push({
      itemId: item.id,
      code: "CATEGORY_MISMATCH",
    });
  }

  if (
    promotion.variants.length > 0 &&
    !promotion.variants.some(
      ({ productVariant }) => productVariant.id === item.variantId
    )
  ) {
    failures.push({
      itemId: item.id,
      code: "VARIANT_MISMATCH",
    });
  }

  return {
    matches: failures.length === 0,
    failures,
  };
}

/**
 * Boolean shorthand for {@link evaluatePromotionRestrictionMatch}.
 *
 * @param promotion - Promotion target restriction fields.
 * @param item - Cart or shipment line item to test.
 * @returns `true` if `item` satisfies all target restrictions on `promotion`.
 */
export function matchesPromotionRestrictions(
  promotion: PromotionTargetRestrictions,
  item: TargetMatchableItem
): boolean {
  return evaluatePromotionRestrictionMatch(promotion, item).matches;
}
