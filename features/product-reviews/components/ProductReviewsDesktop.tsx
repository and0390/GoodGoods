"use client";
import { cn } from "@/lib/utils";
import useReviewFilter from "../hooks/useReviewFilter";
import ProductReviewsContent from "./ProductReviewsContent";
import ProductReviewSummaryContainer from "./ProductReviewsSummary";
import ReviewFilterSingleContainer, {
  getSelectedFilter,
} from "./ReviewFilterSingle";

type ProductReviewsDesktop = {
  productId: string;
  isAuthenticated: boolean;
  className?: string;
};

export default function ProductReviewsDesktop({
  productId,
  isAuthenticated,
  className,
}: ProductReviewsDesktop) {
  const [filterState, dispatch] = useReviewFilter();

  return (
    <section
      className={cn(
        "w-full scroll-mt-[134px] bg-card p-8 select-none",
        className
      )}
    >
      <h2 className="mb-6 text-lg font-bold text-card-foreground">
        Product Ratings
      </h2>

      <ProductReviewSummaryContainer
        productId={productId}
        filterState={filterState}
      />

      <ReviewFilterSingleContainer
        className="mb-3"
        size="lg"
        productId={productId}
        value={getSelectedFilter(filterState)}
        onValueChange={(value) => {
          if (value === "") return;

          dispatch({
            type: "RESET_STATE",
          });

          if (value === "all") {
            dispatch({
              type: "SET_RATING",
              rating: null,
            });
          } else if (value === "with-images") {
            dispatch({
              type: "SET_HAS_IMAGES",
              value: true,
            });
          } else if (value === "with-reviews") {
            dispatch({
              type: "SET_HAS_REVIEWS",
              value: true,
            });
          } else {
            const rating = (
              ["5-stars", "4-stars", "3-stars", "2-stars", "1-stars"] as const
            ).find((rating) => rating === value);

            if (rating) {
              dispatch({
                type: "SET_RATING",
                rating,
              });
            }
          }
        }}
      />

      <ProductReviewsContent
        filterState={filterState}
        isAuthenticated={isAuthenticated}
        paginationDispatch={dispatch}
        productId={productId}
      />
    </section>
  );
}
