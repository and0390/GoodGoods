import prisma from "@/lib/prisma";
import "server-only";
import { RawSnapshotCartItem } from "../application/mappers/normalizeCartItems";

/**
 * Queries a lean cart pricing snapshot for an authenticated buyer, omitting sibling
 * variants, option trees, and user favorites to minimize payload size and join cost.
 *
 * @remarks
 * Includes `variant.stock` and `product.merchant { status, ordersPausedUntil }` so
 * `loadVoucherEvaluationContext` can run `evaluateCartItemsHealth` identically to `getCart`.
 *
 * @param userId - Authenticated buyer ID.
 * @returns Lean cart snapshot ordered by item creation time, or `null` if none exists.
 */
export async function findCartPricingSnapshotByUserId(userId: string) {
  return prisma.cart.findUnique({
    where: { userId },
    select: {
      id: true,
      updatedAt: true,
      items: {
        orderBy: { createdAt: "asc" },
        select: {
          id: true,
          quantity: true,
          selected: true,
          variant: {
            select: {
              id: true,
              price: true,
              weight: true,
              stock: true,
              product: {
                select: {
                  id: true,
                  name: true,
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
                  merchantId: true,
                  merchant: {
                    select: {
                      status: true,
                      ordersPausedUntil: true,
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  });
}
