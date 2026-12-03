"use client";

import { fetcher } from "@/app/(shared)/_lib/api";
import { apiSchema } from "@/app/(shared)/_lib/apiSchema";
import { ReviewsWithPagination } from "@/app/(shared)/_types/productReview";
import { useInfiniteQuery } from "@tanstack/react-query";
import buildReviewParams from "../utils/buildReviewParams";
import { reviewKeys } from "../utils/reviewKeys";
import { ReviewState } from "../utils/reviewReducer";

type ReviewStateWithoutPage = Pick<
  ReviewState,
  "hasImages" | "hasReviews" | "rating"
>;

export default function useProductReviewsInfiniteQuery({
  productId,
  filterState,
}: {
  productId: string;
  filterState: ReviewStateWithoutPage;
}) {
  return useInfiniteQuery({
    queryKey: reviewKeys.infinite(productId, filterState),
    queryFn: async ({ pageParam, signal }) => {
      const params = buildReviewParams({ ...filterState, page: pageParam });

      const { body } = apiSchema.parse(
        await fetcher.get(
          `/api/products/${productId}/reviews?${params.toString()}`,
          {
            signal,
          }
        )
      );
      return body as ReviewsWithPagination;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      return lastPage.pagination.hasNextPage
        ? lastPage.pagination.currentPage + 1
        : undefined;
    },
  });
}
