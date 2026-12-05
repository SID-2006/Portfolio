"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import type { WithChildren, WithClassName } from "@/types";

export interface FadeInProps extends WithChildren, WithClassName {
  delay?: number;
  duration?: number;
  yOffset?: number;
}

/**
 * Reusable Motion entrance wrapper with smooth opacity and vertical reveal.
 */
export function FadeIn({
  children,
  className,
  delay = 0,
  duration = 0.55,
  yOffset = 14,
}: FadeInProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : yOffset }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0.2 : duration,
        delay: prefersReducedMotion ? 0 : delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
