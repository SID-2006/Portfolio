"use client";

import { MotionConfig } from "motion/react";
import type { WithChildren } from "@/types";

/**
 * Global Motion configuration respecting user reduced-motion preferences.
 */
export function MotionProvider({ children }: WithChildren) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

