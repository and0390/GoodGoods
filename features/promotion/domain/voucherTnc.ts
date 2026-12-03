import z from "zod";

/**
 * Zod schema validating a single voucher terms-and-conditions entry.
 */
export const VoucherTncItemSchema = z.object({
  title: z.string(),
  content: z.string(),
});

export type VoucherTncItem = z.infer<typeof VoucherTncItemSchema>;

/**
 * Zod schema validating a list of voucher terms-and-conditions entries.
 */
export const voucherTncListSchema = z.array(VoucherTncItemSchema);

export type VoucherTncList = z.infer<typeof voucherTncListSchema>;
