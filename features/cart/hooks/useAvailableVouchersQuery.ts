"use client";

import { fetcher } from "@/app/(shared)/_lib/api";
import { apiSchema } from "@/app/(shared)/_lib/apiSchema";
import type { AvailableVouchersResponse } from "@/features/promotion";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import {
  toPromotionOverridesArray,
  type VoucherOverridesMap,
} from "../stores/useVoucherOverridesStore";
import { cartKeys } from "../utils/cartKeys";

export type UseAvailableVouchersQueryParams = {
  open: boolean;
  hasSelectedItems: boolean;
  draftOverrides: VoucherOverridesMap;
};

export function useAvailableVouchersQuery({
  open,
  hasSelectedItems,
  draftOverrides,
}: UseAvailableVouchersQueryParams) {
  const overridesPayload = useMemo(
    () => toPromotionOverridesArray(draftOverrides),
    [draftOverrides]
  );

  return useQuery({
    queryKey: cartKeys.vouchers(overridesPayload),
    enabled: open && hasSelectedItems,
    staleTime: 0,
    placeholderData: keepPreviousData,
    queryFn: async ({ signal }) => {
      const { body } = apiSchema.parse(
        await fetcher.post("/api/cart/vouchers/available-vouchers", {
          body: JSON.stringify({ overrides: overridesPayload }),
          signal,
        })
      );
      return body as AvailableVouchersResponse;
    },
  });
}
