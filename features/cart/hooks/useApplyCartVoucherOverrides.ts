"use client";

import { toastWithButton } from "@/components/ui/toastWithButton";
import { ActionError, unwrap } from "@/lib/actionError";
import { useMutation } from "@tanstack/react-query";
import applyCartVoucherOverrides from "../actions/applyCartVoucherOverrides";
import {
  setCommittedVoucherOverrides,
  toPromotionOverridesArray,
  type VoucherOverridesMap,
} from "../stores/useVoucherOverridesStore";
import { cartKeys } from "../utils/cartKeys";

export function useApplyCartVoucherOverrides() {
  return useMutation({
    mutationKey: cartKeys.mutations.overrides,
    scope: { id: "cart" },
    mutationFn: async (overridesMap: VoucherOverridesMap) => {
      const overrides = toPromotionOverridesArray(overridesMap);
      return await unwrap(applyCartVoucherOverrides({ overrides }));
    },

    onSuccess: (updatedCart, overridesMap, _onMutateResult, context) => {
      setCommittedVoucherOverrides(overridesMap);

      const isLastCartMutation =
        context.client.isMutating({
          mutationKey: cartKeys.mutations.all,
        }) <= 1;

      if (isLastCartMutation && updatedCart !== undefined) {
        context.client.setQueryData(cartKeys.cart, updatedCart);
      }
    },

    onError: (err, _variables, _onMutateResult, context) => {
      if (
        context.client.isMutating({
          mutationKey: cartKeys.mutations.all,
        }) <= 1
      ) {
        void context.client.invalidateQueries({ queryKey: cartKeys.cart });
      }

      if (err instanceof ActionError) {
        toastWithButton({
          type: "error",
          message: err.message,
        });
        return;
      }

      toastWithButton({
        type: "error",
        message: "Failed to apply voucher selection. Please try again.",
      });
    },

    onSettled: (_data, _error, _variables, _onMutateResult, context) => {
      if (
        context.client.isMutating({
          mutationKey: cartKeys.mutations.all,
        }) <= 1
      ) {
        void context.client.invalidateQueries({
          queryKey: cartKeys.vouchersAll(),
        });
      }
    },
  });
}

export default useApplyCartVoucherOverrides;
