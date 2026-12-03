import { ShippingVoucher, Voucher } from "@/app/(shared)/_types/productDetail";
import { getDeviceInfo } from "@/lib/device";
import VouchersSection from "./VouchersSection";

export default async function VouchersSectionStreamer({
  vouchers,
  shippingVouchers,
}: {
  vouchers: Voucher[];
  shippingVouchers: ShippingVoucher[];
}) {
  const { isDesktop } = await getDeviceInfo();

  return (
    <VouchersSection
      vouchers={vouchers}
      shippingVouchers={shippingVouchers}
      isDesktopDevice={isDesktop}
    />
  );
}
