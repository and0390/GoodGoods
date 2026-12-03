import { ProductPreview } from "@/app/(shared)/_types/product";
import resolveDefaultVariant, {
  VariantForDefault,
} from "@/features/products/utils/resolveDefaultVariant";
import {
  evaluateItemEstimate,
  type PromotionFields,
} from "@/features/promotion";
import { findActiveProductPromotions } from "@/features/promotion/server";
import getProductsWithPromotions from "../repository/getPaginatedProductList";
import { filterCategoryHierarchyIds } from "./categoryHierarchy";

type RawProducts = Awaited<ReturnType<typeof getProductsWithPromotions>>;
type RawProduct = RawProducts[number];

function toProductPreviewDTO({
  defaultVariant,
  product,
  reviewAggregate,
  productPromotions,
}: {
  product: RawProduct;
  productPromotions: PromotionFields[];
  defaultVariant: VariantForDefault;
  reviewAggregate: Record<string, number>;
}): ProductPreview {
  const productCatIds = filterCategoryHierarchyIds(product.category);

  const isProductSoldOut = product.variants.every(
    (variant) => variant.stock === 0
  );

  const { item } = evaluateItemEstimate({
    item: {
      categoryIds: productCatIds,
      merchantId: product.merchantId,
      unitPrice: defaultVariant.price,
      variantId: defaultVariant.id,
      id: product.id,
    },
    promotions: productPromotions,
  });

  return {
    id: product.id,
    imageUrl: product.imageUrls[0],
    name: product.name,
    slug: product.slug,
    sold: product.sold,
    avgRating: reviewAggregate[product.id] ?? 0, // fallback to 0 if the product doesn't exist in the entry (the product has no reviews yet)
    hasPromotion: item.hasPromotion,
    price: item.price,
    voucherApplied: item.appliedVouchers.length > 0,
    hasFreeShipping: true,
    defaultVariantId: defaultVariant.id,
    isProductSoldOut,
  };
}

export default async function enrichProductsToPreview({
  products,
  categoryIds,
  userId,
  reviewAggregate,
}: {
  products: RawProducts;
  categoryIds: string[];
  reviewAggregate: Record<string, number>;
  userId: string | null;
}) {
  const productsWithDefault = products.map((product) => ({
    product,
    defaultVariant: resolveDefaultVariant(
      product.variants.map((variant) => ({
        ...variant,
        promoCount: variant._count.promotion,
      }))
    ),
  }));

  const defaultVariantIds = productsWithDefault.map(
    (product) => product.defaultVariant.variant.id
  );

  const merchantIds = products.map(({ merchantId }) => merchantId);

  const productPromotions = await findActiveProductPromotions(
    defaultVariantIds,
    categoryIds,
    merchantIds,
    userId
  );

  return productsWithDefault.map(({ product, defaultVariant }) =>
    toProductPreviewDTO({
      defaultVariant: defaultVariant.variant,
      product: product,
      reviewAggregate,
      productPromotions: productPromotions,
    })
  );
}
