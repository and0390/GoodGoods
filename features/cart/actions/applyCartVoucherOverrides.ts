"use server";

import "server-only";
import { actionClient } from "@/lib/safe-action";
import {
  promotionOverridesSchema,
  toOverridesRecord,
} from "../schemas/promotionOverridesSchema";
import { getCart } from "../server";

/**
 * Authenticated Server Action that validates client-supplied voucher stack-group
 * overrides and returns the freshly evaluated {@link Cart} view model.
 */
const applyCartVoucherOverrides = actionClient
  .inputSchema(promotionOverridesSchema)
  .action(async ({ parsedInput: { overrides }, ctx }) => {
    const overridesRecord = toOverridesRecord(overrides);
    return await getCart(ctx.user.id, overridesRecord);
  });

export default applyCartVoucherOverrides;
