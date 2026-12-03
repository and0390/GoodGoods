"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { OrderSummaryView } from "@/features/cart";
import { cn, formatCurrency } from "@/lib/utils";
import { Sparkles } from "lucide-react";

export type CartOrderSummaryCardProps = {
  summary: OrderSummaryView;
  selectedLineCount: number;
  selectedUnitCount: number;
  isRecalculating?: boolean;
  hideCheckoutButton?: boolean;
  className?: string;
};

export function CartOrderSummaryCard({
  summary,
  selectedLineCount,
  selectedUnitCount,
  isRecalculating = false,
  hideCheckoutButton = false,
  className,
}: CartOrderSummaryCardProps) {
  const isShippingFullyDiscounted =
    summary.shippingFeeAmount > 0 &&
    Math.abs(summary.shippingDiscountAmount) >= summary.shippingFeeAmount;

  return (
    <Card className={cn("rounded-2xl shadow-xs", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">Order Summary</CardTitle>
      </CardHeader>

      <CardContent
        className={cn(
          "flex flex-col gap-2.5 text-sm transition-opacity",
          isRecalculating && "opacity-60"
        )}
      >
        <div className="flex items-center justify-between gap-4">
          <span className="text-muted-foreground">
            Subtotal ({summary.productItemCount}{" "}
            {summary.productItemCount === 1 ? "item" : "items"})
          </span>
          <span className="font-medium">
            {formatCurrency(summary.productAmount)}
          </span>
        </div>

        {summary.productDiscountAmount !== 0 && (
          <div className="flex items-center justify-between gap-4">
            <span className="text-muted-foreground">Product discount</span>
            <span className="font-medium text-emerald-600 dark:text-emerald-400">
              {formatCurrency(summary.productDiscountAmount)}
            </span>
          </div>
        )}

        {summary.voucherDiscountLines.map((line) => (
          <div
            key={line.issuerType}
            className="flex items-center justify-between gap-4"
          >
            <span className="text-muted-foreground">{line.label}</span>
            <span className="font-medium text-emerald-600 dark:text-emerald-400">
              {formatCurrency(line.amount)}
            </span>
          </div>
        ))}

        {selectedLineCount > 0 && (
          <div className="flex items-center justify-between gap-4">
            <span className="text-muted-foreground">
              Shipping fee
              {summary.isShippingEstimated ? " (Estimated)" : ""}
            </span>
            <span className="font-medium">
              {formatCurrency(summary.shippingFeeAmount)}
            </span>
          </div>
        )}

        {selectedLineCount > 0 && summary.shippingDiscountAmount !== 0 && (
          <div className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <span>Shipping discount</span>
              {isShippingFullyDiscounted && (
                <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-emerald-700 dark:text-emerald-300">
                  Free
                </span>
              )}
            </span>
            <span className="font-medium text-emerald-600 dark:text-emerald-400">
              {formatCurrency(summary.shippingDiscountAmount)}
            </span>
          </div>
        )}

        <Separator className="my-1" />

        <div className="flex items-baseline justify-between gap-4">
          <span className="text-base font-bold">Total</span>
          <div className="flex flex-col items-end">
            <div className="flex items-baseline gap-2">
              {summary.hasSavings &&
                summary.originalTotal > summary.grandTotal && (
                  <span className="text-xs text-muted-foreground line-through">
                    {formatCurrency(summary.originalTotal)}
                  </span>
                )}
              <span className="text-lg font-bold">
                {formatCurrency(summary.grandTotal)}
              </span>
            </div>
          </div>
        </div>
      </CardContent>

      {(summary.hasSavings || !hideCheckoutButton) && (
        <CardFooter className="flex-col gap-3 pt-0">
          {summary.hasSavings && (
            <div className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <Sparkles className="size-3.5 shrink-0" />
              <span>
                You saved{" "}
                <span className="font-bold">
                  {formatCurrency(summary.savings.totalSavings)}
                </span>{" "}
                on this order
              </span>
            </div>
          )}

          {!hideCheckoutButton && (
            <Button
              size="lg"
              className="w-full font-semibold"
              disabled={selectedLineCount === 0 || isRecalculating}
            >
              Checkout{selectedUnitCount > 0 ? ` (${selectedUnitCount})` : ""}
            </Button>
          )}
        </CardFooter>
      )}
    </Card>
  );
}
