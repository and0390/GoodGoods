import { Loader2 } from "lucide-react";

export default function LoaderIcon({
  ...props
}: React.ComponentProps<typeof Loader2>) {
  return <Loader2 {...props} strokeWidth={3} />;
}
