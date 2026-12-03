"use client";

import { ProductDetail, Variant } from "@/app/(shared)/_types/productDetail";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { formatCurrency } from "@/lib/utils";
import { IconShoppingCartPlus } from "@tabler/icons-react";
import Image from "next/image";

import AddToCartButton from "@/features/products/components/AddToCartButton";
import QuantityInputGroup from "@/features/products/components/QuantityInputGroup";
import React from "react";
import useIsDesktop from "../../../hooks/useDesktop";

type AddToCartPanelProps = {
  product: ProductDetail;
  isAuthenticated: boolean;
  variant: Variant | null;
};

export default function AddToCartPanel({
  product,
  isAuthenticated,
  variant,
}: AddToCartPanelProps) {
  const { name, imageUrls } = product;

  const [quantityState, setQuantityState] = React.useState({
    quantity: 1,
    isOverStock: false,
  });

  const isLg = useIsDesktop();

  return (
    <Sheet key={isLg ? "desktop-close" : "mobile-open"}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          className="h-12 w-[216px] flex-1 rounded-full px-0 text-sm md:flex-none"
        >
          <IconShoppingCartPlus className="hidden lg:inline" />
          Add to Cart
        </Button>
      </SheetTrigger>
      <SheetContent side="bottom" className="z-70 pt-4">
        <SheetHeader className="sr-only">
          <SheetTitle>Add to Cart</SheetTitle>
          <SheetDescription>
            Choose the quantity you want to add to your cart before confirming.
          </SheetDescription>
        </SheetHeader>
        <div className="flex w-full gap-2 px-4">
          <Image
            src={imageUrls[0]}
            alt={`${name} preview 1`}
            height={120}
            width={120}
            className="size-30 flex-none object-contain"
          />
          {variant && (
            <div className="flex flex-1 flex-col">
              <h2 className="text-lg font-semibold text-red-700">
                {formatCurrency(variant.price.finalPrice)}
              </h2>
              <p className="text-sm font-normal text-muted-foreground">
                Stock: {variant.stock}
              </p>
            </div>
          )}
        </div>

        {variant && (
          <div className="flex w-full items-center justify-between px-4">
            <label htmlFor="quantityInput" className="text-sm font-normal">
              Quantity
            </label>

            <QuantityInputGroup
              className="[&_button]:size-7 [&>input]:h-7 [&>input]:w-8"
              max={variant.stock}
              onQuantityChange={(quantity, isOverStock) =>
                setQuantityState({ quantity, isOverStock })
              }
            />
          </div>
        )}
        <SheetFooter>
          <SheetClose asChild>
            <AddToCartButton
              quantity={quantityState.quantity}
              isAuthenticated={isAuthenticated}
              item={{
                quantity: 1,
                name: product.name,
                selectedVariant: {
                  id: product.defaultVariantId,
                },
              }}
            />
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
