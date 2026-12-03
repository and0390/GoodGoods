"use client";

import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import type { HydratedVoucherSection } from "@/features/cart/selectors/selectVoucherSections";
import type { AvailableVoucher } from "@/features/promotion";
import { ChevronDown, ChevronUp } from "lucide-react";
import React from "react";
import { AvailableVoucherCard } from "./AvailableVoucherCard";

export type VoucherSectionCollapsibleProps = {
  section: HydratedVoucherSection;
  onToggleVoucher: (voucher: AvailableVoucher) => void;
  sectionRef?: (element: HTMLElement | null) => void;
};

export function VoucherSectionCollapsible({
  section,
  onToggleVoucher,
  sectionRef,
}: VoucherSectionCollapsibleProps) {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const overflowCount = section.overflowVouchers.length;

  return (
    <section
      ref={sectionRef}
      data-section-code={section.code}
      className="flex scroll-mt-4 flex-col gap-2.5"
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold sm:text-base">{section.title}</h3>
        {section.appliedCount > 0 && (
          <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            {section.appliedCount} applied
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 md:gap-3">
        {section.visibleVouchers.map((voucher) => (
          <AvailableVoucherCard
            key={voucher.id}
            voucher={voucher}
            onToggle={onToggleVoucher}
          />
        ))}
      </div>

      {overflowCount > 0 && (
        <Collapsible
          open={isExpanded}
          onOpenChange={setIsExpanded}
          className="flex flex-col"
        >
          <CollapsibleContent className="grid grid-cols-1 gap-2.5 pt-0.5 md:grid-cols-2 md:gap-3">
            {section.overflowVouchers.map((voucher) => (
              <AvailableVoucherCard
                key={voucher.id}
                voucher={voucher}
                onToggle={onToggleVoucher}
              />
            ))}
          </CollapsibleContent>

          <CollapsibleTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="mt-1.5 self-center gap-1 text-xs font-semibold text-primary hover:text-primary"
            >
              {isExpanded ? (
                <>
                  <span>Show less</span>
                  <ChevronUp className="size-3.5" />
                </>
              ) : (
                <>
                  <span>Show more ({overflowCount})</span>
                  <ChevronDown className="size-3.5" />
                </>
              )}
            </Button>
          </CollapsibleTrigger>
        </Collapsible>
      )}
    </section>
  );
}
