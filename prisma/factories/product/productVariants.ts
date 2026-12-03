import { Prisma } from "@/app/generated/prisma/client";
import { faker } from "@faker-js/faker";
import { createId } from "@paralleldrive/cuid2";

function generateVariantCombinations<T>(arrays: T[][]) {
  return arrays.reduce<T[][]>(
    (acc, option) => {
      const combos: T[][] = [];
      for (const existingCombo of acc) {
        for (const value of option) {
          combos.push([...existingCombo, value]);
        }
      }
      return combos;
    },
    [[]]
  );
}

export function makeProductVariants(
  productId: string,
  basePriceIdr: number,
  valueGroups: { valueId: string; priceModifier: number }[][]
) {
  const variants: Prisma.ProductVariantCreateManyInput[] = [];
  const variantOptionValues: Prisma.VariantOptionValueCreateManyInput[] = [];

  if (valueGroups.length === 0) {
    variants.push({
      id: createId(),
      productId,
      sku: `${productId}-DEFAULT`,
      isDefault: true,
      price: basePriceIdr,
      weight: faker.number.int({ min: 3000, max: 5000 }),
      stock: faker.number.int({ min: 100, max: 2000 }),
    });
    return { variants, variantOptionValues };
  }

  const combinations = generateVariantCombinations(valueGroups);
  if (combinations.length === 0) return { variants, variantOptionValues };

  const defaultIndex = faker.number.int({
    min: 0,
    max: combinations.length - 1,
  });

  for (let i = 0; i < combinations.length; i++) {
    const variantId = createId();
    const combination = combinations[i];

    const combinedModifier = combination.reduce(
      (acc, v) => acc * v.priceModifier,
      1
    );
    const variantPrice = Math.round(basePriceIdr * combinedModifier);

    variants.push({
      id: variantId,
      productId,
      isDefault: i === defaultIndex,
      price: variantPrice,
      stock: faker.number.int({ min: 100, max: 2000 }),
      sku: `${productId}-${combination.map((v) => v.valueId).join("")}`,
      weight: faker.number.int({ min: 100, max: 5000 }),
    });

    for (const v of combination) {
      variantOptionValues.push({ variantId, optionValueId: v.valueId });
    }
  }

  return { variants, variantOptionValues };
}
