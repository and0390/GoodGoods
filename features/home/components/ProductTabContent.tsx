"use client";

import StateComponent from "@/components/StateComponent";
import { Button } from "@/components/ui/button";
import useIsDesktop from "@/hooks/useDesktop";
import { IconExclamationCircle } from "@tabler/icons-react";
import React from "react";
import useAutoLoadMore from "../hooks/useAutoLoadMore";
import { useHomeFeedQuery } from "../hooks/useHomeFeedQuery";
import ProductTabEmpty from "./ProductTabEmpty";
import { ProductTabGridSkeleton } from "./ProductTabSkeleton";
import dynamic from "next/dynamic";
import { GridItem } from "../types/gridItems";

const ProductVirtualGrid = dynamic(() => import("./ProductVirtualGrid"), {
  loading: () => <ProductTabGridSkeleton />,
});
const ProductVirtualMasonry = dynamic(() => import("./ProductVirtualMasonry"), {
  loading: () => <ProductTabGridSkeleton />,
});

const AUTOSCROLL_BATCH_SIZE = 5;
const LIMIT = 20;

type ProductTabContentProps = {
  isDesktopDevice: boolean;
  isAuthenticated: boolean;
  category: string;
};

export default function ProductTabContent({
  isDesktopDevice,
  isAuthenticated,
  category,
}: ProductTabContentProps) {
  const isDesktop = useIsDesktop({ defaultValue: isDesktopDevice });

  const {
    data,
    isPending,
    isFetching,
    isSuccess,
    isFetchingNextPage,
    hasNextPage,
    refetch,
    fetchNextPage,
  } = useHomeFeedQuery({
    category,
    limit: LIMIT,
  });

  const isFetchingNewTab = isFetching && !isFetchingNextPage;

  const showSkeleton = isPending || isFetchingNewTab;

  const productsMemo = React.useMemo(() => {
    return data?.pages.flatMap((page) => page.products) ?? [];
  }, [data]);

  const { autoScrollEnabled, ref } = useAutoLoadMore({
    batchSize: AUTOSCROLL_BATCH_SIZE,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    pageCount: data?.pages.length ?? LIMIT,
  });

  const gridItems: GridItem[] = React.useMemo(() => {
    const items = productsMemo.map((product) => ({
      type: "item" as const,
      id: product.id,
      data: product,
    }));

    if (isFetchingNextPage) {
      const skeletons = Array.from({ length: LIMIT }).map((_, index) => ({
        type: "skeleton" as const,
        id: `skeleton-${items.length}-${index}`,
        data: null,
      }));

      return [...items, ...skeletons];
    }

    return items;
  }, [productsMemo, isFetchingNextPage]);

  const showSeeMore = hasNextPage && !autoScrollEnabled;
  const isEmpty = productsMemo.length === 0;

  if (showSkeleton) {
    return <ProductTabGridSkeleton />;
  }

  if (!isSuccess) {
    return (
      <StateComponent
        icon={<IconExclamationCircle />}
        header="Something went wrong while fetching from the server"
        message="Please Try again later!"
        variant="failure"
        action={{
          label: "Try again",
          onClick: () => refetch(),
        }}
      />
    );
  }

  if (isEmpty) {
    return <ProductTabEmpty />;
  }

  return (
    <>
      {isDesktop ? (
        <ProductVirtualGrid
          isAuthenticated={isAuthenticated}
          items={gridItems}
        />
      ) : (
        <ProductVirtualMasonry items={gridItems} />
      )}

      <div className="flex w-full justify-center py-6" ref={ref}>
        {showSeeMore && (
          <Button
            variant="outline"
            className="h-12 px-6 text-lg"
            onClick={() => fetchNextPage()}
          >
            See more
          </Button>
        )}
      </div>
    </>
  );
}
