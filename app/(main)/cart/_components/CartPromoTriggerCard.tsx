"use client";

import { ButtonPrimitive2 } from "@/components/ui/ButtonPrimitive";
import { Card, CardContent } from "@/components/ui/card";
import type {
  AppliedCartVoucherSummary,
  ShippingVoucherProgress,
} from "@/features/cart";
import { cn, formatCurrency } from "@/lib/utils";
import { CheckCircle2, ChevronRight, Ticket, Truck } from "lucide-react";

function ShippingProgressSection({
  shippingProgress,
}: {
  shippingProgress: ShippingVoucherProgress;
}) {
  if (shippingProgress.state === "NONE_AVAILABLE") {
    return null;
  }

  if (shippingProgress.state === "NO_ITEM_SELECTED") {
    return (
      <div className="flex items-center gap-2 border-t bg-muted/30 px-4 py-2.5 text-xs text-muted-foreground">
        <Truck className="size-4 shrink-0" />
        <span>
          Select items to unlock up to{" "}
          <span className="font-semibold text-foreground">
            {formatCurrency(shippingProgress.potentialSaving)}
          </span>{" "}
          free shipping
        </span>
      </div>
    );
  }

  if (shippingProgress.state === "SHORTFALL") {
    const progressPercent =
      shippingProgress.minSpend > 0
        ? Math.min(
            100,
            Math.max(
              0,
              Math.round(
                ((shippingProgress.minSpend - shippingProgress.shortfall) /
                  shippingProgress.minSpend) *
                  100
              )
            )
          )
        : 0;

    return (
      <div className="flex flex-col gap-2 border-t bg-muted/20 px-4 py-3">
        <div className="flex items-center gap-2 text-xs">
          <Truck className="size-4 shrink-0 text-primary" />
          <span className="text-muted-foreground">
            Add{" "}
            <span className="font-semibold text-foreground">
              {formatCurrency(shippingProgress.shortfall)}
            </span>{" "}
            more for{" "}
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">
              {formatCurrency(shippingProgress.potentialSaving)}
            </span>{" "}
            off shipping
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2 border-t bg-emerald-500/10 px-4 py-3">
      <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
        <CheckCircle2 className="size-4 shrink-0" />
        <span>
          Free shipping unlocked! Saving{" "}
          <span className="font-bold">
            {formatCurrency(shippingProgress.appliedSaving)}
          </span>
          {!shippingProgress.isMaxUnlocked && (
            <span className="font-normal opacity-80">
              {" "}
              • More tiers available
            </span>
          )}
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-emerald-500/20">
        <div className="h-full w-full rounded-full bg-emerald-600 dark:bg-emerald-400" />
      </div>
    </div>
  );
}

export type CartPromoTriggerCardProps = {
  appliedVouchers: AppliedCartVoucherSummary[];
  shippingProgress: ShippingVoucherProgress;
  selectedLineCount: number;
  appliedVoucherSavings: number;
  onOpenVouchers: (focusSectionCode?: string) => void;
  className?: string;
};

export function CartPromoTriggerCard({
  appliedVouchers,
  shippingProgress,
  selectedLineCount,
  appliedVoucherSavings,
  onOpenVouchers,
  className,
}: CartPromoTriggerCardProps) {
  const isDisabled = selectedLineCount === 0;
  const appliedCount = appliedVouchers.length;

  return (
    <Card
      className={cn(
        "gap-0 overflow-hidden rounded-2xl py-0 shadow-xs",
        className
      )}
    >
      <CardContent className="p-0">
        <ButtonPrimitive2
          type="button"
          disabled={isDisabled}
          onClick={() => onOpenVouchers()}
          className={cn(
            "flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors",
            isDisabled
              ? "cursor-not-allowed opacity-60"
              : "hover:bg-muted/50"
          )}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className={cn(
                "inline-flex size-8 shrink-0 items-center justify-center rounded-lg",
                !isDisabled && appliedCount > 0
                  ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  : "bg-primary/10 text-primary"
              )}
            >
              <Ticket className="size-4" />
            </span>

            <div className="flex min-w-0 flex-col">
              {isDisabled ? (
                <span className="truncate text-sm font-medium text-muted-foreground">
                  Select items to apply vouchers
                </span>
              ) : appliedCount > 0 ? (
                <span className="truncate text-sm font-semibold">
                  {appliedCount} {appliedCount === 1 ? "Voucher" : "Vouchers"}{" "}
                  applied
                </span>
              ) : (
                <span className="truncate text-sm font-semibold">
                  Use vouchers or enter promo code
                </span>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {!isDisabled && appliedCount > 0 && appliedVoucherSavings > 0 && (
              <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                Save {formatCurrency(appliedVoucherSavings)}
              </span>
            )}
            <ChevronRight className="size-4 text-muted-foreground" />
          </div>
        </ButtonPrimitive2>

        {!isDisabled && appliedCount > 0 && (
          <div className="flex flex-wrap gap-1.5 border-t px-4 py-2.5">
            {appliedVouchers.map((voucher) => {
              const isShipping = voucher.promoCategory === "FREE_SHIPPING";
              return (
                <ButtonPrimitive2
                  key={voucher.id}
                  type="button"
                  onClick={() => onOpenVouchers()}
                  className={cn(
                    "inline-flex max-w-full items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium transition-colors",
                    isShipping
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/15 dark:text-emerald-300"
                      : "border-primary/30 bg-primary/10 text-primary hover:bg-primary/15"
                  )}
                >
                  {isShipping ? (
                    <Truck className="size-3 shrink-0" />
                  ) : (
                    <Ticket className="size-3 shrink-0" />
                  )}
                  <span className="truncate">{voucher.title}</span>
                </ButtonPrimitive2>
              );
            })}
          </div>
        )}

        <ShippingProgressSection shippingProgress={shippingProgress} />
      </CardContent>
    </Card>
  );
}
