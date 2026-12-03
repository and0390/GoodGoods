import type { PromotionPricingItem } from "@/features/promotion";
import {
  ShippingInvariantError,
  type ShippingItem,
} from "@/features/shipping";

/**
 * Flattened cart line representation consumed by `evaluateCartSummaryPricing`,
 * extended with the cart-level selection flag (`selected`).
 */
export type CartPricingItem = PromotionPricingItem & {
  selected: boolean;
};

/**
 * Minimal ISP input contract for product promotion pricing.
 *
 * @remarks
 * Structurally satisfied by both `CartCoreItem` (lean voucher drawer) and
 * `CartItemData` (full cart view) after repository normalization.
 */
export type PricingMappableCartItem = {
  id: string;
  quantity: number;
  selected: boolean;
  variant: {
    id: string;
    unitPrice: number;
  };
  product: {
    categoryIds: string[];
  };
  merchant: {
    id: string;
  };
};

/**
 * Minimal ISP input contract for shipping evaluation.
 *
 * @remarks
 * Structurally satisfied by both `CartCoreItem` and `CartItemData` without
 * requiring an intermediate `ShippingItemData` projection array.
 */
export type ShippingMappableCartItem = {
  id: string;
  quantity: number;
  variant: {
    id: string;
    weight: number;
  };
  product: {
    categoryIds: string[];
  };
  merchant: {
    id: string;
  };
};

/**
 * Minimal priced line output emitted by `evaluateCartSummaryPricing` and joined
 * with {@link ShippingMappableCartItem} metadata to build shipping inputs.
 */
export type PricedCartLine = {
  id: string;
  quantity: number;
  linePrice: {
    lineOriginalPrice: number;
    lineProductDiscount: number;
    lineFinalPrice: number;
  };
};

/**
 * Anti-corruption mapper that translates normalized, health-checked Cart domain items
 * into {@link CartPricingItem} inputs for `evaluateCartSummaryPricing`.
 *
 * @param items - Normalized Cart items satisfying {@link PricingMappableCartItem}.
 * @returns Flat pricing items ready for product flash-sale and voucher evaluation.
 */
export function toPromotionPricingItems(
  items: readonly PricingMappableCartItem[]
): CartPricingItem[] {
  return items.map((item) => ({
    id: item.id,
    variantId: item.variant.id,
    merchantId: item.merchant.id,
    categoryIds: item.product.categoryIds,
    quantity: item.quantity,
    selected: item.selected,
    unitPrice: item.variant.unitPrice,
  }));
}

/**
 * Anti-corruption mapper that joins normalized Cart domain items with selected
 * priced lines from `evaluateCartSummaryPricing` to construct {@link ShippingItem}
 * inputs for `evaluateCartShipping`.
 *
 * @remarks
 * Supplies both `lineSubtotalAfterFlashSale` and `lineFinalPrice` from the product
 * pricing engine so the shipping domain never recomputes product prices and evaluates
 * free-shipping minimum spend consistently.
 *
 * @param items - Normalized Cart items satisfying {@link ShippingMappableCartItem}.
 * @param pricedLines - Selected cart lines already evaluated by `evaluateCartSummaryPricing`.
 * @returns Domain-ready shipping items with unit weights in grams and post-discount line totals in IDR.
 * @throws {@link ShippingInvariantError} With code `"UNMATCHED_PRICED_CART_LINE"` if any priced line ID has no matching record in `items`.
 */
export function toShippingItems(
  items: readonly ShippingMappableCartItem[],
  pricedLines: readonly PricedCartLine[]
): ShippingItem[] {
  const itemById = new Map(items.map((item) => [item.id, item]));

  return pricedLines.map((line) => {
    const item = itemById.get(line.id);

    if (!item) {
      throw new ShippingInvariantError(
        "UNMATCHED_PRICED_CART_LINE",
        `Priced cart line ${line.id} has no matching cart item`,
        { lineId: line.id }
      );
    }

    return {
      id: item.id,
      variantId: item.variant.id,
      merchantId: item.merchant.id,
      categoryIds: item.product.categoryIds,
      quantity: item.quantity,
      unitWeightGrams: item.variant.weight,
      lineSubtotalAfterFlashSale:
        line.linePrice.lineOriginalPrice - line.linePrice.lineProductDiscount,
      lineFinalPrice: line.linePrice.lineFinalPrice,
    };
  });
}
