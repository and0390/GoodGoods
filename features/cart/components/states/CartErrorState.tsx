import StateComponent, {
  type StateSize,
  type StateSurface,
} from "@/components/StateComponent";
import { IconExclamationCircle } from "@tabler/icons-react";

export type CartErrorStateProps = {
  size?: StateSize;
  surface?: StateSurface;
  className?: string;
  onRetry?: () => void;
};

export function CartErrorState({
  size = "md",
  surface = "transparent",
  className,
  onRetry,
}: CartErrorStateProps) {
  return (
    <StateComponent
      variant="error"
      size={size}
      surface={surface}
      className={className}
      icon={<IconExclamationCircle stroke={1.75} />}
      header="Couldn't load your cart"
      message="Please check your internet connection and try again."
      action={
        onRetry
          ? {
              label: "Try Again",
              onClick: onRetry,
              className: "mt-1 px-8 font-semibold",
            }
          : undefined
      }
    />
  );
}

export default CartErrorState;
