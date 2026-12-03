"use client";

import { ReviewSummary } from "@/app/(shared)/_types/productReview";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import React from "react";
import { getRatingFromFilter } from "../utils/reviewFilter";
import { DEFAULT_STATE, ReviewState } from "../utils/reviewReducer";
import useProductReviewsQuery from "../hooks/useProductReviewsQuery";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

function ReviewFiltersSkeleton() {
  return (
    <div className="mb-4 flex h-9 gap-2">
      {Array.from({ length: 8 }).map((_, index) => {
        const isFirstIndex = index === 0;

        return (
          <Skeleton
            key={index}
            className={cn("h-full", isFirstIndex ? "w-[49px]" : "w-25")}
          />
        );
      })}
    </div>
  );
}

export const FILTER_OPTIONS = [
  { label: "all", value: "all" },
  { label: "5 Stars", value: "5-stars" },
  { label: "4 Stars", value: "4-stars" },
  { label: "3 Stars", value: "3-stars" },
  { label: "2 Stars", value: "2-stars" },
  { label: "1 Stars", value: "1-stars" },
  { label: "With Images", value: "with-images" },
  { label: "With Reviews", value: "with-reviews" },
] as const;

type ReviewFilter = (typeof FILTER_OPTIONS)[number]["value"];

type ToggleGroupWithSize = Pick<
  React.ComponentProps<typeof ToggleGroup>,
  "size" | "className"
>;

type ReviewFilterSingleViewProps = {
  reviewSummary: ReviewSummary;
  value: ReviewFilter;
  onValueChange: (value: ReviewFilter | "") => void;
} & ToggleGroupWithSize;

export function ReviewFilterSingleView({
  reviewSummary,
  className,
  ...props
}: ReviewFilterSingleViewProps) {
  const {
    ratingDistribution,
    totalReviews,
    totalReviewsWithImages,
    totalReviewsWithText,
  } = reviewSummary;

  const getFilterCount = (item: ReviewFilter) => {
    switch (item) {
      case "all":
        return totalReviews;
      case "with-images":
        return totalReviewsWithImages;
      case "with-reviews":
        return totalReviewsWithText;
      default:
        return ratingDistribution[getRatingFromFilter(item)];
    }
  };

  return (
    <ToggleGroup
      className={cn("flex-wrap", className)}
      type="single"
      variant="outline"
      size="lg"
      {...props}
    >
      {FILTER_OPTIONS.map(({ label, value }, index) => (
        <ToggleGroupItem value={value} id={value} key={index}>
          {label} ({getFilterCount(value)})
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

type ReviewFilterSingleContainerProps = {
  value: ReviewFilter;
  productId: string;
  onValueChange: (value: ReviewFilter | "") => void;
} & ToggleGroupWithSize;

export default function ReviewFilterSingleContainer({
  productId,
  ...props
}: ReviewFilterSingleContainerProps) {
  const filterState = DEFAULT_STATE;
  const { data, isPending, isSuccess } = useProductReviewsQuery({
    filterState,
    productId,
  });

  if (isPending) {
    return <ReviewFiltersSkeleton />;
  }

  if (!isSuccess) {
    return null;
  }

  return <ReviewFilterSingleView reviewSummary={data.summary} {...props} />;
}

export function getSelectedFilter(state: ReviewState): ReviewFilter {
  if (state.rating) return state.rating;
  if (state.hasImages) return "with-images";
  if (state.hasReviews) return "with-reviews";
  return "all";
}
