import { DomainInvariantError } from "@/lib/domainError";

/**
 * Error codes representing invariant violations during proportional discount allocation.
 */
export type AllocationInvariantErrorCode =
  | "INVALID_ALLOCATION_AMOUNT"
  | "INVALID_ALLOCATION_WEIGHT"
  | "DUPLICATE_ALLOCATION_ID"
  | "DISCOUNT_EXCEEDS_SCOPE";

/**
 * Allocates a non-negative integer discount across weighted targets using the Largest Remainder Method.
 *
 * @remarks
 * Uses `BigInt` arithmetic to prevent overflow and breaks equal-remainder ties deterministically
 * by lexicographical `id` order. The returned allocations are guaranteed to sum to `amountToAllocate`.
 *
 * @typeParam T - Target shape containing a unique `id` and non-negative integer `weight`.
 * @param items - Weighted targets (e.g., cart line totals or shipment remaining fees).
 * @param amountToAllocate - Total integer discount amount in IDR to distribute (`<= sum(weights)`).
 * @returns Map from each target `id` to its allocated integer discount amount in IDR.
 * @throws {@link DomainInvariantError} With code `"INVALID_ALLOCATION_AMOUNT"`, `"INVALID_ALLOCATION_WEIGHT"`, `"DUPLICATE_ALLOCATION_ID"`, or `"DISCOUNT_EXCEEDS_SCOPE"` when allocation preconditions are violated.
 */
export default function allocateDiscountProportionally<
  T extends {
    id: string;
    weight: number;
  },
>(items: T[], amountToAllocate: number): Map<string, number> {
  if (!Number.isSafeInteger(amountToAllocate) || amountToAllocate < 0) {
    throw new DomainInvariantError<AllocationInvariantErrorCode>(
      "INVALID_ALLOCATION_AMOUNT",
      "Allocation amount must be a non-negative safe integer",
      { amountToAllocate }
    );
  }

  const result = new Map<string, number>();

  const seen = new Set<string>();
  let totalWeight = BigInt(0);

  const weighted = items.map((item) => {
    if (!Number.isSafeInteger(item.weight) || item.weight < 0) {
      throw new DomainInvariantError<AllocationInvariantErrorCode>(
        "INVALID_ALLOCATION_WEIGHT",
        `Invalid allocation weight for item ${item.id}`,
        { itemId: item.id, weight: item.weight }
      );
    }
    if (seen.has(item.id)) {
      throw new DomainInvariantError<AllocationInvariantErrorCode>(
        "DUPLICATE_ALLOCATION_ID",
        `Duplicate allocation ID: ${item.id}`,
        { itemId: item.id }
      );
    }
    seen.add(item.id);

    const weight = BigInt(item.weight);
    totalWeight += weight;
    return { id: item.id, weight };
  });

  const amount = BigInt(amountToAllocate);

  if (amount > totalWeight) {
    throw new DomainInvariantError<AllocationInvariantErrorCode>(
      "DISCOUNT_EXCEEDS_SCOPE",
      "Allocation amount exceeds total weight",
      { amountToAllocate, totalWeight: Number(totalWeight) }
    );
  }

  if (amount === BigInt(0)) {
    for (const item of weighted) result.set(item.id, 0);
    return result;
  }

  const shares = weighted.map(({ id, weight }) => {
    const numerator = weight * amount;
    return {
      id,
      amount: numerator / totalWeight,
      remainder: numerator % totalWeight,
    };
  });

  const allocated = shares.reduce((sum, item) => sum + item.amount, BigInt(0));

  let remaining = amount - allocated;

  const byRemainder = [...shares].sort((a, b) =>
    a.remainder !== b.remainder
      ? a.remainder > b.remainder
        ? -1
        : 1
      : a.id < b.id
        ? -1
        : 1
  );

  for (let i = 0; remaining > BigInt(0); i++, remaining--) {
    byRemainder[i].amount += BigInt(1);
  }

  for (const share of shares) result.set(share.id, Number(share.amount));

  return result;
}
