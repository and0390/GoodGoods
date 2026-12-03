import type { PromotionTargetRestrictions } from "./evaluateRestrictionMatch";

export type PolicyRejectionReason =
  | "UNRESTRICTED_PROMOTION_NOT_ALLOWED"
  | "PAYMENT_METHOD_MISMATCH";

export type PolicyEvaluationResult =
  | { isAllowed: true }
  | { isAllowed: false; reason: PolicyRejectionReason };

export type PolicyEvaluatablePromotion = PromotionTargetRestrictions & {
  requiresPaymentMethod: string | null;
};

export type CommonPromotionPolicy = {
  /**
   * Cart and checkout allow promotions that have no merchant, category,
   * or variant restriction. Single-item PDP/feed estimates may disallow them
   * so global vouchers don't mark every product card as discounted.
   * Defaults to `true` when omitted.
   */
  allowUnrestrictedPromotions?: boolean;
  /**
   * Payment-method restrictions cannot be confirmed without a matching payment method.
   */
  paymentMethod?: string | null;
};

/**
 * Evaluates shared policy gates applicable to both product and shipping promotions.
 *
 * @remarks
 * Enforces two policy constraints before candidate eligibility:
 * 1. `allowUnrestrictedPromotions`: rejects promotions lacking any target restriction
 *    (`merchantId`, `categoryId`, or `variants`) when disabled by the caller.
 * 2. `paymentMethod`: rejects payment-bound promotions unless the buyer's payment method matches.
 *
 * @param promotion - Promotion restriction and payment-method fields.
 * @param policy - Active policy flags controlling unrestricted promotions and payment method.
 * @returns `{ isAllowed: true }` or `{ isAllowed: false, reason }` identifying the violated policy rule.
 */
export function evaluatePromotionPolicy(
  promotion: PolicyEvaluatablePromotion,
  policy: CommonPromotionPolicy
): PolicyEvaluationResult {
  const allowUnrestricted = policy.allowUnrestrictedPromotions ?? true;

  const hasProductRestriction =
    !!promotion.merchantId ||
    !!promotion.categoryId ||
    promotion.variants.length > 0;

  if (!allowUnrestricted && !hasProductRestriction) {
    return {
      isAllowed: false,
      reason: "UNRESTRICTED_PROMOTION_NOT_ALLOWED",
    };
  }

  if (
    promotion.requiresPaymentMethod &&
    policy.paymentMethod !== promotion.requiresPaymentMethod
  ) {
    return {
      isAllowed: false,
      reason: "PAYMENT_METHOD_MISMATCH",
    };
  }

  return { isAllowed: true };
}
