import { getSessionCached } from "@/app/(shared)/_lib/getSessionCached";
import { Prisma } from "@/app/generated/prisma/client";
import { buttonVariants } from "@/components/ui/button";
import AddToCartPanel from "@/features/product-reviews/components/AddToCartPanel";
import ProductDescription from "@/features/product-reviews/components/ProductDescription";
import BottomNav from "@/features/products/components/BottomNav";
import Breadcrumbs from "@/features/products/components/BreadCrumbs";
import ProductHero from "@/features/products/components/ProductHero";
import getProducDetail from "@/features/products/services/getProductDetail";
import { getAnonId } from "@/lib/anonId";
import prisma from "@/lib/prisma";
import { cn } from "@/lib/utils";
import ProductReviewsStreamer from "@/product-reviews/components/ProductReviewsStreamer";
import { IconMessage2 } from "@tabler/icons-react";
import { notFound } from "next/navigation";

type ProductPageProps = {
  params: Promise<{ id: string; slug: string }>;
  searchParams: Promise<{ variantId?: string }>;
};

export default async function ProductPage({
  params,
  searchParams,
}: ProductPageProps) {
  const { id: productId } = await params;
  const { variantId } = await searchParams;

  const session = await getSessionCached();
  const anonId = session ? null : await getAnonId();

  const product = await getProducDetail(
    productId,
    session?.user.id ?? null,
    variantId ?? null
  );

  if (!product) {
    notFound();
  }

  const data: Prisma.UserProductViewUncheckedCreateInput = session
    ? {
        userId: session.user.id,
        productId,
      }
    : {
        anonymousId: anonId,
        productId,
      };

  await prisma.userProductView.create({
    data,
  });

  return (
    <div className="relative container mx-auto flex w-full flex-1 flex-col gap-4 pb-[72px] lg:mb-6 lg:pb-0">
      <Breadcrumbs
        className="mt-4 hidden lg:block"
        categories={product.categories}
      />
      <ProductHero isAuthenticated={!!session} product={product} />

      <div className="flex w-full flex-col bg-card p-3 md:p-8">
        <h2 className="mb-3 text-sm font-bold text-card-foreground md:mb-7 md:text-lg">
          Product specification
        </h2>
        <div className="flex flex-col gap-5">
          <div className="hidden items-center lg:flex">
            <p className="flex-none basis-[240px] text-sm font-normal text-muted-foreground">
              Category
            </p>
            <Breadcrumbs categories={product.categories} />
          </div>
          {product.specifications.map((spec, index) => (
            <div className="flex items-center" key={index}>
              <p className="flex-none basis-40 text-sm font-normal text-muted-foreground md:basis-[240px]">
                {spec.name}
              </p>
              <p className="text-sm font-normal text-card-foreground">
                {spec.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      <ProductDescription description={product.description} />

      <ProductReviewsStreamer
        productId={product.id}
        isAuthenticated={!!session}
      />

      <BottomNav isAuthenticated={!!session} product={product} />
    </div>
  );
}
