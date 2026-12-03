export type UserLimitEvaluation =
  | { isAllowed: true }
  | { isAllowed: false; used: number; limit: number };

/**
 * Evaluates whether the current user is still below a promotion's per-account
 * redemption limit.
 *
 * @remarks
 * A `null` `perUserLimit` represents a promotion with no per-user redemption cap.
 * When a numeric limit is configured, the user's current usage count is read from
 * the first entry in `usages` (defaulting to `0` if no usage record exists) and
 * must be strictly less than `perUserLimit`.
 *
 * @param promo - Promotion per-user quota configuration and user usage records.
 * @param promo.perUserLimit - Maximum redemptions allowed per user (`null` if unlimited).
 * @param promo.usages - Usage records scoped to the current user (`usages[0]` holds the active count).
 * @returns A {@link UserLimitEvaluation} result indicating `{ isAllowed: true }` when
 * uncapped or within the limit, or `{ isAllowed: false, limit, used }` when exhausted.
 *
 * @example
 * ```ts
 * isWithinPerUserLimit({ perUserLimit: 1, usages: [] });
 * // => { isAllowed: true }
 *
 * isWithinPerUserLimit({ perUserLimit: 1, usages: [{ usedCount: 1 }] });
 * // => { isAllowed: false, limit: 1, used: 1 }
 * ```
 */
export function isWithinPerUserLimit(promo: {
  perUserLimit: number | null;
  usages: { usedCount: number }[];
}): UserLimitEvaluation {
  if (promo.perUserLimit === null) return { isAllowed: true };
  const usedCount = promo.usages[0]?.usedCount ?? 0;
  const isAllowed = usedCount < promo.perUserLimit;

  if (isAllowed) return { isAllowed: true };

  return { isAllowed: false, limit: promo.perUserLimit, used: usedCount };
}

/**
 * Evaluates whether a promotion still has remaining global redemption quota
 * across the entire platform.
 *
 * @remarks
 * A `null` `usageLimit` represents an uncapped campaign with no global quota
 * restriction. When a numeric limit is configured, redemption is permitted only
 * while `usedCount` is strictly less than `usageLimit`.
 *
 * @param promo - Promotion quota counters to evaluate.
 * @param promo.usageLimit - Maximum total redemptions allowed globally (`null` if unlimited).
 * @param promo.usedCount - Current number of global redemptions recorded for the promotion.
 * @returns A {@link UserLimitEvaluation} result indicating whether the promotion is
 * allowed, along with `limit` and `used` diagnostic counters when capped.
 *
 * @example
 * ```ts
 * isWithinGlobalUsageLimit({ usageLimit: 100, usedCount: 42 });
 * // => { isAllowed: true, limit: 100, used: 42 }
 *
 * isWithinGlobalUsageLimit({ usageLimit: null, usedCount: 500 });
 * // => { isAllowed: true }
 * ```
 */
export function isWithinGlobalUsageLimit(promo: {
  usageLimit: number | null;
  usedCount: number;
}): UserLimitEvaluation {
  if (promo.usageLimit === null) return { isAllowed: true };
  const isAllowed = promo.usedCount < promo.usageLimit;
  return { isAllowed, limit: promo.usageLimit, used: promo.usedCount };
}
