import {
  calculateDiscountAmount,
  evaluatePromotionRestrictionMatch,
  generateProductVoucherLabel,
  generateShippingVoucherLabel,
  isWithinGlobalUsageLimit,
  isWithinPerUserLimit,
  type ProductPromotion,
  type PromotionDecision,
} from "@/features/promotion";
import type {
  ShippingPromotion,
  ShippingPromotionDecision,
} from "@/features/shipping";
import { formatCurrency } from "@/lib/utils";
import type {
  AppliedCartVoucherSummary,
  MerchantCartGroup,
  ShippingVoucherProgress,
} from "../../domain/types";

export type GroupableMerchantItem = {
  id: string;
  selected: boolean;
  isAvailable: boolean;
  quantity: number;
  variant: {
    id: string;
    unitPrice: number;
  };
  product: {
    categoryIds: string[];
  };
  merchant: {
    id: string;
    name: string;
    slug: string;
    logoUrl?: string | null;
    type?: string;
  };
};

function toRestrictionSubject(item: GroupableMerchantItem) {
  return {
    merchantId: item.merchant.id,
    categoryIds: item.product.categoryIds,
    variantId: item.variant.id,
    id: item.id,
  };
}

/**
 * Determines whether a product voucher remains usable for cart upsell/availability hints.
 *
 * @remarks
 * Checks `isWithinGlobalUsageLimit` and `isWithinPerUserLimit` directly alongside
 * `decision.reasons` because when zero matching items are selected (`NO_ITEM_SELECTED`),
 * the pricing engine short-circuits on `PRODUCT_RESTRICTION_MISMATCH` before running
 * quota checks—or `decision` may be absent in isolated tests. Direct quota guards ensure
 * exhausted vouchers never leak into store hints even when no items are selected.
 *
 * @param promotion - Candidate product voucher promotion.
 * @param decision - Matching engine decision for `promotion.id`, if present.
 * @returns `true` if the voucher is allowed by policy and within global and per-user quotas.
 */
function isUsableVoucherDecision(
  promotion: ProductPromotion,
  decision: PromotionDecision | undefined
): boolean {
  if (promotion.requiresPaymentMethod !== null) return false;
  if (!isWithinGlobalUsageLimit(promotion).isAllowed) return false;
  if (!isWithinPerUserLimit(promotion).isAllowed) return false;
  if (!decision) return true;
  return (
    !decision.reasons.includes("POLICY_REJECTED") &&
    !decision.reasons.includes("PER_USER_LIMIT_REACHED") &&
    !decision.reasons.includes("GLOBAL_USAGE_LIMIT_REACHED")
  );
}

/**
 * Determines whether a shipping voucher remains usable for the free-shipping progress indicator.
 *
 * @remarks
 * Mirrors {@link isUsableVoucherDecision} for shipping promotions: enforces global and
 * per-user quota checks directly so sold-out or personally exhausted shipping vouchers
 * are excluded even when `selectedItemCount === 0` (`shipments` empty).
 *
 * @param voucher - Candidate shipping voucher promotion.
 * @param decision - Matching shipping engine decision for `voucher.id`, if present.
 * @returns `true` if the shipping voucher is allowed by policy and within quotas.
 */
function isUsableShippingVoucher(
  voucher: ShippingPromotion,
  decision: ShippingPromotionDecision | undefined
): boolean {
  if (voucher.requiresPaymentMethod !== null) return false;
  if (!isWithinGlobalUsageLimit(voucher).isAllowed) return false;
  if (!isWithinPerUserLimit(voucher).isAllowed) return false;
  if (!decision) return true;
  return (
    !decision.reasons.includes("POLICY_REJECTED") &&
    !decision.reasons.includes("PER_USER_LIMIT_REACHED") &&
    !decision.reasons.includes("GLOBAL_USAGE_LIMIT_REACHED")
  );
}

/**
 * Estimates the IDR discount a product voucher would grant against a given eligible spend amount,
 * clamped so the discount never exceeds `eligibleAmount`.
 *
 * @param voucher - Product voucher whose discount formula and `maxDiscount` cap are evaluated.
 * @param eligibleAmount - Qualifying merchandise spend in IDR (`>= 0`).
 * @returns Estimated discount in IDR (`0` when `eligibleAmount <= 0`).
 */
function estimateVoucherDiscountOnAmount(
  voucher: ProductPromotion,
  eligibleAmount: number
): number {
  if (eligibleAmount <= 0) return 0;
  return Math.min(
    calculateDiscountAmount(voucher, eligibleAmount),
    eligibleAmount
  );
}

/**
 * Computes the best potential benefit headline and IDR amount across a store's candidate
 * vouchers when the buyer has not selected any qualifying items from that store yet (`NO_ITEM_SELECTED`).
 *
 * @remarks
 * Evaluates uncapped percentage vouchers against the store's unselected `availableItems`
 * subtotal so a small fixed-amount voucher (e.g., `Rp5.000`) never shadows a much larger
 * uncapped percentage voucher (e.g., `50%` on a `Rp1.000.000` item). Falls back to a
 * percentage label (`"50%"`, `maxDiscountAmount: null`) only when no positive IDR estimate exists.
 *
 * @param vouchers - Usable merchant vouchers matching at least one available item in the store.
 * @param availableItems - Available (in-stock, active-merchant) cart items belonging to the store.
 * @returns Formatted benefit `label` and numeric `maxDiscountAmount` (or `null` if purely percentage).
 */
function describeMaxVoucherBenefit(
  vouchers: readonly ProductPromotion[],
  availableItems: readonly GroupableMerchantItem[]
): {
  label: string;
  maxDiscountAmount: number | null;
} {
  let maxEstimatedAmount = 0;
  let maxUncappedPercentage = 0;

  for (const voucher of vouchers) {
    const matchingAvailableSubtotal = availableItems
      .filter(
        (item) =>
          evaluatePromotionRestrictionMatch(voucher, toRestrictionSubject(item))
            .matches
      )
      .reduce(
        (sum, item) =>
          sum + item.variant.unitPrice * Math.max(1, item.quantity),
        0
      );

    if (voucher.type === "FIXED_AMOUNT") {
      maxEstimatedAmount = Math.max(maxEstimatedAmount, voucher.value);
    } else if (voucher.maxDiscount !== null) {
      maxEstimatedAmount = Math.max(maxEstimatedAmount, voucher.maxDiscount);
    } else {
      maxUncappedPercentage = Math.max(maxUncappedPercentage, voucher.value);
      if (matchingAvailableSubtotal > 0) {
        const estimatedUncapped = estimateVoucherDiscountOnAmount(
          voucher,
          Math.max(
            matchingAvailableSubtotal,
            voucher.minPurchaseType === "AMOUNT" ? voucher.minPurchase : 0
          )
        );
        maxEstimatedAmount = Math.max(maxEstimatedAmount, estimatedUncapped);
      }
    }
  }

  if (maxEstimatedAmount > 0) {
    return {
      label: formatCurrency(maxEstimatedAmount),
      maxDiscountAmount: maxEstimatedAmount,
    };
  }

  return {
    label: `${maxUncappedPercentage}%`,
    maxDiscountAmount: null,
  };
}

/**
 * Estimates the IDR shipping discount a shipping voucher can provide against the cart's
 * quoted shipping fee.
 *
 * @remarks
 * When `totalOriginalShippingFee > 0`, delegates to `calculateDiscountPrice` and clamps
 * to `totalOriginalShippingFee` so uncapped percentage vouchers (e.g., `100%`) resolve to
 * the actual shipping fee in IDR rather than the raw percentage integer (`100`). When no
 * shipping fee is quoted yet (`totalOriginalShippingFee === 0`), returns `maxDiscount` if
 * capped, `value` if `FIXED_AMOUNT`, or `0` for uncapped percentages.
 *
 * @param voucher - Candidate shipping voucher promotion.
 * @param totalOriginalShippingFee - Total base shipping fee across quoted shipments in IDR.
 * @returns Estimated shipping saving in IDR.
 */
function estimateShippingVoucherSaving(
  voucher: ShippingPromotion,
  totalOriginalShippingFee: number
): number {
  if (totalOriginalShippingFee > 0) {
    return Math.min(
      calculateDiscountAmount(voucher, totalOriginalShippingFee),
      totalOriginalShippingFee
    );
  }

  if (voucher.maxDiscount !== null) {
    return voucher.maxDiscount;
  }

  return voucher.type === "FIXED_AMOUNT" ? voucher.value : 0;
}

/**
 * Anti-corruption projector that extracts actively applied product and shipping vouchers
 * (excluding `FLASH_SALE` markdowns) into compact {@link AppliedCartVoucherSummary} pills.
 *
 * @param params - Product and shipping engine decisions alongside their source promotion records.
 * @param params.productDecisions - Per-promotion decisions from `evaluateCartSummaryPricing`.
 * @param params.shippingDecisions - Per-promotion decisions from `evaluateCartShipping`.
 * @param params.productPromos - Candidate product promotions used to resolve voucher metadata.
 * @param params.shippingPromos - Candidate shipping promotions used to resolve voucher metadata.
 * @returns Ordered list of applied product and shipping voucher summaries with exact allocated savings.
 */
export function buildAppliedCartVouchers(params: {
  productDecisions: readonly {
    promotionId: string;
    appliedDiscountAmount: number;
  }[];
  shippingDecisions: readonly {
    promotionId: string;
    appliedDiscountAmount: number;
  }[];
  productPromos: readonly ProductPromotion[];
  shippingPromos: readonly ShippingPromotion[];
}): AppliedCartVoucherSummary[] {
  const productPromoById = new Map(
    params.productPromos.map((promo) => [promo.id, promo])
  );
  const shippingPromoById = new Map(
    params.shippingPromos.map((promo) => [promo.id, promo])
  );

  const result: AppliedCartVoucherSummary[] = [];

  for (const decision of params.productDecisions) {
    if (decision.appliedDiscountAmount <= 0) continue;
    const promo = productPromoById.get(decision.promotionId);
    if (!promo || promo.source === "FLASH_SALE") continue;

    result.push({
      id: promo.id,
      code: promo.code,
      title: generateProductVoucherLabel(promo),
      promoCategory: "PRICE_DISCOUNT",
      issuerType: promo.issuerType,
      appliedDiscountAmount: decision.appliedDiscountAmount,
    });
  }

  for (const decision of params.shippingDecisions) {
    if (decision.appliedDiscountAmount <= 0) continue;
    const promo = shippingPromoById.get(decision.promotionId);
    if (!promo) continue;

    result.push({
      id: promo.id,
      code: promo.code,
      title: generateShippingVoucherLabel(promo),
      promoCategory: "FREE_SHIPPING",
      issuerType: promo.issuerType,
      appliedDiscountAmount: decision.appliedDiscountAmount,
    });
  }

  return result;
}

/**
 * Anti-corruption projector that groups cart items by seller store and derives each store's
 * contextual seller-voucher banner (`APPLIED`, `NO_ITEM_SELECTED`, `AVAILABLE`, or `SHORTFALL`).
 *
 * @remarks
 * Relies on `productDecisions` from `evaluateCartSummaryPricing` so policy-rejected and
 * quota-exhausted vouchers are excluded:
 * - `APPLIED` is evaluated across **all** usable merchant-issued vouchers (both `AMOUNT`
 *   and `QUANTITY` thresholds) and sums savings when multiple custom stack groups apply together.
 * - `AVAILABLE` surfaces eligible but unapplied store vouchers (e.g., opted out via override).
 * - `SHORTFALL` narrows strictly to `minPurchaseType === "AMOUNT"` vouchers and reads
 *   `decision.minimumPurchaseFailure.shortfall` directly from the pricing engine.
 *
 * @param params - Health-checked items, priced item map, candidate product promos/decisions, and applied vouchers.
 * @returns Store groups in cart-item encounter order with `itemIds` and contextual `voucherHint`.
 */
export function buildMerchantCartGroups(params: {
  items: readonly GroupableMerchantItem[];
  evaluatedItemsById: ReadonlyMap<
    string,
    {
      linePrice: {
        lineOriginalPrice: number;
        lineProductDiscount: number;
        lineFinalPrice: number;
      };
    }
  >;
  productPromos: readonly ProductPromotion[];
  productDecisions: readonly PromotionDecision[];
  appliedVouchers: readonly AppliedCartVoucherSummary[];
}): MerchantCartGroup[] {
  const groupsMap = new Map<
    string,
    {
      merchant: MerchantCartGroup["merchant"];
      items: GroupableMerchantItem[];
    }
  >();

  for (const item of params.items) {
    let group = groupsMap.get(item.merchant.id);
    if (!group) {
      group = {
        merchant: {
          id: item.merchant.id,
          name: item.merchant.name,
          slug: item.merchant.slug,
          logoUrl: item.merchant.logoUrl ?? null,
          isOfficial: item.merchant.type === "OFFICIAL",
        },
        items: [],
      };
      groupsMap.set(item.merchant.id, group);
    }
    group.items.push(item);
  }

  const decisionByPromoId = new Map(
    params.productDecisions.map((decision) => [decision.promotionId, decision])
  );

  const usableMerchantVouchers = params.productPromos.filter(
    (promotion) =>
      promotion.source === "VOUCHER" &&
      promotion.issuerType === "MERCHANT" &&
      isUsableVoucherDecision(promotion, decisionByPromoId.get(promotion.id))
  );

  const appliedMerchantVoucherById = new Map(
    params.appliedVouchers
      .filter(
        (voucher) =>
          voucher.issuerType === "MERCHANT" &&
          voucher.promoCategory === "PRICE_DISCOUNT"
      )
      .map((voucher) => [voucher.id, voucher])
  );

  return Array.from(groupsMap.values()).map(
    ({ merchant, items }): MerchantCartGroup => {
      const itemIds = items.map((item) => item.id);
      const merchantIssuedVouchers = usableMerchantVouchers.filter(
        (promotion) => promotion.issuerMerchantId === merchant.id
      );

      const appliedForMerchant = merchantIssuedVouchers
        .map((voucher) => appliedMerchantVoucherById.get(voucher.id))
        .filter(
          (voucher): voucher is AppliedCartVoucherSummary =>
            voucher !== undefined
        );

      if (appliedForMerchant.length > 0) {
        const totalAppliedSaving = appliedForMerchant.reduce(
          (sum, voucher) => sum + voucher.appliedDiscountAmount,
          0
        );

        return {
          merchant,
          itemIds,
          voucherHint: {
            status: "APPLIED",
            headline: `Saved ${formatCurrency(totalAppliedSaving)} with store voucher.`,
            maxDiscountAmount: totalAppliedSaving,
          },
        };
      }

      const availableItems = items.filter((item) => item.isAvailable);

      const matchingMerchantVouchers = merchantIssuedVouchers.filter(
        (promotion) =>
          availableItems.some(
            (item) =>
              evaluatePromotionRestrictionMatch(
                promotion,
                toRestrictionSubject(item)
              ).matches
          )
      );

      if (matchingMerchantVouchers.length === 0) {
        return {
          merchant,
          itemIds,
          voucherHint: null,
        };
      }

      const selectedAvailableItems = availableItems.filter(
        (item) => item.selected
      );
      const hasSelectedEligibleItem = matchingMerchantVouchers.some((voucher) =>
        selectedAvailableItems.some(
          (item) =>
            evaluatePromotionRestrictionMatch(
              voucher,
              toRestrictionSubject(item)
            ).matches
        )
      );

      if (!hasSelectedEligibleItem) {
        const { label, maxDiscountAmount } = describeMaxVoucherBenefit(
          matchingMerchantVouchers,
          availableItems
        );

        return {
          merchant,
          itemIds,
          voucherHint: {
            status: "NO_ITEM_SELECTED",
            headline: `Select eligible store items to get up to ${label} off.`,
            maxDiscountAmount,
          },
        };
      }

      const computeEligibleSubtotal = (voucher: ProductPromotion) =>
        selectedAvailableItems
          .filter(
            (item) =>
              evaluatePromotionRestrictionMatch(
                voucher,
                toRestrictionSubject(item)
              ).matches
          )
          .reduce((sum, item) => {
            const evaluated = params.evaluatedItemsById.get(item.id);
            if (!evaluated) return sum;
            return (
              sum +
              (evaluated.linePrice.lineOriginalPrice -
                evaluated.linePrice.lineProductDiscount)
            );
          }, 0);

      const unlockedSaving = matchingMerchantVouchers.reduce((max, voucher) => {
        const decision = decisionByPromoId.get(voucher.id);
        const eligibleSubtotal = computeEligibleSubtotal(voucher);
        if (eligibleSubtotal <= 0) return max;

        const isEligible = decision
          ? decision.eligible
          : voucher.minPurchaseType === "AMOUNT" &&
            eligibleSubtotal >= voucher.minPurchase;

        if (!isEligible) return max;

        return Math.max(
          max,
          estimateVoucherDiscountOnAmount(voucher, eligibleSubtotal)
        );
      }, 0);

      if (unlockedSaving > 0) {
        return {
          merchant,
          itemIds,
          voucherHint: {
            status: "AVAILABLE",
            headline: `Store voucher up to ${formatCurrency(unlockedSaving)} off available.`,
            maxDiscountAmount: unlockedSaving,
          },
        };
      }

      const shortfallCandidates = matchingMerchantVouchers
        .filter((voucher) => voucher.minPurchaseType === "AMOUNT")
        .map((voucher) => {
          const decision = decisionByPromoId.get(voucher.id);
          const eligibleSubtotal = computeEligibleSubtotal(voucher);

          const shortfall =
            decision?.minimumPurchaseFailure?.type === "AMOUNT"
              ? decision.minimumPurchaseFailure.shortfall
              : Math.max(0, voucher.minPurchase - eligibleSubtotal);

          const potentialBase = Math.max(
            eligibleSubtotal + shortfall,
            voucher.minPurchase
          );
          const potentialSaving = estimateVoucherDiscountOnAmount(
            voucher,
            potentialBase
          );

          return {
            voucher,
            eligibleSubtotal,
            shortfall,
            potentialSaving,
          };
        })
        .filter(
          (entry) =>
            entry.eligibleSubtotal > 0 &&
            entry.shortfall > 0 &&
            entry.potentialSaving > 0
        )
        .sort((a, b) => a.shortfall - b.shortfall);

      const closest = shortfallCandidates[0];

      if (!closest) {
        return {
          merchant,
          itemIds,
          voucherHint: null,
        };
      }

      return {
        merchant,
        itemIds,
        voucherHint: {
          status: "SHORTFALL",
          headline: `Add ${formatCurrency(closest.shortfall)} more from this store to get ${formatCurrency(closest.potentialSaving)} off.`,
          shortfallAmount: closest.shortfall,
          maxDiscountAmount: closest.potentialSaving,
        },
      };
    }
  );
}

/**
 * Anti-corruption projector that derives the Cart's {@link ShippingVoucherProgress} bar state
 * from authoritative `evaluateCartShipping` decisions and quoted shipping fees.
 *
 * @remarks
 * - Checks `appliedShippingDiscount > 0` first so active promo-code or auto shipping vouchers
 *   always report `"UNLOCKED"`.
 * - Excludes policy-rejected, per-user-exhausted, and globally sold-out vouchers.
 * - Reads target-scoped `decision.minimumPurchaseFailure.shortfall` directly from engine
 *   decisions (restricted to `type === "AMOUNT"`), avoiding unscoped cross-merchant spend sums
 *   or comparing `QUANTITY` thresholds against IDR amounts.
 *
 * @param params - Candidate shipping promotions, engine decisions, selection count, and shipping totals.
 * @param params.shippingPromos - Candidate `FREE_SHIPPING` promotions loaded for the cart.
 * @param params.shippingDecisions - Per-promotion decisions emitted by `evaluateCartShipping`.
 * @param params.selectedItemCount - Number of health-checked selected items in the cart.
 * @param params.totalOriginalShippingFee - Sum of base shipping fees across shipments in IDR.
 * @param params.appliedShippingDiscount - Total shipping discount applied in IDR.
 * @returns Discriminated {@link ShippingVoucherProgress} state for UI rendering.
 */
export function buildShippingVoucherProgress(params: {
  shippingPromos: readonly ShippingPromotion[];
  shippingDecisions: readonly ShippingPromotionDecision[];
  selectedItemCount: number;
  totalOriginalShippingFee: number;
  appliedShippingDiscount: number;
}): ShippingVoucherProgress {
  const decisionByPromoId = new Map(
    params.shippingDecisions.map((decision) => [decision.promotionId, decision])
  );

  const usableShippingVouchers = params.shippingPromos.filter(
    (promotion) =>
      promotion.source === "VOUCHER" &&
      isUsableShippingVoucher(promotion, decisionByPromoId.get(promotion.id))
  );

  const maxPotentialSaving = usableShippingVouchers.reduce(
    (max, voucher) =>
      Math.max(
        max,
        estimateShippingVoucherSaving(voucher, params.totalOriginalShippingFee)
      ),
    0
  );

  if (params.appliedShippingDiscount > 0) {
    return {
      state: "UNLOCKED",
      appliedSaving: params.appliedShippingDiscount,
      isMaxUnlocked: params.appliedShippingDiscount >= maxPotentialSaving,
    };
  }

  if (usableShippingVouchers.length === 0) {
    return { state: "NONE_AVAILABLE" };
  }

  if (params.selectedItemCount === 0) {
    const unselectedPotentialSaving = usableShippingVouchers.reduce(
      (max, voucher) =>
        Math.max(max, estimateShippingVoucherSaving(voucher, 0)),
      0
    );

    return {
      state: "NO_ITEM_SELECTED",
      potentialSaving: unselectedPotentialSaving,
    };
  }

  const shortfallCandidates = usableShippingVouchers
    .map((voucher) => {
      const decision = decisionByPromoId.get(voucher.id);
      if (
        !decision ||
        !decision.reasons.includes("MIN_PURCHASE_NOT_MET") ||
        decision.minimumPurchaseFailure?.type !== "AMOUNT" ||
        decision.minimumPurchaseFailure.shortfall <= 0
      ) {
        return null;
      }

      return {
        voucher,
        shortfall: decision.minimumPurchaseFailure.shortfall,
        potentialSaving: estimateShippingVoucherSaving(
          voucher,
          params.totalOriginalShippingFee
        ),
      };
    })
    .filter(
      (
        entry
      ): entry is {
        voucher: ShippingPromotion;
        shortfall: number;
        potentialSaving: number;
      } => entry !== null
    )
    .sort((a, b) => a.shortfall - b.shortfall);

  const nextTier = shortfallCandidates[0];

  if (nextTier) {
    return {
      state: "SHORTFALL",
      minSpend: nextTier.voucher.minPurchase,
      shortfall: nextTier.shortfall,
      potentialSaving: nextTier.potentialSaving,
    };
  }

  return { state: "NONE_AVAILABLE" };
}
