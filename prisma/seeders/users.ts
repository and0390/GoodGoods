import { PrismaClient } from "@/app/generated/prisma/client";
import { makeUsers } from "../factories/user";

export async function seedUser(prisma: PrismaClient, limit: number = 50) {
  console.log("==================================================");
  console.log("              STARTING USERS SEEDER");
  console.log("==================================================");

  const startTime = Date.now();
  const users = makeUsers(limit);

  await prisma.user.createMany({
    data: users,
    skipDuplicates: true,
  });

  const durationInSeconds = ((Date.now() - startTime) / 1000).toFixed(2);

  console.log("--------------------------------------------------");
  console.log("            USERS SEEDING COMPLETED");
  console.log(`- Total Users Created   : ${users.length.toLocaleString()}`);
  console.log(`- Total Execution Time  : ${durationInSeconds}s`);
  console.log("==================================================\n");

  return {
    userIds: users.map((user) => user.id),
  };
}
