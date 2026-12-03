"use client";

import { toastWithButton } from "@/components/ui/toastWithButton";
import { ActionError, unwrap } from "@/lib/actionError";
import { useMutation } from "@tanstack/react-query";
import updateCartQuantity from "../actions/updateCartQuantity";
import type { Cart } from "../domain/types";
import { isItemSelectable } from "../selectors/selectCartGroups";
import { cartKeys } from "../utils/cartKeys";

export type UpdateCartQuantityInput = {
  itemId: string;
  quantity: number;
};

export default function useUpdateCartQuantity() {
  return useMutation({
    mutationKey: cartKeys.mutations.pricing,
    scope: { id: "cart" },
    mutationFn: async ({ itemId, quantity }: UpdateCartQuantityInput) => {
      return await unwrap(updateCartQuantity({ itemId, quantity }));
    },

    onMutate: async ({ itemId, quantity }, context) => {
      await context.client.cancelQueries({ queryKey: cartKeys.cart });

      context.client.setQueryData<Cart | null>(cartKeys.cart, (oldCart) => {
        if (!oldCart) return oldCart;

        const updatedItems = oldCart.items.map((item) =>
          item.id === itemId ? { ...item, quantity } : item
        );

        const updatedTotalQuantity = updatedItems.reduce(
          (sum, item) =>
            item.selected && isItemSelectable(item) ? sum + item.quantity : sum,
          0
        );

        return {
          ...oldCart,
          items: updatedItems,
          totalQuantity: updatedTotalQuantity,
        };
      });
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
          message:
            err.kind === "VALIDATION"
              ? "Invalid quantity. Please enter a value between 1 and 999."
              : err.message,
        });
        return;
      }

      toastWithButton({
        type: "error",
        message: "Something went wrong, Please try again later",
      });
    },

    onSuccess: (data, _variables, _onMutateResult, context) => {
      if (!data) return;

      const isLastCartMutation =
        context.client.isMutating({
          mutationKey: cartKeys.mutations.all,
        }) <= 1;

      if (isLastCartMutation) {
        context.client.setQueryData(cartKeys.cart, data.cart);

        if (data.isAdjusted) {
          toastWithButton({
            type: "success",
            message: `Adjusted to maximum available stock (${data.availableStock}).`,
          });
        }
      }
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
