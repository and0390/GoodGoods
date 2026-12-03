import type { PromotionTier } from "./types";

/**
 * Derives the effective stack group identifier for a promotion.
 *
 * @remarks
 * A custom non-null `stackGroupId` is a global cross-tier group identity and replaces the
 * tier-based default (`"DEFAULT:<tier>"`).
 *
 * @param promo - Promotion containing an optional custom `stackGroupId`.
 * @param tier - Derived promotion tier used when `stackGroupId` is `null`.
 * @returns The custom `stackGroupId` if present, otherwise `"DEFAULT:<tier>"`.
 */
export default function deriveStackGroup(
  promo: {
    stackGroupId: string | null;
  },
  tier: PromotionTier
) {
  if (promo.stackGroupId) return promo.stackGroupId;
  return `DEFAULT:${tier}`;
}
