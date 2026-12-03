"use client";

import { ShippingVoucher, Voucher } from "@/app/(shared)/_types/productDetail";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Credenza,
  CredenzaBody,
  CredenzaClose,
  CredenzaContent,
  CredenzaDescription,
  CredenzaFooter,
  CredenzaHeader,
  CredenzaTitle,
} from "@/components/ui/credenza";
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import React from "react";
import TicketChecklist from "./TicketChecklist";
import VoucherTicket, { Voucher as VoucherTicketFields } from "./VoucherTicket";
import VoucherTicketInfoButton from "./VoucherTicketInfoButton";
import dynamic from "next/dynamic";

const VoucherTicketInfoModal = dynamic(() =>
  import("./VoucherTicketInfo").then((mod) => mod.VoucherTicketInfoModal)
);

type SetSelectedVoucherAction = (voucher: VoucherTicketFields) => void;

function RenderVoucherTicket({
  voucher,
  setSelectedVoucher,
}: {
  voucher: VoucherTicketFields;
  setSelectedVoucher: SetSelectedVoucherAction;
}) {
  return (
    <VoucherTicket
      className="w-full flex-1 [&_[data-slot=voucher-ticket-body]]:bg-popover [&_[data-slot=voucher-ticket-image]]:size-11"
      voucher={voucher}
      key={voucher.id}
      action={
        <VoucherTicketInfoButton onClick={() => setSelectedVoucher(voucher)} />
      }
    />
  );
}

type VoucherListSectionProps = {
  title: string;
  vouchers: VoucherTicketFields[];

  setSelectedVoucher: SetSelectedVoucherAction;
};

function VoucherListSection({
  title,
  vouchers,

  setSelectedVoucher,
}: VoucherListSectionProps) {
  if (vouchers.length === 0) return null;

  const initialVouchers = vouchers.slice(0, 2);
  const remainingVouchers = vouchers.slice(2);
  const hasMore = remainingVouchers.length > 0;

  return (
    <div className="mt-4 flex flex-col">
      <p className="text-base font-semibold">{title}</p>
      <div className="mt-2 flex grid-cols-2 flex-col gap-3 md:grid">
        {initialVouchers.map((voucher) => {
          return (
            <RenderVoucherTicket
              key={voucher.id}
              setSelectedVoucher={setSelectedVoucher}
              voucher={voucher}
            />
          );
        })}
      </div>

      {hasMore && (
        <Collapsible>
          <CollapsibleTrigger className="w-full py-2 text-center font-bold text-primary data-[state=open]:hidden">
            Show More
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-3 flex grid-cols-2 flex-col gap-3 md:grid">
            {remainingVouchers.map((voucher) => {
              return (
                <RenderVoucherTicket
                  setSelectedVoucher={setSelectedVoucher}
                  key={voucher.id}
                  voucher={voucher}
                />
              );
            })}
          </CollapsibleContent>
          <CollapsibleTrigger className="w-full py-2 text-center font-bold text-primary data-[state=closed]:hidden">
            Show less
          </CollapsibleTrigger>
        </Collapsible>
      )}
    </div>
  );
}

type VoucherAllProps = {
  vouchers: Voucher[];
  shippingVouchers: ShippingVoucher[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function VoucherAllCredenza({
  vouchers,
  shippingVouchers,
  open,
  onOpenChange,
}: VoucherAllProps) {
  const [selectedVoucher, setSelectedVoucher] =
    React.useState<VoucherTicketFields | null>(null);

  const [infoModalOpen, setInfoModalOpen] = React.useState(false);

  const handleSelectVoucher = (voucher: VoucherTicketFields) => {
    setSelectedVoucher(voucher);
    onOpenChange(false);
    setInfoModalOpen(true);
  };

  const handleInfoModalClose = (open: boolean) => {
    setInfoModalOpen(open);
    if (!open) {
      onOpenChange(true);
    }
  };

  const allVouchers = React.useMemo(
    () => [...vouchers, ...shippingVouchers],
    [vouchers, shippingVouchers]
  );

  const appliedVouchers = React.useMemo(
    () => allVouchers.filter((voucher) => voucher.isApplied),
    [allVouchers]
  );

  const notAppliedDiscountVouchers = React.useMemo(
    () => vouchers.filter((voucher) => !voucher.isApplied),
    [vouchers]
  );
  const notAppliedShippingVouchers = React.useMemo(
    () => shippingVouchers.filter((voucher) => !voucher.isApplied),
    [shippingVouchers]
  );

  const otherVouchersExists =
    notAppliedDiscountVouchers.length > 0 ||
    notAppliedShippingVouchers.length > 0;
  const appliedVouchersExists = appliedVouchers.length > 0;

  return (
    <>
      <Credenza open={open} onOpenChange={onOpenChange}>
        <CredenzaContent className="z-100 overflow-hidden p-0 lg:max-w-3xl">
          <CredenzaHeader className="px-6 pt-6">
            <CredenzaTitle>Vouchers</CredenzaTitle>
            <CredenzaDescription className="sr-only">
              all vouchers modal
            </CredenzaDescription>
          </CredenzaHeader>
          <CredenzaBody className="flex max-h-100 flex-col gap-4 overflow-y-auto px-0">
            <div className="flex flex-col gap-6">
              {appliedVouchersExists && (
                <div className="flex flex-col gap-1 overflow-x-auto bg-primary-foreground p-6 dark:bg-secondary/60">
                  <div className="flex gap-1">
                    <TicketChecklist className="text-primary" />
                    <p className="text-xl font-semibold">Used vouchers</p>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    We&apos;ve got the most suitable offers for you, You can
                    check your total savings on checkout
                  </p>
                  <div className="mt-4 flex gap-3">
                    <Carousel
                      plugins={[WheelGesturesPlugin()]}
                      className="w-full min-w-0 [&_[data-slot=carousel-content]]:min-w-0"
                    >
                      <CarouselContent className="min-w-0">
                        {appliedVouchers.map((voucher) => {
                          return (
                            <CarouselItem
                              key={voucher.id}
                              className="max-w-[300px] lg:max-w-[377px]"
                            >
                              <VoucherTicket
                                className="min-w-[277px] bg-popover [&_[data-slot=voucher-ticket-image]]:size-11 [&_[data-slot=voucher-ticket-notch-bottom]]:fill-primary-foreground dark:[&_[data-slot=voucher-ticket-notch-bottom]]:fill-secondary/60 [&_[data-slot=voucher-ticket-notch-top]]:fill-primary-foreground dark:[&_[data-slot=voucher-ticket-notch-top]]:fill-secondary/60"
                                voucher={voucher}
                                key={voucher.id}
                                action={
                                  <VoucherTicketInfoButton
                                    onClick={() => handleSelectVoucher(voucher)}
                                  />
                                }
                              />
                            </CarouselItem>
                          );
                        })}
                      </CarouselContent>
                      <CarouselPrevious
                        size="icon-lg"
                        variant="default"
                        className="hidden disabled:hidden lg:flex [&_svg]:size-6!"
                      />
                      <CarouselNext
                        size="icon-lg"
                        variant="default"
                        className="hidden disabled:hidden lg:flex [&_svg]:size-6!"
                      />
                    </Carousel>
                  </div>
                </div>
              )}
              {otherVouchersExists && (
                <div className="flex flex-col gap-1 px-6 pb-0 lg:pb-6">
                  <div className="flex gap-1">
                    <p className="text-xl font-semibold">Other vouchers</p>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Can be combined with other vouchers at checkout, subject to
                    the terms and conditions.
                  </p>

                  <VoucherListSection
                    title="Discount vouchers"
                    setSelectedVoucher={handleSelectVoucher}
                    vouchers={notAppliedDiscountVouchers}
                  />
                  <VoucherListSection
                    title="Free shipping vouchers"
                    setSelectedVoucher={handleSelectVoucher}
                    vouchers={notAppliedShippingVouchers}
                  />
                </div>
              )}
            </div>
          </CredenzaBody>
          <CredenzaFooter className="lg:hidden">
            <CredenzaClose asChild className="h-12">
              <Button>Ok</Button>
            </CredenzaClose>
          </CredenzaFooter>
        </CredenzaContent>
      </Credenza>
      {selectedVoucher && (
        <VoucherTicketInfoModal
          open={infoModalOpen}
          onOpenChange={handleInfoModalClose}
          voucher={selectedVoucher}
        />
      )}
    </>
  );
}
