"use client";

import { useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { cn } from "@/lib/cn";

export interface ScrollProgressProps {
  orientation?: "horizontal" | "vertical";
  showReadout?: boolean;
  className?: string;
}

/**
 * Motion-driven scroll progress indicator with optional monospace percentage readout.
 */
export function ScrollProgress({
  orientation = "horizontal",
  showReadout = false,
  className,
}: ScrollProgressProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  const [percent, setPercent] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = Math.round(latest * 100);
    setPercent((prev) => (prev === next ? prev : next));
  });

  const scaleSource = prefersReducedMotion ? scrollYProgress : smoothProgress;

  if (orientation === "vertical") {
    return (
      <div className={cn("flex flex-col gap-2", className)}>
        {showReadout && (
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
            <span>SCROLL_DEPTH</span>
            <span className="tabular-nums text-accent">
              {String(percent).padStart(3, "0")}%
            </span>
          </div>
        )}
        <div
          aria-hidden="true"
          className="relative h-[2px] w-full overflow-hidden bg-border"
        >
          <motion.div
            style={{ scaleX: scaleSource, transformOrigin: "0% 50%" }}
            className="h-full w-full bg-accent"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative h-[2px] w-full overflow-hidden bg-border/60",
        className,
      )}
    >
      <motion.div
        style={{ scaleX: scaleSource, transformOrigin: "0% 50%" }}
        className="h-full w-full bg-accent"
      />
    </div>
  );
}

