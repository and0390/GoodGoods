import prisma from "@/lib/prisma";
import getPersonalizedFeed from "./getPersonalizedFeed";
import getPopularProducts from "./getPopularProducts";

function groupRecencyWeightByCatId(
  views: { product: { categoryId: string }; viewedAt: Date }[]
) {
  const categoryScores: Record<string, number> = {};

  for (const view of views) {
    const catId = view.product.categoryId;
    const daysAgo =
      (Date.now() - view.viewedAt.getTime()) / (1000 * 60 * 60 * 24);
    const recencyWeight = Math.max(0, 1 - daysAgo / 14); // 14 days
    categoryScores[catId] = (categoryScores[catId] ?? 0) + recencyWeight;
  }

  return categoryScores;
}

export default async function getHomeFeed({
  cursor,
  category,
  limit,
  userId,
  anonymousId,
}: {
  cursor: string | null;
  limit: number;
  category: string | null;
  userId: string | null;
  anonymousId: string | null;
}) {
  const finalCategory = category === "for-you" ? null : category;

  const hasCategory = finalCategory !== null;

  if (!hasCategory) {
    return getPersonalizedFeed({
      userId,
      category: finalCategory,
      cursor,
      limit,
      alreadyViewedProductIds: [],
      scores: {},
      topCategories: [],
    });
  }

  const views = await prisma.userProductView.findMany({
    where: userId ? { userId } : { anonymousId: anonymousId ?? undefined },
    select: {
      product: { select: { categoryId: true, id: true } },
      viewedAt: true,
    },
    take: limit,
    orderBy: { viewedAt: "desc" },
  });

  const uniqueCategoryCount = new Set(
    views.map((view) => view.product.categoryId)
  ).size;

  const hasDiverseCategory = uniqueCategoryCount >= 3;

  if (!hasDiverseCategory) {
    return getPopularProducts({
      category,
      limit,
      cursor,
      excludeIds: [],
      userId,
    });
  }

  const categoryScores = groupRecencyWeightByCatId(views);
  const topCategories = Object.entries(categoryScores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([id]) => id);

  return getPersonalizedFeed({
    userId,
    category: finalCategory,
    cursor,
    limit,
    alreadyViewedProductIds: views.map((view) => view.product.id),
    scores: categoryScores,
    topCategories,
  });
}
