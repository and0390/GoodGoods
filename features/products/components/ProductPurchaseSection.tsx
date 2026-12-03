"use client";

import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { ProductDetail, Variant } from "@/shared/_types/productDetail";
import { ShieldCheck, Truck } from "lucide-react";
import React from "react";
import AddToCartButton from "./AddToCartButton";
import QuantityInputGroup from "./QuantityInputGroup";
import ShippingInformationDialog from "./ShippingInformationDialog";

type ProductPurchaseSectionProps = {
  product: ProductDetail;
  isAuthenticated: boolean;
  variant: Variant | null;
  selectedVariant: Record<string, string>;
  setSelectedVariant: React.Dispatch<
    React.SetStateAction<Record<string, string>>
  >;
};

export default function ProductPurchaseSection({
  product,
  isAuthenticated,
  selectedVariant,
  variant,
  setSelectedVariant,
}: ProductPurchaseSectionProps) {
  const [quantityState, setQuantityState] = React.useState({
    quantity: 1,
    isOverStock: false,
  });

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-start">
        <p className="flex-none basis-30 text-start text-sm text-muted-foreground">
          Shipping
        </p>
        <div className="flex flex-col">
          <div className="flex gap-2">
            <Truck className="size-5 flex-none text-green-600" />
            <ShippingInformationDialog />
          </div>
          <p className="ms-7 text-xs font-normal text-muted-foreground">
            Get a voucher up to Rp10.000 if your order is late
          </p>
        </div>
      </div>

      <div className="flex items-center">
        <p className="flex-none basis-30 text-start text-sm text-muted-foreground">
          GoodGoods
          <br /> Guarantee
        </p>
        <div className="flex items-center gap-2">
          <ShieldCheck className="size-5 flex-none text-primary" />
          <p className="min-w-0 text-sm font-normal text-card-foreground">
            10 - Day Return Policy &middot; 100% Original &middot; Cash On
            Delivery
          </p>
        </div>
      </div>

      {variant && (
        <div className="flex flex-col gap-1">
          <div className="flex items-center">
            <label
              htmlFor="quantityInput"
              className="flex-none basis-30 text-sm font-normal text-muted-foreground"
            >
              Quantity
            </label>

            <div className="flex items-center gap-3">
              <QuantityInputGroup
                max={variant.stock}
                onQuantityChange={(quantity, isOverStock) =>
                  setQuantityState({ quantity, isOverStock })
                }
              />
              <span
                className="text-xs font-normal text-muted-foreground"
                id="stockError"
              >
                {variant.stock} available
              </span>
            </div>
          </div>
          {quantityState.isOverStock && (
            <div className="flex">
              <div className="flex-none basis-30" />
              <p
                id="quantity-error"
                role="alert"
                className="text-sm text-destructive"
              >
                Stock is not sufficient
              </p>
            </div>
          )}
        </div>
      )}

      <div className="flex flex-col gap-5">
        {product.options.map((option) => {
          return (
            <div key={option.id} className="flex">
              <p className="flex-none basis-30 text-start text-sm text-muted-foreground">
                {option.name}
              </p>
              <ToggleGroup
                type="single"
                className="flex-wrap"
                variant="outline"
                value={selectedVariant[option.id]}
                onValueChange={(valueId) => {
                  if (!valueId) return;
                  setSelectedVariant((prev) => ({
                    ...prev,
                    [option.id]: valueId,
                  }));
                }}
              >
                {option.values.map((value) => (
                  <ToggleGroupItem key={value.id} value={value.id}>
                    {value.value}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>
          );
        })}
      </div>

      <div className="flex gap-3">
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
        <Button variant="default" className="h-12 px-15 text-base">
          Buy Now
        </Button>
      </div>
    </div>
  );
}
