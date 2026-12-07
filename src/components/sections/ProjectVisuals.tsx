import { cn } from "@/lib/cn";
import type { MetricGroup } from "@/types";

export interface WorkflowPipelineProps {
  title: string;
  steps: readonly string[];
  accent?: "lime" | "violet";
}

/**
 * Compact horizontal technical pipeline schematic for engineering workflows.
 */
export function WorkflowPipeline({
  title,
  steps,
  accent = "lime",
}: WorkflowPipelineProps) {
  return (
    <div className="border border-border bg-background/70 p-3">
      <div className="mb-2.5 flex items-center justify-between">
        <span className="font-mono text-[9.5px] tracking-[0.15em] text-muted uppercase">
          {title}
        </span>
        <span
          className={cn(
            "font-mono text-[9.5px] tracking-[0.14em] uppercase",
            accent === "lime" ? "text-accent" : "text-accent-secondary",
          )}
        >
          {`0${steps.length} STAGES`}
        </span>
      </div>

      <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {steps.map((step, index) => (
          <li
            key={step}
            className="flex flex-col justify-between border border-border bg-surface px-2.5 py-2"
          >
            <span
              className={cn(
                "font-mono text-[9px] font-semibold tracking-[0.14em]",
                index % 2 === 0 ? "text-accent" : "text-accent-secondary",
              )}
            >
              {`0${index + 1}`}
            </span>
            <span className="mt-1 font-mono text-[10px] leading-snug font-medium tracking-[0.06em] text-foreground uppercase">
              {step}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export interface MetricComparisonPanelProps {
  groups: readonly MetricGroup[];
  disclaimer?: string;
}

/**
 * Transparent model evaluation panel keeping separate tasks/models distinct.
 */
export function MetricComparisonPanel({
  groups,
  disclaimer,
}: MetricComparisonPanelProps) {
  return (
    <div className="border border-border bg-surface">
      <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        {groups.map((group) => {
          const isLime = group.accent === "lime";
          return (
            <div key={group.title} className="p-3.5">
              <div className="mb-2.5 flex items-center justify-between border-b border-border pb-2">
                <h4
                  className={cn(
                    "font-mono text-[10px] font-semibold tracking-[0.15em] uppercase",
                    isLime ? "text-accent" : "text-accent-secondary",
                  )}
                >
                  {group.title}
                </h4>
              </div>

              <dl className="grid grid-cols-2 gap-x-3 gap-y-2 font-mono">
                {group.metrics.map((metric) => (
                  <div key={metric.label}>
                    <dt className="text-[9.5px] tracking-[0.12em] text-muted uppercase">
                      {metric.label}
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold tabular-nums text-foreground">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          );
        })}
      </div>

      {disclaimer && (
        <p className="border-t border-border bg-background/70 px-3.5 py-2 font-mono text-[10px] leading-relaxed text-muted">
          {disclaimer}
        </p>
      )}
    </div>
  );
}

