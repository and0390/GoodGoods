import { PrismaClient } from "@/app/generated/prisma/client";
import { makeSearchLogs } from "../factories/searchLog";

export async function seedSearchLogs(
  prisma: PrismaClient,
  limit: number = 50
) {
  console.log("==================================================");
  console.log("           STARTING SEARCH LOGS SEEDER");
  console.log("==================================================");

  const startTime = Date.now();

  const products = await prisma.product.findMany({
    take: limit,
    select: { name: true },
  });

  const searchLogsData = makeSearchLogs(products.map((p) => p.name));

  if (searchLogsData.length > 0) {
    await prisma.searchLog.createMany({
      data: searchLogsData,
    });
  }

  const durationInSeconds = ((Date.now() - startTime) / 1000).toFixed(2);

  console.log("--------------------------------------------------");
  console.log("         SEARCH LOGS SEEDING COMPLETED");
  console.log(
    `- Total Logs Created    : ${searchLogsData.length.toLocaleString()}`
  );
  console.log(`- Total Execution Time  : ${durationInSeconds}s`);
  console.log("==================================================\n");
}
