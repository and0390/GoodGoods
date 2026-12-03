import { Prisma } from "@/app/generated/prisma/client";
import { createId } from "@paralleldrive/cuid2";
import slugify from "slugify";
import { makeProductOptions } from "./productOptions";
import { makeProductVariants } from "./productVariants";

export type AmazonProductRow = {
  asin: string;
  title: string;
  imgUrl: string;
  productURL: string;
  stars: string;
  reviews: string;
  price: string;
  listPrice: string;
  category_id: string;
  description: string;
  isBestSeller: string;
  boughtInLastMonth: string;
};

function usdToIdr(usd: number, exchangeRate = 17630.8): number {
  return Math.round(usd * exchangeRate);
}

export function makeProduct(product: AmazonProductRow, merchantId: string) {
  const baseSlug = slugify(product.title, { lower: true, strict: true });
  const uniqueSlug = `${baseSlug}-${product.asin.toLowerCase()}`;

  const productId = createId();

  return {
    id: productId,
    categoryId: product.category_id,
    name: product.title,
    imageUrls: [product.imgUrl],
    description: product.description,
    slug: uniqueSlug,
    sold: Number(product.boughtInLastMonth),
    merchantId,
  } satisfies Prisma.ProductCreateManyInput;
}

export function makeProductData(
  rows: AmazonProductRow[],
  leafToRootMap: Map<string, string>,
  pickMerchantId: () => string | undefined
) {
  const products: Prisma.ProductCreateManyInput[] = [];
  const options: Prisma.ProductOptionCreateManyInput[] = [];
  const optionValues: Prisma.ProductOptionValueCreateManyInput[] = [];
  const variants: Prisma.ProductVariantCreateManyInput[] = [];
  const variantOptionValues: Prisma.VariantOptionValueCreateManyInput[] = [];

  for (const row of rows) {
    const merchantId = pickMerchantId();

    if (!merchantId) {
      throw new Error(`merchantId not found at data: ${merchantId}`);
    }

    const product = makeProduct(row, merchantId);
    const basePriceIdr = usdToIdr(Number(row.price));

    products.push(product);

    const rootId = leafToRootMap.get(row.category_id);
    const generatedOptions = makeProductOptions(product.id, rootId);

    options.push(...generatedOptions.options);
    optionValues.push(...generatedOptions.optionValues);

    const generatedVariants = makeProductVariants(
      product.id,
      basePriceIdr,
      generatedOptions.valueGroups
    );

    variants.push(...generatedVariants.variants);
    variantOptionValues.push(...generatedVariants.variantOptionValues);
  }

  return { products, options, optionValues, variants, variantOptionValues };
}
