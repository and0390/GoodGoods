"use client";

import { Cart } from "@/features/cart/domain/types";
import { toastWithButton } from "@/components/ui/toastWithButton";
import useMutationCartBase from "./useMutationCartBase";
import addToFavorites from "../_actions/addToFavorites";
import { useMutation } from "@tanstack/react-query";
import { cartKeys } from "@/features/cart/utils/cartKeys";

export default function useAddToFavorites() {
  return useMutation({
    mutationFn: async (productId: string, context) => {
      const cart = context.client.getQueryData<Cart>([...cartKeys.cart]);

      await addToFavorites(productId);
    },
    onMutate: async (productId, context) => {
      await context.client.cancelQueries({ queryKey: ["cart"] });

      const previousCart = context.client.getQueryData<Cart>(["cart"]);

      // context.client.setQueryData<Cart>(["cart"], (oldCart) => {
      //   if (!oldCart) {
      //     return oldCart;
      //   }

      //   // const updatedItems = oldCart.items.map((item) =>
      //   //   // item.product.id === productId
      //   //     ? item.isFavoritedByUser
      //   //       ? item
      //   //       : { ...item, isFavoritedByUser: !item.isFavoritedByUser }
      //   //     : item
      //   // );
      //   return {
      //     ...oldCart,
      //     items: updatedItems,
      //   };
      // });

      return { previousCart };
    },
  });
}
