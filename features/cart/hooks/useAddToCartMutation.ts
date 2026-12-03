"use client";

import type { Cart, CartItem, SelectedVariant } from "../domain/types";
import { toastWithButton } from "@/components/ui/toastWithButton";
import { ActionError, unwrap } from "@/lib/actionError";
import { createId } from "@paralleldrive/cuid2";
import { useMutation } from "@tanstack/react-query";
import { addToCart } from "../../../app/(main)/_actions/addToCart";
import { cartKeys } from "../utils/cartKeys";
import type { StrictOmit } from "@/types/strictOmit";

type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/**
 * Minimal client payload accepted when optimistically adding a product variant to the cart.
 *
 * @remarks
 * Makes `availability` optional so storefront product cards do not need to construct
 * cart health metadata upfront; {@link updater} defaults optimistic items to `"OK"`.
 */
export type CartItemPayload = PartialBy<
  StrictOmit<CartItem, "selectedVariant">,
  "id" | "isFavoritedByUser" | "productId" | "slug" | "availability"
> & {
  selectedVariant: PartialBy<
    SelectedVariant,
    | "hasFreeShipping"
    | "sku"
    | "promotionBreakdown"
    | "weight"
    | "hasPromotion"
    | "imageUrl"
    | "price"
  >;
};

/**
 * Optimistically merges an added variant or quantity increment into the cached {@link Cart}.
 *
 * @param oldCart - Current cached cart snapshot, if loaded.
 * @param item - Partial item metadata supplied by the caller.
 * @param increment - Positive unit quantity being added.
 * @returns Optimistically updated cart snapshot, or `undefined` when no cache entry exists.
 */
function updater(
  oldCart: Cart | undefined,
  item: CartItemPayload,
  increment: number
) {
  if (!oldCart) return oldCart;

  const targetVariantId = item.selectedVariant.id;
  const itemUnitPrice = item.selectedVariant.price?.finalPrice ?? 0;
  const priceDelta = itemUnitPrice * increment;

  const alreadyExists = oldCart.items.some(
    (cartItem) => cartItem.selectedVariant.id === targetVariantId
  );

  if (alreadyExists) {
    return {
      ...oldCart,
      items: oldCart.items.map((cartItem) =>
        cartItem.selectedVariant.id === targetVariantId
          ? { ...cartItem, quantity: cartItem.quantity + increment }
          : cartItem
      ),
      totalQuantity: oldCart.totalQuantity + increment,
      subtotal: oldCart.subtotal + priceDelta,
    };
  }

  const {
    id: itemId = createId(),
    selected = false,
    isFavoritedByUser = false,
    name,
    productId = "unknown",
    slug = "unknown",
    availability,
    selectedVariant: {
      id: variantId,
      stock,
      price = {
        finalPrice: 0,
        originalPrice: 0,
        totalDiscountPercent: 0,
      },
      hasPromotion = false,
      hasFreeShipping = false,
      imageUrl = "unknown",
      promotionBreakdown = {
        detailList: [],
        vouchers: [],
        productDiscount: null,
      },
      sku = "unknown",
      weight = 0,
    },
  } = item;

  const newCartItem: CartItem = {
    id: itemId,
    name,
    selected,
    isFavoritedByUser,
    selectedVariant: {
      stock,
      promotionBreakdown,
      id: variantId,
      hasPromotion,
      imageUrl,
      hasFreeShipping,
      price,
      sku,
      weight,
    },
    quantity: increment,
    availability: availability ?? {
      state: "OK",
      isLowStock: stock <= 5,
    },
    productId,
    slug,
  };

  return {
    ...oldCart,
    items: [newCartItem, ...oldCart.items],
    totalQuantity: oldCart.totalQuantity + increment,
    subtotal: oldCart.subtotal + priceDelta,
  };
}

/**
 * TanStack Query mutation hook for adding a product variant to the cart with
 * optimistic cache updates, rollback on failure, and post-settlement invalidation.
 *
 * @returns Configured `UseMutationResult` invoking the `addToCart` Server Action.
 */
export default function useAddToCartMutation() {
  return useMutation({
    mutationKey: cartKeys.mutations.add,
    scope: { id: "cart" },
    mutationFn: async ({
      item,
      increment = 1,
    }: {
      item: CartItemPayload;
      increment?: number;
    }) => {
      const variantId = item.selectedVariant.id;
      const res = await unwrap(addToCart({ variantId, increment }));
      return res;
    },
    onMutate: async ({ item, increment = 1 }, context) => {
      await context.client.cancelQueries({ queryKey: [...cartKeys.cart] });

      context.client.setQueryData<Cart>([...cartKeys.cart], (oldCart) =>
        updater(oldCart, item, increment)
      );
    },
    onSuccess: () => {
      toastWithButton({
        type: "success",
        message: "Successfully added to cart",
      });
    },
    onSettled: (_data, _error, _variables, _onMutateResult, context) => {
      if (
        context.client.isMutating({
          mutationKey: cartKeys.mutations.all,
        }) <= 1
      ) {
        void context.client.invalidateQueries({
          queryKey: [...cartKeys.cart],
          exact: true,
        });
      }
    },
    onError: (err) => {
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
  });
}
