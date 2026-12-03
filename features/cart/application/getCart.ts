import "server-only";
import { evaluateCartSummaryPricing } from "@/features/promotion";
import {
  evaluateCartShipping,
  splitPromotionOverrides,
} from "@/features/shipping";
import { simulatedShippingRateProvider } from "@/features/shipping/server";
import { computeOrderSummary } from "../domain/computeOrderSummary";
import { evaluateCartItemsHealth } from "../domain/evaluateCartItemsHealth";
import type { Cart } from "../domain/types";
import { loadFullCartContext } from "./loadFullCartContext";
import {
  buildPricedCartItems,
  buildProductCatalog,
  toCartShipping,
} from "./mappers/projectCartCatalogAndItems";
import {
  buildAppliedCartVouchers,
  buildMerchantCartGroups,
  buildShippingVoucherProgress,
} from "./mappers/projectCartVoucherInsights";
import {
  toPromotionPricingItems,
  toShippingItems,
} from "./mappers/toEngineInputs";

/**
 * Application use case that loads the buyer's full cart, evaluates item stock and merchant
 * health in memory, runs cascading product and shipping promotion engines, and projects
 * the complete {@link Cart} view model.
 *
 * @remarks
 * Purely read-safe (zero database mutations): out-of-stock or unavailable-merchant items
 * are non-destructively deselected and over-stock quantities are clamped in memory via
 * {@link evaluateCartItemsHealth}, surfacing `warnings` and `needsReconciliation` for the client.
 *
 * @param userId - Authenticated buyer ID.
 * @param promotionOverrides - Optional stack-group overrides keyed by group ID (`null` opts out).
 * @returns Priced {@link Cart} DTO, or `null` when the buyer has no cart record.
 */
export async function getCart(
  userId: string,
  promotionOverrides: Record<string, string | null> = {}
): Promise<Cart | null> {
  const context = await loadFullCartContext(userId);

  if (!context) return null;

  const { product: productOverrides, shipping: shippingOverrides } =
    splitPromotionOverrides(promotionOverrides);

  const { effectiveItems, warnings, needsReconciliation } =
    evaluateCartItemsHealth(context.cartItemData);

  const productCatalog = buildProductCatalog(
    context.uniqueProducts.values(),
    context.promotions.productPromos
  );

  const baselineEvaluation = evaluateCartSummaryPricing({
    items: toPromotionPricingItems(effectiveItems),
    promotions: context.promotions.productPromos,
    overrides: productOverrides,
  });

  const evaluatedItemsById = new Map(
    baselineEvaluation.items.map((item) => [item.id, item])
  );

  const shippingEvaluation = await evaluateCartShipping({
    items: toShippingItems(effectiveItems, baselineEvaluation.items),
    origins: context.merchantOrigins,
    promotions: context.promotions.shippingPromos,
    rateProvider: simulatedShippingRateProvider,
    overrides: shippingOverrides,
  });

  const freeShippingItemIds = new Set(
    shippingEvaluation.shipments
      .filter((shipment) => shipment.isFreeShipping)
      .flatMap((shipment) => shipment.itemIds)
  );

  const appliedVouchers = buildAppliedCartVouchers({
    productDecisions: baselineEvaluation.promotionDecisions,
    shippingDecisions: shippingEvaluation.promotionDecisions,
    productPromos: context.promotions.productPromos,
    shippingPromos: context.promotions.shippingPromos,
  });

  const items = buildPricedCartItems({
    items: effectiveItems,
    evaluatedItemsById,
    productPromos: context.promotions.productPromos,
    freeShippingItemIds,
  });

  const { orderSummary, totalQuantity } = computeOrderSummary(
    baselineEvaluation.items,
    baselineEvaluation.subtotal,
    {
      totalOriginalFee: shippingEvaluation.totalOriginalShippingFee,
      totalDiscount: shippingEvaluation.totalShippingDiscount,
    }
  );

  const shipping = toCartShipping(shippingEvaluation);

  const merchantGroups = buildMerchantCartGroups({
    items: effectiveItems,
    evaluatedItemsById,
    productPromos: context.promotions.productPromos,
    productDecisions: baselineEvaluation.promotionDecisions,
    appliedVouchers,
  });

  const shippingProgress = buildShippingVoucherProgress({
    shippingPromos: context.promotions.shippingPromos,
    shippingDecisions: shippingEvaluation.promotionDecisions,
    selectedItemCount: baselineEvaluation.items.length,
    totalOriginalShippingFee: shippingEvaluation.totalOriginalShippingFee,
    appliedShippingDiscount: shippingEvaluation.totalShippingDiscount,
  });

  return {
    id: context.cartId,
    userId,
    items,
    productCatalog,
    shipping,
    totalQuantity,
    subtotal: baselineEvaluation.subtotal,
    orderSummary,
    merchantGroups,
    appliedVouchers,
    shippingProgress,
    warnings,
    needsReconciliation,
  };
}
