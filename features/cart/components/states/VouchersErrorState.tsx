import StateComponent, {
  type StateSize,
  type StateSurface,
} from "@/components/StateComponent";
import { AlertCircle } from "lucide-react";

export type VouchersErrorStateProps = {
  size?: StateSize;
  surface?: StateSurface;
  className?: string;
  onRetry?: () => void;
};

export function VouchersErrorState({
  size = "sm",
  surface = "transparent",
  className,
  onRetry,
}: VouchersErrorStateProps) {
  return (
    <StateComponent
      variant="error"
      size={size}
      surface={surface}
      className={className}
      icon={<AlertCircle />}
      header="Failed to load vouchers"
      message="Your current cart discounts are unaffected. Please try again."
      action={
        onRetry
          ? {
              label: "Retry",
              onClick: onRetry,
              className: "mt-1 px-6 font-semibold",
            }
          : undefined
      }
    />
  );
}

export default VouchersErrorState;
