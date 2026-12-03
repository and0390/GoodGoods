"use client";

import { toastWithButton } from "@/components/ui/toastWithButton";
import type { Cart } from "@/features/cart/domain/types";
import { cartKeys } from "@/features/cart/utils/cartKeys";
import { useMutation } from "@tanstack/react-query";
import { toggleFavorite } from "../_actions/toggleFavorite";

export default function useToggleFavorite(productId: string) {
  const toasterId = `toasterId-${productId}`;

  return useMutation({
    mutationFn: async () => {
      const { data, serverError } = await toggleFavorite(productId);

      if (data) {
        toastWithButton({
          id: toasterId,
          type: data.success ? "success" : "error",
          message: data.message,
        });
      } else if (serverError) {
        toastWithButton({
          id: toasterId,
          type: "error",
          message:
            typeof serverError === "string"
              ? serverError
              : serverError.message,
        });
      }
    },

    onMutate: async (_, context) => {
      await context.client.cancelQueries({ queryKey: cartKeys.cart });

      let previousIsFavorited: boolean | undefined;

      context.client.setQueryData<Cart | null>(cartKeys.cart, (oldCart) => {
        if (!oldCart) return oldCart;

        const matchingItem = oldCart.items.find(
          (item) => item.productId === productId
        );
        if (!matchingItem) return oldCart;

        previousIsFavorited = matchingItem.isFavoritedByUser;
        const nextIsFavorited = !previousIsFavorited;

        return {
          ...oldCart,
          items: oldCart.items.map((item) =>
            item.productId === productId
              ? { ...item, isFavoritedByUser: nextIsFavorited }
              : item
          ),
        };
      });

      return { previousIsFavorited };
    },

    networkMode: "offlineFirst",
    scope: { id: `toggleFavorite-${productId}` },

    onError: (_err, _variables, onMutateResult, context) => {
      const previousIsFavorited = onMutateResult?.previousIsFavorited;
      if (previousIsFavorited === undefined) return;

      context.client.setQueryData<Cart | null>(cartKeys.cart, (oldCart) => {
        if (!oldCart) return oldCart;

        return {
          ...oldCart,
          items: oldCart.items.map((item) =>
            item.productId === productId
              ? { ...item, isFavoritedByUser: previousIsFavorited }
              : item
          ),
        };
      });
    },
  });
}
