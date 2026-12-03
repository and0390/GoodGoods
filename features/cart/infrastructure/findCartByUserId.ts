import prisma from "@/lib/prisma";
import "server-only";

/**
 * Queries the full cart record for an authenticated buyer, including line items,
 * merchant operational metadata, user favorite flags, product options, and sibling variants.
 *
 * @remarks
 * Used by `loadFullCartContext` (`getCart`) to power both Cart item rendering and
 * the inline variant-switching catalog. For lean voucher-only evaluation, prefer
 * `findCartPricingSnapshotByUserId`.
 *
 * @param userId - Authenticated buyer ID.
 * @returns Normalized cart record with flattened `promotionCount` and `isFavoritedByUser`, or `null` if none exists.
 */
export default async function findCartByUserId(userId: string) {
  const rawCart = await prisma.cart.findUnique({
    where: { userId },
    select: {
      id: true,
      items: {
        select: {
          selected: true,
          quantity: true,
          id: true,
          variant: {
            select: {
              productId: true,
              id: true,
              price: true,
              sku: true,
              stock: true,
              weight: true,
              product: {
                select: {
                  merchant: {
                    select: {
                      ordersPausedUntil: true,
                      status: true,
                      logoUrl: true,
                      id: true,
                      slug: true,
                      type: true,
                      name: true,
                    },
                  },
                  id: true,
                  slug: true,
                  name: true,
                  imageUrls: true,
                  merchantId: true,
                  favorites: {
                    where: { userId },
                    select: {
                      id: true,
                    },
                  },
                  variants: {
                    select: {
                      price: true,
                      sku: true,
                      stock: true,
                      weight: true,
                      id: true,
                      productId: true,
                      isDefault: true,
                      _count: {
                        select: {
                          promotion: true,
                        },
                      },
                      optionValues: {
                        select: {
                          optionValueId: true,
                        },
                      },
                    },
                  },
                  options: {
                    select: {
                      id: true,
                      name: true,
                      values: {
                        select: {
                          id: true,
                          value: true,
                        },
                      },
                    },
                  },
                  category: {
                    select: {
                      id: true,
                      name: true,
                      parent: {
                        select: {
                          id: true,
                          name: true,
                          parent: {
                            select: {
                              id: true,
                              name: true,
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      },
    },
  });

  if (!rawCart) return null;

  return {
    id: rawCart.id,
    items: rawCart.items.map(
      ({
        variant: {
          product: { favorites, variants, ...product },
          ...variant
        },
        ...item
      }) => {
        const finalVariants = variants.map(({ _count, ...variant }) => ({
          ...variant,
          promotionCount: _count.promotion,
        }));
        return {
          ...item,
          variant: {
            ...variant,
            product: {
              ...product,
              variants: finalVariants,
              isFavoritedByUser: favorites.length > 0,
            },
          },
        };
      }
    ),
  };
}
