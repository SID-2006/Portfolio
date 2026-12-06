import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type TechnicalLabelVariant = "default" | "lime" | "violet" | "bordered";

export interface TechnicalLabelProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: TechnicalLabelVariant;
  prefix?: string;
}

const VARIANT_CLASSES: Record<TechnicalLabelVariant, string> = {
  default: "text-muted",
  lime: "text-accent",
  violet: "text-accent-secondary",
  bordered:
    "border border-border bg-surface px-2 py-0.5 text-muted",
};

/**
 * Monospace technical metadata label for chapter codes, file identifiers, and telemetry tags.
 */
export function TechnicalLabel({
  className,
  variant = "default",
  prefix,
  children,
  ...props
}: TechnicalLabelProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-mono text-[10px] font-medium tracking-[0.15em] uppercase sm:text-[11px]",
        VARIANT_CLASSES[variant],
        className,
      )}
      {...props}
    >
      {prefix && (
        <span aria-hidden="true" className="text-muted/70">
          {prefix}
        </span>
      )}
      <span>{children}</span>
    </span>
  );
}
