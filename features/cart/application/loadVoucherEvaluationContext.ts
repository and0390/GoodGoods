import "server-only";
import type { ProductPromotion } from "@/features/promotion";
import { findActiveProductPromotions } from "@/features/promotion/server";
import type { ShippingOrigin, ShippingPromotion } from "@/features/shipping";
import {
  findActiveShippingPromotions,
  findMerchantOriginsByMerchantIds,
} from "@/features/shipping/server";
import { evaluateCartItemsHealth } from "../domain/evaluateCartItemsHealth";
import type { CartCoreItem } from "../domain/types";
import { findCartPricingSnapshotByUserId } from "../infrastructure/findCartPricingSnapshotByUserId";
import { normalizeSnapshotCartItems } from "./mappers/normalizeCartItems";

/**
 * Lean, cache-ready cart evaluation context consumed by `getAvailableVouchers`.
 *
 * @remarks
 * Stores a single normalized `items: CartCoreItem[]` array rather than duplicating
 * item metadata across separate pricing and shipping arrays.
 */
export type VoucherEvaluationContext = {
  cartId: string;
  items: CartCoreItem[];
  productPromotions: ProductPromotion[];
  shippingPromotions: ShippingPromotion[];
  merchantOrigins: Map<string, ShippingOrigin>;
};

/**
 * Server-only context loader for `getAvailableVouchers` that reads a lean cart snapshot,
 * normalizes rows once into {@link CartCoreItem}, runs `evaluateCartItemsHealth` in memory,
 * and fetches candidate product promotions, shipping promotions, and merchant origins in
 * a single parallel `Promise.all`.
 *
 * @remarks
 * Normalizing snapshot rows upfront via `normalizeSnapshotCartItems` flattens `CategoryTree`
 * once per item and lets `evaluateCartItemsHealth` run directly without ad-hoc shims.
 * Also serves as the isolated read/populate seam for short-TTL Redis evaluation-context caching.
 *
 * @param userId - Authenticated buyer ID.
 * @param now - Reference timestamp for merchant pause evaluation (defaults to `new Date()`).
 * @returns Loaded {@link VoucherEvaluationContext}, or `null` when the buyer has no cart record.
 */
export async function loadVoucherEvaluationContext(
  userId: string,
  now: Date = new Date()
): Promise<VoucherEvaluationContext | null> {
  const cart = await findCartPricingSnapshotByUserId(userId);
  if (!cart) return null;

  if (cart.items.length === 0) {
    return {
      cartId: cart.id,
      items: [],
      productPromotions: [],
      shippingPromotions: [],
      merchantOrigins: new Map<string, ShippingOrigin>(),
    };
  }

  const normalizedItems = normalizeSnapshotCartItems(cart.items);
  const { effectiveItems } = evaluateCartItemsHealth(normalizedItems, now);

  const selectedItems = effectiveItems.filter((item) => item.selected);
  if (selectedItems.length === 0) {
    return {
      cartId: cart.id,
      items: [],
      productPromotions: [],
      shippingPromotions: [],
      merchantOrigins: new Map<string, ShippingOrigin>(),
    };
  }

  const merchantIds = [
    ...new Set(selectedItems.map((item) => item.merchant.id)),
  ];
  const categoryIds = [
    ...new Set(selectedItems.flatMap((item) => item.product.categoryIds)),
  ];
  const variantIds = [...new Set(selectedItems.map((item) => item.variant.id))];

  const [productPromotions, shippingPromotions, merchantOrigins] =
    await Promise.all([
      findActiveProductPromotions(variantIds, categoryIds, merchantIds, userId),
      findActiveShippingPromotions({
        userId,
        merchantIds,
        categoryIds,
        variantIds,
      }),
      findMerchantOriginsByMerchantIds(merchantIds),
    ]);

  return {
    cartId: cart.id,
    items: effectiveItems,
    productPromotions,
    shippingPromotions,
    merchantOrigins,
  };
}
