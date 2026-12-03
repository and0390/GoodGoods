import StateComponent, {
  type StateSize,
  type StateSurface,
} from "@/components/StateComponent";
import { Ticket } from "lucide-react";

export type VouchersEmptyStateProps = {
  size?: StateSize;
  surface?: StateSurface;
  className?: string;
};

export function VouchersEmptyState({
  size = "sm",
  surface = "transparent",
  className,
}: VouchersEmptyStateProps) {
  return (
    <StateComponent
      variant="empty"
      size={size}
      surface={surface}
      className={className}
      icon={<Ticket />}
      header="No vouchers available right now"
      message="Have a promo code? Enter it above, or check back soon for new deals."
    />
  );
}

export default VouchersEmptyState;
