"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { ButtonPrimitive2 } from "@/components/ui/ButtonPrimitive";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type {
  CartItem,
  CatalogEntry,
  CatalogVariant,
  Option,
} from "@/features/cart";
import useChangeCartVariant from "@/features/cart/hooks/useChangeCartVariant";
import encodeVariantKey from "@/features/products/utils/encodeVariantKey";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import React from "react";

function buildSelectedOptions(
  variant: CatalogVariant | undefined,
  options: Option[]
): Record<string, string> {
  const selected: Record<string, string> = {};
  if (!variant) return selected;

  for (const option of options) {
    const matched = option.values.find((value) =>
      variant.optionValueIds.includes(value.id)
    );
    if (matched) {
      selected[option.id] = matched.id;
    }
  }

  return selected;
}

export function getSelectedOptionLabels(
  productCatalog: CatalogEntry | undefined,
  variantId: string
): string[] {
  if (!productCatalog || productCatalog.options.length === 0) return [];

  const currentVariant = productCatalog.variantOptions.find(
    (variant) => variant.id === variantId
  );
  const selectedOptions = buildSelectedOptions(
    currentVariant,
    productCatalog.options
  );

  return productCatalog.options
    .map((option) => {
      const selectedValueId = selectedOptions[option.id];
      return option.values.find((value) => value.id === selectedValueId)?.value;
    })
    .filter((value): value is string => Boolean(value));
}

export function hasInStockSiblingVariant(
  productCatalog: CatalogEntry | undefined,
  currentVariantId: string
): boolean {
  if (!productCatalog) return false;
  return productCatalog.variantOptions.some(
    (variant) => variant.id !== currentVariantId && variant.stock > 0
  );
}

export type CartVariantSelectPopoverProps = {
  item: CartItem;
  productCatalog?: CatalogEntry;
  interactive?: boolean;
  className?: string;
};

export function CartVariantSelectPopover({
  item,
  productCatalog,
  interactive = true,
  className,
}: CartVariantSelectPopoverProps) {
  const [openPopover, setOpenPopover] = React.useState(false);
  const [openOosDialog, setOpenOosDialog] = React.useState(false);

  const variantByKey = React.useMemo(() => {
    if (!productCatalog) return new Map<string, CatalogVariant>();
    return new Map<string, CatalogVariant>(
      productCatalog.variantOptions.map((variant) => [
        encodeVariantKey(variant.optionValueIds),
        variant,
      ])
    );
  }, [productCatalog]);

  const selectedOptions = React.useMemo(() => {
    if (!productCatalog) return {};
    return buildSelectedOptions(
      productCatalog.variantOptions.find(
        (variant) => variant.id === item.selectedVariant.id
      ),
      productCatalog.options
    );
  }, [productCatalog, item.selectedVariant.id]);

  const selectedOptionLabels = React.useMemo(
    () => getSelectedOptionLabels(productCatalog, item.selectedVariant.id),
    [productCatalog, item.selectedVariant.id]
  );

  const { mutate: changeVariant, isPending } = useChangeCartVariant({
    onOutOfStock: () => setOpenOosDialog(true),
    onSuccess: () => setOpenPopover(false),
  });

  if (
    !productCatalog ||
    productCatalog.options.length === 0 ||
    selectedOptionLabels.length === 0
  ) {
    return null;
  }

  if (!interactive) {
    return (
      <span
        className={cn(
          "inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground",
          className
        )}
      >
        {selectedOptionLabels.join(", ")}
      </span>
    );
  }

  return (
    <>
      <Popover open={openPopover} onOpenChange={setOpenPopover}>
        <PopoverTrigger asChild>
          <ButtonPrimitive2
            type="button"
            disabled={isPending}
            className={cn(
              "inline-flex items-center gap-1 rounded-md border bg-muted/40 px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
              className
            )}
          >
            <span className="truncate">{selectedOptionLabels.join(", ")}</span>
            <ChevronDown
              className={cn(
                "size-3.5 shrink-0 transition-transform duration-200",
                openPopover && "rotate-180"
              )}
            />
          </ButtonPrimitive2>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-72 p-3">
          <PopoverHeader className="sr-only">
            <PopoverTitle>Change product options</PopoverTitle>
            <PopoverDescription>
              Select different options for this product.
            </PopoverDescription>
          </PopoverHeader>
          <div className="flex flex-col gap-3">
            {productCatalog.options.map((option) => (
              <div key={option.id} className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-muted-foreground">
                  {option.name}
                </span>
                <ToggleGroup
                  type="single"
                  variant="outline"
                  size="sm"
                  value={selectedOptions[option.id]}
                  className="flex-wrap justify-start gap-1.5"
                  onValueChange={(valueId) => {
                    if (!valueId || valueId === selectedOptions[option.id]) {
                      return;
                    }

                    const nextVariant = variantByKey.get(
                      encodeVariantKey(
                        Object.values({
                          ...selectedOptions,
                          [option.id]: valueId,
                        })
                      )
                    );

                    if (!nextVariant) return;

                    changeVariant({
                      itemId: item.id,
                      variantId: nextVariant.id,
                    });
                  }}
                >
                  {option.values.map((value) => {
                    const candidateVariant = variantByKey.get(
                      encodeVariantKey(
                        Object.values({
                          ...selectedOptions,
                          [option.id]: value.id,
                        })
                      )
                    );
                    const isAvailable = (candidateVariant?.stock ?? 0) > 0;

                    return (
                      <ToggleGroupItem
                        key={value.id}
                        value={value.id}
                        disabled={!isAvailable || isPending}
                        className="h-7 rounded-md px-2.5 text-xs"
                      >
                        {value.value}
                      </ToggleGroupItem>
                    );
                  })}
                </ToggleGroup>
              </div>
            ))}
          </div>
        </PopoverContent>
      </Popover>

      <AlertDialog open={openOosDialog} onOpenChange={setOpenOosDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Selected variant is out of stock
            </AlertDialogTitle>
            <AlertDialogDescription>
              Please choose another available option.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction>OK</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
