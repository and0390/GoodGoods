import { fetcher } from "@/app/(shared)/_lib/api";
import { apiSchema } from "@/app/(shared)/_lib/apiSchema";
import StateComponent from "@/components/StateComponent";
import { Button } from "@/components/ui/button";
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
import LoaderIcon from "@/components/ui/LoaderIcon";
import { voucherTncListSchema } from "@/features/promotion";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import VoucherTicket, { Voucher } from "./VoucherTicket";
import VoucherTicketInfoButton from "./VoucherTicketInfoButton";

function VoucherTicketInfoContent({
  voucherId,
  open,
}: {
  voucherId: string;
  open: boolean;
}) {
  const { data, isSuccess, isPending, refetch } = useQuery({
    queryKey: ["vouchers", voucherId, "tnc"],
    queryFn: async ({ signal }) => {
      const { body } = apiSchema.parse(
        await fetcher.get(`/api/products/vouchers/${voucherId}/tnc`, {
          signal,
        })
      );
      return voucherTncListSchema.parse(body);
    },
    enabled: open,
  });

  if (isPending) {
    return (
      <div className="flex min-h-30 w-full items-center justify-center">
        <LoaderIcon className="size-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!isSuccess) {
    return (
      <StateComponent
        variant="failure"
        header="Failed to load promotion info"
        message="Something went wrong while fetching data."
        action={{
          label: "Try again",
          onClick: () => refetch(),
        }}
      />
    );
  }

  return data.map(({ title, content }) => {
    return (
      <div key={title} className="flex flex-col">
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-muted-foreground">{content}</p>
      </div>
    );
  });
}

type VoucherTicketInfoModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  voucher: Voucher;
};

export function VoucherTicketInfoModal({
  onOpenChange,
  open,
  voucher,
}: VoucherTicketInfoModalProps) {
  return (
    <Credenza open={open} onOpenChange={onOpenChange}>
      <CredenzaContent className="z-100 lg:max-w-sm">
        <CredenzaHeader>
          <CredenzaTitle>Promotion info</CredenzaTitle>
          <CredenzaDescription className="sr-only">
            voucher info modal
          </CredenzaDescription>
        </CredenzaHeader>
        <CredenzaBody className="flex flex-col gap-4">
          <VoucherTicket
            className="[&_[data-slot=voucher-ticket-image]]:size-11 [&_[data-slot=voucher-ticket-notch-bottom]]:fill-transparent! [&_[data-slot=voucher-ticket-warning]]:hidden!"
            voucher={voucher}
          />
          <div className="flex max-h-100 flex-col gap-3 overflow-y-auto">
            <VoucherTicketInfoContent open={open} voucherId={voucher.id} />
          </div>
        </CredenzaBody>
        <CredenzaFooter className="lg:hidden">
          <CredenzaClose asChild className="h-12">
            <Button>Ok</Button>
          </CredenzaClose>
        </CredenzaFooter>
      </CredenzaContent>
    </Credenza>
  );
}

type VoucherTicketInfoProps = {
  voucher: Voucher;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export default function VoucherTicketInfo({
  voucher,
  open,
  onOpenChange,
}: VoucherTicketInfoProps) {
  const [internalOpen, setInternalOpen] = React.useState(false);

  const isControlled = open !== undefined;
  const currentOpen = isControlled ? open : internalOpen;
  const handleOpenChange = (nextOpen: boolean) => {
    if (!isControlled) {
      setInternalOpen(nextOpen);
    }

    onOpenChange?.(nextOpen);
  };

  return (
    <>
      <VoucherTicketInfoButton onClick={() => handleOpenChange(true)} />
      <VoucherTicketInfoModal
        open={currentOpen}
        onOpenChange={handleOpenChange}
        voucher={voucher}
      />
    </>
  );
}
