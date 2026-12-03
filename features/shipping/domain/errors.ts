import {
  DomainBusinessError,
  DomainInputError,
  DomainInvariantError,
} from "@/lib/domainError";

/**
 * Error codes representing caller input contract violations in the shipping domain.
 */
export type ShippingInputErrorCode =
  | "EMPTY_SHIPMENT_ID"
  | "DUPLICATE_SHIPMENT_ID"
  | "INVALID_SHIPPING_FEE"
  | "DUPLICATE_ITEM_ID"
  | "INVALID_QUANTITY"
  | "INVALID_ITEM_WEIGHT"
  | "INVALID_ITEM_AMOUNT";

/**
 * Thrown when caller-supplied shipping inputs violate domain validation constraints.
 */
export class ShippingInputError extends DomainInputError<ShippingInputErrorCode> {}

/**
 * Error codes representing recoverable runtime business-rule conflicts in shipping evaluation.
 */
export type ShippingBusinessErrorCode =
  | "PROMOTION_UNAVAILABLE"
  | "SHIPPING_ORIGIN_UNAVAILABLE";

/**
 * Thrown when shipping evaluation encounters an unfulfillable business state in strict checkout mode.
 */
export class ShippingBusinessError extends DomainBusinessError<ShippingBusinessErrorCode> {}

/**
 * Error codes representing internal invariant breaches in shipping calculations or adapters.
 */
export type ShippingInvariantErrorCode =
  | "UNMATCHED_PRICED_CART_LINE"
  | "INVALID_ALLOCATION_AMOUNT"
  | "INVALID_ALLOCATION_WEIGHT"
  | "DUPLICATE_ALLOCATION_ID"
  | "DISCOUNT_EXCEEDS_SCOPE";

/**
 * Thrown when an internal shipping invariant that should never occur in valid flows is violated.
 */
export class ShippingInvariantError extends DomainInvariantError<ShippingInvariantErrorCode> {}
