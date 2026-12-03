import type { Price } from "@/types/catalog";

export type { Price };

export type ProductBase = {
  id: string;
  name: string;
  basePrice: number;
  stock: number;
  slug: string;
  sold: number;
};

export type ProductCartItem = ProductBase & {
  imageUrl: string;
  promotion: {
    id: string;
    discountPercent: number;
    finalPrice: number;
  } | null;
};

export type PriceRange = {
  minFinalPrice: number;
  maxFinalPrice: number;
  minOriginalPrice: number;
  maxOriginalPrice: number;
  maxDiscountPercent: number;
};

export type ProductPreview = {
  id: string;
  name: string;
  slug: string;
  sold: number;
  price: {
    finalPrice: number;
    originalPrice: number;
    totalDiscountPercent: number;
  };
  imageUrl: string;
  avgRating: number;
  hasPromotion: boolean;
  voucherApplied: boolean;
  hasFreeShipping: boolean;
  defaultVariantId: string;
  isProductSoldOut: boolean;
};

export type ProductsWithCursor = {
  products: ProductPreview[];
  nextCursor: string | null;
};

export type FavoriteProduct = {
  id: string;
  imageUrl: string;
  categorySlug: string;
  discountPercent: number;
  categoryName: string | null;
};
