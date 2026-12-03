"use client";

import { fetcher } from "@/app/(shared)/_lib/api";
import { apiSchema } from "@/app/(shared)/_lib/apiSchema";
import { Badge } from "@/components/ui/badge";
import { ButtonPrimitive2 } from "@/components/ui/ButtonPrimitive";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { ImageWithSkeleton2 } from "@/features/product-reviews/components/ImageWithSkeleton";
import formatDate from "@/features/product-reviews/utils/formatDate";
import { getVoucherExpirationLabel } from "@/features/products/utils/getVoucherExpirationLabel";
import {
  type AvailableVoucher,
  voucherTncListSchema,
} from "@/features/promotion";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { Clock, Info, Loader2, Ticket } from "lucide-react";
import React from "react";

function VoucherTermsPopover({ voucher }: { voucher: AvailableVoucher }) {
  const [open, setOpen] = React.useState(false);

  const { data: tncItems, isPending } = useQuery({
    queryKey: ["vouchers", voucher.id, "tnc"],
    enabled: open,
    staleTime: 5 * 60 * 1000,
    retry: false,
    queryFn: async ({ signal }) => {
      const { body } = apiSchema.parse(
        await fetcher.get(`/api/products/vouchers/${voucher.id}/tnc`, {
          signal,
        })
      );
      return voucherTncListSchema.parse(body);
    },
  });

  const formattedExpiry = formatDate(voucher.endDate);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <ButtonPrimitive2
          type="button"
          aria-label={`View terms and conditions for ${voucher.title}`}
          title="Terms & Conditions"
          onClick={(event) => event.stopPropagation()}
          className="inline-flex size-6 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Info className="size-3.5" />
        </ButtonPrimitive2>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        side="bottom"
        onClick={(event) => event.stopPropagation()}
        className="z-110 flex max-h-80 w-76 flex-col gap-2.5 overflow-y-auto p-3.5 text-xs"
      >
        <PopoverHeader className="gap-0.5">
          <PopoverTitle className="text-sm font-semibold">
            {voucher.title}
          </PopoverTitle>
          <PopoverDescription className="text-xs text-muted-foreground">
            {voucher.name}
          </PopoverDescription>
        </PopoverHeader>

        <Separator />

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">Valid until</span>
            <span className="font-medium">{formattedExpiry}</span>
          </div>

          {voucher.code && (
            <div className="flex items-center justify-between gap-2">
              <span className="text-muted-foreground">Promo code</span>
              <span className="rounded bg-muted px-1.5 py-0.5 font-mono font-semibold">
                {voucher.code}
              </span>
            </div>
          )}

          {voucher.subTitles.length > 0 && (
            <div className="flex flex-col gap-0.5 pt-0.5">
              <span className="font-medium text-foreground">Summary</span>
              <ul className="list-disc space-y-0.5 ps-4 text-muted-foreground">
                {voucher.subTitles.map((line, index) => (
                  <li key={index}>{line}</li>
                ))}
              </ul>
            </div>
          )}

          {voucher.errorInfo && (
            <div className="rounded-md bg-amber-500/10 px-2.5 py-1.5 text-amber-800 dark:text-amber-300">
              {voucher.errorInfo.message}
            </div>
          )}
        </div>

        {isPending && (
          <div className="flex items-center justify-center py-2">
            <Loader2 className="size-4 animate-spin text-muted-foreground" />
          </div>
        )}

        {tncItems && tncItems.length > 0 && (
          <>
            <Separator />
            <div className="flex flex-col gap-2">
              {tncItems.map(({ title, content }) => (
                <div key={title} className="flex flex-col gap-0.5">
                  <p className="font-medium text-foreground">{title}</p>
                  <p className="leading-relaxed text-muted-foreground">
                    {content}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}
      </PopoverContent>
    </Popover>
  );
}

function VoucherBadgesRow({ voucher }: { voucher: AvailableVoucher }) {
  const expiry = getVoucherExpirationLabel(voucher.endDate);
  const hasEndingSoonBadge = voucher.badges.includes("ENDING_SOON");
  const hasQuotaPill =
    voucher.availableQuota !== null && voucher.availableQuota > 0;

  return (
    <div className="flex flex-wrap items-center gap-1 pt-0.5">
      {voucher.badges.map((badge) => {
        switch (badge) {
          case "AUTO_APPLY":
            return (
              <Badge
                key={badge}
                variant="secondary"
                className="px-1.5 py-0 text-[10px]"
              >
                Auto Apply
              </Badge>
            );
          case "LOW_STOCK":
            return (
              <Badge
                key={badge}
                variant="destructive"
                className="px-1.5 py-0 text-[10px]"
              >
                Almost gone
              </Badge>
            );
          case "ENDING_SOON":
            return (
              <span
                key={badge}
                className="inline-flex items-center gap-0.5 text-[11px] font-medium text-destructive"
              >
                <Clock className="size-3" />
                {expiry.date}
              </span>
            );
          default:
            return null;
        }
      })}

      {hasQuotaPill && (
        <Badge variant="outline" className="px-1.5 py-0 text-[10px]">
          {voucher.availableQuota}{" "}
          {voucher.availableQuota === 1 ? "use left" : "uses left"}
        </Badge>
      )}

      {!hasEndingSoonBadge && (
        <span className="text-[11px] text-muted-foreground">
          Valid until {expiry.date}
        </span>
      )}
    </div>
  );
}

export type AvailableVoucherCardProps = {
  voucher: AvailableVoucher;
  onToggle: (voucher: AvailableVoucher) => void;
};

export function AvailableVoucherCard({
  voucher,
  onToggle,
}: AvailableVoucherCardProps) {
  const isApplied = voucher.status === "APPLIED";
  const isDisabled = voucher.status === "DISABLED";

  const handleCardClick = () => {
    if (isDisabled) return;
    onToggle(voucher);
  };

  const handleCardKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (isDisabled) return;
    if (event.target !== event.currentTarget) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onToggle(voucher);
    }
  };

  return (
    <div
      role="group"
      tabIndex={isDisabled ? -1 : 0}
      aria-label={`${voucher.title} (${voucher.status.toLowerCase()})`}
      onClick={handleCardClick}
      onKeyDown={handleCardKeyDown}
      className={cn(
        "relative flex min-w-0 items-start gap-3 rounded-xl border p-3 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isApplied && "border-primary bg-primary/5",
        voucher.status === "ACTIVE" &&
          "cursor-pointer bg-card hover:border-primary/50",
        isApplied && "cursor-pointer",
        isDisabled && "bg-muted/40"
      )}
    >
      {/* Issuer Thumbnail */}
      <div
        className={cn(
          "mt-0.5 shrink-0",
          isDisabled && "opacity-55 grayscale"
        )}
      >
        {voucher.imageUrl ? (
          <ImageWithSkeleton2
            src={voucher.imageUrl}
            alt={voucher.name}
            width={40}
            height={40}
            className="size-10 overflow-hidden rounded-full object-cover"
          />
        ) : (
          <span className="inline-flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Ticket className="size-5" />
          </span>
        )}
      </div>

      {/* Main Copy */}
      <div
        className={cn(
          "flex min-w-0 flex-1 flex-col items-start gap-0.5",
          isDisabled && "opacity-75"
        )}
      >
        <p className="w-full truncate text-xs text-muted-foreground">
          {voucher.name}
        </p>
        <p className="line-clamp-2 text-sm leading-snug font-semibold">
          {voucher.title}
        </p>

        {voucher.subTitles.length > 0 && (
          <div className="flex flex-col gap-0.5">
            {voucher.subTitles.map((subTitle, index) => (
              <p key={index} className="text-xs text-muted-foreground">
                {subTitle}
              </p>
            ))}
          </div>
        )}

        {isDisabled && voucher.errorInfo && (
          <p className="pt-0.5 text-xs font-medium text-amber-700 dark:text-amber-400">
            {voucher.errorInfo.message}
          </p>
        )}

        <VoucherBadgesRow voucher={voucher} />
      </div>

      {/* Right Column: Always-enabled T&C Info + Selection Checkbox */}
      <div className="flex shrink-0 flex-col items-end justify-between gap-3 self-stretch">
        <VoucherTermsPopover voucher={voucher} />

        <Checkbox
          checked={isApplied}
          disabled={isDisabled}
          aria-label={`Select ${voucher.title}`}
          onCheckedChange={() => onToggle(voucher)}
          onClick={(event) => event.stopPropagation()}
          className="size-5"
        />
      </div>
    </div>
  );
}
