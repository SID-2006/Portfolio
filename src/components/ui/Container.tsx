import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type ContainerProps = HTMLAttributes<HTMLDivElement>;

/**
 * Responsive horizontal layout container tuned for wide editorial archive spacing.
 */
export function Container({ className, children, ...props }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
