export type CategoryTree = {
  id: string;
  parent: CategoryTree | null;
};

/**
 * Extracts category hierarchy IDs vertically (Leaf -> Parent -> Grandparent).
 *
 * Traverses the current category and up to two levels of parent categories,
 * filtering out any falsy values (`null` or `undefined`).
 *
 * @template T - Type extending the `CategoryTree` structure.
 * @param {T} categoryTree - The target category node containing parent relations.
 * @returns {string[]} An array of valid category IDs in the hierarchy chain (up to 3 IDs).
 *
 * @example
 * // Returns: ['leaf-socks-id', 'parent-mens-clothing-id']
 * const categoryIds = filterCategoryHierarchyIds(product.category);
 */
export function filterCategoryHierarchyIds<T extends CategoryTree>(
  categoryTree: T
): string[] {
  return [
    categoryTree.id,
    categoryTree.parent?.id,
    categoryTree.parent?.parent?.id,
  ].filter((id): id is string => !!id);
}

/**
 * Aggregates hierarchy IDs from multiple categories and returns a deduplicated array of IDs.
 *
 * Flattens the results of `filterCategoryHierarchyIds` across an array of category trees
 * and strips out duplicates using a `Set`. Ideal for batch query optimization.
 *
 * @template T - Type extending the `CategoryTree` structure.
 * @param {T[]} categoryTree - An array of product category objects.
 * @returns {string[]} A deduplicated array containing all category and parent IDs.
 *
 * @example
 * // Collects unique IDs before querying active category promotions
 * const uniqueCategoryIds = filterDistinctCategoryIds(rawProducts.map((p) => p.category));
 */
export default function filterDistinctCategoryIds<T extends CategoryTree>(
  categoryTree: T[]
): string[] {
  return [
    ...new Set(
      categoryTree.flatMap((tree) => {
        return filterCategoryHierarchyIds(tree);
      })
    ),
  ];
}
