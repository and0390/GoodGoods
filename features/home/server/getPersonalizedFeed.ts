import { ProductsWithCursor } from "@/app/(shared)/_types/product";
import "server-only";
import getAvgRatingFromProductIds from "../repository/getAvgRatingFromProductIds";
import getProductsWithPromotions from "../repository/getPaginatedProductList";
import filterDistinctCategoryIds from "../utils/categoryHierarchy";
import { decodeCursor, encodeCursor } from "../utils/combinedCursor";
import enrichProductsToPreview from "../utils/enrichProductsToPreview";
import handleCursor from "../utils/handleCursor";

export default async function getPersonalizedFeed({
  limit = 10,
  cursor,
  category,
  userId,
  alreadyViewedProductIds,
  topCategories,
  scores,
}: {
  limit?: number;
  cursor: string | null;
  category: string | null;
  userId: string | null;
  topCategories: string[];
  alreadyViewedProductIds: string[];
  scores: Record<string, number>;
}): Promise<ProductsWithCursor> {
  const PERSONALIZED_RATIO = topCategories.length < 3 ? 0.7 : 0.8;
  const personalizedCount = Math.round(limit * PERSONALIZED_RATIO);
  const popularCount = limit - personalizedCount;

  const { personalizedCursor, popularCursor } = decodeCursor(cursor);

  const personalizedProducts = await getProductsWithPromotions({
    cursor: personalizedCursor,
    where: {
      category: { id: { in: category ? [category] : topCategories } },
      id: { notIn: alreadyViewedProductIds },
    },
    limit: personalizedCount,
    orderBy: [{ sold: "desc" }, { id: "desc" }],
    userId,
  });

  const { items: personalizedItems, nextCursor: newPersonalizedCursor } =
    handleCursor(personalizedProducts, personalizedCount);

  const productIds = personalizedItems.map((product) => product.id);

  const currentPersonalizedCount = personalizedItems.length;

  const finalPopularCount =
    popularCount + Math.max(personalizedCount - currentPersonalizedCount, 0);

  const popularProducts = await getProductsWithPromotions({
    where: { categoryId: category ?? undefined, id: { notIn: productIds } },
    cursor: popularCursor,
    limit: finalPopularCount,
    orderBy: [{ sold: "desc" }, { favoriteCount: "desc" }],
    userId,
  });

  const { items: popularItems, nextCursor: newPopularCursor } = handleCursor(
    popularProducts,
    finalPopularCount
  );

  const allProducts = [...popularItems, ...personalizedItems];

  const allCategoryIds = filterDistinctCategoryIds(
    allProducts.map((rawProduct) => rawProduct.category)
  );

  const allProductIds = allProducts.map((product) => product.id);

  const reviewAggregate = await getAvgRatingFromProductIds(allProductIds);

  const suitableProducts = allProducts
    .map((rawProduct) => {
      const categoryScore = scores[rawProduct.category.id] ?? 0;
      const popularityScore = Math.log1p(rawProduct.sold);
      const ratingScore = reviewAggregate[rawProduct.id] ?? 0;

      const W_CATEGORY = 0.5;
      const W_POPULARITY = 0.35;
      const W_RATING = 0.15;

      const finalScore =
        W_CATEGORY * categoryScore +
        W_POPULARITY * popularityScore +
        W_RATING * ratingScore;

      return { ...rawProduct, score: finalScore };
    })
    .sort((a, b) => b.score - a.score);

  const products = await enrichProductsToPreview({
    products: suitableProducts,
    categoryIds: allCategoryIds,
    userId: userId,
    reviewAggregate,
  });

  return {
    products: products,
    nextCursor: encodeCursor({
      personalizedCursor: newPersonalizedCursor,
      popularCursor: newPopularCursor,
    }),
  };
}
