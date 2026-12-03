// Application (Pure / Port-based)
export {
  evaluateCartShipping,
  evaluateCheckoutShipping,
  evaluateShippingFee,
  type EvaluateShippingInput,
  type ShippingEvaluation,
} from "./application/evaluateShippingFee";

// Domain Engines & Helpers
export { calculateChargeableWeightKg } from "./domain/chargeableWeight";
export {
  ShippingBusinessError,
  ShippingInputError,
  ShippingInvariantError,
  type ShippingBusinessErrorCode,
  type ShippingInputErrorCode,
  type ShippingInvariantErrorCode,
} from "./domain/errors";
export {
  buildEvaluatedShipments,
  evaluateShippingPromotions,
  matchPromotionToShipments,
  type ShipmentMatch,
} from "./domain/evaluateShippingPromotions";
export {
  groupItemsIntoShipments,
  type ShipmentGroup,
} from "./domain/groupItemsIntoShipments";
export {
  DEFAULT_ESTIMATE_DESTINATION,
  FALLBACK_ORIGIN,
  type ShippingDestination,
  type ShippingOrigin,
  type ShippingRateProvider,
  type ShippingRateQuote,
  type ShippingRateRequest,
} from "./domain/shippingRateProvider";
export {
  SHIPPING_STACK_GROUP_PREFIX,
  deriveShippingStackGroup,
  isShippingStackGroup,
  splitPromotionOverrides,
} from "./domain/stackGroup";

// Domain Types
export type {
  AppliedShippingPromotion,
  EvaluatedShipment,
  InvalidOverrideBehavior,
  OverrideDiagnostic,
  Shipment,
  ShippingDecisionReason,
  ShippingEvaluationResult,
  ShippingItem,
  ShippingPromotion,
  ShippingPromotionDecision,
  ShippingPromotionPolicy,
  ShippingServiceCode,
} from "./domain/types";
