import { Prisma } from "@/app/generated/prisma/client";
import prisma from "@/lib/prisma";
import "server-only";

export default async function getReviewAggregate(
  productId: string,
  { avg }: { avg: true }
): Promise<
  Prisma.GetReviewAggregateType<{
    where: { productId: string };
    _avg: { rating: true };
    _count: { _all: true };
  }>
>;

export default async function getReviewAggregate(
  productId: string,
  options?: { avg?: false }
): Promise<
  Prisma.GetReviewAggregateType<{
    where: { productId: string };
    _count: { _all: true };
  }>
>;

export default async function getReviewAggregate(
  productId: string,
  { avg = false }: { avg?: boolean } = {}
) {
  return prisma.review.aggregate({
    where: { productId },
    _avg: avg ? { rating: true } : undefined,
    _count: { _all: true },
  });
}
