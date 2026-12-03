import z from "zod";

/**
 * Zod validation schema for client-supplied stack-group voucher overrides,
 * enforcing length limits, a 50-group cap, and uniqueness across `groupId` keys.
 */
export const promotionOverridesSchema = z.object({
  overrides: z
    .array(
      z.object({
        groupId: z.string().min(1).max(128),
        promotionId: z.string().min(1).max(64).nullable(),
      })
    )
    .max(50)
    .superRefine((overrides, ctx) => {
      const seen = new Set<string>();

      overrides.forEach((o, i) => {
        if (seen.has(o.groupId)) {
          ctx.addIssue({
            code: "custom",
            path: [i, "groupId"],
            message: "Duplicate override group",
          });
        }
        seen.add(o.groupId);
      });
    })
    .default([]),
});

export type PromotionOverridesPayload = z.infer<
  typeof promotionOverridesSchema
>;

/**
 * Converts a validated override array into a null-prototype lookup map
 * to prevent prototype-pollution keys (`__proto__`, `constructor`, etc.).
 */
export function toOverridesRecord(
  overrides: PromotionOverridesPayload["overrides"]
): Record<string, string | null> {
  const record: Record<string, string | null> = Object.create(null);

  for (const override of overrides) {
    record[override.groupId] = override.promotionId;
  }

  return record;
}
