"use client";

import LazyRender from "@/components/LazyRender";
import { Skeleton } from "@/components/ui/skeleton";
import dynamic from "next/dynamic";
import React from "react";
import { useMediaQuery } from "usehooks-ts";

const ProductReviewsDesktop = dynamic(() => import("./ProductReviewsDesktop"), {
  loading: () => <Skeleton className="h-60 w-full rounded-3xl" />,
});
const ProductReviewsCompact = dynamic(() => import("./ProductReviewsCompact"), {
  loading: () => <Skeleton className="h-30 w-full rounded-3xl" />,
});

type ProductReviewsProps = {
  productId: string;
  isAuthenticated: boolean;
  isDesktopDevice: boolean;
};

export default function ProductReviews({
  productId,
  isAuthenticated,
  isDesktopDevice,
}: ProductReviewsProps) {
  const isMd = useMediaQuery("(min-width: 768px)", {
    defaultValue: isDesktopDevice,
    initializeWithValue: false,
  });

  return (
    <div id="product-reviews" className="scroll-mt-[134px]">
      {isMd ? (
        <LazyRender fallback={<Skeleton className="h-60 w-full rounded-3xl" />}>
          <ProductReviewsDesktop
            isAuthenticated={isAuthenticated}
            productId={productId}
          />
        </LazyRender>
      ) : (
        <LazyRender fallback={<Skeleton className="h-30 w-full rounded-3xl" />}>
          <ProductReviewsCompact
            isAuthenticated={isAuthenticated}
            productId={productId}
          />
        </LazyRender>
      )}
    </div>
  );
}
