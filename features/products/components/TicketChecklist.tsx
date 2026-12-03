import { cn } from "@/lib/utils";
import { useId } from "react";

export default function TicketChecklist({
  className,
  ...props
}: React.ComponentProps<"svg">) {
  const clipId = useId();
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("icon icon-tabler icon-tabler-ticket-check", className)}
      {...props}
    >
      <defs>
        <clipPath id={clipId}>
          <path
            fillRule="evenodd"
            d="M0 0h24v24H0z M 10.68 17 a 6.2 6.2 0 1 0 12.4 0 a 6.2 6.2 0 1 0 -12.4 0"
          />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
        <path d="M15 5l0 2" />
        <path d="M15 11l0 2" />
        <path d="M15 17l0 2" />
        <path d="M5 5h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-3a2 2 0 0 0 0 -4v-3a2 2 0 0 1 2 -2" />
      </g>

      <path d="M 12.68 17 a 4.2 4.2 0 1 0 8.4 0 a 4.2 4.2 0 1 0 -8.4 0" />
      <path d="M14.94 17l1.5 1.5l3 -3" />
    </svg>
  );
}
