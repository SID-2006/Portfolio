"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import type { WithChildren, WithClassName } from "@/types";

export interface FadeInProps extends WithChildren, WithClassName {
  delay?: number;
  duration?: number;
  yOffset?: number;
  inView?: boolean;
}

/**
 * Reusable Motion entrance wrapper supporting immediate mount and scroll-triggered reveals.
 * Respects reduced-motion preferences via the global MotionConfig provider.
 */
export function FadeIn({
  children,
  className,
  delay = 0,
  duration = 0.55,
  yOffset = 14,
  inView = false,
}: FadeInProps) {
  const initial = { opacity: 0, y: yOffset };
  const target = { opacity: 1, y: 0 };
  const transition = {
    duration,
    delay,
    ease: [0.16, 1, 0.3, 1] as const,
  };

  if (inView) {
    return (
      <motion.div
        initial={initial}
        whileInView={target}
        viewport={{ once: true, amount: 0.15 }}
        transition={transition}
        className={cn(className)}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initial}
      animate={target}
      transition={transition}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
