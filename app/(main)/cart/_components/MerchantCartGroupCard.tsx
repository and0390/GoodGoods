"use client";

import { ButtonPrimitive2 } from "@/components/ui/ButtonPrimitive";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import type {
  CatalogEntry,
  HydratedMerchantCartGroup,
  MerchantCartGroup,
} from "@/features/cart";
import useCartItemSelection from "@/features/cart/hooks/useCartItemSelection";
import { ImageWithSkeleton2 } from "@/features/product-reviews/components/ImageWithSkeleton";
import { cn } from "@/lib/utils";
import {
  BadgeCheck,
  ChevronRight,
  Sparkles,
  Store,
  Target,
  Ticket,
  TicketCheck,
} from "lucide-react";
import { CartLineItemRow } from "./CartLineItemRow";
import TicketChecklist from "@/features/products/components/TicketChecklist";

function MerchantVoucherHintBanner({
  merchantId,
  voucherHint,
  onSelectStoreItems,
  onOpenVouchers,
}: {
  merchantId: string;
  voucherHint: NonNullable<MerchantCartGroup["voucherHint"]>;
  onSelectStoreItems: () => void;
  onOpenVouchers: (focusSectionCode?: string) => void;
}) {
  const sectionCode = `MERCHANT:${merchantId}`;

  switch (voucherHint.status) {
    case "APPLIED":
      return (
        <ButtonPrimitive2
          type="button"
          onClick={() => onOpenVouchers(sectionCode)}
          className="flex items-center justify-between gap-2 border-b px-4 py-2 text-left text-sm font-medium"
        >
          <span className="flex min-w-0 items-center gap-2">
            <TicketChecklist className="size-5 shrink-0 text-primary" />
            <span className="truncate">{voucherHint.headline}</span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-0.5 font-semibold text-primary">
            View
          </span>
        </ButtonPrimitive2>
      );

    case "AVAILABLE":
      return (
        <div className="flex items-center justify-between gap-2 px-4 py-2 text-left text-sm font-medium">
          <span className="flex min-w-0 items-center gap-2">
            <Ticket className="size-5 shrink-0 text-primary" />
            <span className="truncate text-muted-foreground">
              {voucherHint.headline}
            </span>
          </span>

          <ButtonPrimitive2
            type="button"
            className="inline-flex shrink-0 items-center gap-0.5 font-semibold text-primary"
          >
            Apply
          </ButtonPrimitive2>
        </div>
      );

    case "SHORTFALL":
      return (
        <div className="flex items-center justify-between gap-2 px-4 py-2 text-left text-sm font-medium text-muted-foreground">
          <span className="flex min-w-0 items-center gap-2">
            <Target className="size-5 shrink-0 text-primary" />
            <span className="truncate">{voucherHint.headline}</span>
          </span>
          <ButtonPrimitive2
            type="button"
            onClick={() => onOpenVouchers(sectionCode)}
          >
            <ChevronRight className="size-4 shrink-0 text-primary" />
          </ButtonPrimitive2>
        </div>
      );

    case "NO_ITEM_SELECTED":
      return (
        <div className="flex items-center justify-between gap-2 px-4 py-2 text-left text-sm font-medium text-muted-foreground">
          <span className="flex min-w-0 items-center gap-2">
            <Ticket className="size-5 shrink-0" />
            <span className="truncate">{voucherHint.headline}</span>
          </span>
          <ButtonPrimitive2
            type="button"
            onClick={onSelectStoreItems}
            className="shrink-0 font-semibold text-primary"
          >
            Select
          </ButtonPrimitive2>
        </div>
      );
  }
}

export type MerchantCartGroupCardProps = {
  group: HydratedMerchantCartGroup;
  productCatalogMap: Record<string, CatalogEntry>;
  onOpenVouchers: (focusSectionCode?: string) => void;
  className?: string;
};

export function MerchantCartGroupCard({
  group,
  productCatalogMap,
  onOpenVouchers,
  className,
}: MerchantCartGroupCardProps) {
  const { mutate: toggleSelection } = useCartItemSelection();
  const { merchant, voucherHint, items, selectableItemIds, selectionState } =
    group;
  const checkboxId = `merchant-select-${merchant.id}`;

  return (
    <Card
      className={cn(
        "gap-0 overflow-hidden rounded-none py-0 shadow-xs ring-0",
        className
      )}
    >
      <div className="flex items-center gap-3 border-b px-4 py-3">
        <Checkbox
          id={checkboxId}
          checked={selectionState}
          onCheckedChange={(checked) =>
            toggleSelection({
              itemId: selectableItemIds,
              selected: checked,
            })
          }
          aria-label={`Select all available items from ${merchant.name}`}
        />

        <div className="flex w-full justify-between">
          <label
            htmlFor={checkboxId}
            className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 select-none"
          >
            <span className="truncate text-sm font-semibold sm:text-base">
              {merchant.name}
            </span>

            {merchant.isOfficial && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">
                <BadgeCheck className="size-3.5" />
                Official
              </span>
            )}
          </label>
          {voucherHint && (
            <MerchantVoucherHintBanner
              merchantId={merchant.id}
              voucherHint={voucherHint}
              onSelectStoreItems={() =>
                toggleSelection({ itemId: selectableItemIds, selected: true })
              }
              onOpenVouchers={onOpenVouchers}
            />
          )}
        </div>
      </div>

      <div className="divide-y">
        {items.map((item) => (
          <CartLineItemRow
            key={item.id}
            item={item}
            productCatalog={productCatalogMap[item.productId]}
          />
        ))}
      </div>
    </Card>
  );
}
