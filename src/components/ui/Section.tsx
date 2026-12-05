import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type SectionProps = HTMLAttributes<HTMLElement>;

/**
 * Reusable vertical section wrapper with responsive spacing.
 */
export function Section({ className, children, ...props }: SectionProps) {
  return (
    <section
      className={cn("py-12 sm:py-16 lg:py-24", className)}
      {...props}
    >
      {children}
    </section>
  );
}

