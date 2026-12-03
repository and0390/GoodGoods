import { ProductDetail, Variant } from "@/app/(shared)/_types/productDetail";
import { Separator } from "@/components/ui/separator";
import formatCount from "@/lib/formatCount";
import { cn } from "@/lib/utils";
import FavoriteButton from "./FavoriteButton";
import ProductGuaranteeSheet from "./ProductGuaranteeSheet";
import ProductImageCarousel from "./ProductImageCarousel";
import ShippingInformationPanel from "./ShippingInformationPanel";
import RenderPrice from "./RenderPrice";
import dynamic from "next/dynamic";
import VouchersSection from "./VouchersSection";

const PriceBreakdownDialog = dynamic(() => import("./PriceBreakdownDialog"));

type ProductHeroVerticalProps = {
  isAuthenticated: boolean;
  product: ProductDetail;
  className?: string;
  variant: Variant | null;
};

export default function ProductHeroVertical({
  product,
  className,
  variant,
  isAuthenticated,
}: ProductHeroVerticalProps) {
  return (
    <div
      className={cn(
        "flex w-full flex-col bg-card md:flex-row md:gap-6 md:px-3 md:pt-14 md:pb-3",
        className
      )}
    >
      <ProductImageCarousel productDetail={product} />

      <div className="flex flex-1 flex-col md:p-3">
        <div className="flex flex-col gap-3 p-3 md:p-0">
          <div className="flex items-center justify-between [&_[data-slot=price-discount]]:text-sm [&_[data-slot=price-original]]:text-xs [&_[data-slot=price-value]]:text-xl [&_[data-slot=price-voucher]]:size-[18px] [&_[data-slot=price]]:my-0 [&_[data-slot=price]]:text-xl">
            {variant &&
              (variant.voucherApplied ? (
                <PriceBreakdownDialog variant={variant} />
              ) : (
                <RenderPrice
                  priceBreakdown={variant.price}
                  hasPromotion={variant.hasPromotion}
                  voucherApplied={product.voucherApplied}
                />
              ))}
            <div className="flex items-center gap-2">
              <p className="text-sm font-normal text-muted-foreground">
                {formatCount(product.sold)} Sold
              </p>
              <FavoriteButton
                isAuthenticated={isAuthenticated}
                favoriteCount={product.favoriteCount}
                isFavorited={product.isFavorited}
                productId={product.id}
              />
            </div>
          </div>

          <h1 className="line-clamp-2 w-full min-w-0 text-base font-semibold md:text-xl">
            {product.name}
          </h1>
        </div>

        <ShippingInformationPanel />

        <Separator />

        <ProductGuaranteeSheet />

        <Separator />

        {variant && (
          <VouchersSection
            shippingVouchers={variant.shippingVouchers}
            vouchers={variant.vouchers}
            isDesktopDevice={false}
          />
        )}
      </div>
    </div>
  );
}
