"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ButtonPrimitive2 } from "@/components/ui/ButtonPrimitive";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import type {
  CartItem,
  CartItemAvailability,
  CatalogEntry,
  MerchantCartGroup,
} from "@/features/cart";
import useDeleteCartItems from "@/features/cart/hooks/useDeleteCartItems";
import { ImageWithSkeleton2 } from "@/features/product-reviews/components/ImageWithSkeleton";
import { formatCurrency } from "@/lib/utils";
import { Trash2 } from "lucide-react";
import Link from "next/link";
import React from "react";
import {
  CartVariantSelectPopover,
  hasInStockSiblingVariant,
} from "./CartVariantSelectPopover";
import { ToggleFavoriteButton } from "./ToggleFavoriteButton";

function getUnavailabilityLabel(availability: CartItemAvailability): string {
  if (availability.state === "OUT_OF_STOCK") {
    return "Out of stock";
  }
  if (availability.state === "UNAVAILABLE") {
    if (availability.reason === "MERCHANT_UNAVAILABLE") {
      return "Store closed";
    }
    return "Unavailable";
  }
  return "Unavailable";
}

export type UnavailableItemsSectionProps = {
  unavailableItems: CartItem[];
  allSelectableCount: number;
  merchantGroups: MerchantCartGroup[];
  productCatalogMap: Record<string, CatalogEntry>;
};

export function UnavailableItemsSection({
  unavailableItems,
  allSelectableCount,
  merchantGroups,
  productCatalogMap,
}: UnavailableItemsSectionProps) {
  const { mutate: deleteItems, isPending: isDeleting } = useDeleteCartItems();

  const merchantNameByItemId = React.useMemo(() => {
    const map = new Map<string, string>();
    for (const group of merchantGroups) {
      for (const itemId of group.itemIds) {
        map.set(itemId, group.merchant.name);
      }
    }
    return map;
  }, [merchantGroups]);

  const unavailableIds = React.useMemo(
    () => unavailableItems.map((item) => item.id),
    [unavailableItems]
  );

  if (unavailableItems.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-3">
      {allSelectableCount === 0 && (
        <div className="rounded-xl border border-dashed bg-muted/40 px-4 py-3 text-xs text-muted-foreground sm:text-sm">
          None of the items in your cart are currently available for checkout.
          Switch to an in-stock variant below or remove unavailable items.
        </div>
      )}

      <Card className="gap-0 overflow-hidden rounded-2xl py-0 shadow-xs">
        <div className="flex items-center justify-between gap-3 border-b bg-muted/30 px-4 py-3">
          <h2 className="text-sm font-semibold text-muted-foreground sm:text-base">
            Unavailable Items ({unavailableItems.length})
          </h2>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={isDeleting}
                className="h-8 text-xs font-medium text-muted-foreground hover:text-destructive"
              >
                Remove all unavailable
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>
                  Remove all {unavailableItems.length} unavailable{" "}
                  {unavailableItems.length === 1 ? "item" : "items"}?
                </AlertDialogTitle>
                <AlertDialogDescription>
                  Unavailable items will be permanently removed from your cart.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  disabled={isDeleting}
                  onClick={() => deleteItems(unavailableIds)}
                >
                  Remove all
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>

        <div className="divide-y">
          {unavailableItems.map((item) => {
            const productCatalog = productCatalogMap[item.productId];
            const isMerchantUnavailable =
              item.availability.state === "UNAVAILABLE" &&
              item.availability.reason === "MERCHANT_UNAVAILABLE";
            const canSwitchVariant =
              !isMerchantUnavailable &&
              hasInStockSiblingVariant(productCatalog, item.selectedVariant.id);

            const productHref = `/products/${item.productId}/${item.slug}?variantId=${item.selectedVariant.id}`;
            const merchantName = merchantNameByItemId.get(item.id);
            const statusLabel = getUnavailabilityLabel(item.availability);

            return (
              <div key={item.id} className="flex gap-3 p-4 sm:gap-4">
                <Checkbox
                  checked={false}
                  disabled
                  aria-label={`${item.name} (${statusLabel})`}
                  className="mt-1 shrink-0"
                />

                <div className="flex min-w-0 flex-1 flex-col gap-3">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <Link
                      href={productHref}
                      className="relative shrink-0 opacity-60"
                    >
                      <ImageWithSkeleton2
                        src={item.selectedVariant.imageUrl}
                        alt={item.name}
                        width={80}
                        height={80}
                        className="aspect-square size-18 overflow-hidden rounded-lg object-cover grayscale sm:size-20"
                      />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                      <div className="flex min-w-0 flex-col items-start gap-1.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <Badge variant="secondary" className="text-[11px]">
                            {statusLabel}
                          </Badge>
                          {merchantName && (
                            <span className="truncate text-xs text-muted-foreground">
                              • {merchantName}
                            </span>
                          )}
                        </div>

                        <Link
                          href={productHref}
                          className="line-clamp-2 text-sm leading-snug font-medium opacity-60 transition-opacity hover:opacity-100 sm:text-base"
                        >
                          {item.name}
                        </Link>

                        <CartVariantSelectPopover
                          item={item}
                          productCatalog={productCatalog}
                          interactive={canSwitchVariant}
                        />
                      </div>

                      <div className="shrink-0 opacity-60 sm:text-right">
                        <span className="text-sm font-semibold sm:text-base">
                          {formatCurrency(
                            item.selectedVariant.price.originalPrice
                          )}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2">
                    <ToggleFavoriteButton
                      isFavorited={item.isFavoritedByUser}
                      productId={item.productId}
                    />

                    <ButtonPrimitive2
                      type="button"
                      aria-label={`Remove ${item.name} from cart`}
                      title="Remove item"
                      disabled={isDeleting}
                      onClick={() => deleteItems(item.id)}
                      className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-destructive"
                    >
                      <Trash2 className="size-4" />
                    </ButtonPrimitive2>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
