"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { cn } from "@/lib/cn";

type CursorVariant = "default" | "link" | "button" | "project";

const RING_SPRING = { stiffness: 360, damping: 28, mass: 0.45 };
const DOT_SPRING = { stiffness: 900, damping: 38, mass: 0.15 };

function resolveCursorVariant(target: EventTarget | null): {
  variant: CursorVariant;
  magnetTarget: HTMLElement | null;
} {
  if (!(target instanceof Element)) {
    return { variant: "default", magnetTarget: null };
  }

  const projectEl = target.closest<HTMLElement>('[data-cursor="project"]');
  if (projectEl) {
    return { variant: "project", magnetTarget: projectEl };
  }

  const buttonEl = target.closest<HTMLElement>(
    '[data-cursor="button"], button:not(:disabled), [role="button"]',
  );
  if (buttonEl) {
    return { variant: "button", magnetTarget: buttonEl };
  }

  const linkEl = target.closest<HTMLElement>('[data-cursor="link"], a[href]');
  if (linkEl) {
    return { variant: "link", magnetTarget: null };
  }

  return { variant: "default", magnetTarget: null };
}

/**
 * Custom animated archive cursor with central dot, trailing ring, interactive states,
 * subtle magnetic attraction, touch-device suppression, and reduced-motion support.
 */
export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");

  const variantRef = useRef<CursorVariant>("default");
  const visibleRef = useRef(false);

  const rawDotX = useMotionValue(-100);
  const rawDotY = useMotionValue(-100);
  const rawRingX = useMotionValue(-100);
  const rawRingY = useMotionValue(-100);

  const dotX = useSpring(rawDotX, DOT_SPRING);
  const dotY = useSpring(rawDotY, DOT_SPRING);
  const ringX = useSpring(rawRingX, RING_SPRING);
  const ringY = useSpring(rawRingY, RING_SPRING);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const mediaQuery = window.matchMedia("(pointer: fine) and (hover: hover)");

    const syncPointerSupport = () => {
      const enabled = mediaQuery.matches;
      setIsFinePointer(enabled);
      document.documentElement.classList.toggle(
        "custom-cursor-active",
        enabled,
      );
    };

    syncPointerSupport();
    mediaQuery.addEventListener("change", syncPointerSupport);

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        if (visibleRef.current) {
          visibleRef.current = false;
          setIsVisible(false);
        }
        return;
      }

      if (!visibleRef.current) {
        visibleRef.current = true;
        setIsVisible(true);
      }

      const { variant: nextVariant, magnetTarget } = resolveCursorVariant(
        event.target,
      );

      if (nextVariant !== variantRef.current) {
        variantRef.current = nextVariant;
        setVariant(nextVariant);
      }

      rawDotX.set(event.clientX);
      rawDotY.set(event.clientY);

      if (magnetTarget) {
        const rect = magnetTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const pullX = (centerX - event.clientX) * 0.16;
        const pullY = (centerY - event.clientY) * 0.16;

        rawRingX.set(event.clientX + Math.max(-8, Math.min(8, pullX)));
        rawRingY.set(event.clientY + Math.max(-8, Math.min(8, pullY)));
      } else {
        rawRingX.set(event.clientX);
        rawRingY.set(event.clientY);
      }
    };

    const handlePointerLeave = () => {
      visibleRef.current = false;
      setIsVisible(false);
    };

    const handleTouchStart = () => {
      visibleRef.current = false;
      setIsVisible(false);
      setIsFinePointer(false);
      document.documentElement.classList.remove("custom-cursor-active");
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);
    window.addEventListener("touchstart", handleTouchStart, { passive: true });

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      mediaQuery.removeEventListener("change", syncPointerSupport);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      window.removeEventListener("touchstart", handleTouchStart);
    };
  }, [prefersReducedMotion, rawDotX, rawDotY, rawRingX, rawRingY]);

  if (prefersReducedMotion || !isFinePointer) {
    return null;
  }

  const ringSize =
    variant === "project"
      ? 68
      : variant === "button"
        ? 44
        : variant === "link"
          ? 40
          : 30;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden select-none"
    >
      {/* Surrounding follower ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          width: ringSize,
          height: ringSize,
          borderRadius: variant === "button" ? "4px" : "9999px",
        }}
        transition={{
          opacity: { duration: 0.15 },
          width: { type: "spring", stiffness: 360, damping: 26 },
          height: { type: "spring", stiffness: 360, damping: 26 },
          borderRadius: { duration: 0.18 },
        }}
        className={cn(
          "fixed top-0 left-0 flex items-center justify-center border transition-colors duration-150",
          variant === "default" && "border-foreground/40 bg-transparent",
          variant === "link" && "border-accent/80 bg-accent/5",
          variant === "button" && "border-accent bg-accent/10",
          variant === "project" &&
            "border-accent-secondary bg-accent-secondary/10",
        )}
      >
        {variant === "project" && (
          <span className="font-mono text-[9px] font-semibold tracking-[0.18em] text-accent-secondary uppercase">
            INSPECT
          </span>
        )}
      </motion.div>

      {/* Central precision dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale:
            variant === "project"
              ? 0
              : variant === "button"
                ? 0.75
                : variant === "link"
                  ? 1.25
                  : 1,
        }}
        transition={{ duration: 0.14 }}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-accent"
      />
    </div>
  );
}

