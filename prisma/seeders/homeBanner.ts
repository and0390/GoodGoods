import { PrismaClient } from "@/app/generated/prisma/client";
import { makeHomeBanners } from "../factories/homeBanner";

export async function seedHomeBanners(prisma: PrismaClient) {
  console.log("==================================================");
  console.log("           STARTING HOME BANNERS SEEDER");
  console.log("==================================================");

  const startTime = Date.now();

  const bannersData = makeHomeBanners();

  if (bannersData.length > 0) {
    await prisma.banner.createMany({
      data: bannersData,
    });
  }

  const durationInSeconds = ((Date.now() - startTime) / 1000).toFixed(2);

  console.log("--------------------------------------------------");
  console.log("         HOME BANNERS SEEDING COMPLETED");
  console.log(
    `- Total Banners Created : ${bannersData.length.toLocaleString()}`
  );
  console.log(`- Total Execution Time  : ${durationInSeconds}s`);
  console.log("==================================================\n");
}
