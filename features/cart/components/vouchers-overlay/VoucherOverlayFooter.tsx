"use client";

import { Button } from "@/components/ui/button";
import type { AvailableVouchersResponse } from "@/features/promotion";
import { formatCurrency } from "@/lib/utils";
import { Loader2, RotateCcw } from "lucide-react";

export type VoucherOverlayFooterProps = {
  appliedCount: number;
  summary?: AvailableVouchersResponse["summary"];
  hasDraftOverrides: boolean;
  isRecalculating: boolean;
  isApplying: boolean;
  canApply: boolean;
  onReset: () => void;
  onApply: () => void;
};

export function VoucherOverlayFooter({
  appliedCount,
  summary,
  hasDraftOverrides,
  isRecalculating,
  isApplying,
  canApply,
  onReset,
  onApply,
}: VoucherOverlayFooterProps) {
  const totalSavings = summary?.totalSavings ?? 0;

  return (
    <div className="flex shrink-0 items-center justify-between gap-3 border-t bg-background px-4 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] sm:px-6">
      <div className="flex min-w-0 flex-col">
        {appliedCount > 0 ? (
          <>
            <span className="truncate text-xs text-muted-foreground sm:text-sm">
              {appliedCount} {appliedCount === 1 ? "voucher" : "vouchers"}{" "}
              selected
            </span>
            {totalSavings > 0 && (
              <span className="truncate text-sm font-bold text-emerald-600 sm:text-base dark:text-emerald-400">
                Save {formatCurrency(totalSavings)}
              </span>
            )}
          </>
        ) : (
          <span className="text-xs text-muted-foreground sm:text-sm">
            No vouchers applied
          </span>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {hasDraftOverrides && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={isApplying}
            onClick={onReset}
            className="gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="size-3.5" />
            <span>Reset to best</span>
          </Button>
        )}

        <Button
          type="button"
          size="lg"
          disabled={!canApply || isApplying || isRecalculating}
          onClick={onApply}
          className="min-w-28 font-semibold"
        >
          {isApplying ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              <span>Applying...</span>
            </>
          ) : (
            "Apply"
          )}
        </Button>
      </div>
    </div>
  );
}
