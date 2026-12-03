"use client";

import { cn } from "@/lib/utils";
import { ReactNode } from "react";
import { useInView } from "react-intersection-observer";

type LazyRenderProps = {
  children: ReactNode;
  fallback?: ReactNode;
  rootMargin?: string;
} & React.ComponentProps<"div">;

export default function LazyRender({
  children,
  fallback,
  rootMargin,
  className,
  ...props
}: LazyRenderProps) {
  const { ref, inView } = useInView({
    rootMargin,
    triggerOnce: true,
  });

  return (
    <div {...props} ref={ref} className={cn(className)}>
      {inView ? children : fallback}
    </div>
  );
}
