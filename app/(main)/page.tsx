import BannerCarouselStreamer from "@/features/home/components/BannerCarouselStreamer";
import FavoriteProductsStreamer from "@/features/home/components/FavoriteProductsStreamer";
import HomeCategories from "@/features/home/components/HomeCategories";
import ProductTabSkeleton from "@/features/home/components/ProductTabSkeleton";
import ProductTabsStreaming from "@/features/home/components/ProductTabsStreaming";
import ShoppingGuaranteeModal from "@/features/home/components/ShoppingGuarantees";
import { Suspense } from "react";
import "server-only";

export default function Page() {
  return (
    <div className="flex flex-1 flex-col gap-3">
      <div className="w-full overflow-x-hidden bg-card pb-0 md:pb-7 lg:pb-13">
        <section className="container mx-auto mb-3 px-4 pt-3 md:mb-6">
          <Suspense>
            <BannerCarouselStreamer />
          </Suspense>
        </section>
        <section className="mb-3 md:mb-8">
          <ShoppingGuaranteeModal />
        </section>
        <section className="relative container mx-auto mb-2 md:mb-7 md:py-1 lg:mb-13">
          <div
            className="absolute inset-x-0 top-0 hidden h-0.5 bg-gradient-to-r from-transparent via-border to-transparent md:block"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 hidden h-0.5 bg-gradient-to-r from-transparent via-border to-transparent md:block"
            aria-hidden="true"
          />
          <HomeCategories />
        </section>
        <FavoriteProductsStreamer />
      </div>

      <div className="w-full bg-card pt-3 md:pt-0">
        <Suspense fallback={<ProductTabSkeleton />}>
          <ProductTabsStreaming />
        </Suspense>
      </div>
    </div>
  );
}
