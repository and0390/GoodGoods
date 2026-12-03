"use client";

import { buttonVariants } from "@/components/ui/button";
import AddToCartPanel from "@/features/product-reviews/components/AddToCartPanel";
import { cn } from "@/lib/utils";
import { IconMessage2 } from "@tabler/icons-react";
import useVariantSelection from "../hooks/useVariantSelection";
import { ProductDetail } from "@/app/(shared)/_types/productDetail";

export default function BottomNav({
  product,
  isAuthenticated,
}: {
  product: ProductDetail;
  isAuthenticated: boolean;
}) {
  const { variant } = useVariantSelection({
    product,
  });

  return (
    <section
      aria-label="Product Actions"
      className="fixed inset-x-0 bottom-0 z-70 flex items-center gap-3 bg-card p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:hidden"
    >
      <button
        type="button"
        className={cn(
          buttonVariants({
            variant: "outline",
            className: "size-12 flex-none rounded-full",
          })
        )}
      >
        <IconMessage2 className="size-8 text-primary" />
      </button>

      <AddToCartPanel
        variant={variant}
        isAuthenticated={isAuthenticated}
        product={product}
      />

      <button className="flex h-12 w-[216px] flex-1 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground md:flex-none">
        Buy now
      </button>
    </section>
  );
}
