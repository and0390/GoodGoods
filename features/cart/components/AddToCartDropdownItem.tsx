"use client";

import { ProductCartItem } from "@/app/(shared)/_types/product";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { usePathname, useRouter } from "next/navigation";
import React from "react";
import useAddToCartMutation, {
  CartItemPayload,
} from "../hooks/useAddToCartMutation";

export default function AddToCartDropdownItem({
  item,
  isAuthenticated,
  ...props
}: React.ComponentProps<typeof DropdownMenuItem> & {
  item: CartItemPayload;
  isAuthenticated: boolean;
}) {
  const { mutate, isPending } = useAddToCartMutation();
  const router = useRouter();
  const pathName = usePathname();

  const handleOnClick = () => {
    if (!isAuthenticated) return router.push(`/login?redirect=${pathName}`);
    mutate({ item });
  };

  return (
    <DropdownMenuItem disabled={isPending} onClick={handleOnClick} {...props}>
      Add to Cart
    </DropdownMenuItem>
  );
}
