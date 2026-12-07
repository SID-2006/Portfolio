"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { TechnicalLabel } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { ProjectImage } from "@/types";

export interface DentalGalleryProps {
  images: readonly ProjectImage[];
}

/**
 * Interactive panoramic X-ray gallery and before/after comparison viewer for Doctor Dental.
 */
export function DentalGallery({ images }: DentalGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [compareMode, setCompareMode] = useState(false);
  const [splitPercent, setSplitPercent] = useState(52);

  const activeImage = images[activeIndex] ?? images[0];
  const originalImage =
    images.find((img) => img.src.includes("original_panoramic")) ?? images[0];
  const annotatedImage =
    images.find((img) => img.src.includes("annotated_enumeration")) ??
    images[0];

  return (
    <div
      data-cursor="project"
      className="relative border border-border bg-surface"
    >
      {/* Gallery header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-3.5 py-2.5">
        <TechnicalLabel variant="lime">
          IMAGING_PREVIEW // PANORAMIC X-RAY
        </TechnicalLabel>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCompareMode(false)}
            aria-pressed={!compareMode}
            className={cn(
              "rounded-[2px] border px-2 py-1 font-mono text-[10px] tracking-[0.12em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
              !compareMode
                ? "border-accent bg-accent/15 text-accent"
                : "border-border text-muted hover:text-foreground",
            )}
          >
            GALLERY
          </button>
          <button
            type="button"
            onClick={() => setCompareMode(true)}
            aria-pressed={compareMode}
            className={cn(
              "rounded-[2px] border px-2 py-1 font-mono text-[10px] tracking-[0.12em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
              compareMode
                ? "border-accent bg-accent/15 text-accent"
                : "border-border text-muted hover:text-foreground",
            )}
          >
            BEFORE / AFTER
          </button>
        </div>
      </div>

      {/* Main radiograph viewport */}
      {compareMode ? (
        <div className="border-b border-border bg-background">
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <Image
              src={annotatedImage.src}
              alt={annotatedImage.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />

            <div
              style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
              className="absolute inset-0"
            >
              <Image
                src={originalImage.src}
                alt={originalImage.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>

            {/* Split divider */}
            <div
              aria-hidden="true"
              style={{ left: `${splitPercent}%` }}
              className="pointer-events-none absolute inset-y-0 w-px bg-accent"
            >
              <span className="absolute top-1/2 -left-2.5 flex h-5 w-5 -translate-y-1/2 items-center justify-center border border-accent bg-background font-mono text-[9px] text-accent">
                ↔
              </span>
            </div>

            <span className="pointer-events-none absolute top-2.5 left-2.5 border border-border bg-background/85 px-2 py-0.5 font-mono text-[9.5px] tracking-[0.14em] text-foreground uppercase">
              ORIGINAL X-RAY
            </span>
            <span className="pointer-events-none absolute top-2.5 right-2.5 border border-accent/60 bg-background/85 px-2 py-0.5 font-mono text-[9.5px] tracking-[0.14em] text-accent uppercase">
              YOLO11M ANNOTATED
            </span>
          </div>

          <div className="flex items-center gap-3 border-t border-border px-3.5 py-2">
            <label
              htmlFor="dental-compare-slider"
              className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase"
            >
              SPLIT: {splitPercent}%
            </label>
            <input
              id="dental-compare-slider"
              type="range"
              min={10}
              max={90}
              value={splitPercent}
              onChange={(event) => setSplitPercent(Number(event.target.value))}
              aria-label="Compare original panoramic X-ray against YOLO11m annotated output"
              className="h-1 flex-1 accent-[#C5F467]"
            />
          </div>
        </div>
      ) : (
        <div className="border-b border-border bg-background">
          <motion.div
            key={activeImage.src}
            initial={{ opacity: 0.75 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="group relative aspect-[16/9] w-full overflow-hidden"
          >
            <Image
              src={activeImage.src}
              alt={activeImage.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
            <span className="pointer-events-none absolute top-2.5 left-2.5 border border-border bg-background/85 px-2 py-0.5 font-mono text-[9.5px] tracking-[0.14em] text-accent uppercase">
              {activeImage.label}
            </span>
          </motion.div>

          <p className="border-t border-border px-3.5 py-2 text-xs leading-relaxed text-muted">
            {activeImage.caption}
          </p>
        </div>
      )}

      {/* Thumbnail selector strip */}
      <div
        role="tablist"
        aria-label="Doctor Dental imaging views"
        className="grid grid-cols-2 gap-px bg-border sm:grid-cols-5"
      >
        {images.map((image, idx) => {
          const isSelected = !compareMode && idx === activeIndex;
          return (
            <button
              key={image.src}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                setCompareMode(false);
                setActiveIndex(idx);
              }}
              className={cn(
                "flex flex-col gap-1.5 bg-surface p-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent",
                isSelected
                  ? "bg-surface-elevated"
                  : "hover:bg-background/80",
              )}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-border">
                <Image
                  src={image.src}
                  alt={image.label}
                  fill
                  sizes="140px"
                  className="object-cover"
                />
              </div>
              <span
                className={cn(
                  "truncate font-mono text-[9px] tracking-[0.12em] uppercase",
                  isSelected ? "text-accent" : "text-muted",
                )}
              >
                {image.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

