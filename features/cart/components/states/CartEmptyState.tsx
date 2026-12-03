import StateComponent, {
  type StateSize,
  type StateSurface,
} from "@/components/StateComponent";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { TbShoppingCartSearch } from "react-icons/tb";

export type CartEmptyStateProps = {
  size?: StateSize;
  surface?: StateSurface;
  className?: string;
  actionHref?: string;
};

export function CartEmptyState({
  size = "md",
  surface = "transparent",
  className,
  actionHref = "/",
}: CartEmptyStateProps) {
  const buttonSize = size === "sm" ? "sm" : "lg";

  return (
    <StateComponent
      variant="empty"
      size={size}
      surface={surface}
      className={className}
      icon={<TbShoppingCartSearch />}
      header="Your cart is empty"
      message="Explore daily deals and add your favorite items to get started."
      action={
        <Button asChild size={buttonSize} className="mt-1 px-8 font-semibold">
          <Link href={actionHref}>Start Shopping</Link>
        </Button>
      }
    />
  );
}

export default CartEmptyState;
