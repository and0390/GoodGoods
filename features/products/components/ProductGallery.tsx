"use client";

import { ProductDetail } from "@/app/(shared)/_types/productDetail";
import ButtonPrimitive from "@/components/ui/ButtonPrimitive";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import ImageWithSkeleton from "@/features/product-reviews/components/ImageWithSkeleton";
import useCarouselState from "@/features/product-reviews/hooks/useCarouselState";
import useAutoCloseOnBreakpoint from "@/hooks/useAutoCloseOnBreakpoint";
import { cn } from "@/lib/utils";
import dynamic from "next/dynamic";
import React from "react";

const ProductGalleryDialog = dynamic(() => import("./ProductGalleryDialog"));

type ProductGalleryProps = {
  product: ProductDetail;
} & React.ComponentProps<"div">;

export default function ProductGallery({ product }: ProductGalleryProps) {
  const { current, setApi, setCurrent } = useCarouselState();

  const [dialogOpen, setDialogOpen] = React.useState(false);

  useAutoCloseOnBreakpoint(dialogOpen, setDialogOpen, "mobile");

  return (
    <>
      <div className="flex flex-col gap-4">
        <ImageWithSkeleton
          className="relative aspect-square w-full"
          imageProps={{
            src: product.imageUrls[current],
            alt: `${product.name} preview ${current + 1}`,
            className: "aspect-square object-contain",
            width: 456,
            height: 456,
            priority: current === 0,
          }}
        />

        <Carousel setApi={setApi} className="w-full">
          <CarouselContent className="-ml-1">
            {product.imageUrls.map((imageUrl, index) => {
              const isActiveIndex = current === index;
              return (
                <CarouselItem
                  key={index}
                  className="basis-1/5 cursor-zoom-in pl-1"
                >
                  <ButtonPrimitive
                    type="button"
                    className={cn(
                      isActiveIndex ? "border-primary" : "border-border"
                    )}
                    onMouseEnter={() => {
                      setCurrent(index);
                    }}
                    onFocus={() => {
                      setCurrent(index);
                    }}
                    asChild
                    onClick={() => setDialogOpen(true)}
                    aria-label={`View product photo ${index + 1}`}
                    aria-current={current === index ? true : false}
                  >
                    <ImageWithSkeleton
                      imageProps={{
                        src: imageUrl,
                        width: 88,
                        height: 88,
                        alt: `${product.name} preview ${index + 1}`,
                        className: "object-cover aspect-square",
                        priority: index === 0,
                      }}
                    />
                  </ButtonPrimitive>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious
            size="icon-lg"
            variant="default"
            className="-translate-x-7 [&>svg]:size-6!"
          />
          <CarouselNext
            size="icon-lg"
            variant="default"
            className="translate-x-7 [&>svg]:size-6!"
          />
        </Carousel>
      </div>
      {dialogOpen && (
        <ProductGalleryDialog
          key={current}
          product={product}
          current={current}
          open={dialogOpen}
          setOpen={setDialogOpen}
        />
      )}
    </>
  );
}
