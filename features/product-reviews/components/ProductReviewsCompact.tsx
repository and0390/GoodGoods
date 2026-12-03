"use client";

import { ButtonPrimitive2 } from "@/components/ui/ButtonPrimitive";
import { Skeleton } from "@/components/ui/skeleton";
import useAutoCloseOnBreakpoint from "@/hooks/useAutoCloseOnBreakpoint";
import formatCount from "@/lib/formatCount";
import { cn } from "@/lib/utils";
import { ChevronRight, Star } from "lucide-react";
import dynamic from "next/dynamic";
import React from "react";
import formatRating from "../utils/formatRating";
import { DEFAULT_STATE } from "../utils/reviewReducer";
import ProductReviewCard from "./ProductReviewCard";
import ProductReviewError from "./ProductReviewError";
import ProductReviewsPreviewSkeleton from "./ProductReviewPreviewSkeleton";
import useProductReviewsInfiniteQuery from "../hooks/useProductReviewsInfiniteQuery";

const ProductReviewDrawer = dynamic(
  () => import("./ProductReviewDrawer").then((mod) => mod.ProductReviewDrawer),
  { loading: () => null }
);

type ProductReviewPreview = {
  productId: string;
  isAuthenticated: boolean;
};

function ProductReviewsPreview({
  isAuthenticated,
  productId,
}: ProductReviewPreview) {
  const filterState = DEFAULT_STATE;

  const { data, isPending, isSuccess, refetch } =
    useProductReviewsInfiniteQuery({
      filterState,
      productId,
    });

  const reviews = React.useMemo(
    () => data?.pages.flatMap((item) => item.reviews) ?? [],
    [data]
  );

  if (isPending) {
    return <ProductReviewsPreviewSkeleton />;
  }

  if (!isSuccess) {
    return <ProductReviewError refetch={refetch} />;
  }

  if (reviews.length <= 0) {
    return null;
  }

  return (
    <>
      {reviews.slice(0, 1).map((review) => (
        <ProductReviewCard
          key={review.id}
          filterState={filterState}
          isAuthenticated={isAuthenticated}
          productId={productId}
          review={review}
        />
      ))}
    </>
  );
}

function ProductReviewsHeaderSkeleton() {
  return (
    <div className="flex w-full items-center justify-start gap-1 border-b border-border p-3">
      <Skeleton className="h-7 w-[29px]" />
      <Star className="size-[18px] fill-rating text-rating" />
      <Skeleton className="h-5 w-[103px]" />
      <ChevronRight className="ms-auto size-4" />
    </div>
  );
}

type ProductReviewsDrawerProps = {
  productId: string;
  isAuthenticated: boolean;
};

function ProductReviewsDrawer({
  isAuthenticated,
  productId,
}: ProductReviewsDrawerProps) {
  const filterState = DEFAULT_STATE;
  const { data, isPending, isSuccess } = useProductReviewsInfiniteQuery({
    filterState,
    productId,
  });
  const isEmpty = data?.pages.length === 0;

  const [open, setOpen] = React.useState(false);

  useAutoCloseOnBreakpoint(open, setOpen, "desktop");

  const summary = data?.pages.at(-1)?.summary;

  if (isPending) {
    return <ProductReviewsHeaderSkeleton />;
  }

  if (!isSuccess || isEmpty || !summary) {
    return (
      <div className="border-x-0 border-t-0 border-b border-border bg-card p-3">
        <p className="text-sm font-semibold text-card-foreground">Reviews</p>
      </div>
    );
  }

  const { avgRating, totalReviews } = summary;

  return (
    <>
      <ButtonPrimitive2
        className="flex h-fit w-full items-center justify-start gap-1 border-x-0 border-t-0 border-b border-border bg-card p-3 hover:bg-card"
        onClick={() => setOpen(true)}
      >
        <h2 className="text-lg font-semibold text-card-foreground">
          {formatRating(avgRating)}
        </h2>
        <Star className="size-[18px] fill-rating text-rating" />
        <p className="text-sm font-semibold text-card-foreground">
          Reviews ({formatCount(totalReviews)})
        </p>
        <ChevronRight className="ms-auto size-4 text-card-foreground" />
      </ButtonPrimitive2>
      {open && (
        <ProductReviewDrawer
          isAuthenticated={isAuthenticated}
          open={open}
          productId={productId}
          reviewSummary={summary}
          setOpen={setOpen}
        />
      )}
    </>
  );
}

type ProductReviewsCompact = {
  productId: string;
  isAuthenticated: boolean;
  className?: string;
};

export default function ProductReviewsCompact({
  productId,
  isAuthenticated,
  className,
}: ProductReviewsCompact) {
  return (
    <section className={cn("flex w-full flex-col bg-card", className)}>
      <ProductReviewsDrawer
        isAuthenticated={isAuthenticated}
        productId={productId}
      />
      <ProductReviewsPreview
        isAuthenticated={isAuthenticated}
        productId={productId}
      />
    </section>
  );
}
