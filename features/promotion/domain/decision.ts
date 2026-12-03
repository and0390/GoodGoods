import type { PromotionTier } from "./types";
import type { MinimumPurchaseFailure } from "./meetsMinimumPurchase";

export type InvalidOverrideBehavior = "DIAGNOSTIC" | "THROW";

export type PromotionRestrictionFailureCode =
  | "MERCHANT_MISMATCH"
  | "CATEGORY_MISMATCH"
  | "VARIANT_MISMATCH";

export type PromotionRestrictionFailure = {
  itemId: string;
  code: PromotionRestrictionFailureCode;
};

export type UsageLimitFailure = {
  used: number;
  limit: number;
};

export type OverrideDiagnostic = {
  stackGroupId: string;
  /** Always a non-null string: `null` overrides are valid opt-outs and never produce diagnostics. */
  promotionId: string;
  reason:
    | "UNKNOWN_STACK_GROUP"
    | "PROMOTION_NOT_FOUND"
    | "PROMOTION_NOT_IN_STACK_GROUP"
    | "PROMOTION_NOT_ELIGIBLE";
};

export type PromotionDecisionReason =
  | "ELIGIBLE"
  | "POLICY_REJECTED"
  | "UNRESTRICTED_PROMOTION_NOT_ALLOWED"
  | "PRODUCT_RESTRICTION_MISMATCH"
  | "MIN_PURCHASE_NOT_MET"
  | "PAYMENT_METHOD_MISMATCH"
  | "NOT_STACK_WINNER"
  | "OVERRIDE_SELECTED"
  | "OVERRIDE_INVALID"
  | "APPLIED"
  | "NO_POSITIVE_ALLOCATION"
  | "PER_USER_LIMIT_REACHED"
  | "GLOBAL_USAGE_LIMIT_REACHED";

export type PromotionDecision = {
  promotionId: string;
  tier: PromotionTier;
  stackGroupId: string;

  eligible: boolean;
  winner: boolean;
  applied: boolean;
  overrideApplied: boolean;

  requestedDiscountAmount: number;
  appliedDiscountAmount: number;

  reasons: PromotionDecisionReason[];
  restrictionFailures?: PromotionRestrictionFailure[];
  minimumPurchaseFailure?: MinimumPurchaseFailure;
  usageLimitFailure?: UsageLimitFailure;
};

/**
 * Initializes the shared default decision fields for any promotion evaluation engine.
 *
 * @typeParam TReason - Engine-specific decision reason string union.
 * @param params - Core promotion identity and grouping coordinates.
 * @param params.promotionId - Unique promotion identifier.
 * @param params.tier - Derived evaluation tier (`"MERCHANT"`, `"PARTNER"`, or `"PLATFORM"`).
 * @param params.stackGroupId - Effective stack group identifier for mutual exclusivity.
 * @returns Fresh decision record initialized to ineligible, non-winning, unapplied state.
 */
export function createBasePromotionDecision<TReason extends string>({
  promotionId,
  tier,
  stackGroupId,
}: {
  promotionId: string;
  tier: PromotionTier;
  stackGroupId: string;
}): {
  promotionId: string;
  tier: PromotionTier;
  stackGroupId: string;
  eligible: boolean;
  winner: boolean;
  applied: boolean;
  overrideApplied: boolean;
  requestedDiscountAmount: number;
  appliedDiscountAmount: number;
  reasons: TReason[];
} {
  return {
    promotionId,
    tier,
    stackGroupId,
    eligible: false,
    winner: false,
    applied: false,
    overrideApplied: false,
    requestedDiscountAmount: 0,
    appliedDiscountAmount: 0,
    reasons: [],
  };
}
