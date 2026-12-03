import "server-only";
import getAvgRatingFromProductIds from "../repository/getAvgRatingFromProductIds";
import getProductsWithPromotions from "../repository/getPaginatedProductList";
import filterDistinctCategoryIds from "../utils/categoryHierarchy";
import handleCursor from "../utils/handleCursor";
import enrichProductsToPreview from "../utils/enrichProductsToPreview";

export default async function getPopularProducts({
  category,
  excludeIds,
  limit,
  cursor,
  userId,
}: {
  excludeIds: string[];
  category: string | null;
  limit: number;
  cursor: string | null;
  userId: string | null;
}) {
  const rawProducts = await getProductsWithPromotions({
    where: { categoryId: category ?? undefined, id: { notIn: excludeIds } },
    cursor,
    limit,
    orderBy: [{ sold: "desc" }, { favoriteCount: "desc" }],
    userId,
  });

  const { items, nextCursor } = handleCursor(rawProducts, limit);
  if (items.length === 0) return { products: [], nextCursor: null };

  const allCategoryIds = filterDistinctCategoryIds(
    rawProducts.map((rawProduct) => rawProduct.category)
  );

  const productIds = rawProducts.map((product) => product.id);

  const reviewAggregate = await getAvgRatingFromProductIds(productIds);

  const products = await enrichProductsToPreview({
    products: rawProducts,
    categoryIds: allCategoryIds,
    userId,
    reviewAggregate,
  });

  return {
    products,
    nextCursor,
  };
}
