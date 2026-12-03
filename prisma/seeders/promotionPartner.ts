import { PrismaClient } from "@/app/generated/prisma/client";
import { makePromotionPartners } from "../factories/promotionPartner";

export async function seedPromotionPartners(prisma: PrismaClient) {
  console.log("==================================================");
  console.log("        STARTING PROMOTION PARTNERS SEEDER");
  console.log("==================================================");

  const startTime = Date.now();
  const partnersData = makePromotionPartners();

  await prisma.promotionPartner.createMany({
    data: partnersData,
    skipDuplicates: true,
  });

  const durationInSeconds = ((Date.now() - startTime) / 1000).toFixed(2);

  console.log("--------------------------------------------------");
  console.log("       PROMOTION PARTNERS SEEDING COMPLETED");
  console.log(
    `- Total Partners Created: ${partnersData.length.toLocaleString()}`
  );
  console.log(`- Total Execution Time  : ${durationInSeconds}s`);
  console.log("==================================================\n");
}
