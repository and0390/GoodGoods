import { Prisma, PrismaClient } from "@/app/generated/prisma/client";
import { fetchProductsInBatch } from "../utils/batch";
import { makeProductSpecifications } from "../factories/productSpecification";
import { mockCategoryAttributes } from "../constants/mockCategoryAttributes";

export async function seedSpecifications(
  prisma: PrismaClient,
  attributeIdByKey: Map<string, string>,
  productBatchSize: number = 1000
) {
  console.log("==================================================");
  console.log("          STARTING PRODUCT SPECS SEEDER");
  console.log("==================================================");
  console.log(`- Product Batch Size  : ${productBatchSize.toLocaleString()}`);
  console.log("--------------------------------------------------");

  const startTime = Date.now();

  const attributesByCategoryId = Map.groupBy(
    mockCategoryAttributes,
    (attr) => attr.categoryId
  );

  let batchIndex = 0;
  let totalProductsProcessed = 0;
  let totalSpecsCreated = 0;

  await fetchProductsInBatch({
    prisma,
    processBatch: async (products) => {
      if (products.length === 0) return;

      batchIndex++;
      const specsBuffer: Prisma.ProductSpecificationCreateManyInput[] = [];

      for (const product of products) {
        const specs = makeProductSpecifications(
          product.id,
          product.categoryId,
          attributesByCategoryId,
          attributeIdByKey
        );
        specsBuffer.push(...specs);
      }

      if (specsBuffer.length > 0) {
        await prisma.productSpecification.createMany({
          data: specsBuffer,
        });

        totalSpecsCreated += specsBuffer.length;
      }

      totalProductsProcessed += products.length;

      console.log(
        `[Batch ${String(batchIndex).padStart(2, "0")}] ` +
          `Processed ${totalProductsProcessed.toLocaleString()} products | ` +
          `+${specsBuffer.length.toLocaleString()} specs ` +
          `(Total Specs: ${totalSpecsCreated.toLocaleString()})`
      );
    },
    batchSize: productBatchSize,
  });

  const durationInSeconds = ((Date.now() - startTime) / 1000).toFixed(2);

  console.log("--------------------------------------------------");
  console.log("       PRODUCT SPECS SEEDING COMPLETED");
  console.log(
    `- Total Products Processed : ${totalProductsProcessed.toLocaleString()}`
  );
  console.log(
    `- Total Specs Created      : ${totalSpecsCreated.toLocaleString()}`
  );
  console.log(`- Total Execution Time     : ${durationInSeconds}s`);
  console.log("==================================================\n");
}
