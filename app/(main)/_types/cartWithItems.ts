import { CartItem } from "@/features/cart/domain/types";

export type CartItems = Omit<CartItem, "product"> & {
  product: Pick<CartItem["product"], "id" | "name" | "imageUrl" | "price">;
};
