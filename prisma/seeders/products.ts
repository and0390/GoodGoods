import { PrismaClient } from "@/app/generated/prisma/client";
import { parse } from "csv-parse";
import fs from "fs";
import { AmazonProductRow, makeProductData } from "../factories/product";
import { categories, ClassifiedCategory } from "../scripts/out/categories";
import { createPicker } from "../utils/robinPicker";
import { transactionConfig } from "../config/transactionConfig";

const BATCH_SIZE = 250;

function resolveLeafToRootMap(
  categories: ClassifiedCategory[]
): Map<string, string> {
  const rowById = new Map(
    categories.map((category) => [category.category_id, category])
  );
  const cache = new Map<string, string>();

  function resolveRoot(id: string): string {
    if (cache.has(id)) return cache.get(id)!;
    const row = rowById.get(id)!;
    const root = row.parentId ? resolveRoot(row.parentId) : row.category_id;
    cache.set(id, root);
    return root;
  }

  const leafToRoot = new Map<string, string>();
  for (const row of categories) {
    leafToRoot.set(row.category_id, resolveRoot(row.category_id));
  }
  return leafToRoot;
}

async function insertBatch(
  prisma: PrismaClient,
  batch: AmazonProductRow[],
  leafToRootMap: Map<string, string>,
  pickMerchantId: () => string | undefined
) {
  if (batch.length === 0) {
    return {
      productsCount: 0,
      optionsCount: 0,
      optionValuesCount: 0,
      variantsCount: 0,
      variantOptionValuesCount: 0,
    };
  }

  const { products, optionValues, options, variantOptionValues, variants } =
    makeProductData(batch, leafToRootMap, pickMerchantId);

  await prisma.$transaction(
    [
      prisma.product.createMany({ data: products }),
      prisma.productOption.createMany({ data: options }),
      prisma.productOptionValue.createMany({ data: optionValues }),
      prisma.productVariant.createMany({ data: variants }),
      prisma.variantOptionValue.createMany({ data: variantOptionValues }),
    ],
    transactionConfig
  );

  return {
    productsCount: products.length,
    optionsCount: options.length,
    optionValuesCount: optionValues.length,
    variantsCount: variants.length,
    variantOptionValuesCount: variantOptionValues.length,
  };
}

export async function seedProducts(
  prisma: PrismaClient,
  categoryIds: string[],
  activeMerchantIds: string[],
  limit: number = 5000
) {
  if (limit <= 0) {
    console.warn("[WARN] Invalid limit in seedProducts.");
    return;
  }

  if (categoryIds.length === 0 || activeMerchantIds.length === 0) {
    console.log(
      "[SKIP] Products seed: Category or Active Merchant pool is empty."
    );
    return;
  }

  console.log("==================================================");
  console.log("       STARTING PRODUCTS & VARIANTS SEEDER");
  console.log("==================================================");
  console.log(`- Target Product Limit : ${limit.toLocaleString()}`);
  console.log(`- Batch Size           : ${BATCH_SIZE.toLocaleString()}`);
  console.log("--------------------------------------------------");

  const startTime = Date.now();

  const parser = fs
    .createReadStream("prisma/scripts/out/products_normalized.csv")
    .pipe(
      parse({
        columns: true,
        skip_empty_lines: true,
      })
    );
  const leafToRootMap = resolveLeafToRootMap(categories);

  const pickMerchantId = createPicker(activeMerchantIds);

  let batch: AmazonProductRow[] = [];
  let batchIndex = 0;

  let totalProducts = 0;
  let totalOptions = 0;
  let totalOptionValues = 0;
  let totalVariants = 0;
  let totalVariantOptionValues = 0;

  for await (const row of parser) {
    batch.push(row as AmazonProductRow);

    if (batch.length >= BATCH_SIZE) {
      batchIndex++;

      const result = await insertBatch(
        prisma,
        batch,
        leafToRootMap,
        pickMerchantId
      );

      totalProducts += result.productsCount;
      totalOptions += result.optionsCount;
      totalOptionValues += result.optionValuesCount;
      totalVariants += result.variantsCount;
      totalVariantOptionValues += result.variantOptionValuesCount;

      batch = [];

      console.log(
        `[Batch ${String(batchIndex).padStart(2, "0")}] ` +
          `Processed ${result.productsCount} products | ` +
          `+${result.variantsCount.toLocaleString()} variants ` +
          `(Progress: ${totalProducts.toLocaleString()} / ${limit.toLocaleString()})`
      );
    }

    if (totalProducts + batch.length >= limit) {
      console.log(
        `\n[INFO] Reached max limit of ${limit.toLocaleString()} products! Stopping stream...`
      );
      parser.destroy();
      break;
    }
  }

  if (batch.length > 0) {
    batchIndex++;
    const result = await insertBatch(
      prisma,
      batch,
      leafToRootMap,
      pickMerchantId
    );

    totalProducts += result.productsCount;
    totalOptions += result.optionsCount;
    totalOptionValues += result.optionValuesCount;
    totalVariants += result.variantsCount;
    totalVariantOptionValues += result.variantOptionValuesCount;

    console.log(
      `[Batch ${String(batchIndex).padStart(2, "0")}] ` +
        `Processed ${result.productsCount} products | ` +
        `+${result.variantsCount.toLocaleString()} variants ` +
        `(Progress: ${totalProducts.toLocaleString()} / ${limit.toLocaleString()})`
    );
  }

  const durationInSeconds = ((Date.now() - startTime) / 1000).toFixed(2);

  console.log("--------------------------------------------------");
  console.log("     PRODUCTS & VARIANTS SEEDING COMPLETED");
  console.log(
    `- Total Products Created        : ${totalProducts.toLocaleString()}`
  );
  console.log(
    `- Total Product Options         : ${totalOptions.toLocaleString()}`
  );
  console.log(
    `- Total Option Values           : ${totalOptionValues.toLocaleString()}`
  );
  console.log(
    `- Total Product Variants        : ${totalVariants.toLocaleString()}`
  );
  console.log(
    `- Total Variant Option Relations: ${totalVariantOptionValues.toLocaleString()}`
  );
  console.log(`- Total Execution Time          : ${durationInSeconds}s`);
  console.log("==================================================\n");
}
