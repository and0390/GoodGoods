"use client";

import { ReviewsWithPagination } from "@/app/(shared)/_types/productReview";
import React from "react";
import useProductReviewsQuery from "../hooks/useProductReviewsQuery";
import { ReviewAction, ReviewState } from "../utils/reviewReducer";
import ProductReviewCard from "./ProductReviewCard";
import ProductReviewEmpty from "./ProductReviewEmpty";
import ProductReviewError from "./ProductReviewError";
import ProductReviewListSkeleton from "./ProductReviewListSkeleton";
import ProductReviewPagination from "./ProductReviewPagination";

type ProductReviewsContentProps = {
  filterState: ReviewState;
  productId: string;
  isAuthenticated: boolean;
  paginationDispatch: React.ActionDispatch<[action: ReviewAction]>;
};

export default function ProductReviewsContent({
  productId,
  filterState,
  isAuthenticated,
  paginationDispatch,
}: ProductReviewsContentProps) {
  const { data, refetch, isSuccess, isPlaceholderData, isPending } =
    useProductReviewsQuery({
      filterState,
      productId,
    });

  if (isPlaceholderData || isPending) {
    return <ProductReviewListSkeleton />;
  }

  if (!isSuccess) {
    return <ProductReviewError refetch={refetch} />;
  }

  if (data.reviews.length <= 0) {
    return <ProductReviewEmpty filterState={filterState} />;
  }

  return (
    <>
      <div className="mb-6 flex w-full flex-col gap-7">
        {data.reviews.map((review) => (
          <ProductReviewCard
            key={review.id}
            filterState={filterState}
            isAuthenticated={isAuthenticated}
            productId={productId}
            review={review}
          />
        ))}
      </div>
      {isSuccess && data.pagination.totalPages && (
        <ProductReviewPagination
          pagination={data.pagination}
          paginationDispatch={paginationDispatch}
        />
      )}
    </>
  );
}
