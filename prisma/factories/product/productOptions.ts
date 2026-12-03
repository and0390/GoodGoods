import { Prisma } from "@/app/generated/prisma/client";
import { faker } from "@faker-js/faker";
import { createId } from "@paralleldrive/cuid2";
import { ROOT_CATEGORY_OPTION_TEMPLATES } from "../../scripts/out/categoryOptions";

export const PRODUCT_SEED_CONFIG = {
  optionRange: { min: 0, max: 2 },
  optionValueRange: { min: 1, max: 3 },
} as const;

export function makeProductOptions(productId: string, categoryRootId?: string) {
  const options: Prisma.ProductOptionCreateManyInput[] = [];
  const optionValues: Prisma.ProductOptionValueCreateManyInput[] = [];
  const valueGroups: { valueId: string; priceModifier: number }[][] = [];

  const templates = categoryRootId
    ? ROOT_CATEGORY_OPTION_TEMPLATES[categoryRootId]
    : null;
  const optionCount = faker.number.int(PRODUCT_SEED_CONFIG.optionRange);

  if (!templates || optionCount === 0) {
    return { options, optionValues, valueGroups, hasOptions: false };
  }

  const limitedTemplates = templates.slice(0, optionCount);

  for (const template of limitedTemplates) {
    const optionId = createId();
    options.push({ id: optionId, name: template.name, productId });

    const optionValueCount = faker.number.int(
      PRODUCT_SEED_CONFIG.optionValueRange
    );
    const limitedValues = template.values.slice(0, optionValueCount);

    const valueGroup = limitedValues.map((value) => {
      const valueId = createId();
      optionValues.push({ optionId, id: valueId, value: value.value });
      return { valueId, priceModifier: value.priceModifier };
    });

    valueGroups.push(valueGroup);
  }

  return { options, optionValues, valueGroups, hasOptions: true };
}
