"use client";

import { fetcher } from "@/app/(shared)/_lib/api";
import { apiSchema } from "@/app/(shared)/_lib/apiSchema";
import { toastWithButton } from "@/components/ui/toastWithButton";
import { HttpError } from "@/lib/httpError";
import { useMutation } from "@tanstack/react-query";
import type { Cart } from "../domain/types";
import { cartKeys } from "../utils/cartKeys";

export type ChangeCartVariantInput = {
  itemId: string;
  variantId?: string;
};

export type UseChangeCartVariantOptions = {
  onOutOfStock?: () => void;
  onSuccess?: () => void;
};

export default function useChangeCartVariant(
  options: UseChangeCartVariantOptions = {}
) {
  return useMutation({
    mutationKey: cartKeys.mutations.variant,
    scope: { id: "cart" },
    mutationFn: async ({ itemId, variantId }: ChangeCartVariantInput) => {
      const { body } = apiSchema.parse(
        await fetcher.patch(`/api/cart/items/${itemId}`, {
          body: JSON.stringify({ variantId }),
        })
      );
      return body as Cart;
    },

    onMutate: async (_variables, context) => {
      await context.client.cancelQueries({ queryKey: cartKeys.cart });
    },

    onSuccess: (data, _variables, _onMutateResult, context) => {
      const isLastCartMutation =
        context.client.isMutating({
          mutationKey: cartKeys.mutations.all,
        }) <= 1;

      if (isLastCartMutation) {
        context.client.setQueryData(cartKeys.cart, data);
      }

      options.onSuccess?.();
    },

    onError: (err, _variables, _onMutateResult, context) => {
      if (
        context.client.isMutating({
          mutationKey: cartKeys.mutations.all,
        }) <= 1
      ) {
        void context.client.invalidateQueries({ queryKey: cartKeys.cart });
      }

      if (err instanceof HttpError) {
        if (err.statusCode === 422 && err.code === "OUT_OF_STOCK") {
          options.onOutOfStock?.();
          return;
        }
        toastWithButton({
          type: "error",
          message: err.message,
        });
        return;
      }

      toastWithButton({
        type: "error",
        message: "Something went wrong, Please try again later",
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
