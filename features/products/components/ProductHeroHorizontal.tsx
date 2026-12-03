import { ProductDetail, Variant } from "@/app/(shared)/_types/productDetail";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import dynamic from "next/dynamic";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import FavoriteButton from "./FavoriteButton";
import ProductGallery from "./ProductGallery";
import ProductPurchaseSection from "./ProductPurchaseSection";
import ProductReviewSummary from "./ProductReviewSummary";
import RenderPrice from "./RenderPrice";
import VouchersSection from "./VouchersSection";
import encodeVariantKey from "../utils/encodeVariantKey";
import React from "react";

const PriceBreakdownDialog = dynamic(() => import("./PriceBreakdownDialog"));

type ProductHeroHorizontal = {
  product: ProductDetail;
  isAuthenticated: boolean;
  selectedVariant: Record<string, string>;
  setSelectedVariant: React.Dispatch<
    React.SetStateAction<Record<string, string>>
  >;
  // variantByComboKey: Map<string, Variant>;
  variant: Variant | null;
  className?: string;
};

export default function ProductHeroHorizontal({
  product,
  isAuthenticated,
  className,
  selectedVariant,
  variant,
  setSelectedVariant,
}: ProductHeroHorizontal) {
  return (
    <div
      className={cn(
        "flex flex-row gap-6 bg-card px-3 pt-14 md:pb-3 lg:pt-3",
        className
      )}
    >
      <div className="hidden shrink-0 basis-[480px] flex-col gap-5 p-3 lg:flex">
        <ProductGallery product={product} />

        <div className="flex w-full items-center justify-around gap-2">
          <div className="flex items-center gap-1">
            <span className="text-base font-normal">Share:</span>
            <FaInstagram className="size-7" />
            <FaFacebook className="size-7" />
          </div>
          <Separator orientation="vertical" />
          <FavoriteButton
            isFavorited={product.isFavorited}
            isAuthenticated={isAuthenticated}
            productId={product.id}
            favoriteCount={product.favoriteCount}
          />
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1 px-3 py-2">
        <div className="flex items-center justify-between">
          <h1 className="line-clamp-2 min-w-0 text-xl font-semibold">
            {product.name}
          </h1>
          <Button variant="ghost">Report</Button>
        </div>

        <ProductReviewSummary product={product} />

        {variant &&
          (variant.voucherApplied ? (
            <PriceBreakdownDialog variant={variant} />
          ) : (
            <RenderPrice
              voucherApplied={variant.voucherApplied}
              hasPromotion={variant.hasPromotion}
              priceBreakdown={variant.price}
            />
          ))}

        {variant && (
          <VouchersSection
            shippingVouchers={variant.shippingVouchers}
            vouchers={variant.vouchers}
            isDesktopDevice={true}
          />
        )}

        <ProductPurchaseSection
          variant={variant}
          isAuthenticated={isAuthenticated}
          product={product}
          selectedVariant={selectedVariant}
          setSelectedVariant={setSelectedVariant}
        />
      </div>
    </div>
  );
}
