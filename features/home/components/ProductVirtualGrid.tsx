"use client";

import { Skeleton } from "@/components/ui/skeleton";
import VirtualGrid from "@/components/VirtualGrid";
import ProductCard from "../../products/components/ProductCard";
import {
  ESTIMATED_ROW_HEIGHT,
  GAP,
  MIN_COLUMN_WIDTH,
  OVERSCAN_BY,
} from "../productGridconstants";
import { GridItem } from "../types/gridItems";
import ProductCardActions from "./ProductCardActions";

type ProductVirtualGridProps = {
  items: GridItem[];
  isAuthenticated: boolean;
};

export default function ProductVirtualGrid({
  items,
  isAuthenticated,
}: ProductVirtualGridProps) {
  return (
    <VirtualGrid
      className="mb-4"
      overscan={OVERSCAN_BY}
      items={items}
      estimatedRowHeight={ESTIMATED_ROW_HEIGHT}
      gap={GAP}
      minColumnWidth={MIN_COLUMN_WIDTH}
      render={({ data }) => {
        if (data.type === "skeleton")
          return (
            <Skeleton
              className="h-full min-h-[280px] w-full rounded-sm"
              key={data.id}
            />
          );

        return (
          <ProductCard
            product={data.data}
            key={data.id}
            action={
              <ProductCardActions
                isAuthenticated={isAuthenticated}
                item={{
                  quantity: 1,
                  name: data.data.name,
                  selectedVariant: {
                    id: data.data.defaultVariantId,
                    price: data.data.price,
                  },
                }}
              />
            }
          />
        );
      }}
    />
  );
}
