"use client";

import { ReviewSummary } from "@/app/(shared)/_types/productReview";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { cn } from "@/lib/utils";
import { LoaderCircle, X } from "lucide-react";
import React from "react";
import { useInView } from "react-intersection-observer";
import { PortalContainerProvider } from "../context/PortalContainerContext";
import useProductReviewsInfiniteQuery from "../hooks/useProductReviewsInfiniteQuery";
import useReviewFilter from "../hooks/useReviewFilter";
import { ReviewAction, ReviewState } from "../utils/reviewReducer";
import ProductReviewCard from "./ProductReviewCard";
import ProductReviewEmpty from "./ProductReviewEmpty";
import ProductReviewError from "./ProductReviewError";
import ProductReviewsPreviewSkeleton from "./ProductReviewPreviewSkeleton";
import { ProductReviewSummaryView } from "./ProductReviewsSummary";
import { ReviewFilterMultipleView } from "./ReviewFilterMutiple";
import {
  getSelectedFilter,
  ReviewFilterSingleView,
} from "./ReviewFilterSingle";

function ProductReviewsPreviewSkeletonList({
  length = 3,
}: {
  length?: number;
}) {
  return Array.from({ length }).map((_, index) => {
    return <ProductReviewsPreviewSkeleton className="p-0" key={index} />;
  });
}

type ProductReviewCardListProps = {
  productId: string;
  filterState: ReviewState;
  isAuthenticated: boolean;
  rootContainer: HTMLDivElement | null;
};

function ProductReviewCardList({
  filterState,
  isAuthenticated,
  productId,
  rootContainer,
}: ProductReviewCardListProps) {
  const {
    data,
    isPending,
    isSuccess,
    isFetchingNextPage,
    fetchNextPage,
    isFetching,
    refetch,
    hasNextPage,
  } = useProductReviewsInfiniteQuery({
    filterState,
    productId,
  });

  const { ref, inView } = useInView({
    root: rootContainer,
  });
  const hasFetchedWhileVisible = React.useRef(false);

  React.useEffect(() => {
    if (!inView) {
      hasFetchedWhileVisible.current = false;
      return;
    }

    if (
      hasFetchedWhileVisible.current ||
      !hasNextPage ||
      isFetchingNextPage ||
      isFetching
    ) {
      return;
    }

    hasFetchedWhileVisible.current = true;
    void fetchNextPage();
  }, [inView, hasNextPage, isFetchingNextPage, isFetching, fetchNextPage]);

  const reviews = React.useMemo(
    () => data?.pages.flatMap((item) => item.reviews) ?? [],
    [data]
  );

  if (isPending) {
    return <ProductReviewsPreviewSkeletonList />;
  }

  if (!isSuccess) {
    return <ProductReviewError refetch={refetch} />;
  }

  if (reviews.length <= 0) {
    return <ProductReviewEmpty filterState={filterState} />;
  }

  return (
    <>
      {reviews.map((review, index) => {
        const isLastIndex = index === reviews.length - 1;
        return (
          <ProductReviewCard
            className={cn("px-0", isLastIndex && "pb-0")}
            key={index}
            filterState={filterState}
            isAuthenticated={isAuthenticated}
            productId={productId}
            review={review}
          />
        );
      })}

      <div className="flex w-full items-center justify-center py-2" ref={ref}>
        {isFetchingNextPage && (
          <LoaderCircle className="size-8 animate-spin text-primary" />
        )}
        {!hasNextPage && (
          <p className="w-full py-2 text-center text-muted-foreground">
            No more reviews to show
          </p>
        )}
      </div>
    </>
  );
}

type ProductReviewsDrawerContentProps = {
  reviewSummary: ReviewSummary;
  dispatch: React.ActionDispatch<[action: ReviewAction]>;
  productId: string;
  isAuthenticated: boolean;
  filterState: ReviewState;
} & React.ComponentProps<typeof DrawerContent>;

function ProductReviewsDrawerContent({
  reviewSummary,
  dispatch,
  filterState,
  isAuthenticated,
  productId,
  className,
  ...props
}: ProductReviewsDrawerContentProps) {
  const [portalContainer, setPortalContainer] =
    React.useState<HTMLDivElement | null>(null);

  return (
    <DrawerContent
      className={cn(
        "z-100 mt-0! h-dvh max-h-dvh! [&_[data-slot=dropdown-menu-content]]:z-105",
        className
      )}
      {...props}
    >
      <DrawerHeader className="relative">
        <DrawerClose asChild className="absolute top-2 left-2">
          <Button variant="ghost" size="icon-lg" className="size-9">
            <X className="size-full" />
          </Button>
        </DrawerClose>
        <DrawerTitle>Ratings & Reviews</DrawerTitle>
        <DrawerDescription className="sr-only">
          Ratings And Review Drawer
        </DrawerDescription>
      </DrawerHeader>
      <div
        className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4"
        ref={setPortalContainer}
      >
        <PortalContainerProvider container={portalContainer}>
          <ProductReviewSummaryView reviewSummary={reviewSummary} />

          <div className="flex flex-col gap-2">
            <ReviewFilterSingleView
              className="flex-wrap [&>#all]:hidden [&>#with-images]:hidden [&>#with-reviews]:hidden"
              value={getSelectedFilter(filterState)}
              onValueChange={(value) => {
                if (value === "") {
                  dispatch({
                    type: "SET_RATING",
                    rating: null,
                  });

                  return;
                }

                const rating = (
                  [
                    "5-stars",
                    "4-stars",
                    "3-stars",
                    "2-stars",
                    "1-stars",
                  ] as const
                ).find((rating) => rating === value);

                if (rating) {
                  dispatch({
                    type: "SET_RATING",
                    rating,
                  });
                }
              }}
              size="sm"
              reviewSummary={reviewSummary}
            />
            <ReviewFilterMultipleView
              size="sm"
              filterState={filterState}
              dispatch={dispatch}
              reviewSummary={reviewSummary}
            />
          </div>

          {portalContainer && (
            <ProductReviewCardList
              filterState={filterState}
              isAuthenticated={isAuthenticated}
              productId={productId}
              rootContainer={portalContainer}
            />
          )}
        </PortalContainerProvider>
      </div>
    </DrawerContent>
  );
}

type ProductReviewDrawerProps = {
  open: boolean;
  setOpen: (open: boolean) => void;
  isAuthenticated: boolean;
  productId: string;
  reviewSummary: ReviewSummary;
};

export function ProductReviewDrawer({
  open,
  setOpen,
  isAuthenticated,
  productId,
  reviewSummary,
}: ProductReviewDrawerProps) {
  const [filterState, dispatch] = useReviewFilter();

  React.useEffect(() => {
    if (!open) {
      dispatch({ type: "RESET_STATE" });
    }
  }, [open, dispatch]);

  return (
    <Drawer direction="bottom" open={open} onOpenChange={setOpen}>
      <ProductReviewsDrawerContent
        filterState={filterState}
        dispatch={dispatch}
        isAuthenticated={isAuthenticated}
        productId={productId}
        reviewSummary={reviewSummary}
      />
    </Drawer>
  );
}
