"use client";

import { ProductDetail } from "@/app/(shared)/_types/productDetail";
import useVariantSelection from "../hooks/useVariantSelection";
import ProductHeroHorizontal from "./ProductHeroHorizontal";
import ProductHeroVertical from "./ProductHeroVertical";

type ProductHeroProps = {
  isAuthenticated: boolean;
  product: ProductDetail;
};

export default function ProductHero({
  isAuthenticated,
  product,
}: ProductHeroProps) {
  const { variant, selectedVariant, setSelectedVariant } = useVariantSelection({
    product,
  });

  return (
    <>
      <ProductHeroHorizontal
        isAuthenticated={isAuthenticated}
        product={product}
        selectedVariant={selectedVariant}
        setSelectedVariant={setSelectedVariant}
        variant={variant}
        className="hidden lg:flex"
      />
      <ProductHeroVertical
        variant={variant}
        isAuthenticated={isAuthenticated}
        product={product}
        className="lg:hidden"
      />
    </>
  );
}
