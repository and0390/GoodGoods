import {
  DomainBusinessError,
  DomainInputError,
  DomainInvariantError,
} from "@/lib/domainError";

/**
 * Error codes representing caller input contract violations in product promotion pricing.
 */
export type PricingInputErrorCode =
  | "EMPTY_ITEM_ID"
  | "DUPLICATE_ITEM_ID"
  | "INVALID_QUANTITY"
  | "INVALID_UNIT_PRICE"
  | "EMPTY_VARIANT_ID"
  | "DUPLICATE_TIER"
  | "INVALID_OVERRIDE_KEY"
  | "INVALID_OVERRIDE_VALUE";

/**
 * Thrown when caller-supplied product pricing inputs violate domain validation constraints.
 */
export class PricingInputError extends DomainInputError<PricingInputErrorCode> {}

/**
 * Error codes representing recoverable runtime business-rule conflicts in product promotion pricing.
 */
export type PricingBusinessRuleErrorCode = "PROMOTION_UNAVAILABLE";

/**
 * Thrown when product pricing encounters an unfulfillable business state in strict checkout mode.
 */
export class PricingBusinessError extends DomainBusinessError<PricingBusinessRuleErrorCode> {}

/**
 * Error codes representing internal mathematical or structural invariant breaches in product pricing.
 */
export type PricingInvariantErrorCode =
  | "INVALID_PROMOTION_SOURCE"
  | "INVALID_ALLOCATION_AMOUNT"
  | "INVALID_ALLOCATION_WEIGHT"
  | "DUPLICATE_ALLOCATION_ID"
  | "DISCOUNT_EXCEEDS_SCOPE";

/**
 * Thrown when an internal product pricing invariant that should never occur in valid flows is violated.
 */
export class PricingInvariantError extends DomainInvariantError<PricingInvariantErrorCode> {}
