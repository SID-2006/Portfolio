"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { TechnicalLabel } from "@/components/ui";
import { cn } from "@/lib/cn";

interface SubsystemSpec {
  id: string;
  code: string;
  title: string;
  layer: string;
  pipeline: string;
  stack: string;
  status: string;
  accent: "lime" | "violet";
}

const SUBSYSTEMS: readonly SubsystemSpec[] = [
  {
    id: "core",
    code: "01_SYS",
    title: "SOFTWARE ARCHITECTURE",
    layer: "FULL-STACK // TYPE-SAFE",
    pipeline: "MODULAR_UI → API → DATA",
    stack: "TS · NEXT.JS · NODE",
    status: "ACTIVE_BUILD",
    accent: "lime",
  },
  {
    id: "intelligence",
    code: "02_AI",
    title: "INTELLIGENT SYSTEMS",
    layer: "AI & DATA SCIENCE",
    pipeline: "INGEST → MODEL → INFER",
    stack: "PYTHON · ML · DATA",
    status: "RESEARCH_READY",
    accent: "violet",
  },
  {
    id: "product",
    code: "03_LAB",
    title: "APPLIED ENGINEERING",
    layer: "PRODUCT DELIVERY",
    pipeline: "PROTOTYPE → TEST → SHIP",
    stack: "REACT · MOTION · SQL",
    status: "VERIFIED",
    accent: "lime",
  },
] as const;

/**
 * Interactive engineering schematic and archive telemetry dossier replacing decorative 3D visuals.
 */
export function ArchiveSchematic() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SUBSYSTEMS[activeIndex];
  const isLime = current.accent === "lime";

  return (
    <div
      data-cursor="project"
      className="relative border border-border bg-surface"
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
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <TechnicalLabel variant="lime">SCHEMATIC // SW-SYS-00</TechnicalLabel>
        <TechnicalLabel>REV 2026.01</TechnicalLabel>
      </div>

      {/* Subsystem selector tabs */}
      <div
        role="tablist"
        aria-label="Engineering subsystem specifications"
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
                "relative border-r border-border px-3 py-2.5 text-left font-mono text-[10px] tracking-[0.14em] uppercase transition-colors last:border-r-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent sm:text-[11px]",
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
        className="relative overflow-hidden border-b border-border bg-background/70 p-5 sm:p-6"
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
            FIG. {current.code} — {current.title}
          </span>
          <span
            className={cn(
              "font-mono text-[10px] tracking-[0.14em] uppercase",
              isLime ? "text-accent" : "text-accent-secondary",
            )}
          >
            [{current.status}]
          </span>
        </div>

        <svg
          viewBox="0 0 420 220"
          className="h-44 w-full sm:h-52"
          role="img"
          aria-label={`Technical blueprint diagram for ${current.title}`}
        >
          {/* Orthogonal reference axes */}
          <line
            x1="16"
            y1="110"
            x2="404"
            y2="110"
            stroke="#292D30"
            strokeDasharray="3 4"
          />
          <line
            x1="210"
            y1="14"
            x2="210"
            y2="206"
            stroke="#292D30"
            strokeDasharray="3 4"
          />

          {/* Calibration rings */}
          <circle
            cx="210"
            cy="110"
            r="74"
            fill="none"
            stroke="#292D30"
            strokeWidth="1"
          />
          <circle
            cx="210"
            cy="110"
            r="46"
            fill="none"
            stroke="#292D30"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Outer technical bounding frame */}
          <rect
            x="24"
            y="22"
            width="372"
            height="176"
            fill="none"
            stroke="#292D30"
            strokeWidth="1"
          />

          {/* Animated signal bus routing */}
          <motion.path
            key={`bus-primary-${current.id}`}
            d="M 52 64 L 132 64 L 164 110 L 256 110 L 288 64 L 368 64"
            fill="none"
            stroke={isLime ? "#C5F467" : "#A78BFA"}
            strokeWidth="1.5"
            initial={{ pathLength: prefersReducedMotion ? 1 : 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 0.95 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.75, ease: "easeOut" }}
          />
          <motion.path
            key={`bus-secondary-${current.id}`}
            d="M 52 156 L 132 156 L 164 110 L 256 110 L 288 156 L 368 156"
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
            cy="110"
            r="14"
            fill="#111416"
            stroke={isLime ? "#C5F467" : "#A78BFA"}
            strokeWidth="1.5"
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: [1, 1.08, 1] }
            }
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          <circle
            cx="210"
            cy="110"
            r="3.5"
            fill={isLime ? "#C5F467" : "#A78BFA"}
          />

          {/* Terminal pin nodes */}
          {[
            { x: 52, y: 64, label: "IN_01" },
            { x: 52, y: 156, label: "IN_02" },
            { x: 368, y: 64, label: "OUT_A" },
            { x: 368, y: 156, label: "OUT_B" },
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
            y="192"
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

      {/* Archive specification ledger */}
      <dl className="grid grid-cols-2 divide-x divide-y divide-border font-mono text-[11px]">
        <div className="p-3.5">
          <dt className="text-[10px] tracking-[0.16em] text-muted uppercase">
            DOMAIN
          </dt>
          <dd className="mt-1 font-medium text-foreground">{current.layer}</dd>
        </div>
        <div className="p-3.5">
          <dt className="text-[10px] tracking-[0.16em] text-muted uppercase">
            STACK_TRACE
          </dt>
          <dd className="mt-1 font-medium text-accent">{current.stack}</dd>
        </div>
        <div className="p-3.5">
          <dt className="text-[10px] tracking-[0.16em] text-muted uppercase">
            ARCHIVE_INDEX
          </dt>
          <dd className="mt-1 font-medium text-foreground">00 / 07 CHAPTERS</dd>
        </div>
        <div className="p-3.5">
          <dt className="text-[10px] tracking-[0.16em] text-muted uppercase">
            CALIBRATION
          </dt>
          <dd className="mt-1 font-medium text-accent-secondary">
            NOMINAL // 2026
          </dd>
        </div>
      </dl>
    </div>
  );
}

