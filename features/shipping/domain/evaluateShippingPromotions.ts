import {
  allocateDiscountProportionally,
  buildCrossTierGroupPlans,
  calculateDiscountAmount,
  createBasePromotionDecision,
  deriveTier,
  evaluateMinimumPurchase,
  isWithinGlobalUsageLimit,
  isWithinPerUserLimit,
  evaluatePromotionPolicy,
  evaluatePromotionRestrictionMatch,
  indexGlobalStackGroups,
  resolveStackGroupWinner,
  validateOverridesGlobally,
  type CommonPromotionPolicy,
  type OverrideDiagnostic,
  type PolicyEvaluatablePromotion,
  type PolicyEvaluationResult,
  type PromotionRestrictionFailure,
  type PromotionTier,
} from "@/features/promotion";
import { ShippingBusinessError, ShippingInputError } from "./errors";
import { deriveShippingStackGroup } from "./stackGroup";
import type {
  AppliedShippingPromotion,
  EvaluatedShipment,
  Shipment,
  ShippingDecisionReason,
  ShippingEvaluationResult,
  ShippingItem,
  ShippingPromotion,
  ShippingPromotionDecision,
  ShippingPromotionPolicy,
} from "./types";

const TIER_ORDER: readonly PromotionTier[] = [
  "MERCHANT",
  "PARTNER",
  "PLATFORM",
];

export type ShipmentMatch = {
  shipment: Shipment;
  matchingItems: ShippingItem[];
};

type EvaluatedCandidate = {
  promotion: ShippingPromotion;
  matches: ShipmentMatch[];
  remainingShippingFee: number;
  discountAmount: number;
};

type Winner = EvaluatedCandidate & { tier: PromotionTier };

function spendOf(
  item: ShippingItem,
  basis: ShippingPromotionPolicy["minimumSpendBasis"]
) {
  return basis === "AFTER_FLASH_SALE"
    ? item.lineSubtotalAfterFlashSale
    : item.lineFinalPrice;
}

function cloneShippingDecisions(
  decisions: ReadonlyMap<string, ShippingPromotionDecision>
): Map<string, ShippingPromotionDecision> {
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

function validateShipments(shipments: Shipment[]) {
  const shipmentIds = new Set<string>();
  const itemIds = new Set<string>();

  for (const shipment of shipments) {
    if (!shipment.id) {
      throw new ShippingInputError(
        "EMPTY_SHIPMENT_ID",
        "Shipment id is required"
      );
    }

    if (shipmentIds.has(shipment.id)) {
      throw new ShippingInputError(
        "DUPLICATE_SHIPMENT_ID",
        `Duplicate shipment: ${shipment.id}`
      );
    }
    shipmentIds.add(shipment.id);

    if (
      !Number.isSafeInteger(shipment.baseShippingFee) ||
      shipment.baseShippingFee < 0
    ) {
      throw new ShippingInputError(
        "INVALID_SHIPPING_FEE",
        `Invalid shipping fee for shipment ${shipment.id}`,
        { baseShippingFee: shipment.baseShippingFee }
      );
    }

    for (const item of shipment.items) {
      if (itemIds.has(item.id)) {
        throw new ShippingInputError(
          "DUPLICATE_ITEM_ID",
          `Duplicate shipping item: ${item.id}`
        );
      }
      itemIds.add(item.id);

      if (!Number.isSafeInteger(item.quantity) || item.quantity <= 0) {
        throw new ShippingInputError(
          "INVALID_QUANTITY",
          `Invalid quantity for item ${item.id}`,
          { quantity: item.quantity }
        );
      }

      if (
        !Number.isSafeInteger(item.unitWeightGrams) ||
        item.unitWeightGrams < 0
      ) {
        throw new ShippingInputError(
          "INVALID_ITEM_WEIGHT",
          `Invalid weight for item ${item.id}`,
          { unitWeightGrams: item.unitWeightGrams }
        );
      }

      for (const amount of [
        item.lineSubtotalAfterFlashSale,
        item.lineFinalPrice,
      ]) {
        if (!Number.isSafeInteger(amount) || amount < 0) {
          throw new ShippingInputError(
            "INVALID_ITEM_AMOUNT",
            `Invalid line amount for item ${item.id}`,
            { amount }
          );
        }
      }
    }
  }
}

function filterShippingPromotionsByPolicy(
  promotions: ShippingPromotion[],
  policy: ShippingPromotionPolicy
): {
  allowedVouchers: ShippingPromotion[];
  decisionsByPromotionId: Map<string, ShippingPromotionDecision>;
} {
  const decisionsByPromotionId = new Map<string, ShippingPromotionDecision>();
  const allowedVouchers: ShippingPromotion[] = [];

  for (const promotion of promotions) {
    if (
      promotion.promoCategory !== "FREE_SHIPPING" ||
      promotion.source !== "VOUCHER"
    ) {
      continue;
    }

    const tier = deriveTier(promotion);
    const decision: ShippingPromotionDecision =
      createBasePromotionDecision<ShippingDecisionReason>({
        promotionId: promotion.id,
        tier,
        stackGroupId: deriveShippingStackGroup(promotion, tier),
      });

    const policyResult = evaluatePromotionPolicy(promotion, policy);
    if (!policyResult.isAllowed) {
      decision.reasons.push("POLICY_REJECTED", policyResult.reason);
      decisionsByPromotionId.set(promotion.id, decision);
      continue;
    }

    allowedVouchers.push(promotion);
    decisionsByPromotionId.set(promotion.id, decision);
  }

  return { allowedVouchers, decisionsByPromotionId };
}

/**
 * Matches a single shipping promotion against all shipments in the cart.
 *
 * @remarks
 * A shipment qualifies when at least one of its items satisfies the promotion's target
 * restrictions (`merchantId`, `categoryId`, and `variants`). Issuer fields are never inspected.
 *
 * @param promotion - Candidate shipping voucher to match.
 * @param shipments - Quoted merchant shipments containing line items.
 * @returns Matched shipments with their qualifying items alongside item-level restriction failures.
 */
export function matchPromotionToShipments(
  promotion: ShippingPromotion,
  shipments: Shipment[]
): {
  matches: ShipmentMatch[];
  failures: PromotionRestrictionFailure[];
} {
  const matches: ShipmentMatch[] = [];
  const failures: PromotionRestrictionFailure[] = [];

  for (const shipment of shipments) {
    const matchingItems: ShippingItem[] = [];

    for (const item of shipment.items) {
      const match = evaluatePromotionRestrictionMatch(promotion, item);
      if (match.matches) {
        matchingItems.push(item);
      } else {
        failures.push(...match.failures);
      }
    }

    if (matchingItems.length > 0) {
      matches.push({ shipment, matchingItems });
    }
  }

  return { matches, failures };
}

function evaluateCandidateEligibility({
  promotion,
  shipments,
  remainingByShipmentId,
  minimumSpendBasis,
  decision,
}: {
  promotion: ShippingPromotion;
  shipments: Shipment[];
  remainingByShipmentId: ReadonlyMap<string, number>;
  minimumSpendBasis: ShippingPromotionPolicy["minimumSpendBasis"];
  decision: ShippingPromotionDecision;
}): EvaluatedCandidate | null {
  const { matches, failures } = matchPromotionToShipments(promotion, shipments);

  if (matches.length === 0) {
    decision.reasons.push("PRODUCT_RESTRICTION_MISMATCH");
    decision.restrictionFailures = failures;
    return null;
  }

  const globalLimit = isWithinGlobalUsageLimit(promotion);

  if (!globalLimit.isAllowed) {
    decision.reasons.push("GLOBAL_USAGE_LIMIT_REACHED");
    decision.usageLimitFailure = {
      limit: globalLimit.limit,
      used: globalLimit.used,
    };
    return null;
  }

  const perUserLimit = isWithinPerUserLimit(promotion);
  if (!perUserLimit.isAllowed) {
    decision.reasons.push("PER_USER_LIMIT_REACHED");
    decision.usageLimitFailure = {
      limit: perUserLimit.limit,
      used: perUserLimit.used,
    };
    return null;
  }

  const matchingItems = matches.flatMap((match) => match.matchingItems);
  const minimumPurchase = evaluateMinimumPurchase(
    promotion,
    matchingItems.reduce(
      (sum, item) => sum + spendOf(item, minimumSpendBasis),
      0
    ),
    matchingItems.reduce((sum, item) => sum + item.quantity, 0)
  );

  if (!minimumPurchase.met) {
    decision.reasons.push("MIN_PURCHASE_NOT_MET");
    decision.minimumPurchaseFailure = minimumPurchase.failure;
    return null;
  }

  decision.eligible = true;
  decision.reasons.push("ELIGIBLE");

  const remainingShippingFee = matches.reduce(
    (sum, match) => sum + remainingByShipmentId.get(match.shipment.id)!,
    0
  );

  return {
    promotion,
    matches,
    remainingShippingFee,
    discountAmount: Math.min(
      calculateDiscountAmount(promotion, remainingShippingFee),
      remainingShippingFee
    ),
  };
}

function groupPromotionsByStackGroup(
  vouchers: ShippingPromotion[],
  decisions: ReadonlyMap<string, ShippingPromotionDecision>,
  tier: PromotionTier
): Map<string, ShippingPromotion[]> {
  const groups = new Map<string, ShippingPromotion[]>();

  for (const promotion of vouchers) {
    const decision = decisions.get(promotion.id)!;
    if (decision.tier !== tier) continue;

    const existing = groups.get(decision.stackGroupId) ?? [];
    existing.push(promotion);
    groups.set(decision.stackGroupId, existing);
  }

  return groups;
}

function evaluateTierStackGroup({
  stackGroupId,
  tier,
  groupPromotions,
  shipments,
  remainingByShipmentId,
  overrides,
  invalidOverrideGroups,
  pinnedTierByGroup,
  policy,
  decisionsByPromotionId,
}: {
  stackGroupId: string;
  tier: PromotionTier;
  groupPromotions: ShippingPromotion[];
  shipments: Shipment[];
  remainingByShipmentId: ReadonlyMap<string, number>;
  overrides: Record<string, string | null>;
  invalidOverrideGroups: ReadonlySet<string>;
  pinnedTierByGroup: ReadonlyMap<string, PromotionTier>;
  policy: ShippingPromotionPolicy;
  decisionsByPromotionId: ReadonlyMap<string, ShippingPromotionDecision>;
}): {
  winner: EvaluatedCandidate | null;
  diagnostic?: OverrideDiagnostic;
} {
  const candidates: EvaluatedCandidate[] = [];

  for (const promotion of groupPromotions) {
    const candidate = evaluateCandidateEligibility({
      promotion,
      shipments,
      remainingByShipmentId,
      minimumSpendBasis: policy.minimumSpendBasis,
      decision: decisionsByPromotionId.get(promotion.id)!,
    });

    if (candidate) candidates.push(candidate);
  }

  if (invalidOverrideGroups.has(stackGroupId)) {
    return { winner: null };
  }

  const override = overrides[stackGroupId];
  if (override === null) {
    return { winner: null };
  }

  if (override !== undefined) {
    const targetTier = decisionsByPromotionId.get(override)?.tier;
    if (targetTier !== tier) {
      return { winner: null };
    }
  } else {
    const pinnedTier = pinnedTierByGroup.get(stackGroupId);
    if (pinnedTier !== undefined && pinnedTier !== tier) {
      return { winner: null };
    }
  }

  const resolved = resolveStackGroupWinner({
    candidates,
    stackGroupId,
    overrides,
  });

  if (resolved.diagnostic) {
    if (policy.invalidOverrideBehavior === "THROW") {
      throw new ShippingBusinessError(
        "PROMOTION_UNAVAILABLE",
        "Promotion is not eligible"
      );
    }

    const flagged = decisionsByPromotionId.get(resolved.diagnostic.promotionId);
    if (flagged && !flagged.reasons.includes("OVERRIDE_INVALID")) {
      flagged.reasons.push("OVERRIDE_INVALID");
    }
  }

  if (resolved.winner) {
    for (const candidate of candidates) {
      const decision = decisionsByPromotionId.get(candidate.promotion.id)!;

      if (candidate.promotion.id === resolved.winner.promotion.id) {
        decision.winner = true;
        if (override === candidate.promotion.id) {
          decision.overrideApplied = true;
          decision.reasons.push("OVERRIDE_SELECTED");
        }
      } else if (!decision.reasons.includes("NOT_STACK_WINNER")) {
        decision.reasons.push("NOT_STACK_WINNER");
      }
    }
  }

  return resolved;
}

/**
 * Two-pass proportional allocation for all winners of a single tier:
 *  - Pass 1 (Winner -> Shipments): splits each winner's discount across its matched
 *    shipments proportionally to each shipment's remaining shipping fee.
 *  - Pass 2 (Shipment -> Winners): if multiple winners in the same tier target the
 *    same shipment, clamps their combined request to the shipment's remaining fee
 *    and re-allocates proportionally across those winners.
 */
function applyTierWinnersToShipments({
  winners,
  tier,
  shipments,
  remainingByShipmentId,
  decisionsByPromotionId,
  appliedByShipmentId,
}: {
  winners: Winner[];
  tier: PromotionTier;
  shipments: Shipment[];
  remainingByShipmentId: Map<string, number>;
  decisionsByPromotionId: ReadonlyMap<string, ShippingPromotionDecision>;
  appliedByShipmentId: Map<string, AppliedShippingPromotion[]>;
}) {
  const requestsByShipment = new Map<
    string,
    { winner: Winner; requested: number }[]
  >();

  for (const winner of winners) {
    const shares = allocateDiscountProportionally(
      winner.matches.map(({ shipment }) => ({
        id: shipment.id,
        weight: remainingByShipmentId.get(shipment.id)!,
      })),
      winner.discountAmount
    );

    for (const { shipment } of winner.matches) {
      const requested = shares.get(shipment.id) ?? 0;
      if (requested <= 0) continue;

      const existing = requestsByShipment.get(shipment.id) ?? [];
      existing.push({ winner, requested });
      requestsByShipment.set(shipment.id, existing);
    }
  }

  for (const shipment of shipments) {
    const requests = (requestsByShipment.get(shipment.id) ?? []).sort((a, b) =>
      a.winner.promotion.id.localeCompare(b.winner.promotion.id)
    );
    if (requests.length === 0) continue;

    const requestedTotal = requests.reduce((sum, r) => sum + r.requested, 0);
    const appliedTotal = Math.min(
      requestedTotal,
      remainingByShipmentId.get(shipment.id)!
    );

    const shares = allocateDiscountProportionally(
      requests.map((r) => ({ id: r.winner.promotion.id, weight: r.requested })),
      appliedTotal
    );

    for (const request of requests) {
      const decision = decisionsByPromotionId.get(request.winner.promotion.id)!;
      const applied = shares.get(request.winner.promotion.id) ?? 0;

      decision.requestedDiscountAmount += request.requested;
      if (applied <= 0) continue;

      decision.appliedDiscountAmount += applied;
      decision.applied = true;
      if (!decision.reasons.includes("APPLIED")) {
        decision.reasons.push("APPLIED");
      }

      const appliedList = appliedByShipmentId.get(shipment.id) ?? [];
      appliedList.push({
        id: request.winner.promotion.id,
        name: request.winner.promotion.name,
        issuerType: request.winner.promotion.issuerType,
        tier,
        discountAmount: applied,
      });
      appliedByShipmentId.set(shipment.id, appliedList);
    }

    remainingByShipmentId.set(
      shipment.id,
      remainingByShipmentId.get(shipment.id)! - appliedTotal
    );
  }
}

function runShippingTierPass({
  shipments,
  vouchers,
  decisionsByPromotionId,
  overrides,
  invalidOverrideGroups,
  pinnedTierByGroup,
  initialDiagnostics,
  policy,
}: {
  shipments: Shipment[];
  vouchers: ShippingPromotion[];
  decisionsByPromotionId: Map<string, ShippingPromotionDecision>;
  overrides: Record<string, string | null>;
  invalidOverrideGroups: ReadonlySet<string>;
  pinnedTierByGroup: ReadonlyMap<string, PromotionTier>;
  initialDiagnostics: readonly OverrideDiagnostic[];
  policy: ShippingPromotionPolicy;
}) {
  const overrideDiagnostics = [...initialDiagnostics];
  const remainingByShipmentId = new Map(
    shipments.map((shipment) => [shipment.id, shipment.baseShippingFee])
  );
  const appliedByShipmentId = new Map<string, AppliedShippingPromotion[]>();
  const winningGroups = new Set<string>();
  const winningPromotionIds: string[] = [];

  for (const tier of TIER_ORDER) {
    const groups = groupPromotionsByStackGroup(
      vouchers,
      decisionsByPromotionId,
      tier
    );
    const tierWinners: Winner[] = [];

    for (const [stackGroupId, groupPromotions] of groups) {
      const { winner, diagnostic } = evaluateTierStackGroup({
        stackGroupId,
        tier,
        groupPromotions,
        shipments,
        remainingByShipmentId,
        overrides,
        invalidOverrideGroups,
        pinnedTierByGroup,
        policy,
        decisionsByPromotionId: decisionsByPromotionId,
      });

      if (diagnostic) overrideDiagnostics.push(diagnostic);
      if (winner) {
        tierWinners.push({ ...winner, tier });
        winningGroups.add(stackGroupId);
        winningPromotionIds.push(winner.promotion.id);
      }
    }

    applyTierWinnersToShipments({
      winners: tierWinners,
      tier,
      shipments,
      remainingByShipmentId,
      decisionsByPromotionId,
      appliedByShipmentId,
    });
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

    if (decision.winner && decision.appliedDiscountAmount <= 0) {
      decision.reasons.push("NO_POSITIVE_ALLOCATION");
    }
  }

  const totalShippingDiscount = shipments.reduce(
    (sum, shipment) =>
      sum +
      (shipment.baseShippingFee - remainingByShipmentId.get(shipment.id)!),
    0
  );

  return {
    decisions: decisionsByPromotionId,
    remainingByShipmentId,
    appliedByShipmentId,
    overrideDiagnostics,
    totalShippingDiscount,
    winnerSignature: [...winningPromotionIds].sort().join(","),
  };
}

/**
 * Core shipping voucher tier-cascading engine (`MERCHANT -> PARTNER -> PLATFORM`).
 * Indexes stack groups globally before tier iteration so custom cross-tier stack
 * groups enforce global mutual exclusivity and validate overrides accurately.
 */
function evaluateShippingTierCascading({
  shipments,
  vouchers,
  decisionsByPromotionId,
  overrides,
  knownPromotionIds,
  policy,
}: {
  shipments: Shipment[];
  vouchers: ShippingPromotion[];
  decisionsByPromotionId: Map<string, ShippingPromotionDecision>;
  overrides: Record<string, string | null>;
  knownPromotionIds: Set<string>;
  policy: ShippingPromotionPolicy;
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

  if (
    policy.invalidOverrideBehavior === "THROW" &&
    upfrontDiagnostics.length > 0
  ) {
    throw new ShippingBusinessError(
      "PROMOTION_UNAVAILABLE",
      "Promotion selection is no longer available"
    );
  }

  const plans = buildCrossTierGroupPlans({
    globalGroups,
    getTier: (promotion) => decisionsByPromotionId.get(promotion.id)!.tier,
    overrides,
    invalidOverrideGroups,
    tierOrder: TIER_ORDER,
  });

  if (plans.length === 1) {
    return runShippingTierPass({
      shipments,
      vouchers,
      decisionsByPromotionId: decisionsByPromotionId,
      overrides,
      invalidOverrideGroups,
      pinnedTierByGroup: plans[0],
      initialDiagnostics: upfrontDiagnostics,
      policy,
    });
  }

  const results = plans.map((plan) =>
    runShippingTierPass({
      shipments,
      vouchers,
      decisionsByPromotionId: cloneShippingDecisions(decisionsByPromotionId),
      overrides,
      invalidOverrideGroups,
      pinnedTierByGroup: plan,
      initialDiagnostics: upfrontDiagnostics,
      policy,
    })
  );

  results.sort(
    (a, b) =>
      b.totalShippingDiscount - a.totalShippingDiscount ||
      a.winnerSignature.localeCompare(b.winnerSignature)
  );

  return results[0];
}

/**
 * Projects final per-shipment pricing DTOs from quoted shipments and allocated shipping discounts.
 *
 * @param shipments - Original quoted merchant shipments.
 * @param remainingByShipmentId - Map of shipment IDs to remaining payable shipping fee in IDR.
 * @param appliedByShipmentId - Map of shipment IDs to applied shipping promotion breakdowns.
 * @returns Evaluated shipment DTOs with fee totals, discount percentages, and `isFreeShipping` flags.
 */
export function buildEvaluatedShipments(
  shipments: Shipment[],
  remainingByShipmentId: ReadonlyMap<string, number>,
  appliedByShipmentId: ReadonlyMap<string, AppliedShippingPromotion[]>
): EvaluatedShipment[] {
  return shipments.map((shipment): EvaluatedShipment => {
    const originalShippingFee = shipment.baseShippingFee;
    const finalShippingFee =
      remainingByShipmentId.get(shipment.id) ?? originalShippingFee;
    const shippingDiscount = originalShippingFee - finalShippingFee;

    return {
      shipmentId: shipment.id,
      merchantId: shipment.merchantId,
      serviceCode: shipment.serviceCode,
      itemIds: shipment.items.map((item) => item.id),
      totalWeightGrams: shipment.totalWeightGrams,
      chargeableWeightKg: shipment.chargeableWeightKg,
      shippingFee: {
        originalShippingFee,
        shippingDiscount,
        finalShippingFee,
        discountPercent:
          originalShippingFee > 0
            ? Math.round((shippingDiscount / originalShippingFee) * 100)
            : 0,
      },
      appliedPromotions: appliedByShipmentId.get(shipment.id) ?? [],
      hasShippingDiscount: shippingDiscount > 0,
      isFreeShipping: originalShippingFee > 0 && finalShippingFee === 0,
    };
  });
}

/**
 * Evaluates shipping vouchers against already-quoted merchant shipments.
 *
 * @remarks
 * Pure and read-only: never consumes promotion quotas (quotas are reserved at order creation).
 * Cascades across tiers (`MERCHANT -> PARTNER -> PLATFORM`), respects global cross-tier custom
 * stack group mutual exclusivity, clamps discounts to remaining shipment fees, and allocates
 * multi-shipment discounts proportionally via the Largest Remainder Method.
 *
 * @param params - Shipments, candidate promotions, optional shipping overrides, and evaluation policy.
 * @param params.shipments - Quoted per-merchant shipments with non-negative integer base fees in IDR.
 * @param params.promotions - Candidate shipping promotions (`FREE_SHIPPING` vouchers); non-shipping entries are ignored.
 * @param params.overrides - Shipping stack-group overrides only (see {@link splitPromotionOverrides}).
 * @param params.policy - Evaluation policy governing payment method, unrestricted vouchers, minimum-spend basis, and invalid override behavior.
 * @returns Evaluated per-shipment breakdowns, cart-wide shipping totals, per-promotion decisions, and override diagnostics.
 * @throws {@link ShippingInputError} When shipment IDs, fees, weights, quantities, or item amounts fail validation.
 * @throws {@link ShippingBusinessError} With code `"PROMOTION_UNAVAILABLE"` when an override is invalid and `policy.invalidOverrideBehavior` is `"THROW"`.
 * @throws {@link DomainInvariantError} When internal proportional allocation invariants are breached.
 *
 * @example
 * ```ts
 * const result = evaluateShippingPromotions({
 *   shipments: quotedShipments,
 *   promotions: shippingVouchers,
 *   overrides: { "SHIPPING:DEFAULT:PLATFORM": "promo-123" },
 *   policy: {
 *     invalidOverrideBehavior: "DIAGNOSTIC",
 *     minimumSpendBasis: "AFTER_FLASH_SALE",
 *   },
 * });
 * ```
 */
export function evaluateShippingPromotions({
  shipments,
  promotions,
  overrides = {},
  policy,
}: {
  shipments: Shipment[];
  promotions: ShippingPromotion[];
  overrides?: Record<string, string | null>;
  policy: ShippingPromotionPolicy;
}): ShippingEvaluationResult {
  validateShipments(shipments);

  const { allowedVouchers, decisionsByPromotionId } =
    filterShippingPromotionsByPolicy(promotions, policy);

  const knownPromotionIds = new Set(
    allowedVouchers.map((voucher) => voucher.id)
  );

  const {
    decisions,
    remainingByShipmentId,
    appliedByShipmentId,
    overrideDiagnostics,
  } = evaluateShippingTierCascading({
    shipments,
    vouchers: allowedVouchers,
    decisionsByPromotionId: decisionsByPromotionId,
    knownPromotionIds,
    overrides,
    policy,
  });

  const evaluatedShipments = buildEvaluatedShipments(
    shipments,
    remainingByShipmentId,
    appliedByShipmentId
  );

  const sum = (pick: (shipment: EvaluatedShipment) => number) =>
    evaluatedShipments.reduce((total, shipment) => total + pick(shipment), 0);

  return {
    shipments: evaluatedShipments,
    totalOriginalShippingFee: sum((s) => s.shippingFee.originalShippingFee),
    totalShippingDiscount: sum((s) => s.shippingFee.shippingDiscount),
    totalFinalShippingFee: sum((s) => s.shippingFee.finalShippingFee),
    promotionDecisions: [...decisions.values()],
    overrideDiagnostics,
  };
}
