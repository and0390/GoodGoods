"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Tag } from "lucide-react";
import React from "react";

export type PromoCodeInputBarProps = {
  onApplyCode?: (code: string) => Promise<void> | void;
  isApplyingCode?: boolean;
  className?: string;
};

export function PromoCodeInputBar({
  onApplyCode,
  isApplyingCode = false,
  className,
}: PromoCodeInputBarProps) {
  const [code, setCode] = React.useState("");
  const isSupported = Boolean(onApplyCode);

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = code.trim();
    if (!trimmed || !onApplyCode) return;
    void onApplyCode(trimmed);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("flex w-full items-center gap-2", className)}
    >
      <div className="relative flex-1">
        <Tag className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={code}
          onChange={(event) => setCode(event.target.value.toUpperCase())}
          placeholder={
            isSupported
              ? "Enter promo or voucher code"
              : "Enter promo or voucher code (coming soon)"
          }
          disabled={!isSupported || isApplyingCode}
          aria-label="Enter promo or voucher code"
          className="h-9 pl-9 text-sm"
        />
      </div>

      <Button
        type="submit"
        variant="secondary"
        size="sm"
        disabled={!isSupported || !code.trim() || isApplyingCode}
        className="h-9 shrink-0 px-4 font-semibold"
      >
        Apply
      </Button>
    </form>
  );
}
