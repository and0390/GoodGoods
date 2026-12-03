"use client";

import { Button } from "@/components/ui/button";
import type { CartWarning } from "@/features/cart";
import { cn } from "@/lib/utils";
import { AlertTriangle, X } from "lucide-react";
import React from "react";

function getWarningKey(warning: CartWarning): string {
  return `${warning.code}:${warning.itemId ?? ""}:${warning.promotionId ?? ""}:${warning.message}`;
}

export type CartWarningsBannerProps = {
  warnings: CartWarning[];
  className?: string;
};

export function CartWarningsBanner({
  warnings,
  className,
}: CartWarningsBannerProps) {
  const [dismissedKeys, setDismissedKeys] = React.useState<Set<string>>(
    () => new Set()
  );

  const visibleWarnings = React.useMemo(
    () => warnings.filter((warning) => !dismissedKeys.has(getWarningKey(warning))),
    [warnings, dismissedKeys]
  );

  if (visibleWarnings.length === 0) {
    return null;
  }

  const handleDismissAll = () => {
    setDismissedKeys((prev) => {
      const next = new Set(prev);
      for (const warning of visibleWarnings) {
        next.add(getWarningKey(warning));
      }
      return next;
    });
  };

  return (
    <div
      role="status"
      className={cn(
        "flex items-start justify-between gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-amber-950 dark:text-amber-200",
        className
      )}
    >
      <div className="flex min-w-0 items-start gap-2.5">
        <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-400" />
        <div className="flex min-w-0 flex-col gap-1">
          <p className="text-sm font-semibold">Cart updated</p>
          {visibleWarnings.length === 1 ? (
            <p className="text-xs leading-relaxed sm:text-sm">
              {visibleWarnings[0].message}
            </p>
          ) : (
            <ul className="list-disc space-y-0.5 ps-4 text-xs leading-relaxed sm:text-sm">
              {visibleWarnings.map((warning) => (
                <li key={getWarningKey(warning)}>{warning.message}</li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <Button
        type="button"
        variant="ghost"
        size="icon-xs"
        onClick={handleDismissAll}
        aria-label="Dismiss cart warnings"
        className="shrink-0 text-amber-800 hover:bg-amber-500/20 hover:text-amber-950 dark:text-amber-200"
      >
        <X className="size-4" />
      </Button>
    </div>
  );
}
