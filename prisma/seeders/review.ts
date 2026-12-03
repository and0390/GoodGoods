import { Prisma, PrismaClient } from "@/app/generated/prisma/client";
import { fetchProductsInBatch } from "../utils/batch";
import { makeProductReviewsData } from "../factories/review";
import { transactionConfig } from "../config/transactionConfig";

const HELPFUL_INSERT_CHUNK_SIZE = 10_000;

export async function seedReviews(
  prisma: PrismaClient,
  userIds: string[],
  productBatchSize: number = 100
) {
  if (userIds.length === 0) {
    console.log("[SKIP] Product reviews seed: user data is not available.");
    return;
  }

  console.log("==================================================");
  console.log("         STARTING PRODUCT REVIEWS SEEDER");
  console.log("==================================================");
  console.log(`- Available Users     : ${userIds.length.toLocaleString()}`);
  console.log(`- Product Batch Size  : ${productBatchSize.toLocaleString()}`);
  console.log("--------------------------------------------------");

  const startTime = Date.now();
  let batchIndex = 0;
  let totalProductsProcessed = 0;
  let totalReviewsCreated = 0;
  let totalHelpfulsCreated = 0;

  await fetchProductsInBatch({
    prisma,
    processBatch: async (products) => {
      if (products.length === 0) return;

      batchIndex++;
      const reviewsBuffer: Prisma.ReviewCreateManyInput[] = [];
      const reviewHelpfulsBuffer: Prisma.ReviewHelpfulCreateManyInput[] = [];

      for (const product of products) {
        const data = makeProductReviewsData(product, userIds);

        reviewsBuffer.push(...data.reviews);
        reviewHelpfulsBuffer.push(...data.reviewHelpfuls);
      }

      if (reviewsBuffer.length > 0) {
        const helpfulChunks: Prisma.ReviewHelpfulCreateManyInput[][] = [];
        for (
          let i = 0;
          i < reviewHelpfulsBuffer.length;
          i += HELPFUL_INSERT_CHUNK_SIZE
        ) {
          helpfulChunks.push(
            reviewHelpfulsBuffer.slice(i, i + HELPFUL_INSERT_CHUNK_SIZE)
          );
        }

        await prisma.$transaction(async (tx) => {
          await tx.review.createMany({
            data: reviewsBuffer,
          });

          for (const chunk of helpfulChunks) {
            await tx.reviewHelpful.createMany({
              data: chunk,
            });
          }
        }, transactionConfig);

        totalProductsProcessed += products.length;
        totalReviewsCreated += reviewsBuffer.length;
        totalHelpfulsCreated += reviewHelpfulsBuffer.length;

        console.log(
          `[Batch ${String(batchIndex).padStart(2, "0")}] ` +
            `Processed ${totalProductsProcessed.toLocaleString()} products | ` +
            `+${reviewsBuffer.length.toLocaleString()} reviews | ` +
            `+${reviewHelpfulsBuffer.length.toLocaleString()} votes ` +
            `(Total Reviews: ${totalReviewsCreated.toLocaleString()})`
        );
      }
    },
    batchSize: productBatchSize,
  });

  const durationInSeconds = ((Date.now() - startTime) / 1000).toFixed(2);

  console.log("--------------------------------------------------");
  console.log("        PRODUCT REVIEWS SEEDING COMPLETED");
  console.log(
    `- Total Products Processed : ${totalProductsProcessed.toLocaleString()}`
  );
  console.log(
    `- Total Reviews Created    : ${totalReviewsCreated.toLocaleString()}`
  );
  console.log(
    `- Total Helpful Votes      : ${totalHelpfulsCreated.toLocaleString()}`
  );
  console.log(`- Total Execution Time     : ${durationInSeconds}s`);
  console.log("==================================================\n");
}
