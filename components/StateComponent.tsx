import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { AlertCircleIcon, InboxIcon, SearchXIcon } from "lucide-react";
import React from "react";
import { Button } from "./ui/button";

function isReactNode(value: unknown): value is React.ReactNode {
  if (
    value === null ||
    value === undefined ||
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean" ||
    typeof value === "bigint"
  ) {
    return true;
  }

  if (React.isValidElement(value)) {
    return true;
  }

  if (Array.isArray(value)) {
    return value.every(isReactNode);
  }

  return false;
}

const stateContainerVariants = cva(
  "flex w-full flex-col items-center justify-center text-center [&_svg]:flex-none [&_svg:not([class*='text-'])]:text-primary data-[variant=error]:[&_svg:not([class*='text-'])]:text-destructive data-[variant=failure]:[&_svg:not([class*='text-'])]:text-muted-foreground",
  {
    variants: {
      size: {
        sm: "gap-2 px-4 py-6 [&_svg:not([class*='size-'])]:size-10",
        md: "min-h-56 gap-3 px-6 py-10 [&_svg:not([class*='size-'])]:size-14 md:[&_svg:not([class*='size-'])]:size-16",
        lg: "min-h-80 gap-4 px-6 py-16 [&_svg:not([class*='size-'])]:size-20",
      },
      surface: {
        transparent: "bg-transparent",
        card: "bg-card",
        muted: "rounded-2xl bg-muted/50",
      },
    },
    defaultVariants: {
      size: "md",
      surface: "card",
    },
  }
);

const stateHeaderVariants = cva("message-icon-header leading-tight", {
  variants: {
    size: {
      sm: "text-base font-semibold",
      md: "text-base font-medium md:text-lg",
      lg: "text-xl font-semibold md:text-2xl",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

const stateMessageVariants = cva(
  "message-icon-message text-center leading-snug font-medium text-muted-foreground",
  {
    variants: {
      size: {
        sm: "max-w-xs text-xs",
        md: "max-w-md text-sm md:text-base",
        lg: "max-w-md text-sm md:text-base",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

type MessageAction =
  | React.ReactNode
  | (React.ComponentProps<typeof Button> & { label: React.ReactNode });

type StateSize = NonNullable<VariantProps<typeof stateContainerVariants>["size"]>;
type StateSurface = NonNullable<
  VariantProps<typeof stateContainerVariants>["surface"]
>;

const ACTION_BUTTON_SIZE_BY_STATE: Record<
  StateSize,
  React.ComponentProps<typeof Button>["size"]
> = {
  sm: "sm",
  md: "lg",
  lg: "lg",
};

function RenderActionButton({
  element,
  size,
}: {
  element: MessageAction;
  size: StateSize;
}) {
  if (isReactNode(element)) {
    return element;
  }

  const { label, ...buttonProps } = element;

  return (
    <Button
      data-slot="state-action"
      variant="outline"
      size={ACTION_BUTTON_SIZE_BY_STATE[size]}
      {...buttonProps}
    >
      {label}
    </Button>
  );
}

const DEFAULT_ICONS = {
  error: <AlertCircleIcon />,
  failure: <AlertCircleIcon />,
  empty: <InboxIcon />,
  "not-found": <SearchXIcon />,
  message: <></>,
};

type StateVariant = keyof typeof DEFAULT_ICONS;

export type StateComponentProps = {
  icon?: React.ReactNode;
  header: React.ReactNode;
  message?: React.ReactNode;
  variant?: StateVariant;
  size?: StateSize;
  surface?: StateSurface;
  action?: MessageAction;
} & React.ComponentProps<"div">;

export type { StateSize, StateSurface, StateVariant };

export default function StateComponent({
  icon,
  header,
  message,
  variant = "message",
  size = "md",
  surface = "card",
  action,
  className,
  ...props
}: StateComponentProps) {
  return (
    <div
      data-variant={variant}
      data-size={size}
      data-surface={surface}
      data-slot="state-container"
      className={cn(stateContainerVariants({ size, surface }), className)}
      {...props}
    >
      {icon ?? DEFAULT_ICONS[variant]}

      <h3 data-slot="state-header" className={stateHeaderVariants({ size })}>
        {header}
      </h3>
      {message && (
        <p data-slot="state-message" className={stateMessageVariants({ size })}>
          {message}
        </p>
      )}
      {action && <RenderActionButton element={action} size={size} />}
    </div>
  );
}
