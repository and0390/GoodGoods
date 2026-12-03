import type { Option, OptionValue, Price } from "@/types/catalog";

export type { Option, OptionValue, Price };

/**
 * Operational lifecycle status of a seller store within the Cart bounded context.
 *
 * @remarks
 * Defined as a plain string union so `features/cart/domain` remains decoupled from Prisma enums.
 */
export type CartMerchantStatus =
  | "PENDING_REVIEW"
  | "ACTIVE"
  | "REJECTED"
  | "SUSPENDED"
  | "CLOSED";

/**
 * Store tier classification within the Cart bounded context.
 */
export type CartMerchantType = "REGULAR" | "OFFICIAL";

/**
 * Lean, ORM-independent evaluation core of a cart line item.
 *
 * @remarks
 * Contains strictly the fields required for item health checks, product promotion pricing,
 * and shipping evaluation—zero storefront display fields (`imageUrls`, `slug`, `sku`, etc.).
 */
export type CartCoreItem = {
  id: string;
  quantity: number;
  selected: boolean;
  variant: {
    id: string;
    unitPrice: number;
    weight: number;
    stock: number;
  };
  product: {
    id: string;
    name: string;
    categoryIds: string[];
  };
  merchant: {
    id: string;
    status: CartMerchantStatus;
    ordersPausedUntil: Date | null;
  };
};

/**
 * Full cart line item extending {@link CartCoreItem} with storefront UI presentation fields.
 *
 * @remarks
 * Produced by `normalizeFullCartItems` for the full `getCart` use case while remaining
 * structurally assignable to {@link CartCoreItem} and all engine ACL mappers.
 */
export type CartItemData = CartCoreItem & {
  variant: CartCoreItem["variant"] & {
    sku: string;
  };
  product: CartCoreItem["product"] & {
    slug: string;
    imageUrls: string[];
    isFavoritedByUser: boolean;
  };
  merchant: CartCoreItem["merchant"] & {
    slug: string;
    name: string;
    logoUrl: string | null;
    type: CartMerchantType;
  };
};

/**
 * Summary of an applied flash-sale or voucher discount on a cart line item.
 */
export type CartAppliedPromotionDetail = {
  id: string;
  source: "VOUCHER" | "FLASH_SALE";
  discountPercent: number;
  discountAmount: number;
};

/**
 * Identifier for itemized rows in a cart line's price-breakdown dialog.
 */
export type CartPriceBreakdownItemId =
  | "PRODUCT_DISCOUNT"
  | "SELLER_VOUCHER_DISCOUNT"
  | "PARTNER_VOUCHER_DISCOUNT"
  | "PLATFORM_VOUCHER_DISCOUNT"
  | "ORIGINAL_PRICE"
  | "FINAL_PRICE";

/**
 * Single formatted row displayed inside a cart item's price-breakdown list.
 */
export type CartPriceBreakdownItem = {
  id: CartPriceBreakdownItemId;
  title: string;
  amountLabel: string;
};

/**
 * Cart-owned structural view model for per-item promotional price breakdowns.
 *
 * @remarks
 * Mirrors the shape produced by the promotion presentation formatter without importing
 * `@/features/promotion` into `features/cart/domain`.
 */
export type CartPromotionBreakdown = {
  productDiscount: CartAppliedPromotionDetail | null;
  vouchers: CartAppliedPromotionDetail[];
  detailList: CartPriceBreakdownItem[];
};

/**
 * Product-level option and sibling-variant catalog entry used by the cart's inline variant switcher.
 */
export type CatalogEntry = {
  productId: string;
  productName: string;
  options: Option[];
  variantOptions: CatalogVariant[];
};

/**
 * Sibling product variant metadata and estimated unit price inside {@link CatalogEntry}.
 */
export type CatalogVariant = {
  id: string;
  sku: string;
  price: Price;
  stock: number;
  optionValueIds: string[];
};

/**
 * Priced and availability-annotated variant currently selected on a {@link CartItem}.
 */
export type SelectedVariant = {
  id: string;
  sku: string;
  weight: number;
  imageUrl: string;
  price: Price;
  stock: number;
  promotionBreakdown: CartPromotionBreakdown;
  hasFreeShipping: boolean;
  hasPromotion: boolean;
};

/**
 * Evaluated cart line item returned to the Cart UI.
 */
export type CartItem = {
  id: string;
  name: string;
  slug: string;
  productId: string;
  selectedVariant: SelectedVariant;
  isFavoritedByUser: boolean;
  quantity: number;
  availability: CartItemAvailability;
  selected: boolean;
};

/**
 * Per-merchant shipment package quote and applied shipping discounts.
 */
export type CartShipment = {
  id: string;
  merchantId: string;
  chargeableWeightKg: number;
  originalShippingFee: number;
  shippingDiscount: number;
  finalShippingFee: number;
  itemIds: string[];
  appliedPromotions: { id: string; name: string; discountAmount: number }[];
};

/**
 * Aggregated shipping quote state for the cart.
 */
export type CartShipping = {
  /** True while no real buyer address is available and a default destination is used. */
  isEstimated: boolean;
  shipments: CartShipment[];
};

/**
 * Complete Cart view-model DTO returned by `getCart` and cart mutation endpoints.
 */
export type Cart = {
  id: string;
  userId: string;
  items: CartItem[];
  productCatalog: Record<string, CatalogEntry>;
  shipping: CartShipping;
  totalQuantity: number;
  subtotal: number;
  orderSummary: OrderSummary;
  merchantGroups: MerchantCartGroup[];
  appliedVouchers: AppliedCartVoucherSummary[];
  shippingProgress: ShippingVoucherProgress;
  warnings: CartWarning[];
  /** True when in-memory health checks clamped quantity or deselected unavailable items not yet persisted in DB. */
  needsReconciliation: boolean;
};

/**
 * Reconciliation notice emitted when an out-of-stock or unavailable-merchant item is deselected.
 */
export type DeselectedItemNotice = {
  productName: string;
  variantSku: string;
  previousQuantity: number;
  reason: "OUT_OF_STOCK" | "MERCHANT_UNAVAILABLE";
};

/** @deprecated Use {@link DeselectedItemNotice} instead. */
export type RemovedItemNotice = {
  productName: string;
  variantSku: string;
  previousQuantity: number;
};

/**
 * Reconciliation notice emitted when a cart item's quantity is clamped down to available stock.
 */
export type AdjustNotice = {
  productName: string;
  variantSku: string;
  previousQuantity: number;
  newQuantity: number;
};

type OrderSummaryItem = {
  itemCount: number;
  amount: number;
};

/**
 * Financial ledger rows and positive savings totals rendered in the Cart Order Detail card.
 */
export type OrderSummary = {
  product: OrderSummaryItem;
  productDiscount: OrderSummaryItem;
  shippingFee: OrderSummaryItem;
  shippingDiscount: OrderSummaryItem;
  totalAdjustment: OrderSummaryItem;
  grandTotal: OrderSummaryItem;
  savings: {
    productSavings: number;
    voucherSavings: number;
    shippingSavings: number;
    totalSavings: number;
  };
};

/**
 * Discriminated availability state of a {@link CartItem} after health evaluation.
 */
export type CartItemAvailability =
  | { state: "OK"; isLowStock: boolean }
  | {
      state: "QUANTITY_ADJUSTED";
      previousQuantity: number;
      availableStock: number;
    }
  | { state: "OUT_OF_STOCK" }
  | {
      state: "UNAVAILABLE";
      reason: "VARIANT_INACTIVE" | "PRODUCT_INACTIVE" | "MERCHANT_UNAVAILABLE";
    };

/**
 * Store-level cart item grouping paired with contextual seller-voucher upsell/applied hints.
 */
export type MerchantCartGroup = {
  merchant: {
    id: string;
    name: string;
    slug: string;
    logoUrl: string | null;
    isOfficial: boolean;
  };
  itemIds: string[];
  voucherHint: {
    status: "APPLIED" | "AVAILABLE" | "SHORTFALL" | "NO_ITEM_SELECTED";
    headline: string;
    shortfallAmount?: number;
    maxDiscountAmount: number | null;
  } | null;
};

/**
 * Compact summary of an actively applied product or shipping voucher on the cart.
 */
export type AppliedCartVoucherSummary = {
  id: string;
  code: string | null;
  title: string;
  promoCategory: "PRICE_DISCOUNT" | "FREE_SHIPPING";
  issuerType: "MERCHANT" | "PARTNER" | "PLATFORM";
  appliedDiscountAmount: number;
};

/**
 * Progress indicator state powering the Cart free-shipping progress bar.
 */
export type ShippingVoucherProgress =
  | { state: "NONE_AVAILABLE" }
  | { state: "NO_ITEM_SELECTED"; potentialSaving: number }
  | {
      state: "SHORTFALL";
      minSpend: number;
      shortfall: number;
      potentialSaving: number;
    }
  | { state: "UNLOCKED"; appliedSaving: number; isMaxUnlocked: boolean };

/**
 * User-facing warning generated when cart state is clamped, deselected, or adjusted.
 */
export type CartWarning = {
  code:
    | "QUANTITY_CLAMPED_TO_STOCK"
    | "ITEM_OUT_OF_STOCK_DESELECTED"
    | "ITEM_UNAVAILABLE_DESELECTED"
    | "PRICE_CHANGED"
    | "VOUCHER_OVERRIDE_REMOVED";
  itemId?: string;
  promotionId?: string;
  message: string;
};
