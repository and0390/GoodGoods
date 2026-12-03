import prisma from "@/lib/prisma";
import "server-only";

/**
 * Loads a product with its variants, options, category hierarchy, specifications, and user favorite state.
 *
 * @param productId - Unique product identifier.
 * @param userId - Authenticated buyer ID used to check favorite status, or `null` for guests.
 * @returns Product detail record with `isFavoritedByUser`, or `null` when the product does not exist.
 */
export default async function findProductById(
  productId: string,
  userId: string | null
) {
  const productDetail = await prisma.product.findUnique({
    where: { id: productId },
    select: {
      id: true,
      merchantId: true,
      name: true,
      slug: true,
      imageUrls: true,
      description: true,
      favoriteCount: true,
      sold: true,
      variants: {
        where: { productId },
        select: {
          price: true,
          sku: true,
          stock: true,
          weight: true,
          id: true,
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
          slug: true,
          parent: {
            select: {
              id: true,
              name: true,
              slug: true,
              parent: {
                select: { id: true, parent: { select: { id: true } } },
              },
            },
          },
          attributeTemplates: {
            select: {
              name: true,
              productValues: {
                where: { productId },
                select: {
                  value: true,
                },
              },
            },
          },
        },
      },
      favorites: userId
        ? {
            where: { userId },
            select: { id: true },
            take: 1,
          }
        : false,
    },
  });

  if (!productDetail) return null;

  const { favorites, ...props } = productDetail;

  const isFavoritedByUser = Array.isArray(favorites)
    ? favorites.length > 0
    : false;

  return {
    ...props,
    isFavoritedByUser,
  };
}
