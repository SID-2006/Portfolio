import { FadeIn } from "@/components/motion";
import { Container, TechnicalLabel } from "@/components/ui";
import { cn } from "@/lib/cn";

interface ProfileField {
  label: string;
  value: string;
  tone?: "default" | "lime" | "violet";
}

interface JourneyStage {
  stage: string;
  tag: string;
  title: string;
  summary: string;
  accent: "lime" | "violet";
}

const PROFILE_FIELDS: readonly ProfileField[] = [
  { label: "NAME", value: "Siddhant Wadher" },
  { label: "UNIVERSITY", value: "Ramdeobaba University" },
  { label: "DEGREE", value: "B.Tech Computer Science and Engineering" },
  {
    label: "SPECIALIZATION",
    value: "Artificial Intelligence & Data Science",
    tone: "violet",
  },
  { label: "GRADUATION", value: "2028", tone: "lime" },
  {
    label: "PRIMARY FOCUS",
    value: "AI/ML, Data Science & Analytics",
    tone: "lime",
  },
  {
    label: "CORE AREAS",
    value: "Deep Learning & Computer Vision",
    tone: "violet",
  },
  {
    label: "SUPPORTING SKILLS",
    value: "Software & Full-Stack Development",
  },
] as const;

const ENGINEERING_STAGES: readonly JourneyStage[] = [
  {
    stage: "STAGE 01",
    tag: "AI & ML",
    title: "Artificial Intelligence & Machine Learning",
    summary:
      "Exploring intelligent systems, experimenting with ML models, and building core Python workflows.",
    accent: "lime",
  },
  {
    stage: "STAGE 02",
    tag: "DATA & ANALYTICS",
    title: "Data Science & Analytics",
    summary:
      "Studying data analysis, statistical patterns, and data-driven problem solving at Ramdeobaba University.",
    accent: "violet",
  },
  {
    stage: "STAGE 03",
    tag: "DEEP LEARNING & CV",
    title: "Deep Learning & Computer Vision",
    summary:
      "Experimenting with neural networks and computer vision tasks to solve practical visual recognition problems.",
    accent: "lime",
  },
  {
    stage: "STAGE 04",
    tag: "APPLICATION",
    title: "Software & Full-Stack Development",
    summary:
      "Using Java, React, and Next.js as supporting skills to turn AI/ML experiments into working applications.",
    accent: "violet",
  },
] as const;

/**
 * Chapter 01 / THE ORIGIN section presenting Siddhant Wadher's AI/ML & Data Science
 * learning focus, academic dossier, and supporting software development path.
 */
export function OriginSection() {
  return (
    <section
      id="origin"
      aria-labelledby="origin-heading"
      className="relative overflow-x-clip border-b border-border py-10 sm:py-12 lg:py-14"
    >
      <Container>
        {/* Chapter header strip */}
        <FadeIn inView delay={0.04} yOffset={8}>
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3 sm:mb-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <TechnicalLabel variant="lime">01 / THE ORIGIN</TechnicalLabel>
              <span className="text-border" aria-hidden="true">
                |
              </span>
              <TechnicalLabel>FILE: 01_ORIGIN.LOG</TechnicalLabel>
            </div>

            <TechnicalLabel variant="bordered">
              RECORD // RBU-CSE-AIDS
            </TechnicalLabel>
          </div>
        </FadeIn>

        {/* Asymmetric editorial grid */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: editorial introduction + compact progression timeline */}
          <div className="space-y-7 lg:col-span-7">
            <div>
              <FadeIn inView delay={0.08} yOffset={12}>
                <h2
                  id="origin-heading"
                  className="max-w-2xl text-2xl font-semibold leading-[1.14] tracking-[-0.03em] text-foreground sm:text-3xl lg:text-[2.1rem]"
                >
                  Exploring{" "}
                  <span className="text-accent">Intelligence</span>. Building
                  with <span className="text-accent-secondary">Data</span>.
                </h2>
              </FadeIn>

              <FadeIn inView delay={0.14} yOffset={12} className="mt-4">
                <div className="max-w-2xl space-y-3 border-l-2 border-border pl-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                  <p>
                    I&apos;m Siddhant Wadher, a Computer Science undergraduate
                    specializing in Artificial Intelligence and Data Science at
                    Ramdeobaba University.
                  </p>
                  <p>
                    My primary interests lie in Artificial Intelligence, Machine
                    Learning and Data Science. I enjoy exploring intelligent
                    systems, experimenting with machine learning models,
                    understanding data and applying AI techniques to real-world
                    problems.
                  </p>
                  <p className="text-foreground/90">
                    I also work with software development and full-stack
                    technologies to transform these experiments into practical,
                    functional applications.
                  </p>
                </div>
              </FadeIn>
            </div>

            {/* Compact learning & engineering progression timeline */}
            <FadeIn inView delay={0.2} yOffset={12}>
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-border pb-2">
                  <TechnicalLabel variant="lime">
                    PROGRESSION_LOG // LEARNING &amp; EXPLORATION
                  </TechnicalLabel>
                  <TechnicalLabel>04 STAGES</TechnicalLabel>
                </div>

                <ol
                  aria-label="Learning and technical progression stages"
                  className="relative ml-1.5 space-y-3 border-l border-border pl-5"
                >
                  {ENGINEERING_STAGES.map((item) => {
                    const isLime = item.accent === "lime";
                    return (
                      <li key={item.stage} className="relative">
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute top-1.5 -left-[25px] h-2 w-2 border bg-background",
                            isLime
                              ? "border-accent bg-accent"
                              : "border-accent-secondary bg-accent-secondary",
                          )}
                        />
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                          <span
                            className={cn(
                              "font-mono text-[10px] font-semibold tracking-[0.14em] uppercase",
                              isLime ? "text-accent" : "text-accent-secondary",
                            )}
                          >
                            {item.stage}
                          </span>
                          <span className="font-mono text-[10px] tracking-[0.14em] text-muted/80 uppercase">
                            {`// ${item.tag}`}
                          </span>
                          <h3 className="text-xs font-semibold tracking-tight text-foreground sm:text-[13px]">
                            {item.title}
                          </h3>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-muted sm:text-[13px]">
                          {item.summary}
                        </p>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </FadeIn>
          </div>

          {/* Right column: compact technical profile specification panel */}
          <FadeIn inView delay={0.16} yOffset={14} className="lg:col-span-5">
            <aside
              aria-label="Academic and technical profile dossier"
              className="relative mx-auto w-full max-w-[440px] border border-border bg-surface lg:mr-0 lg:ml-auto"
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

              {/* Panel header */}
              <div className="flex items-center justify-between border-b border-border px-3.5 py-2.5">
                <TechnicalLabel variant="lime">
                  PROFILE // SW-01-DAT
                </TechnicalLabel>
                <TechnicalLabel>UNDERGRADUATE</TechnicalLabel>
              </div>

              {/* Specification ledger */}
              <dl className="divide-y divide-border font-mono">
                {PROFILE_FIELDS.map((field) => (
                  <div
                    key={field.label}
                    className="grid grid-cols-1 gap-0.5 px-3.5 py-2 sm:grid-cols-12 sm:items-baseline sm:gap-3"
                  >
                    <dt className="text-[9.5px] tracking-[0.14em] text-muted uppercase sm:col-span-5">
                      {field.label}
                    </dt>
                    <dd
                      className={cn(
                        "text-[11px] font-medium sm:col-span-7 sm:text-[11.5px]",
                        field.tone === "lime" && "text-accent",
                        field.tone === "violet" && "text-accent-secondary",
                        (!field.tone || field.tone === "default") &&
                          "text-foreground",
                      )}
                    >
                      {field.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Panel footer strip */}
              <div className="flex items-center justify-between border-t border-border bg-background/60 px-3.5 py-2 font-mono text-[9.5px] tracking-[0.14em] text-muted uppercase">
                <span>APPROACH: EXPLORE → BUILD</span>
                <span className="text-accent">ACTIVE</span>
              </div>
            </aside>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
