"use client";

import {
  cartKeys,
  partitionCartView,
  selectOrderSummaryView,
} from "@/features/cart";
import { CartEmptyState } from "@/features/cart/components/states/CartEmptyState";
import { CartErrorState } from "@/features/cart/components/states/CartErrorState";
import { AvailableVouchersOverlay } from "@/features/cart/components/vouchers-overlay/AvailableVouchersOverlay";
import { useCartQuery } from "@/features/cart/hooks/useCartQuery";
import { useCartReconcileEffect } from "@/features/cart/hooks/useCartReconcileEffect";
import { pruneCommittedVoucherOverridesByPromotionIds } from "@/features/cart/stores/useVoucherOverridesStore";
import { useIsMutating } from "@tanstack/react-query";
import React, { Suspense } from "react";
import { CartOrderSummaryCard } from "./CartOrderSummaryCard";
import { CartPageSkeleton } from "./CartPageSkeleton";
import { CartPromoTriggerCard } from "./CartPromoTriggerCard";
import { CartSelectAllBar } from "./CartSelectAllBar";
import { CartWarningsBanner } from "./CartWarningsBanner";
import { MerchantCartGroupCard } from "./MerchantCartGroupCard";
import { MobileCartStickyBar } from "./MobileCartStickyBar";
import RecommendedProductsGridSkeleton from "./RecommendedProductsGridSkeleton";
import { UnavailableItemsSection } from "./UnavailableItemsSection";
import { cn } from "@/lib/utils";

export function CartPageShell() {
  const { data: cart, isPending, isError, refetch } = useCartQuery();

  useCartReconcileEffect(cart);

  // Prune any committed voucher overrides dropped by backend eligibility checks
  React.useEffect(() => {
    if (!cart || cart.warnings.length === 0) return;

    const removedPromotionIds = cart.warnings
      .filter(
        (warning): warning is typeof warning & { promotionId: string } =>
          warning.code === "VOUCHER_OVERRIDE_REMOVED" &&
          typeof warning.promotionId === "string"
      )
      .map((warning) => warning.promotionId);

    if (removedPromotionIds.length > 0) {
      pruneCommittedVoucherOverridesByPromotionIds(removedPromotionIds);
    }
  }, [cart]);

  const inFlightCartMutations = useIsMutating({
    mutationKey: cartKeys.mutations.all,
  });
  const isRecalculating = inFlightCartMutations > 0;

  const [voucherDialogState, setVoucherDialogState] = React.useState<{
    open: boolean;
    focusSectionCode?: string;
  }>({ open: false });

  const partitioned = React.useMemo(
    () => (cart ? partitionCartView(cart) : null),
    [cart]
  );

  const summary = React.useMemo(
    () => (cart ? selectOrderSummaryView(cart) : null),
    [cart]
  );

  const handleOpenVouchers = React.useCallback(
    (focusSectionCode?: string) => {
      if (!partitioned || partitioned.selectedLineCount === 0) return;
      setVoucherDialogState({ open: true, focusSectionCode });
    },
    [partitioned]
  );

  if (isPending) {
    return <CartPageSkeleton />;
  }

  if (isError) {
    return (
      <div className="mx-auto flex w-full flex-col py-4">
        <h1 className="my-4 text-2xl font-semibold">Your Cart</h1>
        <CartErrorState
          size="lg"
          surface="muted"
          onRetry={() => void refetch()}
        />
      </div>
    );
  }

  if (!cart || cart.items.length === 0 || !partitioned || !summary) {
    return (
      <div className="mx-auto flex w-full flex-col gap-16 py-4">
        <div className="flex flex-col">
          <h1 className="my-4 text-2xl font-semibold">Your Cart</h1>
          <CartEmptyState size="lg" surface="muted" />
        </div>
        <div className="flex w-full flex-col">
          <h2 className="mb-6 text-2xl font-semibold">Recommended for You</h2>
          <Suspense
            fallback={<RecommendedProductsGridSkeleton />}
            name="recommended-product-cart"
          >
            {/* <RecommendedProductsGrid productsPromise={productsPromise} /> */}
          </Suspense>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="mx-auto flex w-full flex-col gap-12 pb-36 lg:pb-8">
        <div>
          <h1 className="my-4 text-2xl font-semibold">Your Cart</h1>

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
            {/* Left Column: Warnings + Select All + Merchant Groups + Unavailable Items */}
            <div className="flex min-w-0 flex-col gap-4">
              <CartWarningsBanner warnings={cart.warnings} />

              {partitioned.allSelectableItemIds.length > 0 && (
                <CartSelectAllBar
                  globalSelectionState={partitioned.globalSelectionState}
                  allSelectableItemIds={partitioned.allSelectableItemIds}
                  selectedItemIds={partitioned.selectedItemIds}
                />
              )}

              {partitioned.merchantGroups.map((group, index) => {
                const isFirstCard = index === 0;
                const isLastCart =
                  index === partitioned.merchantGroups.length - 1;

                return (
                  <MerchantCartGroupCard
                    key={group.merchant.id}
                    group={group}
                    productCatalogMap={cart.productCatalog}
                    onOpenVouchers={handleOpenVouchers}
                    className={cn(
                      isFirstCard && "rounded-t-none",
                      isLastCart && "rounded-b-2xl"
                    )}
                  />
                );
              })}

              <UnavailableItemsSection
                unavailableItems={partitioned.unavailableItems}
                allSelectableCount={partitioned.allSelectableItemIds.length}
                merchantGroups={cart.merchantGroups}
                productCatalogMap={cart.productCatalog}
              />
            </div>

            {/* Desktop Right Sticky Sidebar: Sibling Promo Card + Order Summary Card */}
            <div className="sticky top-24 hidden flex-col gap-4 lg:flex">
              <CartPromoTriggerCard
                appliedVouchers={cart.appliedVouchers}
                shippingProgress={cart.shippingProgress}
                selectedLineCount={partitioned.selectedLineCount}
                appliedVoucherSavings={summary.appliedVoucherSavings}
                voucherDiscountAmount={summary.totalAdjustmentAmount}
                shippingDiscountAmount={summary.shippingDiscountAmount}
                onOpenVouchers={handleOpenVouchers}
              />

              <CartOrderSummaryCard
                summary={summary}
                selectedLineCount={partitioned.selectedLineCount}
                selectedUnitCount={partitioned.selectedUnitCount}
                isRecalculating={isRecalculating}
              />
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col">
          <h2 className="mb-6 text-2xl font-semibold">Recommended for You</h2>
          <Suspense
            fallback={<RecommendedProductsGridSkeleton />}
            name="recommended-product-cart"
          >
            {/* <RecommendedProductsGrid productsPromise={productsPromise} /> */}
          </Suspense>
        </div>
      </div>

      {/* Mobile / Tablet Fixed Bottom Bar */}
      <MobileCartStickyBar
        globalSelectionState={partitioned.globalSelectionState}
        allSelectableItemIds={partitioned.allSelectableItemIds}
        selectedLineCount={partitioned.selectedLineCount}
        selectedUnitCount={partitioned.selectedUnitCount}
        summary={summary}
        appliedVouchers={cart.appliedVouchers}
        shippingProgress={cart.shippingProgress}
        isRecalculating={isRecalculating}
        onOpenVouchers={handleOpenVouchers}
      />

      {/* Responsive Available Vouchers Dialog (md+) / Drawer (< md) */}
      <AvailableVouchersOverlay
        open={voucherDialogState.open}
        onOpenChange={(open) =>
          setVoucherDialogState((prev) => ({ ...prev, open }))
        }
        initialFocusSectionCode={voucherDialogState.focusSectionCode}
        hasSelectedItems={partitioned.selectedLineCount > 0}
      />
    </>
  );
}
