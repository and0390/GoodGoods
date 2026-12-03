import { fetcher } from "@/app/(shared)/_lib/api";
import { apiSchema } from "@/app/(shared)/_lib/apiSchema";
import { ReviewsWithPagination } from "@/app/(shared)/_types/productReview";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import buildReviewParams from "../utils/buildReviewParams";
import { reviewKeys } from "../utils/reviewKeys";
import { ReviewState } from "../utils/reviewReducer";

export default function useProductReviewsQuery({
  productId,
  filterState,
}: {
  productId: string;
  filterState: ReviewState;
}) {
  const { hasImages, hasReviews, page, rating } = filterState;

  return useQuery({
    queryKey: reviewKeys.list(productId, filterState),

    queryFn: async ({ signal }) => {
      const params = buildReviewParams({
        hasImages,
        hasReviews,
        page,
        rating,
      });

      const { body } = apiSchema.parse(
        await fetcher.get(`/api/products/${productId}/reviews?${params}`, {
          signal,
        })
      );

      return body as ReviewsWithPagination;
    },
    placeholderData: keepPreviousData,
    refetchOnWindowFocus: false,
  });
}
