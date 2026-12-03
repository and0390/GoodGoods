import { toastWithButton } from "@/components/ui/toastWithButton";
import { ActionError, unwrap } from "@/lib/actionError";
import { useMutation } from "@tanstack/react-query";
import updateCartItemSelection from "../actions/updateCartItemSelection";
import type { Cart } from "../domain/types";
import {
  type CheckboxSelection,
  isItemSelectable,
} from "../selectors/selectCartGroups";
import { cartKeys } from "../utils/cartKeys";

export type UpdateCartItemSelectionInput = {
  itemId: string[] | string;
  selected: CheckboxSelection;
};

/**
 * Normalizes a 3-state checkbox toggle (`boolean | "indeterminate"`) into the
 * target boolean state: toggling from `"indeterminate"` selects all target items.
 */
export function resolveSelectionToggleTarget(
  selected: CheckboxSelection
): boolean {
  return selected === "indeterminate" ? true : selected;
}

export default function useCartItemSelection() {
  return useMutation({
    mutationKey: cartKeys.mutations.selection,
    scope: { id: "cart" },
    mutationFn: async ({ itemId, selected }: UpdateCartItemSelectionInput) => {
      const itemIds = Array.isArray(itemId) ? itemId : [itemId];
      const targetSelected = resolveSelectionToggleTarget(selected);
      return await unwrap(
        updateCartItemSelection({ itemIds, selected: targetSelected })
      );
    },

    onMutate: async ({ itemId, selected }, context) => {
      await context.client.cancelQueries({ queryKey: cartKeys.cart });

      const targetSelected = resolveSelectionToggleTarget(selected);

      context.client.setQueryData<Cart | null>(cartKeys.cart, (oldCart) => {
        if (!oldCart) return oldCart;

        const itemIds = Array.isArray(itemId) ? itemId : [itemId];
        const itemToUpdateSet = new Set(itemIds);

        return {
          ...oldCart,
          items: oldCart.items.map((item) => {
            if (!itemToUpdateSet.has(item.id)) return item;
            if (!isItemSelectable(item)) return item;
            return { ...item, selected: targetSelected };
          }),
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
          message: err.message,
        });
        return;
      }

      toastWithButton({
        type: "error",
        message: "Something went wrong, Please try again later",
      });
    },

    onSuccess: (data, _variables, _onMutateResult, context) => {
      const isLastCartMutation =
        context.client.isMutating({
          mutationKey: cartKeys.mutations.all,
        }) <= 1;

      if (isLastCartMutation) {
        context.client.setQueryData(cartKeys.cart, data);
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
