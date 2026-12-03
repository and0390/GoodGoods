import type {
  AvailableVoucher,
  AvailableVouchersResponse,
} from "@/features/promotion/domain/types";

export const DEFAULT_VISIBLE_VOUCHERS_PER_SECTION = 2;

const STATUS_PRIORITY: Record<AvailableVoucher["status"], number> = {
  APPLIED: 0,
  ACTIVE: 1,
  DISABLED: 2,
};

export type HydratedVoucherSection = {
  code: string;
  title: string;
  isSellerSection: boolean;
  /** First `defaultVisibleCount` (default 2) sorted vouchers shown immediately. */
  visibleVouchers: AvailableVoucher[];
  /** Remaining vouchers rendered inside the section's collapsible overflow. */
  overflowVouchers: AvailableVoucher[];
  totalCount: number;
  appliedCount: number;
  activeCount: number;
  disabledCount: number;
};

export type VoucherSectionsView = {
  sections: HydratedVoucherSection[];
  totalVoucherCount: number;
  totalAppliedCount: number;
  allDisabled: boolean;
  summary: AvailableVouchersResponse["summary"];
};

/**
 * Hydrates `response.sections` with `response.vouchers` keyed by `sectionCode`,
 * stably sorts vouchers within each section (`APPLIED` -> `ACTIVE` -> `DISABLED`),
 * and splits each section into visible (default 2) and collapsible overflow lists.
 */
export function selectVoucherSections(
  response: AvailableVouchersResponse,
  defaultVisibleCount: number = DEFAULT_VISIBLE_VOUCHERS_PER_SECTION
): VoucherSectionsView {
  const vouchersBySection = new Map<string, AvailableVoucher[]>();

  for (const voucher of response.vouchers) {
    const list = vouchersBySection.get(voucher.sectionCode);
    if (list) {
      list.push(voucher);
    } else {
      vouchersBySection.set(voucher.sectionCode, [voucher]);
    }
  }

  const safeVisibleCount = Math.max(0, defaultVisibleCount);
  const sections: HydratedVoucherSection[] = [];
  let totalVoucherCount = 0;
  let totalAppliedCount = 0;
  let totalDisabledCount = 0;

  for (const section of response.sections) {
    const rawVouchers = vouchersBySection.get(section.code);
    if (!rawVouchers || rawVouchers.length === 0) continue;

    const sorted = [...rawVouchers].sort(
      (a, b) => STATUS_PRIORITY[a.status] - STATUS_PRIORITY[b.status]
    );

    let appliedCount = 0;
    let activeCount = 0;
    let disabledCount = 0;

    for (const voucher of sorted) {
      if (voucher.status === "APPLIED") appliedCount += 1;
      else if (voucher.status === "ACTIVE") activeCount += 1;
      else disabledCount += 1;
    }

    totalVoucherCount += sorted.length;
    totalAppliedCount += appliedCount;
    totalDisabledCount += disabledCount;

    sections.push({
      code: section.code,
      title: section.title,
      isSellerSection: section.tags.includes("SELLER_VOUCHER"),
      visibleVouchers: sorted.slice(0, safeVisibleCount),
      overflowVouchers: sorted.slice(safeVisibleCount),
      totalCount: sorted.length,
      appliedCount,
      activeCount,
      disabledCount,
    });
  }

  return {
    sections,
    totalVoucherCount,
    totalAppliedCount,
    allDisabled:
      totalVoucherCount > 0 && totalDisabledCount === totalVoucherCount,
    summary: response.summary,
  };
}
