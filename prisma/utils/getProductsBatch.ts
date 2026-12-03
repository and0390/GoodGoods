import { PrismaClient } from "@/app/generated/prisma/client";

export async function getProductsBatch(
  prisma: PrismaClient,
  batchSize: number,
  cursor: string | null
) {
  return prisma.product.findMany({
    take: batchSize,
    where: cursor ? { id: { gt: cursor } } : undefined,
    orderBy: { id: "asc" },
    select: {
      id: true,
      name: true,
      categoryId: true,
      merchantId: true,
      imageUrls: true,
      variants: {
        select: { id: true },
      },
    },
  });
}

export type ProductsBatchResult = Awaited<ReturnType<typeof getProductsBatch>>;
export type ProductBatchItem = ProductsBatchResult[number];
