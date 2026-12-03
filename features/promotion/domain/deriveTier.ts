import type {
  DiscountCategory,
  DiscountSource,
  IssuerType,
  PromotionTier,
} from "./types";

/**
 * Derives the sequential evaluation tier of a promotion from its funding issuer.
 *
 * @remarks
 * Evaluation proceeds in tier priority order (`MERCHANT -> PARTNER -> PLATFORM`).
 * `issuerType` controls tier ordering only and never narrows target product eligibility.
 *
 * @param promo - Promotion metadata including `issuerType`.
 * @returns The corresponding {@link PromotionTier}.
 */
export default function deriveTier(promo: {
  source: DiscountSource;
  promoCategory: DiscountCategory;
  requiresPaymentMethod: string | null;
  issuerType: IssuerType;
}): PromotionTier {
  if (promo.issuerType === "PARTNER") return "PARTNER";
  if (promo.issuerType === "MERCHANT") return "MERCHANT";
  return "PLATFORM";
}
