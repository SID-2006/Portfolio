"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { TechnicalLabel } from "@/components/ui";
import { cn } from "@/lib/cn";

interface SubsystemSpec {
  id: string;
  code: string;
  title: string;
  pipeline: string;
  status: string;
  accent: "lime" | "violet";
}

const SUBSYSTEMS: readonly SubsystemSpec[] = [
  {
    id: "ai-ml",
    code: "01_AI",
    title: "AI & MACHINE LEARNING",
    pipeline: "PYTHON · ML · INTELLIGENT SYSTEMS",
    status: "PRIMARY_FOCUS",
    accent: "lime",
  },
  {
    id: "data-vision",
    code: "02_CV",
    title: "DATA SCIENCE & VISION",
    pipeline: "ANALYTICS · DEEP LEARNING · CV",
    status: "CORE_AREA",
    accent: "violet",
  },
  {
    id: "software",
    code: "03_SYS",
    title: "SOFTWARE & FULL-STACK",
    pipeline: "JAVA · REACT · NEXT.JS",
    status: "SUPPORTING",
    accent: "lime",
  },
] as const;

/**
 * Compact interactive engineering schematic representing Siddhant Wadher's software & AI work.
 */
export function ArchiveSchematic() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SUBSYSTEMS[activeIndex];
  const isLime = current.accent === "lime";

  return (
    <div
      data-cursor="project"
      className="relative mx-auto w-full max-w-[440px] border border-border bg-surface lg:ml-auto lg:mr-0"
    >
      {/* Corner registration fiducials */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1 -left-1 h-2 w-2 border-t border-l border-accent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1 -right-1 h-2 w-2 border-t border-r border-accent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1 -left-1 h-2 w-2 border-b border-l border-accent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-1 -bottom-1 h-2 w-2 border-r border-b border-accent"
      />

      {/* Top schematic header */}
      <div className="flex items-center justify-between border-b border-border px-3.5 py-2.5">
        <TechnicalLabel variant="lime">SCHEMATIC // SW-SYS-00</TechnicalLabel>
        <TechnicalLabel>PORTFOLIO.2026</TechnicalLabel>
      </div>

      {/* Subsystem selector tabs */}
      <div
        role="tablist"
        aria-label="Engineering focus areas"
        className="grid grid-cols-3 border-b border-border"
      >
        {SUBSYSTEMS.map((item, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`schematic-panel-${item.id}`}
              id={`schematic-tab-${item.id}`}
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "relative border-r border-border px-2.5 py-2 text-left font-mono text-[10px] tracking-[0.13em] uppercase transition-colors last:border-r-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent",
                isSelected
                  ? "bg-surface-elevated text-foreground"
                  : "text-muted hover:bg-background/60 hover:text-foreground",
              )}
            >
              <span className={isSelected ? "text-accent" : "text-muted/70"}>
                {item.code}
              </span>
              {isSelected && (
                <motion.span
                  layoutId="schematic-tab-bar"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 420, damping: 32 }
                  }
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-accent"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Technical vector diagram canvas */}
      <div
        role="tabpanel"
        id={`schematic-panel-${current.id}`}
        aria-labelledby={`schematic-tab-${current.id}`}
        className="relative overflow-hidden border-b border-border bg-background/70 p-3.5 sm:p-4"
      >
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="font-mono text-[9.5px] tracking-[0.14em] text-muted uppercase sm:text-[10px]">
            FIG. {current.code} — {current.title}
          </span>
          <span
            className={cn(
              "font-mono text-[9.5px] tracking-[0.13em] uppercase sm:text-[10px]",
              isLime ? "text-accent" : "text-accent-secondary",
            )}
          >
            [{current.status}]
          </span>
        </div>

        <svg
          viewBox="0 0 420 210"
          className="h-36 w-full sm:h-40 lg:h-[164px]"
          role="img"
          aria-label={`Technical blueprint diagram for ${current.title}`}
        >
          {/* Orthogonal reference axes */}
          <line
            x1="16"
            y1="105"
            x2="404"
            y2="105"
            stroke="#292D30"
            strokeDasharray="3 4"
          />
          <line
            x1="210"
            y1="14"
            x2="210"
            y2="196"
            stroke="#292D30"
            strokeDasharray="3 4"
          />

          {/* Calibration rings */}
          <circle
            cx="210"
            cy="105"
            r="70"
            fill="none"
            stroke="#292D30"
            strokeWidth="1"
          />
          <circle
            cx="210"
            cy="105"
            r="44"
            fill="none"
            stroke="#292D30"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Outer technical bounding frame */}
          <rect
            x="24"
            y="20"
            width="372"
            height="170"
            fill="none"
            stroke="#292D30"
            strokeWidth="1"
          />

          {/* Animated signal bus routing */}
          <motion.path
            key={`bus-primary-${current.id}`}
            d="M 52 60 L 132 60 L 164 105 L 256 105 L 288 60 L 368 60"
            fill="none"
            stroke={isLime ? "#C5F467" : "#A78BFA"}
            strokeWidth="1.5"
            initial={{ pathLength: prefersReducedMotion ? 1 : 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 0.95 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.75,
              ease: "easeOut",
            }}
          />
          <motion.path
            key={`bus-secondary-${current.id}`}
            d="M 52 150 L 132 150 L 164 105 L 256 105 L 288 150 L 368 150"
            fill="none"
            stroke={isLime ? "#A78BFA" : "#C5F467"}
            strokeWidth="1.25"
            strokeOpacity="0.7"
            initial={{ pathLength: prefersReducedMotion ? 1 : 0, opacity: 0.3 }}
            animate={{ pathLength: 1, opacity: 0.85 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.85,
              delay: prefersReducedMotion ? 0 : 0.1,
              ease: "easeOut",
            }}
          />

          {/* Central core reticle */}
          <motion.circle
            cx="210"
            cy="105"
            r="13"
            fill="#111416"
            stroke={isLime ? "#C5F467" : "#A78BFA"}
            strokeWidth="1.5"
            animate={
              prefersReducedMotion ? undefined : { scale: [1, 1.08, 1] }
            }
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          <circle
            cx="210"
            cy="105"
            r="3.5"
            fill={isLime ? "#C5F467" : "#A78BFA"}
          />

          {/* Terminal pin nodes */}
          {[
            { x: 52, y: 60, label: "IN_01" },
            { x: 52, y: 150, label: "IN_02" },
            { x: 368, y: 60, label: "OUT_A" },
            { x: 368, y: 150, label: "OUT_B" },
          ].map((node) => (
            <g key={node.label}>
              <rect
                x={node.x - 4}
                y={node.y - 4}
                width="8"
                height="8"
                fill="#111416"
                stroke="#E8E8E3"
                strokeWidth="1"
              />
              <text
                x={node.x < 210 ? node.x : node.x - 28}
                y={node.y - 10}
                fill="#92969A"
                fontSize="8.5"
                fontFamily="monospace"
                letterSpacing="1.2"
              >
                {node.label}
              </text>
            </g>
          ))}

          {/* Center readout tag */}
          <text
            x="210"
            y="182"
            textAnchor="middle"
            fill="#92969A"
            fontSize="8.5"
            fontFamily="monospace"
            letterSpacing="1.5"
          >
            {current.pipeline}
          </text>
        </svg>
      </div>

      {/* Portfolio technical specification ledger */}
      <dl className="grid grid-cols-2 divide-x divide-y divide-border font-mono text-[10px] sm:text-[10.5px]">
        <div className="p-2.5 sm:p-3">
          <dt className="text-[9.5px] tracking-[0.15em] text-muted uppercase">
            DOMAIN
          </dt>
          <dd className="mt-0.5 font-medium text-foreground">
            AI/ML &amp; DATA SCIENCE
          </dd>
        </div>
        <div className="p-2.5 sm:p-3">
          <dt className="text-[9.5px] tracking-[0.15em] text-muted uppercase">
            FOCUS
          </dt>
          <dd className="mt-0.5 font-medium text-accent-secondary">
            ML · DEEP LEARNING · CV
          </dd>
        </div>
        <div className="p-2.5 sm:p-3">
          <dt className="text-[9.5px] tracking-[0.15em] text-muted uppercase">
            STACK
          </dt>
          <dd className="mt-0.5 font-medium text-accent">
            PYTHON · JAVA · REACT · NEXT.JS
          </dd>
        </div>
        <div className="p-2.5 sm:p-3">
          <dt className="text-[9.5px] tracking-[0.15em] text-muted uppercase">
            ARCHIVE
          </dt>
          <dd className="mt-0.5 font-medium text-foreground">
            PERSONAL PROJECTS
          </dd>
        </div>
      </dl>
    </div>
  );
}
