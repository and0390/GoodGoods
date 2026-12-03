import {
  type CategoryTree,
  filterCategoryHierarchyIds,
} from "@/features/home/utils/categoryHierarchy";
import type {
  CartCoreItem,
  CartItemData,
  CartMerchantStatus,
  CartMerchantType,
} from "../../domain/types";

/**
 * Structural contract for a lean cart item row returned by `findCartPricingSnapshotByUserId`.
 */
export type RawSnapshotCartItem = {
  id: string;
  quantity: number;
  selected: boolean;
  variant: {
    id: string;
    price: number;
    weight: number;
    stock: number;
    product: {
      id: string;
      name: string;
      merchantId: string;
      category: CategoryTree;
      merchant: {
        status: CartMerchantStatus;
        ordersPausedUntil: Date | null;
      };
    };
  };
};

/**
 * Structural contract for a full cart item row returned by `findCartByUserId`.
 */
export type RawFullCartItem = RawSnapshotCartItem & {
  variant: RawSnapshotCartItem["variant"] & {
    sku: string;
    product: RawSnapshotCartItem["variant"]["product"] & {
      slug: string;
      imageUrls: string[];
      isFavoritedByUser: boolean;
      merchant: RawSnapshotCartItem["variant"]["product"]["merchant"] & {
        id: string;
        slug: string;
        name: string;
        logoUrl: string | null;
        type: CartMerchantType;
      };
    };
  };
};

/**
 * Inbound repository normalizer that converts a single lean snapshot row into
 * an ORM-independent {@link CartCoreItem}.
 *
 * @remarks
 * Flattens Prisma's nested 3-level `CategoryTree` into `product.categoryIds` once
 * at the infrastructure boundary, renames `variant.price` to `variant.unitPrice`,
 * and lifts `product` and `merchant` into top-level sub-objects without fetching
 * or fabricating any storefront UI fields.
 *
 * @param row - Raw snapshot cart item loaded by `findCartPricingSnapshotByUserId`.
 * @returns Normalized {@link CartCoreItem} ready for health checks and engine ACL mappers.
 */
export function normalizeSnapshotCartItem(
  row: RawSnapshotCartItem
): CartCoreItem {
  const { variant } = row;
  const { product } = variant;
  const { merchant } = product;

  return {
    id: row.id,
    quantity: row.quantity,
    selected: row.selected,
    variant: {
      id: variant.id,
      unitPrice: variant.price,
      weight: variant.weight,
      stock: variant.stock,
    },
    product: {
      id: product.id,
      name: product.name,
      categoryIds: filterCategoryHierarchyIds(product.category),
    },
    merchant: {
      id: product.merchantId,
      status: merchant.status,
      ordersPausedUntil: merchant.ordersPausedUntil,
    },
  };
}

/**
 * Batch normalizes lean repository snapshot rows into {@link CartCoreItem} records.
 *
 * @param rows - Raw snapshot cart items loaded by `findCartPricingSnapshotByUserId`.
 * @returns Normalized {@link CartCoreItem} array.
 */
export function normalizeSnapshotCartItems(
  rows: readonly RawSnapshotCartItem[]
): CartCoreItem[] {
  return rows.map(normalizeSnapshotCartItem);
}

/**
 * Inbound repository normalizer that converts a single full cart row into
 * a {@link CartItemData} record by composing {@link normalizeSnapshotCartItem}
 * with storefront UI presentation fields.
 *
 * @remarks
 * Delegates core normalization to {@link normalizeSnapshotCartItem} so category
 * hierarchy flattening runs once per item and core field semantics never diverge
 * between the full cart and lean voucher drawer pipelines.
 *
 * @param row - Raw full cart item loaded by `findCartByUserId`.
 * @returns Normalized {@link CartItemData} superset record.
 */
export function normalizeFullCartItem(row: RawFullCartItem): CartItemData {
  const core = normalizeSnapshotCartItem(row);
  const { variant } = row;
  const { product } = variant;
  const { merchant } = product;

  return {
    ...core,
    variant: {
      ...core.variant,
      sku: variant.sku,
    },
    product: {
      ...core.product,
      slug: product.slug,
      imageUrls: product.imageUrls,
      isFavoritedByUser: product.isFavoritedByUser,
    },
    merchant: {
      ...core.merchant,
      id: merchant.id,
      slug: merchant.slug,
      name: merchant.name,
      logoUrl: merchant.logoUrl,
      type: merchant.type,
    },
  };
}

/**
 * Batch normalizes full repository cart rows into {@link CartItemData} records.
 *
 * @param rows - Raw full cart items loaded by `findCartByUserId`.
 * @returns Normalized {@link CartItemData} array.
 */
export function normalizeFullCartItems(
  rows: readonly RawFullCartItem[]
): CartItemData[] {
  return rows.map(normalizeFullCartItem);
}
