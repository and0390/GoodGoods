"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Skeleton } from "@/components/ui/skeleton";
import type { AvailableVoucher } from "@/features/promotion";
import { cn } from "@/lib/utils";
import { ShoppingBag } from "lucide-react";
import React, { useSyncExternalStore } from "react";
import { useApplyCartVoucherOverrides } from "../../hooks/useApplyCartVoucherOverrides";
import { useAvailableVouchersQuery } from "../../hooks/useAvailableVouchersQuery";
import { selectVoucherSections } from "../../selectors/selectVoucherSections";
import {
  useVoucherOverridesStore,
  type VoucherOverridesMap,
} from "../../stores/useVoucherOverridesStore";
import { VouchersEmptyState } from "../states/VouchersEmptyState";
import { VouchersErrorState } from "../states/VouchersErrorState";
import { PromoCodeInputBar } from "./PromoCodeInputBar";
import { VoucherOverlayFooter } from "./VoucherOverlayFooter";
import { VoucherSectionCollapsible } from "./VoucherSectionCollapsible";

const DESKTOP_MEDIA_QUERY = "(min-width: 768px)";

function subscribeDesktopMedia(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia(DESKTOP_MEDIA_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getDesktopMediaSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(DESKTOP_MEDIA_QUERY).matches;
}

function getDesktopMediaServerSnapshot(): boolean {
  return false;
}

function useIsDesktopMd(): boolean {
  return useSyncExternalStore(
    subscribeDesktopMedia,
    getDesktopMediaSnapshot,
    getDesktopMediaServerSnapshot
  );
}

function areOverridesEqual(
  a: VoucherOverridesMap,
  b: VoucherOverridesMap
): boolean {
  const aKeys = Object.keys(a);
  const bKeys = Object.keys(b);
  if (aKeys.length !== bKeys.length) return false;
  for (const key of aKeys) {
    if (a[key] !== b[key]) return false;
  }
  return true;
}

function VouchersLoadingSkeleton() {
  return (
    <div className="flex min-h-[360px] flex-col gap-6 py-2">
      {Array.from({ length: 2 }).map((_, sectionIndex) => (
        <div key={sectionIndex} className="flex flex-col gap-2.5">
          <Skeleton className="h-5 w-40" />
          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 md:gap-3">
            <Skeleton className="h-28 w-full rounded-xl" />
            <Skeleton className="h-28 w-full rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
}

export type AvailableVouchersOverlayProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialFocusSectionCode?: string | null;
  hasSelectedItems: boolean;
};

export function AvailableVouchersOverlay({
  open,
  onOpenChange,
  initialFocusSectionCode,
  hasSelectedItems,
}: AvailableVouchersOverlayProps) {
  const isDesktop = useIsDesktopMd();
  const { committedOverrides } = useVoucherOverridesStore();

  const [draftOverrides, setDraftOverrides] =
    React.useState<VoucherOverridesMap>(committedOverrides);

  // Sync draftOverrides from committedOverrides whenever overlay opens
  const wasOpenRef = React.useRef(false);
  React.useEffect(() => {
    if (open && !wasOpenRef.current) {
      setDraftOverrides(committedOverrides);
    }
    wasOpenRef.current = open;
  }, [open, committedOverrides]);

  const {
    data,
    isPending,
    isFetching,
    isPlaceholderData,
    isError,
    refetch,
  } = useAvailableVouchersQuery({
    open,
    hasSelectedItems,
    draftOverrides,
  });

  const applyMutation = useApplyCartVoucherOverrides();

  const voucherView = React.useMemo(
    () => (data ? selectVoucherSections(data) : null),
    [data]
  );

  // Smooth auto-scroll to focused merchant/section once data renders
  const sectionElementsRef = React.useRef<Map<string, HTMLElement>>(new Map());
  const scrolledForOpenRef = React.useRef<string | null>(null);

  React.useEffect(() => {
    if (!open) {
      scrolledForOpenRef.current = null;
      return;
    }

    if (!initialFocusSectionCode || !voucherView || isPending) return;
    if (scrolledForOpenRef.current === initialFocusSectionCode) return;

    const targetEl = sectionElementsRef.current.get(initialFocusSectionCode);
    if (!targetEl) return;

    scrolledForOpenRef.current = initialFocusSectionCode;
    const frameId = requestAnimationFrame(() => {
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    return () => cancelAnimationFrame(frameId);
  }, [open, initialFocusSectionCode, voucherView, isPending]);

  const handleToggleVoucher = React.useCallback((voucher: AvailableVoucher) => {
    if (voucher.status === "DISABLED") return;

    setDraftOverrides((prev) => {
      if (voucher.status === "APPLIED") {
        return {
          ...prev,
          [voucher.groupId]: null,
        };
      }

      return {
        ...prev,
        [voucher.groupId]: voucher.id,
      };
    });
  }, []);

  const handleResetToBest = React.useCallback(() => {
    setDraftOverrides({});
  }, []);

  const handleApply = React.useCallback(() => {
    applyMutation.mutate(draftOverrides, {
      onSuccess: () => {
        onOpenChange(false);
      },
    });
  }, [applyMutation, draftOverrides, onOpenChange]);

  const hasDraftOverrides = Object.keys(draftOverrides).length > 0;
  const draftDiffersFromCommitted = !areOverridesEqual(
    draftOverrides,
    committedOverrides
  );
  const isRecalculating = isFetching && isPlaceholderData;
  const canApply = hasSelectedItems && Boolean(data) && !isError;

  const setSectionRef = React.useCallback(
    (code: string) => (element: HTMLElement | null) => {
      if (element) {
        sectionElementsRef.current.set(code, element);
      } else {
        sectionElementsRef.current.delete(code);
      }
    },
    []
  );

  const bodyContent = (() => {
    if (!hasSelectedItems) {
      return (
        <div className="flex min-h-[280px] flex-col items-center justify-center gap-3 px-4 py-10 text-center">
          <span className="inline-flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <ShoppingBag className="size-6" />
          </span>
          <div className="flex max-w-xs flex-col gap-1">
            <p className="text-base font-semibold">No items selected</p>
            <p className="text-xs text-muted-foreground sm:text-sm">
              Select at least one item in your cart to view and apply eligible
              vouchers.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onOpenChange(false)}
            className="mt-1"
          >
            Back to Cart
          </Button>
        </div>
      );
    }

    if (isPending && !data) {
      return <VouchersLoadingSkeleton />;
    }

    if (isError) {
      return (
        <div className="flex min-h-[300px] flex-col items-center justify-center gap-2 py-6">
          <VouchersErrorState onRetry={() => void refetch()} />
          {draftDiffersFromCommitted && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setDraftOverrides(committedOverrides)}
              className="text-xs font-medium"
            >
              Revert selection
            </Button>
          )}
        </div>
      );
    }

    if (!voucherView || voucherView.totalVoucherCount === 0) {
      return (
        <div className="flex min-h-[280px] items-center justify-center py-6">
          <VouchersEmptyState />
        </div>
      );
    }

    return (
      <div
        className={cn(
          "flex flex-col gap-5 py-1 transition-opacity",
          isRecalculating && "pointer-events-none opacity-60"
        )}
      >
        {voucherView.allDisabled && (
          <div className="rounded-lg border border-dashed bg-muted/40 px-3.5 py-2.5 text-xs text-muted-foreground">
            Meet the minimum spend or eligibility criteria below to unlock these
            vouchers.
          </div>
        )}

        {voucherView.sections.map((section) => (
          <VoucherSectionCollapsible
            key={section.code}
            section={section}
            onToggleVoucher={handleToggleVoucher}
            sectionRef={setSectionRef(section.code)}
          />
        ))}
      </div>
    );
  })();

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="flex max-h-[85vh] flex-col gap-0 overflow-hidden p-0 md:max-w-2xl lg:max-w-3xl">
          <div className="flex shrink-0 flex-col gap-3 border-b px-6 pt-5 pb-4">
            <DialogHeader className="gap-1">
              <DialogTitle className="text-lg">
                Vouchers &amp; Promotions
              </DialogTitle>
              <DialogDescription className="text-xs sm:text-sm">
                Combine free shipping, GoodGoods, and seller vouchers for
                maximum savings.
              </DialogDescription>
            </DialogHeader>
            <PromoCodeInputBar />
          </div>

          {isRecalculating && (
            <div className="h-0.5 w-full shrink-0 overflow-hidden bg-primary/15">
              <div className="h-full w-1/3 animate-pulse rounded-full bg-primary" />
            </div>
          )}

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-4">
            {bodyContent}
          </div>

          <VoucherOverlayFooter
            appliedCount={voucherView?.totalAppliedCount ?? 0}
            summary={voucherView?.summary}
            hasDraftOverrides={hasDraftOverrides}
            isRecalculating={isRecalculating}
            isApplying={applyMutation.isPending}
            canApply={canApply}
            onReset={handleResetToBest}
            onApply={handleApply}
          />
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="flex max-h-[88dvh] flex-col gap-0 overflow-hidden p-0">
        <div className="flex shrink-0 flex-col gap-3 border-b px-4 pt-3 pb-3.5">
          <DrawerHeader className="gap-0.5 p-0 text-left">
            <DrawerTitle className="text-base">
              Vouchers &amp; Promotions
            </DrawerTitle>
            <DrawerDescription className="text-xs">
              Combine free shipping, GoodGoods, and seller vouchers for maximum
              savings.
            </DrawerDescription>
          </DrawerHeader>
          <PromoCodeInputBar />
        </div>

        {isRecalculating && (
          <div className="h-0.5 w-full shrink-0 overflow-hidden bg-primary/15">
            <div className="h-full w-1/3 animate-pulse rounded-full bg-primary" />
          </div>
        )}

        <div
          data-vaul-no-drag
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-3.5"
        >
          {bodyContent}
        </div>

        <VoucherOverlayFooter
          appliedCount={voucherView?.totalAppliedCount ?? 0}
          summary={voucherView?.summary}
          hasDraftOverrides={hasDraftOverrides}
          isRecalculating={isRecalculating}
          isApplying={applyMutation.isPending}
          canApply={canApply}
          onReset={handleResetToBest}
          onApply={handleApply}
        />
      </DrawerContent>
    </Drawer>
  );
}

export default AvailableVouchersOverlay;
