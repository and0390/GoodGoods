"use client";

import { FavoriteProduct } from "@/app/(shared)/_types/product";
import { ButtonPrimitive2 } from "@/components/ui/ButtonPrimitive";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Skeleton } from "@/components/ui/skeleton";
import { ImageWithSkeleton2 } from "@/features/product-reviews/components/ImageWithSkeleton";
import { cn } from "@/lib/utils";
import { IconTagFilled } from "@tabler/icons-react";
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import Link from "next/link";
import React, { Suspense } from "react";

function FavoriteProductItemsSkeleton() {
  return Array.from({ length: 6 }).map((_, index) => {
    return (
      <CarouselItem key={index}>
        <Skeleton className="mb-[30px] aspect-square w-full rounded-sm md:mb-10 md:rounded" />
      </CarouselItem>
    );
  });
}

function FavoriteProductCard({ product }: { product: FavoriteProduct }) {
  const hasDiscount = product.discountPercent >= 1;
  return (
    <div className="flex flex-col">
      <ButtonPrimitive2 asChild>
        <Link
          href={`/products/${product.id}/${product.categoryName}`}
          className="flex size-full flex-col items-start text-center [&>div:first-child]:aspect-square [&>div:first-child]:w-full [&>div:first-child]:overflow-hidden [&>div:first-child]:rounded-sm md:[&>div:first-child]:rounded"
          key={product.id}
        >
          <ImageWithSkeleton2
            fill
            src={product.imageUrl}
            sizes="(max-width: 767px) 88px, 160px"
            alt={`${product.categoryName} preview`}
            className="object-cover"
          />
          {hasDiscount && (
            <div className="mt-1 flex items-center gap-0.5 md:mt-2 md:items-start md:gap-1">
              <IconTagFilled className="size-4 text-destructive md:size-[18px]" />
              <span className="h-fit! text-[11px] leading-none font-normal font-semibold text-nowrap text-destructive md:text-sm">
                Up to {product.discountPercent}%
              </span>
            </div>
          )}
          {product.categoryName && (
            <p
              className={cn(
                "mt-0 text-[10px] text-black! text-foreground md:mt-1 md:text-xs",
                !hasDiscount && "text-muted-foreground!"
              )}
            >
              {product.categoryName}
            </p>
          )}
        </Link>
      </ButtonPrimitive2>
    </div>
  );
}

function FavoriteProductItems({
  products: initialProducts,
}: {
  products: Promise<FavoriteProduct[]>;
}) {
  const products = React.use(initialProducts);

  return products.map((product) => {
    return (
      <CarouselItem key={product.id}>
        <FavoriteProductCard product={product} />
      </CarouselItem>
    );
  });
}

type FavoriteProductsSectionProps = {
  products: Promise<FavoriteProduct[]>;
};

export default function FavoriteProductsSection({
  products,
}: FavoriteProductsSectionProps) {
  return (
    <section className="relative container mx-auto">
      <div className="flex w-full flex-col gap-2 bg-[#E8F4FF] p-4 md:gap-[18px] md:rounded-2xl">
        <h3 className="w-full text-start text-base font-semibold text-black! text-foreground md:text-2xl">
          What everyone likes at GoodGoods
        </h3>
        <Carousel
          className="static ml-0 w-full"
          plugins={[WheelGesturesPlugin()]}
        >
          <CarouselContent className="[&_[data-slot=carousel-item]]:basis-[88px] md:[&_[data-slot=carousel-item]]:basis-[160px]">
            <Suspense fallback={<FavoriteProductItemsSkeleton />}>
              <FavoriteProductItems products={products} />
            </Suspense>
          </CarouselContent>
          <CarouselPrevious
            className="hidden size-12 disabled:hidden lg:flex [&>svg]:size-6!"
            variant="default"
          />
          <CarouselNext
            className="hidden size-12 disabled:hidden lg:flex [&>svg]:size-6!"
            variant="default"
          />
        </Carousel>
      </div>
    </section>
  );
}
