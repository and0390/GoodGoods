import type {
  DiscountSource,
  DiscountType,
  IssuerType,
  ProductPromotion,
  PromotionPricingItem,
  PromotionTier,
} from "./types";
import type { StrictOmit } from "@/types/strictOmit";
import allocateDiscountProportionally from "./allocateDiscountProportionally";
import { calculateDiscountAmount, getBestPromotion } from "./calculateDiscount";
import {
  createBasePromotionDecision,
  type InvalidOverrideBehavior,
  type OverrideDiagnostic,
  type PromotionDecision,
  type PromotionDecisionReason,
  type PromotionRestrictionFailure,
  type UsageLimitFailure,
} from "./decision";
import deriveStackGroup from "./deriveStackGroup";
import deriveTier from "./deriveTier";
import discountAmountToPercentage from "./discountAmountToPercentage";
import { PricingBusinessError, PricingInputError } from "./errors";
import {
  evaluatePromotionPolicy,
  type CommonPromotionPolicy,
} from "./evaluatePromotionPolicy";
import {
  evaluatePromotionRestrictionMatch,
  matchesPromotionRestrictions,
} from "./evaluateRestrictionMatch";
import {
  isWithinPerUserLimit,
  isWithinGlobalUsageLimit,
} from "./isWithinUsageLimit";
import {
  evaluateMinimumPurchase,
  meetsMinimumSpend,
} from "./meetsMinimumPurchase";
import {
  buildCrossTierGroupPlans,
  indexGlobalStackGroups,
  resolveStackGroupWinner,
  validateOverridesGlobally,
} from "./resolveStackGroupWinner";

export type {
  PromotionDecision,
  PromotionDecisionReason,
  PromotionPricingItem,
  PromotionRestrictionFailure,
  UsageLimitFailure,
};

type PromotionPricingItemWithLineTotal = PromotionPricingItem & {
  remainingLineTotal: number;
};

type EvaluatedPromotionPricingItem = PromotionPricingItem & {
  flashSaleWinner: ProductPromotion | null;
  lineTotalAfterFlashSale: number;
  unitPriceAfterFlashSale: number;
  remainingLineTotal: number;
};

type AppliedPromotionAllocation = {
  itemId: string;
  promotion: ProductPromotion;
  tier: PromotionTier;
  requestedDiscountAmount: number;
  appliedDiscountAmount: number;
  lineTotalBeforeStage: number;
  lineTotalAfterThisAllocation: number;
};

type AppliedPromotionDetail = {
  id: string;
  source: DiscountSource;
  issuerType: IssuerType;
  tier: PromotionTier | null;
  discountAmount: number;
  discountPercent: number;
};

type PromotionPolicy = CommonPromotionPolicy & {
  allowUnrestrictedPromotions: boolean;
  invalidOverrideBehavior: InvalidOverrideBehavior;
};

type EvaluatedCandidate<V extends PromotionPricingItemWithLineTotal> = {
  promotion: ProductPromotion;
  scopeSubtotal: number;
  scopeQuantity: number;
  matchingItems: V[];
};

export type DynamicWinner<V extends PromotionPricingItemWithLineTotal> =
  EvaluatedCandidate<V> & {
    tier: PromotionTier;
    scopeDiscountAmount: number;
  };

function clonePromotionDecisions(
  decisions: ReadonlyMap<string, PromotionDecision>
): Map<string, PromotionDecision> {
  return new Map(
    [...decisions.entries()].map(([id, decision]) => [
      id,
      {
        ...decision,
        reasons: [...decision.reasons],
        restrictionFailures: decision.restrictionFailures
          ? [...decision.restrictionFailures]
          : undefined,
        minimumPurchaseFailure: decision.minimumPurchaseFailure
          ? { ...decision.minimumPurchaseFailure }
          : undefined,
        usageLimitFailure: decision.usageLimitFailure
          ? { ...decision.usageLimitFailure }
          : undefined,
      },
    ])
  );
}

function applyFlashSales(
  items: PromotionPricingItem[],
  promotions: ProductPromotion[]
) {
  const flashSalePromotions = promotions.filter(
    (promotion) => promotion.source === "FLASH_SALE"
  );

  return items.map((item) => {
    const eligibleFlashSales = flashSalePromotions.filter(
      (promotion) =>
        matchesPromotionRestrictions(promotion, item) &&
        meetsMinimumSpend(promotion, item.unitPrice)
    );

    const flashSaleWinner = getBestPromotion(
      eligibleFlashSales,
      item.unitPrice
    );

    const unitPriceAfterFlashSale =
      flashSaleWinner?.finalPrice ?? item.unitPrice;

    const lineTotalAfterFlashSale = unitPriceAfterFlashSale * item.quantity;

    return {
      ...item,
      flashSaleWinner,
      lineTotalAfterFlashSale,
      unitPriceAfterFlashSale,
      remainingLineTotal: unitPriceAfterFlashSale * item.quantity,
    };
  });
}

function buildPerItemPrices(
  items: EvaluatedPromotionPricingItem[],
  appliedAllocationsByItemId: Map<string, AppliedPromotionAllocation[]>
) {
  return items.map((item) => {
    const allocations = appliedAllocationsByItemId.get(item.id) ?? [];
    const appliedVouchers = allocations
      .filter((allocation) => allocation.appliedDiscountAmount > 0)
      .map(
        (allocation): AppliedPromotionDetail => ({
          id: allocation.promotion.id,
          source: allocation.promotion.source,
          tier: allocation.tier,
          issuerType: allocation.promotion.issuerType,
          discountAmount: allocation.appliedDiscountAmount,
          discountPercent: discountAmountToPercentage(
            allocation.lineTotalAfterThisAllocation,
            allocation.lineTotalBeforeStage
          ),
        })
      );

    const lineOriginalPrice = item.unitPrice * item.quantity;
    const lineTotalAfterFlashSale = item.lineTotalAfterFlashSale;
    const lineFinalPrice = item.remainingLineTotal;
    const lineProductDiscount = lineOriginalPrice - lineTotalAfterFlashSale;
    const lineVoucherDiscount = lineTotalAfterFlashSale - lineFinalPrice;
    const unitFinalPrice = Math.round(lineFinalPrice / item.quantity);

    const totalDiscountPercent =
      lineFinalPrice < lineOriginalPrice
        ? discountAmountToPercentage(lineFinalPrice, lineOriginalPrice)
        : 0;

    const flashSaleDiscountAmount = Math.max(
      0,
      lineOriginalPrice - lineTotalAfterFlashSale
    );

    const appliedFlashSale: AppliedPromotionDetail | null =
      item.flashSaleWinner && flashSaleDiscountAmount > 0
        ? {
            id: item.flashSaleWinner.id,
            source: item.flashSaleWinner.source,
            issuerType: item.flashSaleWinner.issuerType,
            tier: null,
            discountAmount: flashSaleDiscountAmount,
            discountPercent: discountAmountToPercentage(
              lineTotalAfterFlashSale,
              lineOriginalPrice
            ),
          }
        : null;

    return {
      id: item.id,
      linePrice: {
        lineOriginalPrice,
        lineFinalPrice,
        lineProductDiscount,
        lineVoucherDiscount,
      },
      price: {
        originalPrice: item.unitPrice,
        finalPrice: unitFinalPrice,
        totalDiscountPercent,
      },
      appliedFlashSale,
      appliedVouchers,
      hasPromotion: lineProductDiscount > 0 || lineVoucherDiscount > 0,
      hasVoucher: lineVoucherDiscount > 0,
      quantity: item.quantity,
    };
  });
}

function validateTierOrder(tierOrder: readonly PromotionTier[]) {
  const seen = new Set<PromotionTier>();

  for (const tier of tierOrder) {
    if (seen.has(tier)) {
      throw new PricingInputError(
        "DUPLICATE_TIER",
        `Duplicate promotion tier: ${tier}`
      );
    }

    seen.add(tier);
  }
}

function filterPromotionsByPolicy(
  promotions: ProductPromotion[],
  policy: PromotionPolicy
): {
  allowedPromotions: ProductPromotion[];
  decisionsByPromotionId: Map<string, PromotionDecision>;
} {
  const allowedPromotions: ProductPromotion[] = [];
  const decisionsByPromotionId = new Map<string, PromotionDecision>();

  for (const promotion of promotions) {
    const tier = deriveTier(promotion);
    const stackGroupId = deriveStackGroup(promotion, tier);

    const decision: PromotionDecision =
      createBasePromotionDecision<PromotionDecisionReason>({
        promotionId: promotion.id,
        tier,
        stackGroupId,
      });

    const policyResult = evaluatePromotionPolicy(promotion, policy);

    if (!policyResult.isAllowed) {
      decision.reasons.push("POLICY_REJECTED", policyResult.reason);
      decisionsByPromotionId.set(promotion.id, decision);
      continue;
    }

    allowedPromotions.push(promotion);
    decisionsByPromotionId.set(promotion.id, decision);
  }

  return { allowedPromotions, decisionsByPromotionId };
}

/**
 * Evaluates product promotions (flash sales followed by tiered vouchers) across cart or checkout items.
 *
 * @remarks
 * Pure and read-only: never mutates database state or consumes promotion quotas.
 * Applies `FLASH_SALE` promotions first per item, then cascades `VOUCHER` promotions
 * across `tierOrder` (`MERCHANT -> PARTNER -> PLATFORM`) respecting global cross-tier
 * custom stack groups and proportional Largest Remainder allocation.
 *
 * @param params - Items, candidate promotions, tier ordering, overrides, and policy options.
 * @param params.items - Selected pricing items with positive integer quantities and unit prices in IDR.
 * @param params.promotions - Candidate active `PRICE_DISCOUNT` promotions (`FLASH_SALE` and `VOUCHER`).
 * @param params.tierOrder - Unique ordered promotion tiers determining sequential cascading priority.
 * @param params.overrides - Product stack-group overrides (non-`SHIPPING:` keys).
 * @param params.policy - Policy controlling unrestricted promotions, payment methods, and invalid override behavior.
 * @returns Per-item price breakdowns, final cart subtotal in IDR, winning promotions, per-promotion decisions, and override diagnostics.
 * @throws {@link PricingInputError} When item IDs, variant IDs, quantities, unit prices, or `tierOrder` fail validation.
 * @throws {@link PricingBusinessError} With code `"PROMOTION_UNAVAILABLE"` when an override is invalid and `policy.invalidOverrideBehavior` is `"THROW"`.
 * @throws {@link DomainInvariantError} When internal proportional allocation invariants are breached.
 *
 * @example
 * ```ts
 * const result = evaluatePromotionPricing({
 *   items: [{ id: "line-1", variantId: "v1", merchantId: "m1", categoryIds: ["cat-1"], quantity: 2, unitPrice: 50_000 }],
 *   promotions: activePricePromotions,
 *   tierOrder: ["MERCHANT", "PARTNER", "PLATFORM"],
 *   overrides: {},
 *   policy: { allowUnrestrictedPromotions: true, invalidOverrideBehavior: "DIAGNOSTIC" },
 * });
 * ```
 */
export function evaluatePromotionPricing({
  items,
  overrides,
  policy,
  promotions,
  tierOrder,
}: {
  items: PromotionPricingItem[];
  promotions: ProductPromotion[];
  tierOrder: readonly PromotionTier[];
  overrides: Record<string, string | null>;
  policy: PromotionPolicy;
}) {
  validatePricingItems(items);
  validateTierOrder(tierOrder);

  const { allowedPromotions, decisionsByPromotionId } =
    filterPromotionsByPolicy(promotions, policy);

  const voucherPromotions = allowedPromotions.filter(
    (promotion) => promotion.source === "VOUCHER"
  );

  const afterFlashSaleItems = applyFlashSales(items, allowedPromotions);

  const knownPromotionIds = new Set(
    allowedPromotions.map((voucher) => voucher.id)
  );

  const cascadingResult = evaluateDynamicTierCascading({
    vouchers: voucherPromotions,
    decisionsByPromotionId,
    tierOrder,
    initialItems: afterFlashSaleItems,
    invalidOverrideBehavior: policy.invalidOverrideBehavior,
    knownPromotionIds,
    overrides,
  });

  const perItemResult = buildPerItemPrices(
    cascadingResult.finalItems,
    cascadingResult.appliedAllocationsByItemId
  );

  const flashSaleWinners = afterFlashSaleItems
    .map((item) => item.flashSaleWinner)
    .filter((item) => !!item);

  return {
    items: perItemResult,
    subtotal: cascadingResult.finalSubtotal,
    totalDiscount: cascadingResult.totalAppliedDiscount,
    voucherWinners: cascadingResult.winners,
    promotionDecisions: [...cascadingResult.decisionsByPromotionId.values()],
    overrideDiagnostics: cascadingResult.overrideDiagnostics,
    flashSaleWinners,
  };
}

function runProductTierPass<T extends PromotionPricingItemWithLineTotal>({
  vouchers,
  decisionsByPromotionId,
  tierOrder,
  initialItems,
  invalidOverrideBehavior,
  overrides,
  invalidOverrideGroups,
  pinnedTierByGroup,
  initialDiagnostics,
}: {
  vouchers: ProductPromotion[];
  decisionsByPromotionId: Map<string, PromotionDecision>;
  tierOrder: readonly PromotionTier[];
  initialItems: T[];
  invalidOverrideBehavior: InvalidOverrideBehavior;
  overrides: Record<string, string | null>;
  invalidOverrideGroups: ReadonlySet<string>;
  pinnedTierByGroup: ReadonlyMap<string, PromotionTier>;
  initialDiagnostics: readonly OverrideDiagnostic[];
}) {
  let currentItems = initialItems;
  let totalAppliedDiscount = 0;

  const overrideDiagnostics = [...initialDiagnostics];
  const allWinners: DynamicWinner<T>[] = [];
  const allAppliedAllocations: AppliedPromotionAllocation[] = [];
  const winningGroups = new Set<string>();
  const winningPromotionIds: string[] = [];

  for (const tier of tierOrder) {
    const tierPromotions = vouchers.filter(
      (promotion) => decisionsByPromotionId.get(promotion.id)!.tier === tier
    );

    const groups = groupByStackGroup(tierPromotions, tier);
    const tierWinners: DynamicWinner<T>[] = [];

    for (const [stackGroupId, groupPromotions] of groups.entries()) {
      const candidates = groupPromotions.map((promotion) => {
        const scopeData = computeScopeMetricsFromLineTotal(
          promotion,
          currentItems
        );
        return { ...scopeData, promotion };
      });

      const eligibleCandidates = candidates.filter((candidate) => {
        const decision = decisionsByPromotionId.get(candidate.promotion.id)!;

        if (candidate.matchingItems.length === 0) {
          decision.reasons.push("PRODUCT_RESTRICTION_MISMATCH");
          decision.restrictionFailures = candidate.restrictionFailures;
          return false;
        }

        const globalLimit = isWithinGlobalUsageLimit(candidate.promotion);

        if (!globalLimit.isAllowed) {
          decision.reasons.push("GLOBAL_USAGE_LIMIT_REACHED");
          decision.usageLimitFailure = {
            limit: globalLimit.limit,
            used: globalLimit.used,
          };

          return false;
        }

        const perUserLimit = isWithinPerUserLimit(candidate.promotion);

        if (!perUserLimit.isAllowed) {
          decision.reasons.push("PER_USER_LIMIT_REACHED");
          decision.usageLimitFailure = {
            limit: perUserLimit.limit,
            used: perUserLimit.used,
          };
          return false;
        }

        const minimumPurchase = evaluateMinimumPurchase(
          candidate.promotion,
          candidate.scopeSubtotal,
          candidate.scopeQuantity
        );

        if (!minimumPurchase.met) {
          decision.reasons.push("MIN_PURCHASE_NOT_MET");
          decision.minimumPurchaseFailure = minimumPurchase.failure;
          return false;
        }

        decision.eligible = true;
        decision.reasons.push("ELIGIBLE");
        return true;
      });

      if (invalidOverrideGroups.has(stackGroupId)) {
        continue;
      }

      const override = overrides[stackGroupId];
      if (override === null) {
        continue;
      }

      if (override !== undefined) {
        const targetTier = decisionsByPromotionId.get(override)?.tier;
        if (targetTier !== tier) {
          continue;
        }
      } else {
        const pinnedTier = pinnedTierByGroup.get(stackGroupId);
        if (pinnedTier !== undefined && pinnedTier !== tier) {
          continue;
        }
      }

      const scoredCandidates = eligibleCandidates.map((candidate) => ({
        ...candidate,
        discountAmount: calculateDiscountAmount(
          candidate.promotion,
          candidate.scopeSubtotal
        ),
      }));

      const resolution = resolveStackGroupWinner({
        candidates: scoredCandidates,
        stackGroupId,
        overrides,
      });

      if (resolution.diagnostic) {
        if (invalidOverrideBehavior === "THROW") {
          throw new PricingBusinessError(
            "PROMOTION_UNAVAILABLE",
            "Promotion is not eligible"
          );
        }

        overrideDiagnostics.push(resolution.diagnostic);

        const decision = decisionsByPromotionId.get(
          resolution.diagnostic.promotionId
        );

        if (decision && !decision.reasons.includes("OVERRIDE_INVALID")) {
          decision.reasons.push("OVERRIDE_INVALID");
        }
      }

      if (resolution.winner) {
        for (const candidate of eligibleCandidates) {
          const decision = decisionsByPromotionId.get(candidate.promotion.id)!;

          if (candidate.promotion.id === resolution.winner.promotion.id) {
            decision.winner = true;

            if (override === resolution.winner.promotion.id) {
              decision.overrideApplied = true;
              decision.reasons.push("OVERRIDE_SELECTED");
            }
          } else if (!decision.reasons.includes("NOT_STACK_WINNER")) {
            decision.reasons.push("NOT_STACK_WINNER");
          }
        }

        const { discountAmount: scopeDiscountAmount, ...winnerBase } =
          resolution.winner;
        tierWinners.push({ ...winnerBase, scopeDiscountAmount, tier });
        winningGroups.add(stackGroupId);
        winningPromotionIds.push(resolution.winner.promotion.id);
      }
    }

    allWinners.push(...tierWinners);

    const requestsByItemId = new Map<
      string,
      {
        itemId: string;
        winner: DynamicWinner<T>;
        requestedAmount: number;
        remainingLineTotalBefore: number;
      }[]
    >();

    for (const winner of tierWinners) {
      const allocations = allocateDiscountProportionally(
        winner.matchingItems.map((item) => ({
          ...item,
          weight: item.remainingLineTotal,
        })),
        winner.scopeDiscountAmount
      );

      for (const item of winner.matchingItems) {
        const requestedAmount = allocations.get(item.id) ?? 0;

        if (requestedAmount <= 0) continue;

        const existingRequests = requestsByItemId.get(item.id) ?? [];

        existingRequests.push({
          itemId: item.id,
          winner,
          remainingLineTotalBefore: item.remainingLineTotal,
          requestedAmount,
        });

        requestsByItemId.set(item.id, existingRequests);
      }
    }

    let appliedTierDiscount = 0;
    const tierAppliedAllocations: AppliedPromotionAllocation[] = [];

    for (const item of currentItems) {
      const requests = (requestsByItemId.get(item.id) ?? []).sort((a, b) =>
        a.winner.promotion.id.localeCompare(b.winner.promotion.id)
      );

      if (requests.length === 0) continue;

      const requestedTotal = requests.reduce(
        (sum, request) => sum + request.requestedAmount,
        0
      );

      const appliedAmount = Math.min(requestedTotal, item.remainingLineTotal);

      const actualShares = allocateDiscountProportionally(
        requests.map((request) => ({
          id: request.winner.promotion.id,
          weight: request.requestedAmount,
        })),
        appliedAmount
      );

      for (const request of requests) {
        const appliedDiscountAmount =
          actualShares.get(request.winner.promotion.id) ?? 0;

        const decision = decisionsByPromotionId.get(
          request.winner.promotion.id
        )!;

        decision.requestedDiscountAmount += request.requestedAmount;

        if (appliedDiscountAmount <= 0) continue;

        decision.appliedDiscountAmount += appliedDiscountAmount;
        decision.applied = true;

        if (!decision.reasons.includes("APPLIED")) {
          decision.reasons.push("APPLIED");
        }

        tierAppliedAllocations.push({
          itemId: item.id,
          promotion: request.winner.promotion,
          tier: request.winner.tier,
          requestedDiscountAmount: request.requestedAmount,
          appliedDiscountAmount,
          lineTotalBeforeStage: request.remainingLineTotalBefore,
          lineTotalAfterThisAllocation:
            request.remainingLineTotalBefore - appliedDiscountAmount,
        });
      }
    }

    const appliedDiscountByItemId = new Map<string, number>();
    for (const allocation of tierAppliedAllocations) {
      appliedDiscountByItemId.set(
        allocation.itemId,
        (appliedDiscountByItemId.get(allocation.itemId) ?? 0) +
          allocation.appliedDiscountAmount
      );
    }

    currentItems = currentItems.map((item) => {
      const appliedAmount = appliedDiscountByItemId.get(item.id) ?? 0;
      appliedTierDiscount += appliedAmount;

      return {
        ...item,
        remainingLineTotal: item.remainingLineTotal - appliedAmount,
      };
    });

    totalAppliedDiscount += appliedTierDiscount;
    allAppliedAllocations.push(...tierAppliedAllocations);
  }

  const finalSubtotal = currentItems.reduce(
    (sum, item) => sum + item.remainingLineTotal,
    0
  );

  const appliedAllocationsByItemId = new Map<
    string,
    AppliedPromotionAllocation[]
  >();
  for (const allocation of allAppliedAllocations) {
    const existing = appliedAllocationsByItemId.get(allocation.itemId) ?? [];
    existing.push(allocation);
    appliedAllocationsByItemId.set(allocation.itemId, existing);
  }

  for (const decision of decisionsByPromotionId.values()) {
    if (
      decision.eligible &&
      !decision.winner &&
      winningGroups.has(decision.stackGroupId) &&
      !decision.reasons.includes("NOT_STACK_WINNER")
    ) {
      decision.reasons.push("NOT_STACK_WINNER");
    }

    if (
      decision.winner &&
      decision.appliedDiscountAmount <= 0 &&
      !decision.reasons.includes("NO_POSITIVE_ALLOCATION")
    ) {
      decision.reasons.push("NO_POSITIVE_ALLOCATION");
    }
  }

  return {
    winners: allWinners,
    finalItems: currentItems,
    totalAppliedDiscount,
    finalSubtotal,
    appliedAllocationsByItemId,
    decisionsByPromotionId,
    overrideDiagnostics,
    winnerSignature: [...winningPromotionIds].sort().join(","),
  };
}

function evaluateDynamicTierCascading<
  T extends PromotionPricingItemWithLineTotal,
>({
  vouchers,
  decisionsByPromotionId,
  tierOrder,
  initialItems,
  invalidOverrideBehavior,
  overrides,
  knownPromotionIds,
}: {
  vouchers: ProductPromotion[];
  decisionsByPromotionId: Map<string, PromotionDecision>;
  tierOrder: readonly PromotionTier[];
  initialItems: T[];
  knownPromotionIds: Set<string>;
  invalidOverrideBehavior: InvalidOverrideBehavior;
  overrides: Record<string, string | null>;
}) {
  const globalGroups = indexGlobalStackGroups(
    vouchers,
    (promotion) => decisionsByPromotionId.get(promotion.id)!.stackGroupId
  );

  const { diagnostics: upfrontDiagnostics, invalidOverrideGroups } =
    validateOverridesGlobally({
      globalGroups,
      knownPromotionIds,
      overrides,
    });

  if (invalidOverrideBehavior === "THROW" && upfrontDiagnostics.length > 0) {
    throw new PricingBusinessError(
      "PROMOTION_UNAVAILABLE",
      "Promotion selection is no longer available"
    );
  }

  const plans = buildCrossTierGroupPlans({
    globalGroups,
    getTier: (promotion) => decisionsByPromotionId.get(promotion.id)!.tier,
    overrides,
    invalidOverrideGroups,
    tierOrder,
  });

  if (plans.length === 1) {
    return runProductTierPass({
      vouchers,
      decisionsByPromotionId,
      tierOrder,
      initialItems,
      invalidOverrideBehavior,
      overrides,
      invalidOverrideGroups,
      pinnedTierByGroup: plans[0],
      initialDiagnostics: upfrontDiagnostics,
    });
  }

  const results = plans.map((plan) =>
    runProductTierPass({
      vouchers,
      decisionsByPromotionId: clonePromotionDecisions(decisionsByPromotionId),
      tierOrder,
      initialItems,
      invalidOverrideBehavior,
      overrides,
      invalidOverrideGroups,
      pinnedTierByGroup: plan,
      initialDiagnostics: upfrontDiagnostics,
    })
  );

  results.sort(
    (a, b) =>
      b.totalAppliedDiscount - a.totalAppliedDiscount ||
      a.winnerSignature.localeCompare(b.winnerSignature)
  );

  return results[0];
}

function groupByStackGroup<T extends { stackGroupId: string | null }>(
  promotions: T[],
  tier: PromotionTier
) {
  const groups = new Map<string, T[]>();
  for (const promotion of promotions) {
    const group = deriveStackGroup(promotion, tier);
    groups.set(group, [...(groups.get(group) ?? []), promotion]);
  }
  return groups;
}

function computeScopeMetricsFromLineTotal<
  T extends PromotionPricingItemWithLineTotal,
>(promotion: ProductPromotion, items: T[]) {
  const restrictionFailures: PromotionRestrictionFailure[] = [];
  const matchingItems: T[] = [];

  for (const item of items) {
    const match = evaluatePromotionRestrictionMatch(promotion, item);

    if (match.matches) {
      matchingItems.push(item);
    } else {
      restrictionFailures.push(...match.failures);
    }
  }

  return {
    matchingItems,
    scopeSubtotal: matchingItems.reduce(
      (sum, item) => sum + item.remainingLineTotal,
      0
    ),
    scopeQuantity: matchingItems.reduce((sum, item) => sum + item.quantity, 0),
    restrictionFailures,
  };
}

function validatePricingItems(items: PromotionPricingItem[]) {
  const itemIds = new Set<string>();

  for (const item of items) {
    if (!item.id) {
      throw new PricingInputError(
        "EMPTY_ITEM_ID",
        "Pricing item id is required"
      );
    }

    if (itemIds.has(item.id)) {
      throw new PricingInputError(
        "DUPLICATE_ITEM_ID",
        `Duplicate pricing item: ${item.id}`
      );
    }

    if (!item.variantId) {
      throw new PricingInputError(
        "EMPTY_VARIANT_ID",
        `Variant id is required for item ${item.id}`
      );
    }

    if (!Number.isSafeInteger(item.quantity) || item.quantity <= 0) {
      throw new PricingInputError(
        "INVALID_QUANTITY",
        `Invalid quantity for item ${item.id}`,
        { quantity: item.quantity }
      );
    }

    if (!Number.isSafeInteger(item.unitPrice) || item.unitPrice < 0) {
      throw new PricingInputError(
        "INVALID_UNIT_PRICE",
        `Invalid unit price for item ${item.id}`,
        { unitPrice: item.unitPrice }
      );
    }

    itemIds.add(item.id);
  }
}

const tierOrder = ["MERCHANT", "PARTNER", "PLATFORM"] as const;

/**
 * Evaluates product promotions for selected cart items in lenient diagnostic mode (`"DIAGNOSTIC"`).
 *
 * @param params - Cart items (with selection flags), candidate promotions, and optional product overrides.
 * @param params.items - Cart items; only items with `selected: true` are priced.
 * @param params.promotions - Candidate active `PRICE_DISCOUNT` promotions.
 * @param params.overrides - Optional product stack-group overrides.
 * @returns Cart summary pricing evaluation with non-blocking override diagnostics.
 * @throws {@link PricingInputError} When selected item inputs fail domain validation.
 */
export function evaluateCartSummaryPricing({
  items,
  promotions,
  overrides,
}: {
  items: (PromotionPricingItem & { selected: boolean })[];
  promotions: ProductPromotion[];
  overrides?: Record<string, string | null>;
}) {
  const finalItems = items
    .filter((item) => item.selected)
    .map(({ selected: _selected, ...item }) => item);

  return evaluatePromotionPricing({
    items: finalItems,
    tierOrder,
    promotions,
    overrides: overrides ?? {},
    policy: {
      allowUnrestrictedPromotions: true,
      invalidOverrideBehavior: "DIAGNOSTIC",
    },
  });
}

/**
 * Evaluates product promotions for selected checkout items in strict mode (`"THROW"`).
 *
 * @param params - Checkout items (with selection flags), candidate promotions, and optional product overrides.
 * @param params.items - Checkout items; only items with `selected: true` are priced.
 * @param params.promotions - Candidate active `PRICE_DISCOUNT` promotions.
 * @param params.overrides - Optional product stack-group overrides.
 * @returns Strict checkout pricing evaluation result.
 * @throws {@link PricingBusinessError} With code `"PROMOTION_UNAVAILABLE"` when any selected override is invalid or ineligible.
 * @throws {@link PricingInputError} When selected item inputs fail domain validation.
 */
export function evaluateCheckoutPricing({
  items,
  promotions,
  overrides,
}: {
  items: (PromotionPricingItem & { selected: boolean })[];
  promotions: ProductPromotion[];
  overrides?: Record<string, string | null>;
}) {
  const selectedItems = items
    .filter((item) => item.selected)
    .map(({ selected: _selected, ...item }) => item);

  return evaluatePromotionPricing({
    items: selectedItems,
    tierOrder,
    promotions,
    overrides: overrides ?? {},
    policy: {
      allowUnrestrictedPromotions: true,
      invalidOverrideBehavior: "THROW",
    },
  });
}

/**
 * Estimates promotional pricing for a single product variant on feeds, product pages, or variant pickers.
 *
 * @remarks
 * Sets `allowUnrestrictedPromotions: false` so global site-wide vouchers do not mark every
 * product card in the catalog as discounted.
 *
 * @param params - Single item payload, candidate promotions, optional quantity (defaults to `1`), and overrides.
 * @param params.item - Variant pricing fields without `quantity`.
 * @param params.promotions - Candidate active `PRICE_DISCOUNT` promotions.
 * @param params.quantity - Quantity to price (defaults to `1`).
 * @param params.overrides - Optional product stack-group overrides.
 * @returns Evaluated single-item price breakdown alongside cart-level promotion decisions and diagnostics.
 * @throws {@link PricingInputError} When item fields or `quantity` fail domain validation.
 */
export function evaluateItemEstimate({
  item,
  promotions,
  quantity = 1,
  overrides,
}: {
  item: StrictOmit<PromotionPricingItem, "quantity">;
  promotions: ProductPromotion[];
  quantity?: number;
  overrides?: Record<string, string | null>;
}) {
  const finalItem = {
    ...item,
    quantity,
  };

  const { items, ...props } = evaluatePromotionPricing({
    items: [finalItem],
    tierOrder,
    promotions,
    overrides: overrides ?? {},
    policy: {
      allowUnrestrictedPromotions: false,
      invalidOverrideBehavior: "DIAGNOSTIC",
    },
  });

  return {
    item: items[0],
    ...props,
  };
}
