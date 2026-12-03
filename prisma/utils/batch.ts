import { PrismaClient } from "@/app/generated/prisma/client";

export async function processInBatches<T extends { id: string }>({
  fetchBatch,
  processBatch,
  batchSize = 5000,
}: {
  fetchBatch: (cursor: string | null, batchSize: number) => Promise<T[]>;
  processBatch: (rows: T[]) => Promise<void>;
  batchSize?: number;
}) {
  let cursor: string | null = null;

  while (true) {
    const rows = await fetchBatch(cursor, batchSize);

    if (rows.length === 0) {
      break;
    }

    await processBatch(rows);

    if (rows.length < batchSize) {
      break;
    }

    cursor = rows[rows.length - 1].id;
  }
}

export async function fetchProductsInBatch({
  prisma,
  processBatch,
  batchSize,
}: {
  prisma: PrismaClient;
  processBatch: (products: ProductsBatchResult) => Promise<void>;
  batchSize?: number;
}) {
  await processInBatches({
    fetchBatch: (cursor, size) =>
      prisma.product.findMany({
        take: size,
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
      }),
    processBatch,
    batchSize,
  });
}

export type ProductBatchItem = {
  name: string;
  id: string;
  imageUrls: string[];
  categoryId: string;
  merchantId: string;
  variants: {
    id: string;
  }[];
};
export type ProductsBatchResult = ProductBatchItem[];
