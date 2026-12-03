"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { PromotionOverridesPayload } from "../schemas/promotionOverridesSchema";

export type VoucherOverridesMap = Record<string, string | null>;

const EMPTY_OVERRIDES: VoucherOverridesMap = Object.freeze({});

let committedOverridesState: VoucherOverridesMap = EMPTY_OVERRIDES;
const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getServerSnapshot(): VoucherOverridesMap {
  return EMPTY_OVERRIDES;
}

export function getCommittedVoucherOverrides(): VoucherOverridesMap {
  return committedOverridesState;
}

export function setCommittedVoucherOverrides(next: VoucherOverridesMap): void {
  const entries = Object.entries(next);
  if (entries.length === 0) {
    if (committedOverridesState === EMPTY_OVERRIDES) return;
    committedOverridesState = EMPTY_OVERRIDES;
    emitChange();
    return;
  }

  committedOverridesState = Object.freeze({ ...next });
  emitChange();
}

export function resetCommittedVoucherOverrides(): void {
  setCommittedVoucherOverrides(EMPTY_OVERRIDES);
}

/**
 * Removes any committed group override whose selected `promotionId` was dropped
 * by backend health/eligibility checks (`VOUCHER_OVERRIDE_REMOVED`).
 */
export function pruneCommittedVoucherOverridesByPromotionIds(
  removedPromotionIds: readonly string[]
): void {
  if (
    removedPromotionIds.length === 0 ||
    committedOverridesState === EMPTY_OVERRIDES
  ) {
    return;
  }

  const removedSet = new Set(removedPromotionIds);
  let changed = false;
  const next: VoucherOverridesMap = {};

  for (const [groupId, promotionId] of Object.entries(
    committedOverridesState
  )) {
    if (promotionId !== null && removedSet.has(promotionId)) {
      changed = true;
      continue;
    }
    next[groupId] = promotionId;
  }

  if (changed) {
    setCommittedVoucherOverrides(next);
  }
}

/**
 * Converts a groupId -> promotionId map into a deterministic, sorted array
 * matching `promotionOverridesSchema` for stable TanStack Query keys and payloads.
 */
export function toPromotionOverridesArray(
  overrides: VoucherOverridesMap
): PromotionOverridesPayload["overrides"] {
  return Object.entries(overrides)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([groupId, promotionId]) => ({
      groupId,
      promotionId,
    }));
}

export function useVoucherOverridesStore() {
  const committedOverrides = useSyncExternalStore(
    subscribe,
    getCommittedVoucherOverrides,
    getServerSnapshot
  );

  const overridesPayload = useMemo(
    () => toPromotionOverridesArray(committedOverrides),
    [committedOverrides]
  );

  return {
    committedOverrides,
    overridesPayload,
    setCommittedOverrides: setCommittedVoucherOverrides,
    resetCommittedOverrides: resetCommittedVoucherOverrides,
  };
}
