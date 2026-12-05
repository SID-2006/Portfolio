"use client";

import { Suspense, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { cn } from "@/lib/cn";
import { HeroScene } from "./HeroScene";
import { PlaceholderScene } from "./PlaceholderScene";

export type SceneVariant = "hero" | "placeholder";

export interface SceneCanvasProps {
  children?: ReactNode;
  className?: string;
  scene?: SceneVariant;
  reducedMotion?: boolean;
}

/**
 * Reusable React Three Fiber canvas wrapper with sensible DPR, camera, and Suspense defaults.
 */
export function SceneCanvas({
  children,
  className,
  scene = "placeholder",
  reducedMotion = false,
}: SceneCanvasProps) {
  const defaultScene =
    scene === "hero" ? (
      <HeroScene reducedMotion={reducedMotion} />
    ) : (
      <PlaceholderScene />
    );

  return (
    <div className={cn("relative h-full w-full", className)}>
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5.1], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>{children ?? defaultScene}</Suspense>
      </Canvas>
    </div>
  );
}
