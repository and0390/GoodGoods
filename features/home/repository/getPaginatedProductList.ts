import { Prisma } from "@/app/generated/prisma/client";
import prisma from "@/lib/prisma";
import "server-only";

export default async function getProductsWithPromotions({
  where,
  limit,
  cursor,
  orderBy,
}: {
  orderBy?:
    | Prisma.ProductOrderByWithRelationInput
    | Prisma.ProductOrderByWithRelationInput[];
  where?: Prisma.ProductWhereInput;
  limit: number;
  cursor: string | null;
  userId: string | null;
}) {
  return await prisma.product.findMany({
    where,
    take: limit + 1,
    select: {
      id: true,
      name: true,
      imageUrls: true,
      sold: true,
      slug: true,
      merchantId: true,
      category: {
        select: {
          id: true,
          parent: { select: { id: true, parent: { select: { id: true } } } },
        },
      },
      variants: {
        select: {
          id: true,
          price: true,
          stock: true,
          isDefault: true,
          _count: {
            select: {
              promotion: true,
            },
          },
        },
      },
    },
    ...(cursor && {
      cursor: {
        id: cursor,
      },
      skip: 1,
    }),
    orderBy,
  });
}
