"use client";

import { Button } from "@/components/ui/button";
import { ButtonPrimitive2 } from "@/components/ui/ButtonPrimitive";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import type {
  AppliedCartVoucherSummary,
  CheckboxSelection,
  OrderSummaryView,
  ShippingVoucherProgress,
} from "@/features/cart";
import useCartItemSelection from "@/features/cart/hooks/useCartItemSelection";
import { cn, formatCurrency } from "@/lib/utils";
import { ChevronRight, ChevronUp, Ticket, Truck } from "lucide-react";
import React from "react";
import { CartOrderSummaryCard } from "./CartOrderSummaryCard";

export type MobileCartStickyBarProps = {
  globalSelectionState: CheckboxSelection;
  allSelectableItemIds: string[];
  selectedLineCount: number;
  selectedUnitCount: number;
  summary: OrderSummaryView;
  appliedVouchers: AppliedCartVoucherSummary[];
  shippingProgress: ShippingVoucherProgress;
  isRecalculating?: boolean;
  onOpenVouchers: (focusSectionCode?: string) => void;
};

export function MobileCartStickyBar({
  globalSelectionState,
  allSelectableItemIds,
  selectedLineCount,
  selectedUnitCount,
  summary,
  appliedVouchers,
  shippingProgress,
  isRecalculating = false,
  onOpenVouchers,
}: MobileCartStickyBarProps) {
  const { mutate: toggleSelection } = useCartItemSelection();
  const [openSummaryDrawer, setOpenSummaryDrawer] = React.useState(false);

  const isVoucherDisabled = selectedLineCount === 0;
  const appliedCount = appliedVouchers.length;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(0,0,0,0.06)] backdrop-blur-xs lg:hidden">
      {/* Docked Promo & Shipping Strip */}
      <ButtonPrimitive2
        type="button"
        disabled={isVoucherDisabled}
        onClick={() => onOpenVouchers()}
        className={cn(
          "flex w-full items-center justify-between gap-2 border-b px-4 py-2 text-left text-xs transition-colors",
          isVoucherDisabled
            ? "bg-muted/30 text-muted-foreground"
            : shippingProgress.state === "UNLOCKED" || appliedCount > 0
              ? "bg-emerald-500/10 text-emerald-800 dark:text-emerald-300"
              : "bg-primary/5 text-foreground hover:bg-primary/10"
        )}
      >
        <span className="flex min-w-0 items-center gap-1.5">
          {shippingProgress.state === "SHORTFALL" ||
          shippingProgress.state === "UNLOCKED" ? (
            <Truck className="size-3.5 shrink-0 text-primary" />
          ) : (
            <Ticket className="size-3.5 shrink-0 text-primary" />
          )}

          <span className="truncate font-medium">
            {isVoucherDisabled
              ? "Select items to apply vouchers"
              : shippingProgress.state === "SHORTFALL"
                ? `Add ${formatCurrency(shippingProgress.shortfall)} more for ${formatCurrency(shippingProgress.potentialSaving)} off shipping`
                : appliedCount > 0
                  ? `${appliedCount} ${appliedCount === 1 ? "voucher" : "vouchers"} applied • Save ${formatCurrency(summary.appliedVoucherSavings)}`
                  : "Use vouchers or enter promo code"}
          </span>
        </span>

        <ChevronRight className="size-3.5 shrink-0 text-muted-foreground" />
      </ButtonPrimitive2>

      {/* Primary Action Row */}
      <div className="container mx-auto flex items-center justify-between gap-3 px-4 py-2.5">
        <div className="flex shrink-0 items-center gap-2">
          <Checkbox
            id="mobile-cart-select-all"
            checked={globalSelectionState}
            disabled={allSelectableItemIds.length === 0}
            onCheckedChange={(checked) =>
              toggleSelection({
                itemId: allSelectableItemIds,
                selected: checked,
              })
            }
          />
          <label
            htmlFor="mobile-cart-select-all"
            className="cursor-pointer text-xs font-semibold select-none sm:text-sm"
          >
            All
          </label>
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-end gap-3">
          <Drawer
            open={openSummaryDrawer}
            onOpenChange={setOpenSummaryDrawer}
          >
            <DrawerTrigger asChild>
              <ButtonPrimitive2
                type="button"
                disabled={selectedLineCount === 0}
                className={cn(
                  "flex min-w-0 flex-col items-end text-right transition-opacity",
                  isRecalculating && "opacity-60"
                )}
              >
                <span className="inline-flex items-center gap-1 text-sm font-bold sm:text-base">
                  <span className="truncate">
                    {formatCurrency(summary.grandTotal)}
                  </span>
                  {selectedLineCount > 0 && (
                    <ChevronUp className="size-3.5 shrink-0 text-muted-foreground" />
                  )}
                </span>
                {summary.hasSavings ? (
                  <span className="truncate text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                    Saved {formatCurrency(summary.savings.totalSavings)}
                  </span>
                ) : (
                  <span className="text-[11px] text-muted-foreground">
                    Total
                  </span>
                )}
              </ButtonPrimitive2>
            </DrawerTrigger>

            <DrawerContent className="max-h-[85dvh]">
              <DrawerHeader className="sr-only">
                <DrawerTitle>Order Summary Breakdown</DrawerTitle>
                <DrawerDescription>
                  Detailed breakdown of your selected items, discounts, and
                  shipping fees
                </DrawerDescription>
              </DrawerHeader>
              <div className="overflow-y-auto px-4 pt-2">
                <CartOrderSummaryCard
                  summary={summary}
                  selectedLineCount={selectedLineCount}
                  selectedUnitCount={selectedUnitCount}
                  isRecalculating={isRecalculating}
                  hideCheckoutButton
                  className="border-0 py-2 shadow-none ring-0"
                />
              </div>
              <DrawerFooter className="border-t pt-3">
                <DrawerClose asChild>
                  <Button
                    size="lg"
                    className="w-full font-semibold"
                    disabled={selectedLineCount === 0 || isRecalculating}
                  >
                    Checkout
                    {selectedUnitCount > 0 ? ` (${selectedUnitCount})` : ""}
                  </Button>
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>

          <Button
            size="lg"
            className="shrink-0 px-5 font-semibold"
            disabled={selectedLineCount === 0 || isRecalculating}
          >
            Checkout{selectedUnitCount > 0 ? ` (${selectedUnitCount})` : ""}
          </Button>
        </div>
      </div>
    </div>
  );
}
