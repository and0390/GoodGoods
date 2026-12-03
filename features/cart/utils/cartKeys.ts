import type { PromotionOverridesPayload } from "../schemas/promotionOverridesSchema";

export const cartKeys = {
  cart: ["cart"] as const,
  vouchersAll: () => ["cart", "vouchers"] as const,
  vouchers: (overrides?: PromotionOverridesPayload["overrides"]) =>
    overrides !== undefined
      ? (["cart", "vouchers", overrides] as const)
      : (["cart", "vouchers"] as const),
  mutations: {
    all: ["cart", "mutation"] as const,
    selection: ["cart", "mutation", "selection"] as const,
    pricing: ["cart", "mutation", "pricing"] as const,
    delete: ["cart", "mutation", "delete"] as const,
    variant: ["cart", "mutation", "variant"] as const,
    add: ["cart", "mutation", "add"] as const,
    overrides: ["cart", "mutation", "overrides"] as const,
  },
};
