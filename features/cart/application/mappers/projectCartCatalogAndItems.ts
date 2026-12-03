import {
  type CategoryTree,
  filterCategoryHierarchyIds,
} from "@/features/home/utils/categoryHierarchy";
import {
  type AppliedProductPromotionDetail,
  buildPriceBreakdown,
  evaluateItemEstimate,
  type ProductPromotion,
} from "@/features/promotion";
import type { ShippingEvaluation } from "@/features/shipping";
import type {
  CartItem,
  CartItemAvailability,
  CartItemData,
  CartShipping,
  CatalogEntry,
  Option,
  Price,
} from "../../domain/types";

type CatalogSourceProduct = {
  id: string;
  name: string;
  merchantId: string;
  category: CategoryTree;
  options: Option[];
  variants: {
    id: string;
    sku: string;
    price: number;
    stock: number;
    optionValues: { optionValueId: string }[];
  }[];
};

type EvaluatedLineLookupItem = {
  id: string;
  price: Price;
  hasPromotion: boolean;
  appliedFlashSale: AppliedProductPromotionDetail | null;
  appliedVouchers: AppliedProductPromotionDetail[];
  linePrice: {
    lineOriginalPrice: number;
    lineFinalPrice: number;
  };
};

/**
 * Projects distinct cart products and their sibling variants into the `productCatalog`
 * dictionary consumed by the Cart UI's inline variant-switching popover.
 *
 * @remarks
 * Prices each sibling variant using `evaluateItemEstimate` (`quantity: 1`, unrestricted
 * global vouchers excluded) so buyers preview accurate standalone variant prices before switching.
 *
 * @param uniqueProducts - Distinct products referenced by items in the cart.
 * @param productPromos - Candidate active `PRICE_DISCOUNT` promotions.
 * @returns Map of `productId` to its {@link CatalogEntry} options and priced sibling variants.
 */
export function buildProductCatalog(
  uniqueProducts: Iterable<CatalogSourceProduct>,
  productPromos: ProductPromotion[]
): Record<string, CatalogEntry> {
  const productCatalog: Record<string, CatalogEntry> = {};

  for (const product of uniqueProducts) {
    const categoryIds = filterCategoryHierarchyIds(product.category);

    productCatalog[product.id] = {
      productId: product.id,
      productName: product.name,
      options: product.options,
      variantOptions: product.variants.map((variant) => {
        const { item } = evaluateItemEstimate({
          item: {
            id: variant.id,
            categoryIds,
            merchantId: product.merchantId,
            unitPrice: variant.price,
            variantId: variant.id,
          },
          promotions: productPromos,
        });

        return {
          price: item.price,
          id: variant.id,
          sku: variant.sku,
          stock: variant.stock,
          optionValueIds: variant.optionValues.map(
            (optionValue) => optionValue.optionValueId
          ),
        };
      }),
    };
  }

  return productCatalog;
}

/**
 * Projects health-checked cart items into client-ready {@link CartItem} view models
 * with contextual or standalone promotional pricing and free-shipping indicators.
 *
 * @remarks
 * - **Selected items (`evaluatedItemsById.has(item.id)`):** Uses the contextual price and
 *   allocated vouchers from `evaluateCartSummaryPricing`, reflecting cart-wide cascading
 *   vouchers and user `promotionOverrides`.
 * - **Unselected / unavailable items:** Falls back to `evaluateItemEstimate` at
 *   `quantity: Math.max(1, item.quantity)` so `promotionBreakdown` remains scaled to the
 *   item's actual cart quantity without leaking cart-level voucher allocations.
 *
 * @param params - Health-checked items, priced selected-item lookup, candidate promotions, and free-shipping item IDs.
 * @param params.items - Cart items annotated with `availability` by `evaluateCartItemsHealth`.
 * @param params.evaluatedItemsById - Lookup of contextual pricing results keyed by cart item ID.
 * @param params.productPromos - Candidate active `PRICE_DISCOUNT` promotions for unselected item estimates.
 * @param params.freeShippingItemIds - Set of cart item IDs belonging to shipments with 100% shipping fee coverage.
 * @returns Ordered list of priced {@link CartItem} DTOs.
 */
export function buildPricedCartItems(params: {
  items: readonly (CartItemData & { availability: CartItemAvailability })[];
  evaluatedItemsById: ReadonlyMap<string, EvaluatedLineLookupItem>;
  productPromos: ProductPromotion[];
  freeShippingItemIds: ReadonlySet<string>;
}): CartItem[] {
  return params.items.map((item): CartItem => {
    const evaluatedItem =
      params.evaluatedItemsById.get(item.id) ??
      evaluateItemEstimate({
        item: {
          id: item.id,
          categoryIds: item.product.categoryIds,
          merchantId: item.merchant.id,
          unitPrice: item.variant.unitPrice,
          variantId: item.variant.id,
        },
        quantity: Math.max(1, item.quantity),
        promotions: params.productPromos,
      }).item;

    const promotionBreakdown = buildPriceBreakdown({
      appliedFlashSale: evaluatedItem.appliedFlashSale,
      appliedVouchers: evaluatedItem.appliedVouchers,
      lineFinalPrice: evaluatedItem.linePrice.lineFinalPrice,
      lineOriginalPrice: evaluatedItem.linePrice.lineOriginalPrice,
    });

    return {
      selected: item.selected,
      id: item.id,
      availability: item.availability,
      isFavoritedByUser: item.product.isFavoritedByUser,
      slug: item.product.slug,
      productId: item.product.id,
      name: item.product.name,
      quantity: item.quantity,
      selectedVariant: {
        imageUrl: item.product.imageUrls[0],
        id: item.variant.id,
        price: evaluatedItem.price,
        promotionBreakdown,
        stock: item.variant.stock,
        hasFreeShipping: params.freeShippingItemIds.has(item.id),
        hasPromotion: evaluatedItem.hasPromotion,
        sku: item.variant.sku,
        weight: item.variant.weight,
      },
    };
  });
}

/**
 * Projects a domain {@link ShippingEvaluation} result into the {@link CartShipping} DTO.
 *
 * @param shippingEvaluation - Quoted and discount-allocated shipping evaluation result.
 * @returns Cart shipping view model with estimation flag and per-merchant shipment breakdowns.
 */
export function toCartShipping(
  shippingEvaluation: Pick<ShippingEvaluation, "destination" | "shipments">
): CartShipping {
  return {
    isEstimated: shippingEvaluation.destination.isEstimated,
    shipments: shippingEvaluation.shipments.map((shipment) => ({
      id: shipment.shipmentId,
      merchantId: shipment.merchantId,
      chargeableWeightKg: shipment.chargeableWeightKg,
      originalShippingFee: shipment.shippingFee.originalShippingFee,
      shippingDiscount: shipment.shippingFee.shippingDiscount,
      finalShippingFee: shipment.shippingFee.finalShippingFee,
      itemIds: shipment.itemIds,
      appliedPromotions: shipment.appliedPromotions.map((appliedPromotion) => ({
        id: appliedPromotion.id,
        name: appliedPromotion.name,
        discountAmount: appliedPromotion.discountAmount,
      })),
    })),
  };
}
