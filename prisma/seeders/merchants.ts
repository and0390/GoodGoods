import { PrismaClient } from "@/app/generated/prisma/client";
import {
  ACTIVE_MERCHANT_IDS,
  makeMerchantMembers,
  makeMerchants,
  makeWarehouses,
  MERCHANT_SEEDS,
} from "../factories/merchant";

export async function seedMerchants(
  prisma: PrismaClient,
  userIds: string[]
): Promise<{ merchantIds: string[]; activeMerchantIds: string[] }> {
  console.log("==================================================");
  console.log("          STARTING MERCHANTS SEEDER");
  console.log("==================================================");
  console.log(`- Total Merchants to Seed : ${MERCHANT_SEEDS.length}`);
  console.log("--------------------------------------------------");

  const startTime = Date.now();

  const merchantsData = makeMerchants();
  const warehousesData = makeWarehouses();

  await prisma.merchant.createMany({
    data: merchantsData,
    skipDuplicates: true,
  });

  await prisma.warehouse.createMany({
    data: warehousesData,
    skipDuplicates: true,
  });

  if (userIds.length > 0) {
    const membersData = makeMerchantMembers(userIds);
    await prisma.merchantMember.createMany({
      data: membersData,
      skipDuplicates: true,
    });
  } else {
    console.warn("[WARN] userIds pool is empty. Skipping member seeding.");
  }

  const durationInSeconds = ((Date.now() - startTime) / 1000).toFixed(2);

  console.log("--------------------------------------------------");
  console.log("        MERCHANTS SEEDING COMPLETED");
  console.log(`- Active Merchants : ${ACTIVE_MERCHANT_IDS.length}`);
  console.log(`- Total Warehouses : ${warehousesData.length}`);
  console.log(`- Execution Time   : ${durationInSeconds}s`);
  console.log("==================================================\n");

  return {
    merchantIds: MERCHANT_SEEDS.map((m) => m.id),
    activeMerchantIds: ACTIVE_MERCHANT_IDS,
  };
}
