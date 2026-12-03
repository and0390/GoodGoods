import { ButtonPrimitive2 } from "@/components/ui/ButtonPrimitive";
import { cn } from "@/lib/utils";

export default function VoucherTicketInfoButton({
  className,
  ...props
}: Omit<React.ComponentProps<typeof ButtonPrimitive2>, "children">) {
  return (
    <ButtonPrimitive2
      className={cn("flex-none text-xs font-semibold text-primary", className)}
      {...props}
    >
      Info
    </ButtonPrimitive2>
  );
}
