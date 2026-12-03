import { Prisma } from "@/app/generated/prisma/client";

export function makeSearchLogs(
  productNames: string[]
): Prisma.SearchLogCreateManyInput[] {
  return productNames.map((name) => ({
    query: name,
  }));
}
