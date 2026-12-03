import { TncHighLight } from "@/app/(shared)/_types/productDetail";
import { Separator } from "@/components/ui/separator";
import { ImageWithSkeleton2 } from "@/features/product-reviews/components/ImageWithSkeleton";
import { cn } from "@/lib/utils";
import { Info } from "lucide-react";
import { getVoucherExpirationLabel } from "../utils/getVoucherExpirationLabel";
import HalfCircle from "./HalfCircle";

const TNC_MESSAGES: Record<TncHighLight, string> = {
  DEFAULT: "default",
  MIN_PURCHASE: "Minimum purchase has not been met.",
  PAYMENT: "This voucher is only valid for selected payment methods.",
  UNCOMBINABLE: "This voucher cannot be combined with other promotions.",
};

export type Voucher = {
  id: string;
  imageUrl: string;
  label: string;
  minPurchaseLabel: string;
  issuer: string;
  endDate: string;
  tncHighlighted: TncHighLight;
};

export type VoucherTicketProps = {
  voucher: Voucher;
  preloadImage?: boolean;
  action?: React.ReactNode;
} & Omit<React.ComponentProps<"div">, "children">;

export default function VoucherTicket({
  voucher,
  preloadImage,
  action,
  className,
  ...props
}: VoucherTicketProps) {
  const { isExpiring, date } = getVoucherExpirationLabel(voucher.endDate);
  const isTncHighlighted = voucher.tncHighlighted !== "DEFAULT";

  return (
    <div
      className={cn(
        "relative isolate flex w-full flex-col overflow-hidden rounded-lg",
        className
      )}
      {...props}
    >
      <article
        data-slot="voucher-ticket-body"
        className="relative z-10 flex w-full flex-1 items-stretch rounded-lg"
      >
        <div
          className="flex w-min min-w-0 flex-col items-center rounded-l-lg border-y-2 border-l-2 border-border py-2.5 ps-2.5 pe-0.5 [&_[data-slot=image-container]]:w-max [&_[data-slot=image-skeleton]]:rounded-full"
          data-slot="voucher-ticket-image-wrapper"
        >
          <ImageWithSkeleton2
            width={36}
            height={36}
            data-slot="voucher-ticket-image"
            alt={voucher.label}
            src={voucher.imageUrl}
            preload={preloadImage}
            className="size-9 object-contain"
          />
          <p
            className="line-clamp-2 w-[70px] text-center text-xs font-normal text-muted-foreground"
            data-slot="voucher-ticket-issuer"
          >
            {voucher.issuer}
          </p>
        </div>
        <div
          data-slot="voucher-ticket-divider"
          aria-hidden="true"
          className="flex flex-col items-center justify-between gap-0.5"
        >
          <HalfCircle
            className="h-fit w-4 flex-none rotate-180 fill-transparent text-border"
            data-slot="voucher-ticket-notch-top"
          />
          <Separator
            data-slot="voucher-ticket-dashed-line"
            className="mx-auto w-0! flex-1 border-l-2 border-dashed bg-transparent"
            orientation="vertical"
          />
          <HalfCircle
            className={cn(
              "h-fit w-4 flex-none fill-transparent text-border",
              isTncHighlighted && "fill-amber-50 dark:fill-amber-950/40"
            )}
            data-slot="voucher-ticket-notch-bottom"
          />
        </div>
        <div
          className="flex flex-1 gap-1 rounded-r-lg border-y-2 border-r-2 border-border py-2.5 ps-0.5 pe-2.5"
          data-slot="voucher-ticket-content"
        >
          <div
            className="flex flex-1 flex-col"
            data-slot="voucher-ticket-details"
          >
            <p
              className="text-sm font-semibold"
              data-slot="voucher-ticket-title"
            >
              {voucher.label}
            </p>
            <p
              className="text-xs font-normal text-muted-foreground"
              data-slot="voucher-ticket-min-purchase"
            >
              {voucher.minPurchaseLabel}
            </p>
            <p
              data-slot="voucher-ticket-expiration"
              className={cn(
                "mt-auto text-xs font-normal text-muted-foreground",
                isExpiring && "text-destructive"
              )}
            >
              {date}
            </p>
          </div>
          {action}
        </div>
      </article>
      {isTncHighlighted && (
        <div
          data-slot="voucher-ticket-warning"
          className="-mt-2 flex items-center gap-1 rounded-lg border-2 border-amber-200/60 bg-amber-50 px-1.5 py-1.5 pt-3 pb-1.5 text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-200"
        >
          <Info className="h-3 w-3.5 flex-none text-amber-600 dark:text-amber-400" />
          <span className="min-w-min text-xs leading-tight">
            {TNC_MESSAGES[voucher.tncHighlighted]}
          </span>
        </div>
      )}
    </div>
  );
}
