"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { TechnicalLabel } from "@/components/ui";
import { cn } from "@/lib/cn";

type DomainFilter = "all" | "ai-ml" | "cv" | "data";
type NodeKind = "hub" | "project";

interface TopologyNodeDef {
  id: string;
  label: string;
  kind: NodeKind;
  domains: readonly Exclude<DomainFilter, "all">[];
  accent: "lime" | "violet" | "neutral";
  stack: string;
  projectId?: string;
  fileCode?: string;
  restX: number;
  restY: number;
  width: number;
  height: number;
}

interface TopologyEdgeDef {
  id: string;
  source: string;
  target: string;
  label: string;
}

interface SimNodeState {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

const VIEW_W = 420;
const VIEW_H = 236;

const FILTERS: readonly { id: DomainFilter; label: string }[] = [
  { id: "all", label: "ALL" },
  { id: "ai-ml", label: "AI/ML" },
  { id: "cv", label: "CV" },
  { id: "data", label: "DATA" },
] as const;

const NODES: readonly TopologyNodeDef[] = [
  {
    id: "ai-ml",
    label: "AI/ML",
    kind: "hub",
    domains: ["ai-ml"],
    accent: "lime",
    stack: "PYTHON · PYTORCH · SCIKIT-LEARN",
    restX: 158,
    restY: 84,
    width: 44,
    height: 44,
  },
  {
    id: "cv",
    label: "CV",
    kind: "hub",
    domains: ["cv"],
    accent: "violet",
    stack: "YOLO11M · OPENCV · PADDLEOCR",
    restX: 256,
    restY: 120,
    width: 42,
    height: 42,
  },
  {
    id: "data",
    label: "DATA",
    kind: "hub",
    domains: ["data"],
    accent: "neutral",
    stack: "PYSPARK · PANDAS · PLOTLY",
    restX: 186,
    restY: 170,
    width: 42,
    height: 42,
  },
  {
    id: "doctor-dental",
    label: "DOCTOR DENTAL",
    kind: "project",
    domains: ["ai-ml", "cv"],
    accent: "lime",
    stack: "YOLO11M · OPENCV · PYTHON",
    projectId: "doctor-dental",
    fileCode: "EXP_01",
    restX: 326,
    restY: 44,
    width: 112,
    height: 26,
  },
  {
    id: "game-rec",
    label: "GAME RECOMMENDER",
    kind: "project",
    domains: ["ai-ml"],
    accent: "lime",
    stack: "TF-IDF · KNN · K-MEANS",
    projectId: "game-recommendation-system",
    fileCode: "EXP_03",
    restX: 74,
    restY: 38,
    width: 118,
    height: 24,
  },
  {
    id: "scan-to-excel",
    label: "SCAN-TO-EXCEL",
    kind: "project",
    domains: ["cv"],
    accent: "violet",
    stack: "PADDLEOCR · OPENCV · REACT",
    projectId: "scan-to-excel",
    fileCode: "EXP_02",
    restX: 68,
    restY: 132,
    width: 108,
    height: 24,
  },
  {
    id: "maintena-pro",
    label: "MAINTENA PRO",
    kind: "project",
    domains: ["ai-ml", "data"],
    accent: "lime",
    stack: "SCIKIT-LEARN · PLOTLY · PANDAS",
    projectId: "maintena-pro",
    fileCode: "EXP_04",
    restX: 348,
    restY: 122,
    width: 106,
    height: 24,
  },
  {
    id: "paper-summarizer",
    label: "PAPER SUMMARIZER",
    kind: "project",
    domains: ["ai-ml"],
    accent: "violet",
    stack: "GEMINI · STREAMLIT · PYTHON",
    projectId: "ai-research-paper-summarizer",
    fileCode: "EXP_05",
    restX: 76,
    restY: 196,
    width: 120,
    height: 24,
  },
  {
    id: "cinescope",
    label: "CINESCOPE",
    kind: "project",
    domains: ["data"],
    accent: "neutral",
    stack: "PYSPARK · SPARK SQL · PLOTLY",
    projectId: "cinescope",
    fileCode: "EXP_06",
    restX: 336,
    restY: 190,
    width: 96,
    height: 24,
  },
] as const;

const EDGES: readonly TopologyEdgeDef[] = [
  { id: "e1", source: "ai-ml", target: "doctor-dental", label: "Deep Learning" },
  { id: "e2", source: "cv", target: "doctor-dental", label: "YOLO11m" },
  { id: "e3", source: "cv", target: "scan-to-excel", label: "OpenCV" },
  { id: "e4", source: "ai-ml", target: "game-rec", label: "KNN / TF-IDF" },
  { id: "e5", source: "ai-ml", target: "maintena-pro", label: "Scikit-learn" },
  { id: "e6", source: "data", target: "maintena-pro", label: "Plotly" },
  { id: "e7", source: "ai-ml", target: "paper-summarizer", label: "Gemini" },
  { id: "e8", source: "data", target: "cinescope", label: "PySpark" },
  { id: "e9", source: "ai-ml", target: "cv", label: "PyTorch" },
  { id: "e10", source: "ai-ml", target: "data", label: "Pandas" },
  { id: "e11", source: "cv", target: "data", label: "Python" },
] as const;

function createInitialPositions(): Record<string, SimNodeState> {
  const initial: Record<string, SimNodeState> = {};
  for (const node of NODES) {
    initial[node.id] = { x: node.restX, y: node.restY, vx: 0, vy: 0 };
  }
  return initial;
}

/**
 * Interactive Concept 9 topology graph with spring-physics dragging,
 * domain filtering, live readout telemetry, and project deep-linking.
 */
export function TopologyGraphPanel() {
  const [filter, setFilter] = useState<DomainFilter>("all");
  const [activeId, setActiveId] = useState<string>("doctor-dental");
  const [positions, setPositions] = useState<Record<string, SimNodeState>>(
    createInitialPositions,
  );
  const [reducedMotion, setReducedMotion] = useState(false);

  const svgRef = useRef<SVGSVGElement>(null);
  const simRef = useRef<Record<string, SimNodeState>>(createInitialPositions());
  const dragRef = useRef<{
    id: string;
    offsetX: number;
    offsetY: number;
    startClientX: number;
    startClientY: number;
    moved: boolean;
  } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Gentle spring-physics simulation loop
  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      const state = simRef.current;
      const draggingId = dragRef.current?.id;
      let hasMotion = Boolean(draggingId);

      // Pull each free node gently back to its anchor coordinate
      for (const node of NODES) {
        if (node.id === draggingId) continue;
        const curr = state[node.id];
        const stiffness = reducedMotion ? 0.35 : 0.055;
        const ax = (node.restX - curr.x) * stiffness;
        const ay = (node.restY - curr.y) * stiffness;
        curr.vx = (curr.vx + ax) * 0.78;
        curr.vy = (curr.vy + ay) * 0.78;
      }

      // Edge spring attraction so dragging a node tugs connected neighbors
      for (const edge of EDGES) {
        const a = state[edge.source];
        const b = state[edge.target];
        const na = NODES.find((n) => n.id === edge.source)!;
        const nb = NODES.find((n) => n.id === edge.target)!;

        const restDx = nb.restX - na.restX;
        const restDy = nb.restY - na.restY;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const pull = 0.032;

        if (edge.source !== draggingId) {
          a.vx += (dx - restDx) * pull;
          a.vy += (dy - restDy) * pull;
        }
        if (edge.target !== draggingId) {
          b.vx -= (dx - restDx) * pull;
          b.vy -= (dy - restDy) * pull;
        }
      }

      // Subtle short-range repulsion when dragged near another node
      if (draggingId) {
        const dragged = state[draggingId];
        for (const node of NODES) {
          if (node.id === draggingId) continue;
          const other = state[node.id];
          const dx = other.x - dragged.x;
          const dy = other.y - dragged.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 1 && distSq < 5400) {
            const dist = Math.sqrt(distSq);
            const push = ((74 - dist) / 74) * 1.4;
            other.vx += (dx / dist) * push;
            other.vy += (dy / dist) * push;
          }
        }
      }

      for (const node of NODES) {
        if (node.id === draggingId) continue;
        const curr = state[node.id];
        if (Math.abs(curr.vx) > 0.02 || Math.abs(curr.vy) > 0.02) {
          curr.x = Math.max(
            node.width / 2 + 8,
            Math.min(VIEW_W - node.width / 2 - 8, curr.x + curr.vx),
          );
          curr.y = Math.max(
            node.height / 2 + 8,
            Math.min(VIEW_H - node.height / 2 - 8, curr.y + curr.vy),
          );
          hasMotion = true;
        }
      }

      if (hasMotion) {
        const snapshot: Record<string, SimNodeState> = {};
        for (const node of NODES) {
          snapshot[node.id] = { ...state[node.id] };
        }
        setPositions(snapshot);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  const toSvgCoords = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return { x: VIEW_W / 2, y: VIEW_H / 2 };
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return { x: VIEW_W / 2, y: VIEW_H / 2 };
    return {
      x: ((clientX - rect.left) / rect.width) * VIEW_W,
      y: ((clientY - rect.top) / rect.height) * VIEW_H,
    };
  };

  const scrollToProject = (projectId: string) => {
    const el = document.getElementById(`project-${projectId}`);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    }
  };

  const handleNodePointerDown = (
    node: TopologyNodeDef,
    e: ReactPointerEvent<SVGGElement>,
  ) => {
    e.stopPropagation();
    const pt = toSvgCoords(e.clientX, e.clientY);
    const curr = simRef.current[node.id];
    dragRef.current = {
      id: node.id,
      offsetX: curr.x - pt.x,
      offsetY: curr.y - pt.y,
      startClientX: e.clientX,
      startClientY: e.clientY,
      moved: false,
    };
    setActiveId(node.id);
    svgRef.current?.setPointerCapture(e.pointerId);
  };

  const handleSvgPointerMove = (e: ReactPointerEvent<SVGSVGElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    if (
      !drag.moved &&
      Math.hypot(e.clientX - drag.startClientX, e.clientY - drag.startClientY) > 4
    ) {
      drag.moved = true;
    }
    const pt = toSvgCoords(e.clientX, e.clientY);
    const node = NODES.find((n) => n.id === drag.id);
    if (!node) return;
    const nextX = Math.max(
      node.width / 2 + 8,
      Math.min(VIEW_W - node.width / 2 - 8, pt.x + drag.offsetX),
    );
    const nextY = Math.max(
      node.height / 2 + 8,
      Math.min(VIEW_H - node.height / 2 - 8, pt.y + drag.offsetY),
    );
    simRef.current[drag.id] = { x: nextX, y: nextY, vx: 0, vy: 0 };
  };

  const handleSvgPointerUp = (e: ReactPointerEvent<SVGSVGElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    if (!drag.moved) {
      const clicked = NODES.find((n) => n.id === drag.id);
      if (clicked?.kind === "hub") {
        const nextFilter = clicked.id as Exclude<DomainFilter, "all">;
        setFilter((prev) => (prev === nextFilter ? "all" : nextFilter));
      } else if (clicked?.projectId && activeId === clicked.id) {
        // Clicking the already-selected project node jumps to its entry in Chapter 03
        scrollToProject(clicked.projectId);
      }
    }
    dragRef.current = null;
    if (svgRef.current?.hasPointerCapture(e.pointerId)) {
      svgRef.current.releasePointerCapture(e.pointerId);
    }
  };

  const handleNodeKeyDown = (
    node: TopologyNodeDef,
    e: ReactKeyboardEvent<SVGGElement>,
  ) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    setActiveId(node.id);
    if (node.kind === "hub") {
      const nextFilter = node.id as Exclude<DomainFilter, "all">;
      setFilter((prev) => (prev === nextFilter ? "all" : nextFilter));
    } else if (node.projectId && activeId === node.id) {
      scrollToProject(node.projectId);
    }
  };

  const activeNode = useMemo(
    () => NODES.find((n) => n.id === activeId) ?? NODES[3],
    [activeId],
  );

  const isNodeVisible = (node: TopologyNodeDef) => {
    if (filter === "all") return true;
    return node.domains.includes(filter);
  };

  const connectedEdgeIds = useMemo(() => {
    const set = new Set<string>();
    for (const edge of EDGES) {
      if (edge.source === activeId || edge.target === activeId) {
        set.add(edge.id);
      }
    }
    return set;
  }, [activeId]);

  const visibleNodeCount = useMemo(
    () => NODES.filter((n) => filter === "all" || n.domains.includes(filter)).length,
    [filter],
  );

  const visibleEdgeCount = useMemo(
    () =>
      EDGES.filter((edge) => {
        if (filter === "all") return true;
        const src = NODES.find((n) => n.id === edge.source)!;
        const tgt = NODES.find((n) => n.id === edge.target)!;
        return src.domains.includes(filter) && tgt.domains.includes(filter);
      }).length,
    [filter],
  );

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

      {/* Top header & domain filter bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-3.5 py-2">
        <TechnicalLabel variant="lime">
          {`TOPOLOGY // GRAPH`}
        </TechnicalLabel>

        <div
          role="group"
          aria-label="Filter topology by domain"
          className="flex items-center gap-1"
        >
          {FILTERS.map((item) => {
            const isSelected = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setFilter(item.id)}
                className={cn(
                  "border px-2 py-0.5 font-mono text-[9.5px] tracking-[0.12em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                  isSelected
                    ? "border-accent/80 bg-accent/10 text-accent"
                    : "border-border text-muted hover:border-border-bright hover:text-foreground",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Force-directed SVG viewport */}
      <div className="relative h-[228px] w-full overflow-hidden border-b border-border bg-background sm:h-[246px]">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          role="region"
          aria-label="Interactive domain and project topology graph"
          onPointerMove={handleSvgPointerMove}
          onPointerUp={handleSvgPointerUp}
          onPointerCancel={handleSvgPointerUp}
          className="h-full w-full touch-none select-none"
        >
          <defs>
            <pattern
              id="topology-dot-grid"
              width="14"
              height="14"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1" cy="1" r="0.8" fill="#292D30" fillOpacity="0.8" />
            </pattern>
          </defs>

          <rect width={VIEW_W} height={VIEW_H} fill="url(#topology-dot-grid)" />

          {/* Edges */}
          {EDGES.map((edge) => {
            const srcNode = NODES.find((n) => n.id === edge.source)!;
            const tgtNode = NODES.find((n) => n.id === edge.target)!;
            const src = positions[edge.source];
            const tgt = positions[edge.target];
            const inFilter =
              filter === "all" ||
              (srcNode.domains.includes(filter) && tgtNode.domains.includes(filter));
            const isHighlighted = connectedEdgeIds.has(edge.id) && inFilter;
            const mx = (src.x + tgt.x) / 2;
            const my = (src.y + tgt.y) / 2;

            return (
              <g key={edge.id} style={{ opacity: inFilter ? 1 : 0.16 }}>
                <line
                  x1={src.x}
                  y1={src.y}
                  x2={tgt.x}
                  y2={tgt.y}
                  stroke={isHighlighted ? "#C5F467" : "#3a3f44"}
                  strokeWidth={isHighlighted ? 1.35 : 0.9}
                  strokeOpacity={isHighlighted ? 0.88 : 0.65}
                />
                {isHighlighted && (
                  <g transform={`translate(${mx}, ${my})`}>
                    <rect
                      x={-(edge.label.length * 3.1 + 6)}
                      y={-7}
                      width={edge.label.length * 6.2 + 12}
                      height={14}
                      rx={2}
                      fill="#111416"
                      stroke="#292D30"
                      strokeWidth={0.8}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#92969A"
                      fontSize="7.5"
                      fontFamily="var(--font-mono), monospace"
                    >
                      {edge.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {NODES.map((node) => {
            const pos = positions[node.id];
            const visible = isNodeVisible(node);
            const isActive = activeId === node.id;

            if (node.kind === "hub") {
              const r = node.width / 2;
              const fillColor =
                node.accent === "lime"
                  ? "#C5F467"
                  : node.accent === "violet"
                    ? "#A78BFA"
                    : "#111416";
              const textColor =
                node.accent === "neutral" ? "#E8E8E3" : "#090B0D";
              const strokeColor =
                node.accent === "neutral" ? "#E8E8E3" : fillColor;

              return (
                <g
                  key={node.id}
                  tabIndex={0}
                  role="button"
                  aria-label={`${node.label} domain hub`}
                  onFocus={() => setActiveId(node.id)}
                  onPointerDown={(e) => handleNodePointerDown(node, e)}
                  onKeyDown={(e) => handleNodeKeyDown(node, e)}
                  transform={`translate(${pos.x}, ${pos.y})`}
                  style={{
                    cursor: "grab",
                    opacity: visible ? 1 : 0.2,
                  }}
                >
                  {isActive && (
                    <circle
                      r={r + 4.5}
                      fill="none"
                      stroke="#C5F467"
                      strokeWidth={1}
                      strokeDasharray="2 2"
                    />
                  )}
                  <circle
                    r={r}
                    fill={fillColor}
                    stroke={strokeColor}
                    strokeWidth={1.2}
                  />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={textColor}
                    fontSize="8.5"
                    fontWeight="600"
                    letterSpacing="0.06em"
                    fontFamily="var(--font-mono), monospace"
                  >
                    {node.label}
                  </text>
                </g>
              );
            }

            const borderColor = isActive
              ? node.accent === "violet"
                ? "#A78BFA"
                : "#C5F467"
              : "#292D30";

            return (
              <g
                key={node.id}
                tabIndex={0}
                role="button"
                aria-label={`${node.label} project node`}
                onFocus={() => setActiveId(node.id)}
                onPointerDown={(e) => handleNodePointerDown(node, e)}
                onKeyDown={(e) => handleNodeKeyDown(node, e)}
                transform={`translate(${pos.x}, ${pos.y})`}
                style={{
                  cursor: "grab",
                  opacity: visible ? 1 : 0.2,
                }}
              >
                <rect
                  x={-node.width / 2}
                  y={-node.height / 2}
                  width={node.width}
                  height={node.height}
                  rx={2}
                  fill={isActive ? "#171B1E" : "#111416"}
                  stroke={borderColor}
                  strokeWidth={isActive ? 1.3 : 0.95}
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={isActive ? "#E8E8E3" : "#92969A"}
                  fontSize="8.2"
                  fontWeight={isActive ? "600" : "500"}
                  letterSpacing="0.07em"
                  fontFamily="var(--font-mono), monospace"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 bottom-1.5 font-mono text-[8.5px] tracking-[0.14em] text-muted/65 uppercase"
        >
          DRAG NODES · CLICK TO INSPECT
        </span>
      </div>

      {/* Bottom 2x2 hairline technical readout */}
      <dl className="grid grid-cols-2 divide-x divide-y divide-border font-mono text-[10px] sm:text-[10.5px]">
        <div className="p-2.5 sm:p-3">
          <dt className="text-[9.5px] tracking-[0.15em] text-muted uppercase">
            ACTIVE NODE
          </dt>
          <dd className="mt-0.5 truncate font-medium text-accent">
            {activeNode.label}
          </dd>
        </div>

        <div className="p-2.5 sm:p-3">
          <dt className="text-[9.5px] tracking-[0.15em] text-muted uppercase">
            SHARED STACK
          </dt>
          <dd className="mt-0.5 truncate font-medium text-accent-secondary">
            {activeNode.stack}
          </dd>
        </div>

        <div className="p-2.5 sm:p-3">
          <dt className="text-[9.5px] tracking-[0.15em] text-muted uppercase">
            TOPOLOGY
          </dt>
          <dd className="mt-0.5 font-medium text-foreground">
            {String(visibleNodeCount).padStart(2, "0")} NODES /{" "}
            {String(visibleEdgeCount).padStart(2, "0")} EDGES
          </dd>
        </div>

        <div className="p-2.5 sm:p-3">
          <dt className="text-[9.5px] tracking-[0.15em] text-muted uppercase">
            INTERACTION
          </dt>
          <dd className="mt-0.5 font-medium text-foreground">
            {activeNode.projectId ? (
              <button
                type="button"
                onClick={() => scrollToProject(activeNode.projectId!)}
                className="inline-flex items-center gap-1 text-left text-foreground underline decoration-accent/60 underline-offset-4 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>OPEN {activeNode.fileCode}</span>
                <span aria-hidden="true">↗</span>
              </button>
            ) : (
              <span>DRAG OR FILTER</span>
            )}
          </dd>
        </div>
      </dl>
    </div>
  );
}
