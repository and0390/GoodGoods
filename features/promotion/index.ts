// Domain Engines & Rule Primitives
export {
  default as allocateDiscountProportionally,
  type AllocationInvariantErrorCode,
} from "./domain/allocateDiscountProportionally";
export {
  calculateDiscountAmount,
  calculateFinalPrice,
  getBestPromotion,
  sortPromotionByBest,
  type DiscountablePromotion,
} from "./domain/calculateDiscount";
export {
  createBasePromotionDecision,
  type InvalidOverrideBehavior,
  type OverrideDiagnostic,
  type PromotionDecision,
  type PromotionDecisionReason,
  type PromotionRestrictionFailure,
  type PromotionRestrictionFailureCode,
  type UsageLimitFailure,
} from "./domain/decision";
export { default as deriveStackGroup } from "./domain/deriveStackGroup";
export { default as deriveTier } from "./domain/deriveTier";
export { default as discountAmountToPercentage } from "./domain/discountAmountToPercentage";
export {
  PricingBusinessError,
  PricingInputError,
  PricingInvariantError,
  type PricingBusinessRuleErrorCode,
  type PricingInputErrorCode,
  type PricingInvariantErrorCode,
} from "./domain/errors";
export {
  evaluateCartSummaryPricing,
  evaluateCheckoutPricing,
  evaluateItemEstimate,
  evaluatePromotionPricing,
  type DynamicWinner,
} from "./domain/evaluateProductPromotionPricing";
export {
  evaluatePromotionPolicy,
  type CommonPromotionPolicy,
  type PolicyEvaluatablePromotion,
  type PolicyEvaluationResult,
  type PolicyRejectionReason,
} from "./domain/evaluatePromotionPolicy";
export {
  evaluatePromotionRestrictionMatch,
  matchesPromotionRestrictions,
  type PromotionTargetRestrictions,
  type TargetMatchableItem,
} from "./domain/evaluateRestrictionMatch";
export {
  isWithinGlobalUsageLimit,
  isWithinPerUserLimit,
  type UserLimitEvaluation,
} from "./domain/isWithinUsageLimit";
export {
  default as meetsMinimumPurchase,
  evaluateMinimumPurchase,
  meetsMinimumQuantity,
  meetsMinimumSpend,
  type MinimumPurchaseEvaluation,
  type MinimumPurchaseFailure,
} from "./domain/meetsMinimumPurchase";
export {
  buildCrossTierGroupPlans,
  findUnknownOverrideGroups,
  indexGlobalStackGroups,
  resolveStackGroupWinner,
  validateOverridesGlobally,
} from "./domain/resolveStackGroupWinner";
export {
  computeAvailableQuota,
  deriveVoucherSection,
  mapIneligibleVoucher,
  resolveAvailableVoucher,
  resolveAvailableVouchers,
  resolveClosestRestrictionFailure,
  type ResolvableVoucherDecision,
  type ResolvableVoucherPromotion,
  type ResolvedAvailableVouchers,
  type UnmappedResolutionReason,
  type UnmappedVoucherResolution,
  type VoucherResolution,
} from "./domain/resolveAvailableVouchers";

// Domain Types & Schemas
export type {
  AppliedProductPromotionDetail,
  AppliedPromotionDetail,
  AvailableVoucher,
  AvailableVoucherBadge,
  AvailableVoucherCode,
  AvailableVouchersResponse,
  AvailableVoucherStatus,
  DiscountCategory,
  DiscountSource,
  DiscountType,
  IssuerType,
  MinPurchaseType,
  PriceBreakdownItem,
  PriceBreakdownItemId,
  ProductPromotion,
  PromotionBreakdown,
  ProductPromotion as PromotionFields,
  PromotionPricingItem,
  PromotionTier,
  RedemptionType,
  VoucherSection,
  VoucherSectionTag,
} from "./domain/types";
export {
  VoucherTncItemSchema,
  voucherTncListSchema,
  type VoucherTncItem,
  type VoucherTncList,
} from "./domain/voucherTnc";

// Presentation & Formatting Helpers
export {
  deriveVoucherBadges,
  generateProductVoucherLabel as generateProductVoucherLabel,
  generateShippingVoucherLabel,
  generateVoucherMinPurchaseLabel,
  generateVoucherSubtitles,
  resolveVoucherImageUrl,
} from "./utils/generateVoucherLabel";
export {
  buildPriceBreakdown,
  type PromotionBreakdownInput,
} from "./utils/priceBreakdown";
