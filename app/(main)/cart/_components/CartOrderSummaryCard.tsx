"use client";

import { Badge } from "@/components/ui/badge";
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
    <Card className={cn("rounded-2xl ring-0", className)}>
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
            <span className="font-medium text-[#1c832a]">
              {formatCurrency(summary.productDiscountAmount)}
            </span>
          </div>
        )}

        {summary.totalAdjustmentAmount < 0 && (
          <div className="flex items-center justify-between gap-4">
            <span className="text-muted-foreground">
              Voucher &amp; promo discount
            </span>
            <span className="font-medium text-[#1c832a]">
              {formatCurrency(summary.totalAdjustmentAmount)}
            </span>
          </div>
        )}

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
              {!isShippingFullyDiscounted && (
                <Badge className="bg-[#b2efb9] text-[#1c832a]">Free</Badge>
              )}
            </span>
            <span className="font-medium text-[#1c832a]">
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
                  <span className="text-sm text-muted-foreground line-through">
                    {formatCurrency(summary.originalTotal)}
                  </span>
                )}
              <span className="text-lg font-bold">
                {formatCurrency(summary.grandTotal)}
              </span>
            </div>
          </div>
        </div>

        {(summary.hasSavings || !hideCheckoutButton) && (
          <div className="flex-col gap-3 pt-0">
            {summary.hasSavings && (
              <div className="flex w-full items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium text-[#1c832a]">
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
          </div>
        )}
      </CardContent>
    </Card>
  );
}
