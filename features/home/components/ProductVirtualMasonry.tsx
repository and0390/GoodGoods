"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { Masonry } from "masonic";
import ProductCard from "../../products/components/ProductCard";
import { GAP, MIN_COLUMN_WIDTH, OVERSCAN_BY } from "../productGridconstants";
import { GridItem } from "../types/gridItems";

type ProductMasonryProps = {
  items: GridItem[];
};

export default function ProductVirtualMasonry({ items }: ProductMasonryProps) {
  return (
    <Masonry
      items={items}
      columnGutter={GAP}
      itemKey={(item) => item.id}
      columnWidth={MIN_COLUMN_WIDTH}
      overscanBy={OVERSCAN_BY}
      render={({ data }) => {
        if (data.type === "skeleton")
          return (
            <Skeleton className="h-[280px] w-full rounded-sm" key={data.id} />
          );
        return <ProductCard product={data.data} />;
      }}
    />
  );
}
