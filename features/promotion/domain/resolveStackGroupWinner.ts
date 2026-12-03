import type { PromotionTier } from "./types";
import type { OverrideDiagnostic } from "./decision";

/**
 * Groups all allowed vouchers globally by `stackGroupId` across all tiers.
 *
 * @remarks
 * Custom stack groups are global identities rather than tier-scoped identifiers, so
 * complete membership must be indexed before sequential tier evaluation begins.
 *
 * @typeParam T - Voucher type containing a unique `id`.
 * @param vouchers - Policy-allowed vouchers across all tiers.
 * @param getStackGroupId - Selector returning the effective stack group ID for each voucher.
 * @returns Map from `stackGroupId` to all member vouchers across all tiers.
 */
export function indexGlobalStackGroups<T extends { id: string }>(
  vouchers: readonly T[],
  getStackGroupId: (voucher: T) => string
): Map<string, T[]> {
  const groups = new Map<string, T[]>();

  for (const voucher of vouchers) {
    const stackGroupId = getStackGroupId(voucher);
    const list = groups.get(stackGroupId) ?? [];
    list.push(voucher);
    groups.set(stackGroupId, list);
  }

  return groups;
}

/**
 * Identifies non-null override entries targeting stack groups absent from the active pool.
 *
 * @param knownStackGroups - Set of stack group IDs present in the current evaluation pool.
 * @param overrides - Client-supplied map of `stackGroupId` to `promotionId` (or `null` for opt-out).
 * @returns Diagnostics with reason `"UNKNOWN_STACK_GROUP"` for each unrecognized group key.
 */
export function findUnknownOverrideGroups(
  knownStackGroups: ReadonlySet<string>,
  overrides: Record<string, string | null>
): OverrideDiagnostic[] {
  const diagnostics: OverrideDiagnostic[] = [];

  for (const [stackGroupId, promotionId] of Object.entries(overrides)) {
    if (promotionId === null || knownStackGroups.has(stackGroupId)) {
      continue;
    }

    diagnostics.push({
      stackGroupId,
      promotionId,
      reason: "UNKNOWN_STACK_GROUP",
    });
  }

  return diagnostics;
}

/**
 * Validates static override invariants globally before sequential tier evaluation.
 *
 * @remarks
 * Checks group existence (`"UNKNOWN_STACK_GROUP"`), promotion existence (`"PROMOTION_NOT_FOUND"`),
 * and global cross-tier group membership (`"PROMOTION_NOT_IN_STACK_GROUP"`) once per group.
 * Groups with invalid structural overrides are quarantined in `invalidOverrideGroups` so they
 * fail closed without electing an unrequested winner in any tier.
 *
 * @typeParam T - Voucher type containing a unique `id`.
 * @param params - Global stack-group index, known promotion IDs, and client overrides.
 * @param params.globalGroups - Complete cross-tier membership map produced by {@link indexGlobalStackGroups}.
 * @param params.knownPromotionIds - Set of valid promotion IDs present in the active pool.
 * @param params.overrides - Client-supplied map of `stackGroupId` to `promotionId` (or `null` for opt-out).
 * @returns Upfront `diagnostics` (at most one per group) and `invalidOverrideGroups` to quarantine.
 */
export function validateOverridesGlobally<T extends { id: string }>({
  globalGroups,
  knownPromotionIds,
  overrides,
}: {
  globalGroups: ReadonlyMap<string, readonly T[]>;
  knownPromotionIds: ReadonlySet<string>;
  overrides: Record<string, string | null>;
}): {
  diagnostics: OverrideDiagnostic[];
  invalidOverrideGroups: Set<string>;
} {
  const knownGroups = new Set(globalGroups.keys());
  const diagnostics = findUnknownOverrideGroups(knownGroups, overrides);
  const invalidOverrideGroups = new Set<string>();

  for (const [stackGroupId, promotionId] of Object.entries(overrides)) {
    if (promotionId === null || !globalGroups.has(stackGroupId)) {
      continue;
    }

    if (!knownPromotionIds.has(promotionId)) {
      diagnostics.push({
        stackGroupId,
        promotionId,
        reason: "PROMOTION_NOT_FOUND",
      });
      invalidOverrideGroups.add(stackGroupId);
      continue;
    }

    const members = globalGroups.get(stackGroupId)!;
    if (!members.some((member) => member.id === promotionId)) {
      diagnostics.push({
        stackGroupId,
        promotionId,
        reason: "PROMOTION_NOT_IN_STACK_GROUP",
      });
      invalidOverrideGroups.add(stackGroupId);
    }
  }

  return { diagnostics, invalidOverrideGroups };
}

/**
 * Builds tier-pinning plans for un-overridden custom stack groups that span multiple tiers.
 *
 * @remarks
 * Fast-paths to `[new Map()]` (single linear pass) when no un-overridden cross-tier custom
 * stack groups exist. Otherwise generates candidate tier assignments so sequential tier
 * evaluation compares each cross-tier member's true post-earlier-tier discount while enforcing
 * global mutual exclusivity.
 *
 * @typeParam T - Voucher type containing a unique `id`.
 * @param params - Global stack groups, tier selector, overrides, quarantined groups, and tier order.
 * @param params.globalGroups - Global stack-group membership map.
 * @param params.getTier - Selector returning the derived tier of a voucher.
 * @param params.overrides - Client-supplied override map.
 * @param params.invalidOverrideGroups - Stack groups quarantined by {@link validateOverridesGlobally}.
 * @param params.tierOrder - Ordered evaluation tiers (e.g., `["MERCHANT", "PARTNER", "PLATFORM"]`).
 * @returns Array of `Map<stackGroupId, PromotionTier>` pinning plans to evaluate.
 */
export function buildCrossTierGroupPlans<T extends { id: string }>({
  globalGroups,
  getTier,
  overrides,
  invalidOverrideGroups,
  tierOrder,
}: {
  globalGroups: ReadonlyMap<string, readonly T[]>;
  getTier: (voucher: T) => PromotionTier;
  overrides: Record<string, string | null>;
  invalidOverrideGroups: ReadonlySet<string>;
  tierOrder: readonly PromotionTier[];
}): Map<string, PromotionTier>[] {
  const crossTierGroups: { stackGroupId: string; tiers: PromotionTier[] }[] =
    [];

  for (const [stackGroupId, members] of globalGroups) {
    if (
      overrides[stackGroupId] !== undefined ||
      invalidOverrideGroups.has(stackGroupId)
    ) {
      continue;
    }

    const memberTierSet = new Set(members.map(getTier));
    if (memberTierSet.size <= 1) continue;

    const orderedTiers = tierOrder.filter((tier) => memberTierSet.has(tier));
    if (orderedTiers.length > 1) {
      crossTierGroups.push({ stackGroupId, tiers: orderedTiers });
    }
  }

  if (crossTierGroups.length === 0) {
    return [new Map()];
  }

  let plans: Map<string, PromotionTier>[] = [new Map()];

  for (const { stackGroupId, tiers } of crossTierGroups) {
    const nextPlans: Map<string, PromotionTier>[] = [];
    for (const plan of plans) {
      for (const tier of tiers) {
        const next = new Map(plan);
        next.set(stackGroupId, tier);
        nextPlans.push(next);
      }
    }
    plans = nextPlans;
  }

  return plans;
}

/**
 * Selects the winning promotion within a single stack group after global override validation.
 *
 * @remarks
 * - `override === null`: explicit buyer opt-out, returning `{ winner: null }`.
 * - `override === string`: returns the matching eligible candidate, or `{ winner: null, diagnostic }`
 *   with reason `"PROMOTION_NOT_ELIGIBLE"` if the overridden promotion failed eligibility.
 * - `override === undefined`: picks the candidate with the highest `discountAmount`, breaking
 *   ties deterministically by lexicographical `promotion.id`.
 *
 * @typeParam TCandidate - Scored eligible candidate containing `promotion.id` and `discountAmount`.
 * @param params - Eligible candidates, stack group ID, and override map.
 * @param params.candidates - Eligible scored candidates competing in `stackGroupId`.
 * @param params.stackGroupId - Effective stack group identifier being resolved.
 * @param params.overrides - Client-supplied override map.
 * @returns The selected `winner` (or `null`) and an optional `"PROMOTION_NOT_ELIGIBLE"` diagnostic.
 */
export function resolveStackGroupWinner<
  TCandidate extends { promotion: { id: string }; discountAmount: number },
>({
  candidates,
  stackGroupId,
  overrides,
}: {
  candidates: TCandidate[];
  stackGroupId: string;
  overrides: Record<string, string | null>;
}): {
  winner: TCandidate | null;
  diagnostic?: OverrideDiagnostic;
} {
  const override = overrides[stackGroupId];

  if (override === null) {
    return { winner: null };
  }

  if (override !== undefined) {
    const chosen = candidates.find(
      (candidate) => candidate.promotion.id === override
    );

    if (!chosen) {
      return {
        winner: null,
        diagnostic: {
          stackGroupId,
          promotionId: override,
          reason: "PROMOTION_NOT_ELIGIBLE",
        },
      };
    }

    return { winner: chosen };
  }

  const best = [...candidates].sort(
    (a, b) =>
      b.discountAmount - a.discountAmount ||
      a.promotion.id.localeCompare(b.promotion.id)
  )[0];

  return { winner: best ?? null };
}
