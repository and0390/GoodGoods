import { FavoriteProduct } from "@/app/(shared)/_types/product";
import { evaluateItemEstimate } from "@/features/promotion";
import { findActiveProductPromotions } from "@/features/promotion/server";
import prisma from "@/lib/prisma";
import "server-only";
import filterDistinctCategoryIds, {
  filterCategoryHierarchyIds,
} from "../utils/categoryHierarchy";

export default async function getFavoriteProductsFeed(
  userId: string | null,
  limit: number
) {
  const poolSize = Math.max(limit * 5, 30);

  const rawProducts = await prisma.product.findMany({
    where: { category: { children: { none: {} } } },
    select: {
      id: true,
      name: true,
      category: {
        select: {
          id: true,
          name: true,
          slug: true,
          parent: {
            select: {
              id: true,
              name: true,
              slug: true,
              parent: { select: { id: true, name: true, slug: true } },
            },
          },
        },
      },
      imageUrls: true,
      slug: true,
      variants: {
        select: {
          id: true,
          productId: true,
          stock: true,
          price: true,
          isDefault: true,
          _count: {
            select: {
              promotion: true,
            },
          },
        },
      },
    },
    take: poolSize,
    orderBy: [{ favoriteCount: "desc" }, { id: "asc" }],
  });

  const seenRootCategories = new Set<string>();
  const uniqueCategoryProducts: typeof rawProducts = [];

  for (const rawProduct of rawProducts) {
    const rootId =
      rawProduct.category.parent?.parent?.id ??
      rawProduct.category.parent?.id ??
      rawProduct.category.id;

    if (!seenRootCategories.has(rootId)) {
      seenRootCategories.add(rootId);
      uniqueCategoryProducts.push(rawProduct);

      if (uniqueCategoryProducts.length >= limit) break;
    }
  }

  const variants = rawProducts.flatMap((product) => product.variants);

  const categoryIds = filterDistinctCategoryIds(
    rawProducts.map((rawProduct) => rawProduct.category)
  );

  const variantIds = variants.map((variant) => variant.id);

  // const pricingContext = await loadPricingContext({
  //   variantIds,
  //   categoryIds,
  //   userId,
  //   merchantIds: [],
  // });
  const promotion = await findActiveProductPromotions(
    variantIds,
    categoryIds,
    [],
    userId
  );

  // const [productPromos, categoryPromos] = await Promise.all([
  //   // getActiveProductPromotions(variantIds, userId),
  //   getActiveCategoryPromotions(categoryIds, userId),
  // ]);

  // const productPromoMap = groupByKeys(productPromos, (promo) =>
  //   promo.variants.map(({ productVariant }) => productVariant.id)
  // );

  // const categoryPromoMap = groupByKeys(
  //   categoryPromos,
  //   (voucher) => voucher.categoryId
  // );

  const mostLikedProducts = uniqueCategoryProducts.map(
    (rawProduct): FavoriteProduct => {
      const productCatIds = filterCategoryHierarchyIds(rawProduct.category);

      // const matchedCategoryPromos = productCatIds.flatMap(
      //   (id) => categoryPromoMap[id] ?? []
      // );

      let bestDiscountPercent = 0;
      for (const variant of rawProduct.variants) {
        // const variantPromos = productPromoMap[variant.id] ?? [];
        // const eligiblePromotions = [
        //   ...variantPromos,
        //   ...matchedCategoryPromos,
        // ].filter((promo) => isEligiblePromotion(promo, variant.price, 1));

        // const { finalPrice } = getBestPromotion(
        //   eligiblePromotions,
        //   variant.price
        // );

        // const rawDiscountPercent =
        //   finalPrice < variant.price
        //     ? discountAmountToPercentage(finalPrice, variant.price)
        //     : 0;
        // const { price } = priceVariant({
        //   context: ,
        //   categoryIdsForProduct: productCatIds,
        //   quantity: 1,
        //   variant,
        // });

        const { item } = evaluateItemEstimate({
          item: {
            categoryIds: productCatIds,
            id: rawProduct.id,
            merchantId: "",
            unitPrice: variant.price,
            variantId: variant.id,
          },
          promotions: promotion,
        });

        const { price } = item;

        if (price.totalDiscountPercent > bestDiscountPercent) {
          const discountPercent =
            price.totalDiscountPercent >= 1
              ? Math.round(price.totalDiscountPercent)
              : 0;
          bestDiscountPercent = discountPercent;
        }
      }

      return {
        id: rawProduct.category.id,
        imageUrl: rawProduct.imageUrls[0],
        categorySlug: rawProduct.category.slug,
        categoryName: rawProduct.category.name,
        discountPercent: bestDiscountPercent,
      };
    }
  );

  return mostLikedProducts;
}
