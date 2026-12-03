"use client";

import { fetcher } from "@/app/(shared)/_lib/api";
import { apiSchema } from "@/app/(shared)/_lib/apiSchema";
import { useIsMutating, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import type { Cart } from "../domain/types";
import { cartKeys } from "../utils/cartKeys";

type ReconcileResponseBody = {
  cart: Cart | null;
  hasChanges: boolean;
};

function buildReconcileFingerprint(cart: Cart): string {
  const warningSignature = cart.warnings
    .map((w) => `${w.code}:${w.itemId ?? ""}:${w.promotionId ?? ""}:${w.message}`)
    .join("|");
  return `${cart.id}:${warningSignature}`;
}

/**
 * Persists in-memory health adjustments (`needsReconciliation: true`) to PostgreSQL
 * via a single idempotent `POST /api/cart/reconcile` call when no user cart mutations
 * are in flight.
 *
 * @remarks
 * Verified against `app/api/cart/reconcile/route.ts`: out-of-stock and unavailable-merchant
 * items are soft-deselected (`updateMany({ data: { selected: false } })`), never hard-deleted.
 * Preserves existing `warnings` in the client cache so `<CartWarningsBanner />` stays visible
 * until dismissed by the buyer.
 */
export function useCartReconcileEffect(cart: Cart | null | undefined): void {
  const queryClient = useQueryClient();
  const inFlightCartMutations = useIsMutating({
    mutationKey: cartKeys.mutations.all,
  });
  const reconciledFingerprintRef = useRef<string | null>(null);

  useEffect(() => {
    if (!cart?.needsReconciliation) return;
    if (inFlightCartMutations > 0) return;

    const fingerprint = buildReconcileFingerprint(cart);
    if (reconciledFingerprintRef.current === fingerprint) return;
    reconciledFingerprintRef.current = fingerprint;

    let cancelled = false;

    void (async () => {
      try {
        const { body } = apiSchema.parse(
          await fetcher.post("/api/cart/reconcile")
        );
        if (cancelled) return;

        const payload = body as ReconcileResponseBody;
        if (!payload?.cart) return;

        queryClient.setQueryData<Cart | null>(cartKeys.cart, (current) => {
          if (!current) return payload.cart;
          return {
            ...payload.cart!,
            warnings:
              current.warnings.length > 0
                ? current.warnings
                : payload.cart!.warnings,
            needsReconciliation: false,
          };
        });
      } catch {
        // Non-fatal background sync: allow retry if fingerprint changes later
        reconciledFingerprintRef.current = null;
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [cart, inFlightCartMutations, queryClient]);
}
