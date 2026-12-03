import { Prisma, PrismaClient } from "@/app/generated/prisma/client";
import { PromotionSource } from "@/app/generated/prisma/enums";
import { faker } from "@faker-js/faker";
import crypto from "crypto";
import { fetchProductsInBatch } from "../utils/batch";
import {
  makePromotionData,
  PromotionRestrictionType,
} from "../factories/promotion";
import { createPicker, createRoundRobinPicker } from "../utils/robinPicker";
import { ProductBatchItem } from "../utils/getProductsBatch";
import { transactionConfig } from "../config/transactionConfig";

const PROMO_SEED_CONFIG = {
  source: { flashSale: 0.1, voucher: 0.9 },
  scope: { product: 0.5, category: 0.4, platformWide: 0.1 },
  coverage: {
    productScopePercent: {
      value: 0.98,
      stackingTestOverlapPercent: 0.8,
    },
    categoryScopePercent: 0.9,
    merchantScopePercent: 0.7,
  },
  productsPerPromo: { min: 1, max: 5 },
  platformWideCount: { min: 3, max: 8 },
  variantsPerProduct: {
    min: 1,
    max: 3,
  },
};

type PromotionSkeleton = {
  source: PromotionSource;
  restrictionType: PromotionRestrictionType;
};

function selectCoveragePool<T>(items: T[], coveragePercent: number): T[] {
  const targetCount = Math.round(items.length * coveragePercent);
  return faker.helpers.shuffle(items).slice(0, targetCount);
}

// function createRoundRobinPicker<T>(pool: T[]): (count: number) => T[] {
//   let index = 0;
//   return (count: number): T[] => {
//     const picked: T[] = [];
//     for (let i = 0; i < count; i++) {
//       if (pool.length === 0) break;
//       picked.push(pool[index % pool.length]);
//       index++;
//     }
//     return picked;
//   };
// }

function isDeterministicallyIncluded(
  id: string,
  percent: number,
  salt = ""
): boolean {
  const hash = crypto
    .createHash("md5")
    .update(id + salt)
    .digest("hex");
  const hashInt = parseInt(hash.slice(0, 8), 16);
  const normalized = hashInt / 0xffffffff;
  return normalized < percent;
}

export async function seedCategoryAndPlatformPromotions(
  prisma: PrismaClient,
  categories: { id: string; name: string }[],
  userIds: string[],
  activeMerchantIds: string[],
  promotionBatchSize: number = 100
) {
  const categoryScopePool = selectCoveragePool(
    categories,
    PROMO_SEED_CONFIG.coverage.categoryScopePercent
  );
  const merchantScopePool = selectCoveragePool(
    activeMerchantIds,
    PROMO_SEED_CONFIG.coverage.merchantScopePercent
  );

  const pickFromCategoryPool = createRoundRobinPicker(categoryScopePool);

  const pickFromMerchantPool = createPicker(merchantScopePool);

  const platformWideCount = faker.number.int(
    PROMO_SEED_CONFIG.platformWideCount
  );

  let promotionBuffer: Prisma.PromotionCreateManyInput[] = [];
  let claimedUserBuffer: Prisma.PromotionUsageCreateManyInput[] = [];

  let categoryPromoCount = 0;
  let platformPromoCount = 0;
  let merchantPromoCount = 0;
  let totalClaimsCount = 0;

  const flushBuffersToDb = async () => {
    if (promotionBuffer.length === 0) return;

    await prisma.$transaction(
      [
        prisma.promotion.createMany({
          data: promotionBuffer,
        }),
        prisma.promotionUsage.createMany({
          data: claimedUserBuffer,
        }),
      ],
      transactionConfig
    );

    totalClaimsCount += claimedUserBuffer.length;
    promotionBuffer = [];
    claimedUserBuffer = [];
  };

  const skeletons: PromotionSkeleton[] = [
    ...categoryScopePool.map(
      (_, index): PromotionSkeleton => ({
        source:
          index <
          Math.round(
            categoryScopePool.length * PROMO_SEED_CONFIG.source.flashSale
          )
            ? PromotionSource.FLASH_SALE
            : PromotionSource.VOUCHER,
        restrictionType: "CATEGORY",
      })
    ),
    ...merchantScopePool.map(
      (_, index): PromotionSkeleton => ({
        source:
          index <
          Math.round(
            categoryScopePool.length * PROMO_SEED_CONFIG.source.flashSale
          )
            ? PromotionSource.FLASH_SALE
            : PromotionSource.VOUCHER,
        restrictionType: "MERCHANT",
      })
    ),
    ...Array.from(
      { length: platformWideCount },
      (): PromotionSkeleton => ({
        source: PromotionSource.VOUCHER,
        restrictionType: "UNRESTRICTED",
      })
    ),
    ...categoryScopePool.map(
      (_, index): PromotionSkeleton => ({
        source:
          index <
          Math.round(
            categoryScopePool.length * PROMO_SEED_CONFIG.source.flashSale
          )
            ? PromotionSource.FLASH_SALE
            : PromotionSource.VOUCHER,
        restrictionType: "MERCHANT",
      })
    ),
  ];

  let promoIndex = 0;
  for (const skeleton of skeletons) {
    promoIndex++;

    let scopeName: string | undefined;
    let selectedCategoryId: string | undefined;
    let selectedMerchantId: string | undefined;
    let issuerMerchantId: string | undefined;

    if (skeleton.restrictionType === "CATEGORY") {
      const category = pickFromCategoryPool(1)[0];
      selectedCategoryId = category.id;
      scopeName = category.name;
      categoryPromoCount++;
    } else if (skeleton.restrictionType === "MERCHANT") {
      const merchantId = pickFromMerchantPool();
      selectedMerchantId = merchantId;
      scopeName = "Toko Pilihan";
      merchantPromoCount++;

      const isSelfFunded = faker.number.int({ min: 1, max: 100 }) <= 80;

      if (isSelfFunded) {
        issuerMerchantId = merchantId;
      }
    } else {
      scopeName = "Platform";
      platformPromoCount++;
    }

    const { promotion, claimedUsers } = makePromotionData({
      source: skeleton.source,
      restrictionType: skeleton.restrictionType,
      index: promoIndex,
      userIds,
      scopeName,
      issuerMerchantId,
      scopeMerchantId: selectedMerchantId,
    });

    promotionBuffer.push({ ...promotion, categoryId: selectedCategoryId });
    if (claimedUsers) claimedUserBuffer.push(...claimedUsers);

    if (promotionBuffer.length >= promotionBatchSize) {
      await flushBuffersToDb();
    }
  }

  if (promotionBuffer.length > 0) {
    await flushBuffersToDb();
  }

  console.log(
    `[Global Scope] Created ${categoryPromoCount} Category promos (${categoryScopePool.length}/${categories.length} categories) & ${platformPromoCount} Platform promos.`
  );

  return {
    categoryPromoCount,
    platformPromoCount,
    totalClaimsCount,
    merchantPromoCount,
  };
}

export async function seedProductPromotions(
  prisma: PrismaClient,
  userIds: string[],
  productBatchSize: number = 100
) {
  const percent = PROMO_SEED_CONFIG.coverage.productScopePercent.value;

  let promotionBuffer: Prisma.PromotionCreateManyInput[] = [];
  let claimedUserBuffer: Prisma.PromotionUsageCreateManyInput[] = [];
  let variantPromoBuffer: Prisma.PromotionProductVariantCreateManyInput[] = [];

  const carryOverBuffer: ProductBatchItem[] = [];
  let promoIndex = 0;
  let batchIndex = 0;

  let totalProductPromos = 0;
  let totalClaimsCount = 0;
  let totalVariantLinks = 0;

  const flushBuffersToDb = async () => {
    if (promotionBuffer.length === 0) return;

    await prisma.$transaction(
      [
        prisma.promotion.createMany({
          data: promotionBuffer,
        }),
        prisma.promotionUsage.createMany({
          data: claimedUserBuffer,
        }),
        prisma.promotionProductVariant.createMany({
          data: variantPromoBuffer,
        }),
      ],
      transactionConfig
    );

    totalProductPromos += promotionBuffer.length;
    totalClaimsCount += claimedUserBuffer.length;
    totalVariantLinks += variantPromoBuffer.length;

    promotionBuffer = [];
    claimedUserBuffer = [];
    variantPromoBuffer = [];
  };

  const flushChunk = (chunk: ProductBatchItem[]) => {
    if (chunk.length === 0) return;
    promoIndex++;

    const isFlashSale = faker.datatype.boolean({
      probability: PROMO_SEED_CONFIG.source.flashSale,
    });
    const source = isFlashSale
      ? PromotionSource.FLASH_SALE
      : PromotionSource.VOUCHER;

    const scopeName =
      chunk.length === 1
        ? chunk[0].name
        : `${chunk[0].name} dan ${chunk.length - 1} produk lainnya`;

    const selectedVariants = chunk.flatMap((product) => {
      const variantCount = faker.number.int(
        PROMO_SEED_CONFIG.variantsPerProduct
      );
      return faker.helpers.shuffle(product.variants).slice(0, variantCount);
    });

    const { promotion, claimedUsers } = makePromotionData({
      source,
      restrictionType: "VARIANT",
      index: promoIndex,
      userIds,
      scopeName,
      issuerMerchantId: chunk[0].merchantId,
    });

    promotionBuffer.push(promotion);
    if (claimedUsers) claimedUserBuffer.push(...claimedUsers);

    for (const variant of selectedVariants) {
      variantPromoBuffer.push({
        productVariantId: variant.id,
        promotionId: promotion.id,
      });
    }
  };

  const popAndFlushUniqueChunk = () => {
    const chunkSize = faker.number.int(PROMO_SEED_CONFIG.productsPerPromo);
    const rawChunk = carryOverBuffer.splice(0, chunkSize);

    const seenIds = new Set<string>();
    const uniqueChunk: ProductBatchItem[] = [];
    const duplicateChunksToRecycle: ProductBatchItem[] = [];

    for (const product of rawChunk) {
      if (!seenIds.has(product.id)) {
        seenIds.add(product.id);
        uniqueChunk.push(product);
      } else {
        duplicateChunksToRecycle.push(product);
      }
    }

    carryOverBuffer.unshift(...duplicateChunksToRecycle);
    flushChunk(uniqueChunk);
  };

  await fetchProductsInBatch({
    prisma,
    processBatch: async (products) => {
      batchIndex++;
      const includedThisBatch = products.filter((p) =>
        isDeterministicallyIncluded(p.id, percent)
      );

      for (const product of includedThisBatch) {
        const isStackingOverlap = isDeterministicallyIncluded(
          product.id,
          PROMO_SEED_CONFIG.coverage.productScopePercent
            .stackingTestOverlapPercent,
          "stack"
        );
        carryOverBuffer.push(product);
        if (isStackingOverlap) carryOverBuffer.push(product);
      }

      while (carryOverBuffer.length >= PROMO_SEED_CONFIG.productsPerPromo.max) {
        popAndFlushUniqueChunk();
      }

      const promosInBatch = promotionBuffer.length;
      if (promosInBatch >= productBatchSize) {
        await flushBuffersToDb();
        console.log(
          `[Batch ${String(batchIndex).padStart(2, "0")}] ` +
            `Seeded ${promosInBatch.toLocaleString()} product promos ` +
            `(Total Promos: ${totalProductPromos.toLocaleString()})`
        );
      }
    },
    batchSize: productBatchSize,
  });

  while (carryOverBuffer.length > 0) {
    const seenIds = new Set<string>();
    const uniqueChunk: ProductBatchItem[] = [];
    const remaining: ProductBatchItem[] = [];

    for (const product of carryOverBuffer) {
      if (
        !seenIds.has(product.id) &&
        uniqueChunk.length < PROMO_SEED_CONFIG.productsPerPromo.max
      ) {
        seenIds.add(product.id);
        uniqueChunk.push(product);
      } else {
        remaining.push(product);
      }
    }

    carryOverBuffer.length = 0;
    carryOverBuffer.push(...remaining);
    flushChunk(uniqueChunk);
  }

  if (promotionBuffer.length > 0) {
    console.log(
      `[Batch ${String(batchIndex + 1).padStart(2, "0")}] ` +
        `Seeded ${promotionBuffer.length.toLocaleString()} product promos (Final Batch)`
    );
    await flushBuffersToDb();
  }

  return {
    totalProductPromos,
    totalClaimsCount,
    totalVariantLinks,
  };
}

export async function seedPromotions(
  prisma: PrismaClient,
  activeMerchantIds: string[]
) {
  console.log("==================================================");
  console.log("            STARTING PROMOTIONS SEEDER");
  console.log("==================================================");

  const startTime = Date.now();
  const totalProducts = await prisma.product.count();
  const categories = await prisma.category.findMany({
    where: { parentId: { not: null } },
    select: { id: true, name: true },
  });
  const userIds = await prisma.user
    .findMany({
      select: { id: true },
    })
    .then((rawUsers) => rawUsers.map((rawUser) => rawUser.id));

  if (totalProducts === 0 || categories.length === 0 || userIds.length === 0) {
    console.log(
      "[SKIP] Promotion seed: products, categories, or users not available."
    );
    return;
  }

  console.log(`- Total Products in DB : ${totalProducts.toLocaleString()}`);
  console.log(`- Sub-Categories Pool  : ${categories.length.toLocaleString()}`);
  console.log(`- Eligible Users Pool  : ${userIds.length.toLocaleString()}`);
  console.log("--------------------------------------------------");

  const globalResult = await seedCategoryAndPlatformPromotions(
    prisma,
    categories,
    userIds,
    activeMerchantIds
  );

  const productResult = await seedProductPromotions(prisma, userIds);

  const durationInSeconds = ((Date.now() - startTime) / 1000).toFixed(2);
  const grandTotalPromos =
    globalResult.categoryPromoCount +
    globalResult.platformPromoCount +
    productResult.totalProductPromos;
  const grandTotalClaims =
    globalResult.totalClaimsCount + productResult.totalClaimsCount;

  console.log("--------------------------------------------------");
  console.log("          PROMOTIONS SEEDING COMPLETED");
  console.log(
    `- Category Promos      : ${globalResult.categoryPromoCount.toLocaleString()}`
  );
  console.log(
    `- Platform Promos      : ${globalResult.platformPromoCount.toLocaleString()}`
  );
  console.log(
    `- Product Promos       : ${productResult.totalProductPromos.toLocaleString()}`
  );
  console.log(`- Total Promos Created : ${grandTotalPromos.toLocaleString()}`);
  console.log(`- Total Claims/Usages  : ${grandTotalClaims.toLocaleString()}`);
  console.log(
    `- Variant-Promo Links  : ${productResult.totalVariantLinks.toLocaleString()}`
  );
  console.log(`- Total Execution Time : ${durationInSeconds}s`);
  console.log("==================================================\n");
}
