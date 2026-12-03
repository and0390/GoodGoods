import "server-only";
import filterDistinctCategoryIds from "@/features/home/utils/categoryHierarchy";
import type { ProductPromotion } from "@/features/promotion";
import { findActiveProductPromotions } from "@/features/promotion/server";
import type { ShippingOrigin, ShippingPromotion } from "@/features/shipping";
import {
  findActiveShippingPromotions,
  findMerchantOriginsByMerchantIds,
} from "@/features/shipping/server";
import type { CartItemData } from "../domain/types";
import findCartByUserId from "../infrastructure/findCartByUserId";
import { normalizeFullCartItems } from "./mappers/normalizeCartItems";

type FullCartProduct = NonNullable<
  Awaited<ReturnType<typeof findCartByUserId>>
>["items"][number]["variant"]["product"];

/**
 * Loaded full cart context containing normalized cart items, distinct product catalogs
 * (with sibling variants and options), candidate promotions, and merchant warehouse origins.
 */
export type FullCartContext = {
  cartId: string;
  uniqueProducts: Map<string, FullCartProduct>;
  merchantOrigins: Map<string, ShippingOrigin>;
  cartItemData: CartItemData[];
  promotions: {
    productPromos: ProductPromotion[];
    shippingPromos: ShippingPromotion[];
  };
};

/**
 * Server-only context loader for `getCart` that fetches the full cart record first,
 * short-circuits empty carts without extra database round-trips, normalizes rows into
 * {@link CartItemData} via `normalizeFullCartItems`, and loads candidate product promotions,
 * shipping promotions, and merchant origins in a single `Promise.all`.
 *
 * @remarks
 * Collects `variantIds`, `categoryIds`, and `merchantIds` across all cart products
 * (including sibling variants and unselected items) so both the variant-switcher catalog
 * and unselected seller-voucher hints have complete promotion candidates.
 *
 * @param userId - Authenticated buyer ID.
 * @returns Loaded {@link FullCartContext}, or `null` when the buyer has no cart record.
 */
export async function loadFullCartContext(
  userId: string
): Promise<FullCartContext | null> {
  const rawCart = await findCartByUserId(userId);

  if (!rawCart) return null;

  const uniqueProducts = new Map<string, FullCartProduct>();

  if (rawCart.items.length === 0) {
    return {
      cartId: rawCart.id,
      uniqueProducts,
      merchantOrigins: new Map<string, ShippingOrigin>(),
      cartItemData: [],
      promotions: {
        productPromos: [],
        shippingPromos: [],
      },
    };
  }

  for (const item of rawCart.items) {
    const product = item.variant.product;
    if (!uniqueProducts.has(product.id)) {
      uniqueProducts.set(product.id, product);
    }
  }

  const allVariants = [...uniqueProducts.values()].flatMap(
    (value) => value.variants
  );
  const variantIds = allVariants.map((variant) => variant.id);

  const categoryHierarchies = [...uniqueProducts.values()].map(
    (value) => value.category
  );
  const allCategoryIds = filterDistinctCategoryIds(categoryHierarchies);

  const merchantIds = [
    ...new Set(
      [...uniqueProducts.values()].map((product) => product.merchantId)
    ),
  ];

  const cartItemData = normalizeFullCartItems(rawCart.items);

  const [productPromos, shippingPromos, merchantOrigins] = await Promise.all([
    findActiveProductPromotions(
      variantIds,
      allCategoryIds,
      merchantIds,
      userId
    ),
    findActiveShippingPromotions({
      userId,
      variantIds,
      categoryIds: allCategoryIds,
      merchantIds,
    }),
    findMerchantOriginsByMerchantIds(merchantIds),
  ]);

  return {
    cartId: rawCart.id,
    uniqueProducts,
    merchantOrigins,
    cartItemData,
    promotions: {
      productPromos,
      shippingPromos,
    },
  };
}
