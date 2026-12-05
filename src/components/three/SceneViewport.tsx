"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import type { SceneCanvasProps } from "./SceneCanvas";

const DynamicSceneCanvas = dynamic<SceneCanvasProps>(
  () => import("./SceneCanvas").then((mod) => mod.SceneCanvas),
  {
    ssr: false,
    loading: () => (
      <div
        className="flex h-full w-full items-center justify-center text-xs font-mono tracking-wider text-muted"
        aria-label="Loading 3D centerpiece"
      >
        INITIALIZING CORE...
      </div>
    ),
  },
);

export type SceneViewportProps = Omit<SceneCanvasProps, "reducedMotion">;

/**
 * Client-only responsive viewport wrapper for lazy-loading React Three Fiber scenes.
 */
export function SceneViewport({ className, ...props }: SceneViewportProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative">
      {/* Subtle ambient blue/violet lighting behind the 3D object */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-[radial-gradient(circle_at_38%_40%,rgba(56,189,248,0.22),transparent_55%),radial-gradient(circle_at_68%_65%,rgba(139,92,246,0.24),transparent_58%)] blur-2xl"
      />

      <div
        role="img"
        aria-label="Interactive 3D geometric sphere centerpiece"
        className={cn(
          "relative h-[280px] w-full overflow-hidden rounded-3xl border border-sky-400/20 bg-surface/40 shadow-[0_0_60px_-20px_rgba(56,189,248,0.28)] backdrop-blur-sm sm:h-[360px] md:h-[400px] lg:h-[460px]",
          className,
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.14),rgba(139,92,246,0.1)_46%,transparent_72%)]"
        />
        <DynamicSceneCanvas
          reducedMotion={Boolean(prefersReducedMotion)}
          {...props}
        />
      </div>
    </div>
  );
}
