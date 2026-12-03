import type {
  InvalidOverrideBehavior,
  OverrideDiagnostic,
  PromotionDecision,
  PromotionDecisionReason,
  PromotionRestrictionFailure,
  UsageLimitFailure,
} from "./decision";
import type { MinimumPurchaseFailure } from "./meetsMinimumPurchase";

export type {
  InvalidOverrideBehavior,
  MinimumPurchaseFailure,
  OverrideDiagnostic,
  PromotionDecision,
  PromotionDecisionReason,
  PromotionRestrictionFailure,
  UsageLimitFailure,
};

export type DiscountType = "PERCENTAGE" | "FIXED_AMOUNT";

export type DiscountSource = "VOUCHER" | "FLASH_SALE";

export type RedemptionType = "AUTO" | "PROMO_CODE";

export type MinPurchaseType = "AMOUNT" | "QUANTITY";

export type DiscountCategory = "PRICE_DISCOUNT" | "FREE_SHIPPING";

export type PromotionTier = "MERCHANT" | "PLATFORM" | "PARTNER";

export type IssuerType = "PLATFORM" | "MERCHANT" | "PARTNER";

export type AppliedPromotionDetail = {
  id: string;
  source: DiscountSource;
  discountPercent: number;
  discountAmount: number;
};

export type PriceBreakdownItemId =
  | "PRODUCT_DISCOUNT"
  | "SELLER_VOUCHER_DISCOUNT"
  | "PLATFORM_VOUCHER_DISCOUNT"
  | "PARTNER_VOUCHER_DISCOUNT"
  | "ORIGINAL_PRICE"
  | "FINAL_PRICE";

export type PriceBreakdownItem = {
  id: PriceBreakdownItemId;
  title: string;
  amountLabel: string;
};

export type PromotionBreakdown = {
  productDiscount: AppliedPromotionDetail | null;
  vouchers: AppliedPromotionDetail[];
  detailList: PriceBreakdownItem[];
};

/**
 * Pure structural promotion type consumed by the product promotion domain and voucher UI.
 *
 * @remarks
 * Decoupled from Prisma generated payload types so the domain layer has zero ORM dependencies.
 */
export type ProductPromotion = {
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
  variants: {
    productVariant: {
      id: string;
      price?: number;
      productId?: string;
    };
  }[];
  endDate: Date;
  code: string | null;
  redemptionType: RedemptionType;
  issuerMerchantId: string | null;
  issuerPartnerId: string | null;
  partner: { logoUrl: string | null } | null;
  issuerMerchant: { id: string; name: string } | null;
};

export type PromotionPricingItem = {
  id: string;
  variantId: string;
  merchantId: string;
  categoryIds: string[];
  quantity: number;
  unitPrice: number;
};

export type AppliedProductPromotionDetail = {
  id: string;
  source: DiscountSource;
  issuerType: IssuerType;
  tier: PromotionTier | null;
  discountAmount: number;
  discountPercent: number;
};

export type AvailableVoucherCode =
  | "MIN_SPEND_NOT_MET"
  | "CATEGORY_MISMATCH"
  | "MERCHANT_MISMATCH"
  | "EXCLUSIVITY_VIOLATION"
  | "MIN_QUANTITY_NOT_MET"
  | "VARIANT_MISMATCH"
  | "ZERO_DISCOUNT_IMPACT"
  | "SELECTION_REJECTED"
  | "QUOTA_EXHAUSTED";

export type AvailableVoucherStatus = "APPLIED" | "ACTIVE" | "DISABLED";

export type AvailableVoucherBadge = "LOW_STOCK" | "ENDING_SOON" | "AUTO_APPLY";

export type VoucherSectionTag = "SELLER_VOUCHER";

export type VoucherSection = {
  code: string;
  title: string;
  tags: VoucherSectionTag[];
};

export type AvailableVoucher = {
  id: string;
  name: string;
  title: string;
  code: string | null;
  sectionCode: string;
  groupId: string;
  status: AvailableVoucherStatus;
  subTitles: string[];
  endDate: string;
  availableQuota: number | null;
  errorInfo: {
    code: AvailableVoucherCode;
    message: string;
  } | null;
  imageUrl: string;
  badges: AvailableVoucherBadge[];
};

export type AvailableVouchersResponse = {
  sections: VoucherSection[];
  summary: {
    productDiscountTotal: number;
    shippingDiscountTotal: number;
    totalSavings: number;
  };
  vouchers: AvailableVoucher[];
};
