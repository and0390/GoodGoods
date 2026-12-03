export default function groupByKeys<T>(
  items: T[],
  key: (items: T) => string | string[] | null | undefined
) {
  const map: Record<string, T[]> = {};

  for (const item of items) {
    const extractedKey = key(item);

    if (extractedKey === null || extractedKey === undefined) continue;

    const keys = Array.isArray(extractedKey) ? extractedKey : [extractedKey];

    for (const key of keys) {
      const existingItem = map[key] ?? [];
      existingItem.push(item);
      map[key] = existingItem;
    }
  }

  return map;
}
