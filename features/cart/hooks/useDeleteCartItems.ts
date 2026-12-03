"use client";

import { toastWithButton } from "@/components/ui/toastWithButton";
import { ActionError, unwrap } from "@/lib/actionError";
import { useMutation } from "@tanstack/react-query";
import React from "react";
import deleteCartItems from "../actions/deleteCartItems";
import type { Cart } from "../domain/types";
import { isItemSelectable } from "../selectors/selectCartGroups";
import { cartKeys } from "../utils/cartKeys";

export type UseDeleteCartItemsOptions = {
  setSelectedItems?: React.Dispatch<React.SetStateAction<Set<string>>>;
};

export default function useDeleteCartItems(
  options: UseDeleteCartItemsOptions = {}
) {
  return useMutation({
    mutationKey: cartKeys.mutations.delete,
    scope: { id: "cart" },
    mutationFn: async (itemIdsInput: string[] | string) => {
      const itemIds = Array.isArray(itemIdsInput)
        ? itemIdsInput
        : [itemIdsInput];
      return await unwrap(deleteCartItems(itemIds));
    },

    onMutate: async (itemIdsInput, context) => {
      const itemIds = Array.isArray(itemIdsInput)
        ? itemIdsInput
        : [itemIdsInput];

      await context.client.cancelQueries({ queryKey: cartKeys.cart });

      const itemsToDelete = new Set(itemIds);

      context.client.setQueryData<Cart | null>(cartKeys.cart, (oldCart) => {
        if (!oldCart) return oldCart;

        const updatedItems = oldCart.items.filter(
          (item) => !itemsToDelete.has(item.id)
        );
        const updatedTotalQuantity = updatedItems.reduce(
          (sum, item) =>
            item.selected && isItemSelectable(item) ? sum + item.quantity : sum,
          0
        );

        return {
          ...oldCart,
          items: updatedItems,
          merchantGroups: oldCart.merchantGroups.map((group) => ({
            ...group,
            itemIds: group.itemIds.filter((id) => !itemsToDelete.has(id)),
          })),
          totalQuantity: updatedTotalQuantity,
        };
      });

      options.setSelectedItems?.((prev) => {
        const next = new Set(prev);
        for (const id of itemIds) {
          next.delete(id);
        }
        return next;
      });

      return { itemIds };
    },

    onError: (err, _variables, onMutateResult, context) => {
      if (
        context.client.isMutating({
          mutationKey: cartKeys.mutations.all,
        }) <= 1
      ) {
        void context.client.invalidateQueries({ queryKey: cartKeys.cart });
      }

      if (onMutateResult?.itemIds) {
        options.setSelectedItems?.((prev) => {
          const next = new Set(prev);
          for (const id of onMutateResult.itemIds) {
            next.add(id);
          }
          return next;
        });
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

    onSuccess: (updatedCart, itemIdsInput, _onMutateResult, context) => {
      const itemIds = Array.isArray(itemIdsInput)
        ? itemIdsInput
        : [itemIdsInput];

      const isLastCartMutation =
        context.client.isMutating({
          mutationKey: cartKeys.mutations.all,
        }) <= 1;

      if (isLastCartMutation) {
        context.client.setQueryData(cartKeys.cart, updatedCart);
      }

      const count = itemIds.length;
      toastWithButton({
        type: "success",
        message: `${count} ${count === 1 ? "item has" : "items have"} been removed`,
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
