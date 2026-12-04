"use client";

import { Button } from "@/components/ui/button";
import { ButtonPrimitive2 } from "@/components/ui/ButtonPrimitive";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Credenza,
  CredenzaBody,
  CredenzaClose,
  CredenzaContent,
  CredenzaDescription,
  CredenzaFooter,
  CredenzaHeader,
  CredenzaTitle,
  CredenzaTrigger,
} from "@/components/ui/credenza";
import { Separator } from "@/components/ui/separator";
import type {
  CartItem,
  CartPriceBreakdownItem,
  CatalogEntry,
} from "@/features/cart";
import useCartItemSelection from "@/features/cart/hooks/useCartItemSelection";
import useDeleteCartItems from "@/features/cart/hooks/useDeleteCartItems";
import useUpdateCartQuantity from "@/features/cart/hooks/useUpdateCartQuantity";
import { ImageWithSkeleton2 } from "@/features/product-reviews/components/ImageWithSkeleton";
import DiscountBadge from "@/features/products/components/DiscountBadge";
import QuantityInputGroup from "@/features/products/components/QuantityInputGroup";
import TicketChecklist from "@/features/products/components/TicketChecklist";
import { cn, formatCurrency } from "@/lib/utils";
import { Trash2, Truck } from "lucide-react";
import Link from "next/link";
import React from "react";
import { useDebouncedCallback } from "use-debounce";
import { CartVariantSelectPopover } from "./CartVariantSelectPopover";
import { ToggleFavoriteButton } from "./ToggleFavoriteButton";

function CartItemPriceBreakdown({
  detailList,
  children,
}: {
  detailList: CartPriceBreakdownItem[];
  children: React.ReactNode;
}) {
  if (detailList.length === 0) return <>{children}</>;

  return (
    <Credenza>
      <CredenzaTrigger asChild>{children}</CredenzaTrigger>
      <CredenzaContent className="z-100 sm:max-w-md">
        <CredenzaHeader>
          <CredenzaTitle>Price Detail</CredenzaTitle>
          <CredenzaDescription className="sr-only">
            Detailed promotional breakdown per unit
          </CredenzaDescription>
        </CredenzaHeader>
        <CredenzaBody className="flex w-full flex-col gap-3 py-2">
          {detailList.map(({ id, title, amountLabel }) => {
            const isFinalPrice = id === "FINAL_PRICE";
            const isOriginalPrice = id === "ORIGINAL_PRICE";
            const isPromotion = !isFinalPrice && !isOriginalPrice;

            return (
              <React.Fragment key={id}>
                {isFinalPrice && <Separator />}
                <div className="flex w-full items-center justify-between gap-4">
                  <p
                    className={cn(
                      "text-sm",
                      isFinalPrice ? "font-bold" : "font-normal"
                    )}
                  >
                    {title}
                  </p>
                  <p
                    className={cn(
                      "text-sm",
                      (isFinalPrice || isOriginalPrice) && "font-bold",
                      isPromotion && "text-muted-foreground",
                      isFinalPrice && "text-primary"
                    )}
                  >
                    {amountLabel}
                  </p>
                </div>
              </React.Fragment>
            );
          })}
          <p className="text-xs text-muted-foreground">
            Reflects unit pricing based on your currently selected cart items
            and applied vouchers.
          </p>
        </CredenzaBody>
        <CredenzaFooter className="lg:hidden">
          <CredenzaClose asChild>
            <Button className="h-11 w-full">Got it</Button>
          </CredenzaClose>
        </CredenzaFooter>
      </CredenzaContent>
    </Credenza>
  );
}

export type CartLineItemRowProps = {
  item: CartItem;
  productCatalog?: CatalogEntry;
} & React.ComponentProps<"div">;

export function CartLineItemRow({
  item,
  productCatalog,
  className,
  ...props
}: CartLineItemRowProps) {
  const { mutate: toggleSelection } = useCartItemSelection();
  const { mutate: updateQuantity } = useUpdateCartQuantity();
  const { mutate: deleteItem, isPending: isDeleting } = useDeleteCartItems();

  const debouncedUpdateQuantity = useDebouncedCallback(
    (nextQuantity: number) => {
      updateQuantity({ itemId: item.id, quantity: nextQuantity });
    },
    300
  );

  const {
    id: variantId,
    imageUrl,
    price,
    stock,
    hasPromotion,
    hasFreeShipping,
    promotionBreakdown,
  } = item.selectedVariant;

  const productHref = `/products/${item.productId}/${item.slug}?variantId=${variantId}`;

  const hasAppliedVoucher =
    hasPromotion && promotionBreakdown.vouchers.length > 0;

  const displayedPrice = formatCurrency(
    hasPromotion ? price.finalPrice : price.originalPrice
  );

  const hasPriceDrop = hasPromotion && price.originalPrice > price.finalPrice;

  const { availability } = item;
  const isLowStock = availability.state === "OK" && availability.isLowStock;
  const maxQuantity =
    availability.state === "QUANTITY_ADJUSTED"
      ? availability.availableStock
      : stock;

  return (
    <div className={cn("flex gap-3 p-4 sm:gap-4", className)} {...props}>
      <Checkbox
        checked={item.selected}
        onCheckedChange={(checked) =>
          toggleSelection({ itemId: item.id, selected: checked })
        }
        aria-label={`Select ${item.name}`}
        className="mt-1 shrink-0"
      />

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex items-start gap-3 sm:gap-4">
          <Link href={productHref} className="relative shrink-0">
            <ImageWithSkeleton2
              src={imageUrl}
              alt={item.name}
              width={80}
              height={80}
              className="aspect-square size-18 overflow-hidden rounded-lg object-cover sm:size-20"
            />
            {hasPromotion && price.totalDiscountPercent > 0 && (
              <DiscountBadge value={price.totalDiscountPercent} />
            )}
          </Link>

          <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
            <div className="flex min-w-0 flex-col items-start gap-1.5">
              <Link
                href={productHref}
                className="line-clamp-2 text-sm leading-snug font-medium sm:text-base"
              >
                {item.name}
              </Link>

              <div className="flex flex-wrap items-center gap-1.5">
                <CartVariantSelectPopover
                  item={item}
                  productCatalog={productCatalog}
                />
                {!hasFreeShipping && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    <Truck className="size-3" />
                    Free Shipping
                  </span>
                )}
              </div>
            </div>

            <div className="flex shrink-0 flex-col sm:items-end">
              {hasAppliedVoucher ? (
                <CartItemPriceBreakdown
                  detailList={promotionBreakdown.detailList}
                >
                  <ButtonPrimitive2
                    type="button"
                    aria-label={`View price breakdown for ${item.name}`}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-sm text-sm font-bold text-primary sm:text-base"
                  >
                    <span>{displayedPrice}</span>
                    <TicketChecklist className="size-4 shrink-0" />
                  </ButtonPrimitive2>
                </CartItemPriceBreakdown>
              ) : (
                <span className="text-sm font-bold text-foreground sm:text-base">
                  {displayedPrice}
                </span>
              )}

              {hasPriceDrop && (
                <span className="text-xs text-muted-foreground line-through sm:text-sm">
                  {formatCurrency(price.originalPrice)}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-1">
          <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-3">
            {isLowStock && (
              <span className="text-xs font-medium text-amber-600 dark:text-amber-400">
                Only {stock} left
              </span>
            )}

            <ToggleFavoriteButton
              isFavorited={item.isFavoritedByUser}
              productId={item.productId}
            />

            <ButtonPrimitive2
              type="button"
              aria-label={`Remove ${item.name} from cart`}
              title="Remove item"
              disabled={isDeleting}
              onClick={() => {
                debouncedUpdateQuantity.cancel();
                deleteItem(item.id);
              }}
              className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-destructive"
            >
              <Trash2 className="size-4" />
            </ButtonPrimitive2>

            <QuantityInputGroup
              key={item.id}
              max={maxQuantity}
              initialValue={item.quantity}
              onQuantityChange={(quantity) => {
                if (quantity === item.quantity) {
                  debouncedUpdateQuantity.cancel();
                  return;
                }
                debouncedUpdateQuantity(quantity);
              }}
            />
          </div>

          {availability.state === "QUANTITY_ADJUSTED" && (
            <p className="text-right text-xs font-medium text-amber-600 dark:text-amber-400">
              Max. {availability.availableStock} left (adjusted from{" "}
              {availability.previousQuantity})
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
