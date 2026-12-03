import { Prisma } from "@/app/generated/prisma/client";
import { faker } from "@faker-js/faker";
import { CategoryAttribute } from "../constants/mockCategoryAttributes";

export function makeProductSpecifications(
  productId: string,
  categoryId: string,
  attributesByCategoryId: Map<string, CategoryAttribute[]>,
  attributeIdByKey: Map<string, string>
): Prisma.ProductSpecificationCreateManyInput[] {
  const specs: Prisma.ProductSpecificationCreateManyInput[] = [];
  const attributes = attributesByCategoryId.get(categoryId) ?? [];

  for (const attribute of attributes) {
    const randomValue = faker.helpers.arrayElement(attribute.pool);
    const attributeId = attributeIdByKey.get(
      `${attribute.categoryId}:${attribute.attributeName}`
    );

    if (!attributeId) {
      throw new Error(
        `CategoryAttribute not found: ${attribute.categoryId}/${attribute.attributeName}`
      );
    }

    specs.push({
      productId: productId,
      attributeTemplateId: attributeId,
      value: randomValue,
    });
  }

  return specs;
}
