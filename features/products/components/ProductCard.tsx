import { ProductPreview } from "@/app/(shared)/_types/product";
import { ImageWithSkeleton2 } from "@/features/product-reviews/components/ImageWithSkeleton";
import formatRating from "@/features/product-reviews/utils/formatRating";
import formatCount from "@/lib/formatCount";
import { cn } from "@/lib/utils";
import { Star, Truck } from "lucide-react";
import Link from "next/link";
import React from "react";
import RenderPrice from "./RenderPrice";

function FreeShippingBadge() {
  return (
    <div className="absolute bottom-0 left-0 flex items-center gap-0.5 rounded-tr-sm bg-[#22A334] px-0.5 py-1">
      <Truck strokeWidth={2.5} className="size-[18px] text-white" />
      <p className="w-min text-start text-[7px] leading-none font-black tracking-wider text-white">
        Free Shipping
      </p>
    </div>
  );
}

function DiscountBadge({ value }: { value: number }) {
  return (
    <div className="absolute top-0 right-0 isolate overflow-hidden rounded-tr-sm rounded-bl-sm md:top-2 md:right-auto md:-left-1.5 md:rounded-tl-sm">
      <div
        style={{
          background: "#f94d63",
        }}
        className="px-1 py-1 text-xs font-semibold text-white md:rounded-r-full md:px-2"
      >
        {Math.ceil(value)}%
      </div>
      <div className="hidden size-1.5 rounded-bl-full bg-[#b31d40] md:block" />
    </div>
  );
}

export type ProductCardProps = {
  product: ProductPreview;
  action?: React.ReactNode;
};

function ProductCard({
  product,
  className,
  action,
  ...props
}: ProductCardProps & React.ComponentProps<"div">) {
  const {
    id,
    imageUrl,
    name,
    slug,
    avgRating,
    sold,
    price,
    hasPromotion,
    hasFreeShipping,
    voucherApplied,
    defaultVariantId,
  } = product;

  return (
    <div className={cn("relative isolate rounded-t-sm", className)} {...props}>
      <Link
        href={`/products/${id}/${slug}?variant_id=${defaultVariantId}`}
        className="absolute inset-0 z-10"
      >
        <span className="sr-only">{name}</span>
      </Link>
      <div className="relative [&_[data-slot=price-discount]]:hidden [&_[data-slot=price-original]]:truncate [&_[data-slot=price-original]]:text-xs [&_[data-slot=price-value]]:text-base [&_[data-slot=price-voucher]]:size-4 [&_[data-slot=price]]:my-0 [&_[data-slot=price]]:mb-2 [&_[data-slot=price]]:w-full [&_[data-slot=price]]:text-base [&>div]:overflow-hidden [&>div]:first:mb-2 [&>div]:first:aspect-square [&>div]:first:rounded-md">
        <div className="relative">
          <ImageWithSkeleton2
            src={imageUrl}
            alt={name}
            fill
            className="w-full object-cover"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 160px"
          />
          {hasFreeShipping && <FreeShippingBadge />}
        </div>
        {hasPromotion && <DiscountBadge value={price.totalDiscountPercent} />}
        <h3 className="mb-2 line-clamp-2 block min-w-0 text-sm font-normal md:truncate">
          {name}
        </h3>

        <RenderPrice
          hasPromotion={hasPromotion}
          priceBreakdown={price}
          voucherApplied={voucherApplied}
        />

        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Star className="size-4 fill-rating text-rating" />
            <span className="text-xs font-normal">
              {formatRating(avgRating)}
            </span>
          </div>
          <span aria-hidden="true" className="text-xs font-normal">
            &middot;
          </span>
          <span className="text-xs font-normal text-muted-foreground">
            {formatCount(sold)} sold
          </span>
        </div>
        {action && (
          <div className="relative z-20 me-1 flex w-full justify-end">
            {action}
          </div>
        )}
      </div>
    </div>
  );
}

export default React.memo(ProductCard);
