import type {
  DiscountCategory,
  DiscountSource,
  DiscountType,
  InvalidOverrideBehavior,
  IssuerType,
  MinimumPurchaseFailure,
  MinPurchaseType,
  OverrideDiagnostic,
  PromotionRestrictionFailure,
  PromotionTier,
  RedemptionType,
  UsageLimitFailure,
} from "@/features/promotion";

export type { InvalidOverrideBehavior, OverrideDiagnostic };

export type ShippingServiceCode = "ECONOMY" | "REGULAR" | "NEXT_DAY";

/**
 * Cart or checkout line item as seen by the shipping domain.
 *
 * @remarks
 * Spend amounts are supplied by the product pricing engine so shipping never recomputes product prices.
 */
export type ShippingItem = {
  id: string;
  variantId: string;
  merchantId: string;
  categoryIds: string[];
  quantity: number;
  unitWeightGrams: number;
  /** Line total in IDR after flash sales, before product vouchers. */
  lineSubtotalAfterFlashSale: number;
  /** Line total in IDR after flash sales and all product vouchers. */
  lineFinalPrice: number;
};

/**
 * Consolidated package containing all items from a single merchant shipping from one origin.
 */
export type Shipment = {
  id: string;
  merchantId: string;
  serviceCode: ShippingServiceCode;
  /** Quoted shipping fee in IDR before any shipping promotions. */
  baseShippingFee: number;
  totalWeightGrams: number;
  chargeableWeightKg: number;
  items: ShippingItem[];
};

/**
 * Promotion fields consumed by the shipping evaluation domain.
 *
 * @remarks
 * `issuerType` identifies who funds the voucher, while `merchantId`, `categoryId`, and `variants`
 * define target eligibility restrictions. These are strictly independent: a voucher issued by
 * merchant A may target items sold by merchant B.
 */
export type ShippingPromotion = {
  id: string;
  name: string;
  source: DiscountSource;
  promoCategory: DiscountCategory;
  issuerType: IssuerType;
  requiresPaymentMethod: string | null;
  stackGroupId: string | null;
  type: DiscountType;
  value: number;
  maxDiscount: number | null;
  minPurchaseType: MinPurchaseType;
  minPurchase: number;
  perUserLimit: number | null;
  usageLimit: number | null;
  usedCount: number;
  usages: { usedCount: number }[];
  /** Target merchant restriction (independent of the voucher's issuer). */
  merchantId: string | null;
  categoryId: string | null;
  code: string | null;
  endDate: Date;
  redemptionType: RedemptionType;
  issuerMerchantId: string | null;
  issuerPartnerId: string | null;
  variants: { productVariant: { id: string } }[];
  partner: { logoUrl: string | null } | null;
  issuerMerchant: { id: string; name: string } | null;
};

export type ShippingPromotionPolicy = {
  /**
   * Whether unrestricted site-wide shipping vouchers (no merchant, category, or variant restriction)
   * are permitted. Defaults to `true` when omitted.
   */
  allowUnrestrictedPromotions?: boolean;
  paymentMethod?: string | null;
  invalidOverrideBehavior: InvalidOverrideBehavior;
  /**
   * Spend basis against which minimum purchase thresholds are evaluated.
   * `"AFTER_FLASH_SALE"` prevents product vouchers from revoking free-shipping eligibility.
   */
  minimumSpendBasis: "AFTER_FLASH_SALE" | "AFTER_PRODUCT_VOUCHERS";
};

export type ShippingDecisionReason =
  | "ELIGIBLE"
  | "POLICY_REJECTED"
  | "UNRESTRICTED_PROMOTION_NOT_ALLOWED"
  | "PAYMENT_METHOD_MISMATCH"
  | "PRODUCT_RESTRICTION_MISMATCH"
  | "MIN_PURCHASE_NOT_MET"
  | "PER_USER_LIMIT_REACHED"
  | "NOT_STACK_WINNER"
  | "OVERRIDE_SELECTED"
  | "OVERRIDE_INVALID"
  | "APPLIED"
  | "NO_POSITIVE_ALLOCATION"
  | "GLOBAL_USAGE_LIMIT_REACHED";

/**
 * Kept intentionally separate from product pricing's `PromotionDecision` so
 * shipping-only failure metadata fields (e.g., courier service or destination
 * restrictions) can evolve independently without leaking into product decisions.
 */
export type ShippingPromotionDecision = {
  promotionId: string;
  tier: PromotionTier;
  stackGroupId: string;
  eligible: boolean;
  winner: boolean;
  applied: boolean;
  overrideApplied: boolean;
  requestedDiscountAmount: number;
  appliedDiscountAmount: number;
  reasons: ShippingDecisionReason[];
  restrictionFailures?: PromotionRestrictionFailure[];
  minimumPurchaseFailure?: MinimumPurchaseFailure;
  usageLimitFailure?: UsageLimitFailure;
};

export type AppliedShippingPromotion = {
  id: string;
  name: string;
  issuerType: IssuerType;
  tier: PromotionTier;
  discountAmount: number;
};

export type EvaluatedShipment = {
  shipmentId: string;
  merchantId: string;
  serviceCode: ShippingServiceCode;
  itemIds: string[];
  totalWeightGrams: number;
  chargeableWeightKg: number;
  shippingFee: {
    originalShippingFee: number;
    shippingDiscount: number;
    finalShippingFee: number;
    discountPercent: number;
  };
  appliedPromotions: AppliedShippingPromotion[];
  hasShippingDiscount: boolean;
  /** True when a real fee was fully covered by promotions. */
  isFreeShipping: boolean;
};

export type ShippingEvaluationResult = {
  shipments: EvaluatedShipment[];
  totalOriginalShippingFee: number;
  totalShippingDiscount: number;
  totalFinalShippingFee: number;
  promotionDecisions: ShippingPromotionDecision[];
  overrideDiagnostics: OverrideDiagnostic[];
};
