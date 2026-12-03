"use client";

import { ShippingVoucher, Voucher } from "@/app/(shared)/_types/productDetail";
import { ButtonPrimitive2 } from "@/components/ui/ButtonPrimitive";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import useIsDesktop from "@/hooks/useDesktop";
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import { ChevronRight } from "lucide-react";
import dynamic from "next/dynamic";
import React from "react";
import VoucherTicket, { Voucher as VoucherTicketFields } from "./VoucherTicket";
import VoucherTicketInfoButton from "./VoucherTicketInfoButton";

const VoucherAllCredenza = dynamic(
  () => import("./VoucherAll").then((mod) => mod.VoucherAllCredenza),
  { loading: () => null }
);

const VoucherTicketInfoModal = dynamic(
  () => import("./VoucherTicketInfo").then((mod) => mod.VoucherTicketInfoModal),
  {
    loading: () => null,
  }
);

function VoucherTicketContainer({
  voucher,
  preloadImage,
}: {
  voucher: VoucherTicketFields;
  preloadImage: boolean;
}) {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <VoucherTicket
        className="min-w-0 [&_[data-slot=voucher-ticket-expiration]]:hidden [&_[data-slot=voucher-ticket-issuer]]:hidden [&_[data-slot=voucher-ticket-notch-bottom]]:fill-transparent! [&_[data-slot=voucher-ticket-warning]]:hidden"
        voucher={voucher}
        preloadImage={preloadImage}
        action={<VoucherTicketInfoButton onClick={() => setOpen(true)} />}
      />

      {open && (
        <VoucherTicketInfoModal
          voucher={voucher}
          open={open}
          onOpenChange={setOpen}
        />
      )}
    </>
  );
}

export default function VouchersSection({
  vouchers,
  isDesktopDevice,
  shippingVouchers,
}: {
  vouchers: Voucher[];
  shippingVouchers: ShippingVoucher[];
  isDesktopDevice: boolean;
}) {
  const isDesktop = useIsDesktop({ defaultValue: isDesktopDevice });
  const plugins = !isDesktop ? [WheelGesturesPlugin()] : undefined;
  const [open, setOpen] = React.useState(false);
  const allVouchers = [...vouchers, ...shippingVouchers];

  if (allVouchers.length === 0) return null;

  return (
    <>
      <div className="flex min-w-0 flex-col gap-2 px-3 py-3 md:px-0 lg:mb-5 lg:flex-row lg:gap-0 lg:py-0">
        <div className="flex shrink-0 justify-between lg:basis-[120px]">
          <h3 className="text-sm font-semibold lg:font-normal lg:text-muted-foreground">
            Save more with vouchers
          </h3>
          <ButtonPrimitive2
            className="inline-block h-full text-sm font-semibold text-primary lg:hidden"
            onClick={() => setOpen(true)}
          >
            Show all
          </ButtonPrimitive2>
        </div>
        <div className="flex w-full min-w-0 justify-between">
          <Carousel
            plugins={plugins}
            className="w-full min-w-0 md:max-w-md lg:max-w-lg [&_[data-slot=carousel-content]]:min-w-0"
          >
            <CarouselContent className="min-w-0">
              {allVouchers.slice(0, 3).map((voucher, index) => {
                return (
                  <CarouselItem
                    key={voucher.id}
                    className="max-w-[300px] lg:max-w-[346px]"
                  >
                    <VoucherTicketContainer
                      voucher={voucher}
                      preloadImage={index === 0}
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
          <ButtonPrimitive2
            className="my-auto ms-4 hidden items-center py-1 text-sm font-semibold text-nowrap text-primary lg:flex"
            onClick={() => setOpen(true)}
          >
            Show all
            <ChevronRight className="size-4 flex-none" />
          </ButtonPrimitive2>
        </div>
      </div>
      {open && (
        <VoucherAllCredenza
          open={open}
          onOpenChange={setOpen}
          vouchers={vouchers}
          shippingVouchers={shippingVouchers}
        />
      )}
    </>
  );
}
