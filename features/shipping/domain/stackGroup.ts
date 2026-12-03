import { deriveStackGroup, type PromotionTier } from "@/features/promotion";

/**
 * Namespace prefix applied to shipping stack group IDs so product and shipping
 * voucher overrides can coexist in a single map without key collisions
 * (e.g., `DEFAULT:PLATFORM` vs. `SHIPPING:DEFAULT:PLATFORM`).
 */
export const SHIPPING_STACK_GROUP_PREFIX = "SHIPPING:";

/**
 * Derives the namespaced stack group ID for a shipping promotion.
 *
 * @param promotion - Promotion containing an optional custom `stackGroupId`.
 * @param tier - Derived promotion tier used as fallback when `stackGroupId` is `null`.
 * @returns Prefixed shipping stack group identifier (e.g., `"SHIPPING:DEFAULT:PLATFORM"`).
 */
export function deriveShippingStackGroup(
  promotion: { stackGroupId: string | null },
  tier: PromotionTier
) {
  return `${SHIPPING_STACK_GROUP_PREFIX}${deriveStackGroup(promotion, tier)}`;
}

/**
 * Checks whether a stack group identifier belongs to the shipping namespace.
 *
 * @param stackGroupId - Stack group key from an overrides map or promotion decision.
 * @returns `true` if `stackGroupId` starts with {@link SHIPPING_STACK_GROUP_PREFIX}.
 */
export function isShippingStackGroup(stackGroupId: string) {
  return stackGroupId.startsWith(SHIPPING_STACK_GROUP_PREFIX);
}

/**
 * Partitions a combined voucher overrides map into separate product and shipping override maps.
 *
 * @remarks
 * Each promotion engine validates unknown stack groups against its own active pool, so
 * `SHIPPING:` keys must be separated before invoking the product pricing engine.
 *
 * @param overrides - Combined map of `stackGroupId` to selected `promotionId` (or `null` for opt-out).
 * @returns Object containing null-prototype `product` and `shipping` override records.
 */
export function splitPromotionOverrides(
  overrides: Record<string, string | null>
) {
  const product: Record<string, string | null> = Object.create(null);
  const shipping: Record<string, string | null> = Object.create(null);

  for (const [stackGroupId, promotionId] of Object.entries(overrides)) {
    (isShippingStackGroup(stackGroupId) ? shipping : product)[stackGroupId] =
      promotionId;
  }

  return { product, shipping };
}
