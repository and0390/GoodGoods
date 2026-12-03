import { faker } from "@faker-js/faker";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";
import pg from "pg";
import { PrismaClient } from "../app/generated/prisma/client";
import { seedCategories } from "./seeders/categories";
import { seedHomeBanners } from "./seeders/homeBanner";
import { seedMerchants } from "./seeders/merchants";
import { seedSpecifications } from "./seeders/productSpecification";
import { seedProducts } from "./seeders/products";
import { seedPromotions } from "./seeders/promotion";
import { seedPromotionPartners } from "./seeders/promotionPartner";
import { seedReviews } from "./seeders/review";
import { seedSearchLogs } from "./seeders/searchLog";
import { seedUser } from "./seeders/users";

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
});

async function cleanDatabase() {
  console.log("Cleaning up existing database records...");

  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.banner.deleteMany();

  await prisma.reviewHelpful.deleteMany();
  await prisma.review.deleteMany();
  await prisma.productSpecification.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.favorite.deleteMany();
  await prisma.searchLog.deleteMany();
  await prisma.userProductView.deleteMany();

  await prisma.promotionProductVariant.deleteMany();
  await prisma.promotionUsage.deleteMany();
  await prisma.variantOptionValue.deleteMany();
  await prisma.productOptionValue.deleteMany();
  await prisma.productOption.deleteMany();
  await prisma.productVariant.deleteMany();

  await prisma.promotion.deleteMany();
  await prisma.product.deleteMany();
  await prisma.categoryAttribute.deleteMany();

  await prisma.category.updateMany({
    data: { parentId: null },
  });

  await prisma.category.deleteMany();

  await prisma.session.deleteMany();
  await prisma.account.deleteMany();

  await prisma.merchantMember.deleteMany();
  await prisma.warehouse.deleteMany();
  await prisma.merchant.deleteMany();
  await prisma.user.deleteMany();

  await prisma.promotionPartner.deleteMany();

  console.log("Database cleanup completed successfully.");
}

async function main() {
  faker.seed(20261101);

  await cleanDatabase();

  const { userIds } = await seedUser(prisma);
  await seedHomeBanners(prisma);
  const { activeMerchantIds } = await seedMerchants(prisma, userIds);
  const { categoryIds, attributeIdByKey } = await seedCategories(prisma);

  await seedProducts(prisma, categoryIds, activeMerchantIds);
  await seedReviews(prisma, userIds);
  await seedSpecifications(prisma, attributeIdByKey);
  await seedPromotionPartners(prisma);
  await seedPromotions(prisma, activeMerchantIds);
  await seedSearchLogs(prisma);

  console.log("Database seeding completed successfully!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
    await pool.end();
  })
  .catch(async (err) => {
    console.error("Seeding failed with error:", err);
    await prisma.$disconnect();
    await pool.end();
    process.exit(1);
  });
