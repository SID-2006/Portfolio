import Image from "next/image";
import { FadeIn } from "@/components/motion";
import {
  ArrowUpRightIcon,
  Button,
  Container,
  GitHubIcon,
  TechnicalLabel,
} from "@/components/ui";
import { ARCHIVE_PROJECTS, PROJECTS_METADATA } from "@/lib/projects";
import type { ProjectEntry } from "@/types";
import { DentalGallery } from "./DentalGallery";
import { MetricComparisonPanel, WorkflowPipeline } from "./ProjectVisuals";

function ProjectStackList({ stack }: { stack: readonly string[] }) {
  return (
    <ul aria-label="Technology stack" className="flex flex-wrap gap-1.5">
      {stack.map((tech) => (
        <li
          key={tech}
          className="rounded-[2px] border border-border bg-background/70 px-2 py-0.5 font-mono text-[10.5px] text-foreground/90"
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}

function ProjectCapabilities({
  items,
  compact = false,
}: {
  items: readonly string[];
  compact?: boolean;
}) {
  return (
    <ul
      className={
        compact
          ? "space-y-1.5 text-xs leading-relaxed text-muted"
          : "space-y-1.5 text-xs leading-relaxed text-muted sm:text-[13px]"
      }
    >
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <span
            aria-hidden="true"
            className="mt-1.5 h-1 w-1 shrink-0 bg-accent"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function FlagshipDentalProject({ project }: { project: ProjectEntry }) {
  return (
    <article
      aria-labelledby={`project-${project.id}`}
      className="relative border border-border bg-surface transition-colors hover:border-accent/40"
    >
      {/* Corner registration fiducials */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1 -left-1 h-2.5 w-2.5 border-t border-l border-accent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-1 -bottom-1 h-2.5 w-2.5 border-r border-b border-accent"
      />

      {/* Top flagship bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-background/50 px-5 py-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <TechnicalLabel variant="lime">
            {`PROJECT ${project.number} // FLAGSHIP SYSTEM`}
          </TechnicalLabel>
          <span className="text-border" aria-hidden="true">
            |
          </span>
          <TechnicalLabel>{project.fileCode}</TechnicalLabel>
        </div>

        <TechnicalLabel variant="violet">{project.category}</TechnicalLabel>
      </div>

      <div className="grid grid-cols-1 gap-8 p-5 sm:p-7 lg:grid-cols-12 lg:gap-9">
        {/* Left column: overview, capabilities, stack, repo CTA */}
        <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
          <div className="space-y-5">
            <div>
              <h3
                id={`project-${project.id}`}
                className="text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl"
              >
                {project.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                {project.description}
              </p>
            </div>

            <div className="space-y-2 border-t border-border pt-4">
              <TechnicalLabel>KEY_CAPABILITIES</TechnicalLabel>
              <ProjectCapabilities items={project.capabilities} />
            </div>

            <div className="space-y-2 border-t border-border pt-4">
              <TechnicalLabel>TECHNOLOGY_STACK</TechnicalLabel>
              <ProjectStackList stack={project.stack} />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.liveUrl && (
              <Button
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="md"
                aria-label={`Open live ${project.title} deployment`}
              >
                <span>Live Demo</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </Button>
            )}
            <Button
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant={project.liveUrl ? "secondary" : "primary"}
              size="md"
              aria-label={`View ${project.title} repository on GitHub`}
            >
              <GitHubIcon className="h-4 w-4" />
              <span>View Repository</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        {/* Right column: interactive radiographic gallery + separate model metrics */}
        <div className="space-y-4 lg:col-span-7">
          {project.images && <DentalGallery images={project.images} />}
          {project.metricGroups && (
            <MetricComparisonPanel
              groups={project.metricGroups}
              disclaimer={project.metricDisclaimer}
            />
          )}
        </div>
      </div>
    </article>
  );
}

function FeaturedScanProject({ project }: { project: ProjectEntry }) {
  const sampleImage = project.images?.[0];

  return (
    <article
      aria-labelledby={`project-${project.id}`}
      className="border border-border bg-surface/80 transition-colors hover:border-accent/35"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-background/40 px-5 py-2.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <TechnicalLabel variant="lime">
            {`PROJECT ${project.number} // FEATURED APPLICATION`}
          </TechnicalLabel>
          <span className="text-border" aria-hidden="true">
            |
          </span>
          <TechnicalLabel>{project.fileCode}</TechnicalLabel>
        </div>
        <TechnicalLabel variant="violet">{project.category}</TechnicalLabel>
      </div>

      <div className="grid grid-cols-1 items-start gap-7 p-5 sm:p-6 lg:grid-cols-12 lg:gap-8">
        <div className="space-y-4 lg:col-span-7">
          <div>
            <h3
              id={`project-${project.id}`}
              className="text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl"
            >
              {project.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-[15px]">
              {project.description}
            </p>
          </div>

          {project.workflowSteps && (
            <WorkflowPipeline
              title="DOCUMENT_TO_EXCEL_PIPELINE"
              steps={project.workflowSteps}
            />
          )}

          <div className="space-y-2 pt-1">
            <TechnicalLabel>KEY_CAPABILITIES</TechnicalLabel>
            <ProjectCapabilities items={project.capabilities} />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
            <ProjectStackList stack={project.stack} />
            <Button
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="sm"
              aria-label={`View ${project.title} repository on GitHub`}
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub Repo</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        {sampleImage && (
          <div className="border border-border bg-background lg:col-span-5">
            <div className="flex items-center justify-between border-b border-border px-3 py-2">
              <TechnicalLabel variant="lime">{sampleImage.label}</TechnicalLabel>
              <TechnicalLabel>INPUT_ARTIFACT</TechnicalLabel>
            </div>
            <div className="group relative aspect-[16/10] w-full overflow-hidden bg-surface">
              <Image
                src={sampleImage.src}
                alt={sampleImage.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 35vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>
            <p className="border-t border-border px-3 py-2 text-xs leading-relaxed text-muted">
              {sampleImage.caption}
            </p>
          </div>
        )}
      </div>
    </article>
  );
}

function ArchiveProjectRow({ project }: { project: ProjectEntry }) {
  const workflowTitle =
    project.id === "game-recommendation-system"
      ? "HYBRID_RECOMMENDATION_FLOW"
      : project.id === "ai-research-paper-summarizer"
        ? "DOCUMENT_INTELLIGENCE_FLOW"
        : "DISTRIBUTED_ANALYTICS_PIPELINE";

  return (
    <article
      aria-labelledby={`project-${project.id}`}
      className="flex flex-col justify-between bg-background p-5 transition-colors hover:bg-surface/40 sm:p-6"
    >
      <div className="space-y-4">
        {/* Metadata header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold tabular-nums text-accent">
              {project.number}
            </span>
            <span className="text-border" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
              {project.fileCode}
            </span>
          </div>
          <span className="font-mono text-[10px] tracking-[0.12em] text-accent-secondary uppercase">
            {project.category}
          </span>
        </div>

        {/* Title & summary */}
        <div>
          <h3
            id={`project-${project.id}`}
            className="text-lg font-semibold tracking-[-0.02em] text-foreground sm:text-xl"
          >
            {project.title}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
            {project.description}
          </p>
        </div>

        {/* Verified model comparison or pipeline visual */}
        {project.metricGroups && (
          <MetricComparisonPanel
            groups={project.metricGroups}
            disclaimer={project.metricDisclaimer}
          />
        )}

        {project.workflowSteps && (
          <WorkflowPipeline
            title={workflowTitle}
            steps={project.workflowSteps}
            accent={project.number === "05" ? "violet" : "lime"}
          />
        )}

        {/* Capabilities */}
        <div className="space-y-1.5 pt-1">
          <TechnicalLabel>KEY_FEATURES</TechnicalLabel>
          <ProjectCapabilities items={project.capabilities} compact />
        </div>
      </div>

      {/* Footer stack, live app & GitHub links */}
      <div className="mt-5 space-y-4 border-t border-border pt-4">
        <ProjectStackList stack={project.stack} />
        <div className="flex flex-wrap items-center gap-2.5">
          {project.liveUrl && (
            <Button
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="sm"
              aria-label={`Open live ${project.title} Streamlit deployment`}
            >
              <span>Live Demo</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </Button>
          )}
          <Button
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            size="sm"
            aria-label={`View ${project.title} repository on GitHub`}
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>View Repository</span>
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </article>
  );
}

/**
 * Chapter 03 / THE EXPERIMENTS section showcasing six engineered systems
 * in deliberate editorial hierarchy.
 */
export function ExperimentsSection() {
  const [flagshipProject, featuredProject, ...archiveProjects] =
    ARCHIVE_PROJECTS;

  return (
    <section
      id="experiments"
      aria-labelledby="experiments-heading"
      className="relative overflow-x-clip border-b border-border py-10 sm:py-12 lg:py-14"
    >
      <Container>
        {/* Chapter header strip */}
        <FadeIn inView delay={0.04} yOffset={8}>
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3 sm:mb-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <TechnicalLabel variant="lime">
                03 / THE EXPERIMENTS
              </TechnicalLabel>
              <span className="text-border" aria-hidden="true">
                |
              </span>
              <TechnicalLabel>FILE: 03_LABS.BIN</TechnicalLabel>
            </div>

            <TechnicalLabel variant="bordered">
              ARCHIVE // 06 SYSTEMS
            </TechnicalLabel>
          </div>
        </FadeIn>

        {/* Compact chapter introduction + metadata strip */}
        <div className="mb-9 grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-3 lg:col-span-7">
            <FadeIn inView delay={0.08} yOffset={12}>
              <h2
                id="experiments-heading"
                className="text-2xl font-semibold leading-[1.14] tracking-[-0.03em] text-foreground sm:text-3xl lg:text-[2.1rem]"
              >
                Systems built.{" "}
                <span className="text-accent">Problems explored</span>. Ideas
                engineered.
              </h2>
            </FadeIn>
            <FadeIn inView delay={0.12} yOffset={12}>
              <p className="max-w-2xl border-l-2 border-border pl-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                An overview of selected projects across Artificial Intelligence,
                Machine Learning, Computer Vision, Data Science, and software
                development. Each project represents an exploration of practical
                problems through experimentation, engineering, and applied
                technology.
              </p>
            </FadeIn>
          </div>

          <FadeIn inView delay={0.16} yOffset={12} className="lg:col-span-5">
            <dl className="grid grid-cols-3 divide-x divide-border border border-border bg-surface font-mono">
              {PROJECTS_METADATA.map((item) => (
                <div key={item.label} className="p-3">
                  <dt className="text-[9px] tracking-[0.14em] text-muted uppercase">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-[11px] font-semibold text-foreground sm:text-xs">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        </div>

        {/* Curated hierarchical project archive */}
        <div className="space-y-8">
          {/* Tier 1: Flagship Project 01 — Doctor Dental */}
          <FadeIn inView delay={0.1} yOffset={14}>
            <FlagshipDentalProject project={flagshipProject} />
          </FadeIn>

          {/* Tier 2: Featured Project 02 — Scan-to-Excel */}
          <FadeIn inView delay={0.12} yOffset={14}>
            <FeaturedScanProject project={featuredProject} />
          </FadeIn>

          {/* Tier 3: Projects 03–06 in refined 1px hairline archive grid */}
          <FadeIn inView delay={0.14} yOffset={14}>
            <div className="grid grid-cols-1 gap-px border border-border bg-border xl:grid-cols-2">
              {archiveProjects.map((project) => (
                <ArchiveProjectRow key={project.id} project={project} />
              ))}
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}

