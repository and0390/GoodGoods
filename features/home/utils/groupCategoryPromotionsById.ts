export default function groupCategoryPromotionsById<
  T extends { categoryId: string | null },
>(promos: T[]) {
  const categoryPromoMap: Record<string, T[]> = {};
  for (const promo of promos) {
    if (!promo.categoryId) continue;
    const existing = categoryPromoMap[promo.categoryId] ?? [];
    existing.push(promo);
    categoryPromoMap[promo.categoryId] = existing;
  }

  return categoryPromoMap;
}
