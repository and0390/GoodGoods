import { PrismaClient } from "@/app/generated/prisma/client";
import slugify from "slugify";
import { categories } from "../scripts/out/categories";
import { mockCategoryAttributes } from "../constants/mockCategoryAttributes";
import { createId } from "@paralleldrive/cuid2";

export async function seedCategories(prisma: PrismaClient) {
  console.log(`Seeding categories...`);
  const rows = [...categories];

  const rowById = new Map(rows.map((row) => [row.category_id, row]));
  const attributeIdByKey = new Map<string, string>();

  const attributesByCategoryId = Map.groupBy(
    mockCategoryAttributes,
    (attr) => attr.categoryId
  );
  const visited = new Set<string>();

  const getOrCreate = async (categoryId: string): Promise<string> => {
    if (visited.has(categoryId)) return categoryId;

    const row = rowById.get(categoryId);

    if (!row) throw new Error(`category_id not found at data: ${categoryId}`);

    const parentId = row.parentId ? await getOrCreate(row.parentId) : null;

    const slug = slugify(`${row.category_name}`, { lower: true, strict: true });

    const attributes = attributesByCategoryId.get(categoryId);

    if (attributes === undefined || attributes.length < 3) {
      throw new Error(`Category ${categoryId} must have at least 3 attributes`);
    }

    const created = await prisma.category.upsert({
      where: { slug },
      update: {},
      create: {
        id: row.category_id,
        name: row.category_name,
        slug,
        ...(parentId ? { parent: { connect: { id: parentId } } } : {}),
      },
    });

    for (const attr of attributes) {
      const attribute = await prisma.categoryAttribute.upsert({
        where: {
          id: created.id,
          categoryId: categoryId,
          name: attr.attributeName,
        },

        update: {},

        create: {
          categoryId: categoryId,
          name: attr.attributeName,
          isRequired: attr.isRequired,
        },
      });

      attributeIdByKey.set(`${categoryId}:${attr.attributeName}`, attribute.id);
    }

    visited.add(created.id);

    return created.id;
  };

  for (const row of rows) {
    await getOrCreate(row.category_id);
  }

  console.log("Seeding categories completed!");

  return { categoryIds: Array.from(visited), attributeIdByKey };
}
