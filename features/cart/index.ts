// Domain Types & Pure Domain Invariants
export { computeOrderSummary } from "./domain/computeOrderSummary";
export { evaluateCartItemsHealth } from "./domain/evaluateCartItemsHealth";
export type {
  AdjustNotice,
  AppliedCartVoucherSummary,
  Cart,
  CartAppliedPromotionDetail,
  CartCoreItem,
  CartItem,
  CartItemAvailability,
  CartItemData,
  CartMerchantStatus,
  CartMerchantType,
  CartPriceBreakdownItem,
  CartPriceBreakdownItemId,
  CartPromotionBreakdown,
  CartShipment,
  CartShipping,
  CartWarning,
  CatalogEntry,
  CatalogVariant,
  DeselectedItemNotice,
  MerchantCartGroup,
  Option,
  OptionValue,
  OrderSummary,
  Price,
  RemovedItemNotice,
  SelectedVariant,
  ShippingVoucherProgress,
} from "./domain/types";

// Inbound Repository Normalizers & Outbound Anti-Corruption Mappers
export {
  normalizeFullCartItem,
  normalizeFullCartItems,
  normalizeSnapshotCartItem,
  normalizeSnapshotCartItems,
  type RawFullCartItem,
  type RawSnapshotCartItem,
} from "./application/mappers/normalizeCartItems";
export {
  buildPricedCartItems,
  buildProductCatalog,
  toCartShipping,
} from "./application/mappers/projectCartCatalogAndItems";
export {
  buildAppliedCartVouchers,
  buildMerchantCartGroups,
  buildShippingVoucherProgress,
  type GroupableMerchantItem,
} from "./application/mappers/projectCartVoucherInsights";
export {
  toPromotionPricingItems,
  toShippingItems,
  type CartPricingItem,
  type PricedCartLine,
  type PricingMappableCartItem,
  type ShippingMappableCartItem,
} from "./application/mappers/toEngineInputs";

// Validation Schemas
export {
  promotionOverridesSchema,
  toOverridesRecord,
  type PromotionOverridesPayload,
} from "./schemas/promotionOverridesSchema";

// Pure View-Model Selectors
export {
  selectCartCounts,
  type CartCountsView,
} from "./selectors/selectCartCounts";
export {
  deriveSelectionState,
  isItemSelectable,
  partitionCartView,
  type CheckboxSelection,
  type HydratedMerchantCartGroup,
  type PartitionedCartView,
} from "./selectors/selectCartGroups";
export {
  selectOrderSummaryView,
  type ItemizedVoucherDiscountLine,
  type OrderSummaryView,
  type VoucherDiscountIssuerType,
} from "./selectors/selectOrderSummaryView";
export {
  DEFAULT_VISIBLE_VOUCHERS_PER_SECTION,
  selectVoucherSections,
  type HydratedVoucherSection,
  type VoucherSectionsView,
} from "./selectors/selectVoucherSections";

// Query Keys
export { cartKeys } from "./utils/cartKeys";
