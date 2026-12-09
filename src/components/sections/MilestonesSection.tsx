import { FadeIn } from "@/components/motion";
import { Container, TechnicalLabel } from "@/components/ui";
import { cn } from "@/lib/cn";
import {
  ACADEMIC_FOCUS_DOMAINS,
  ACADEMIC_PERFORMANCE,
  ACADEMIC_PROGRESSION,
  EDUCATION_RECORD,
  MILESTONES_METADATA,
} from "@/lib/milestones";

/**
 * Chapter 05 / THE MILESTONES section presenting Siddhant Wadher's
 * B.Tech education, academic performance, focus domains, and yearly progression.
 */
export function MilestonesSection() {
  const primaryDomains = ACADEMIC_FOCUS_DOMAINS.filter(
    (domain) => domain.emphasis === "primary",
  );
  const foundationDomains = ACADEMIC_FOCUS_DOMAINS.filter(
    (domain) => domain.emphasis === "foundation",
  );

  return (
    <section
      id="milestones"
      aria-labelledby="milestones-heading"
      className="relative overflow-x-clip border-b border-border py-10 sm:py-12 lg:py-14"
    >
      <Container>
        {/* 1. Chapter header strip */}
        <FadeIn inView delay={0.04} yOffset={8}>
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3 sm:mb-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <TechnicalLabel variant="lime">05 / THE MILESTONES</TechnicalLabel>
              <span className="text-border" aria-hidden="true">
                |
              </span>
              <TechnicalLabel>FILE: 05_RECORD.DAT</TechnicalLabel>
            </div>

            <TechnicalLabel variant="bordered">
              ACADEMIC // RBU 2024—2028
            </TechnicalLabel>
          </div>
        </FadeIn>

        {/* Chapter introduction + metadata strip */}
        <div className="mb-10 grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-3 lg:col-span-7">
            <FadeIn inView delay={0.08} yOffset={12}>
              <h2
                id="milestones-heading"
                className="text-2xl font-semibold leading-[1.14] tracking-[-0.03em] text-foreground sm:text-3xl lg:text-[2.1rem]"
              >
                Learning. Evolving.{" "}
                <span className="text-accent">Engineering ahead</span>.
              </h2>
            </FadeIn>

            <FadeIn inView delay={0.12} yOffset={12}>
              <p className="max-w-2xl border-l-2 border-border pl-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                An overview of my academic journey in Computer Science, with a
                focus on Artificial Intelligence and Data Science. From
                foundational computing concepts to exploring intelligent
                systems, my academic experience continues to shape how I
                approach technology, research, and problem-solving.
              </p>
            </FadeIn>
          </div>

          <FadeIn inView delay={0.16} yOffset={12} className="lg:col-span-5">
            <dl className="grid grid-cols-1 divide-y divide-border border border-border bg-surface font-mono sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {MILESTONES_METADATA.map((item) => (
                <div key={item.label} className="p-3">
                  <dt className="text-[9px] tracking-[0.14em] text-muted uppercase">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-[10.5px] font-semibold leading-snug text-foreground">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        </div>

        <div className="space-y-10">
          {/* 2. SECTION A — EDUCATIONAL BACKGROUND */}
          <FadeIn inView delay={0.08} yOffset={12}>
            <div aria-labelledby="section-a-education" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2">
                <h3
                  id="section-a-education"
                  className="font-mono text-xs font-semibold tracking-[0.16em] text-foreground uppercase"
                >
                  {`SECTION A // EDUCATIONAL BACKGROUND`}
                </h3>
                <TechnicalLabel variant="lime">
                  {EDUCATION_RECORD.recordCode}
                </TechnicalLabel>
              </div>

              <article className="relative border border-border bg-surface transition-colors hover:border-accent/40">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-1 -left-1 h-2.5 w-2.5 border-t border-l border-accent"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-1 -bottom-1 h-2.5 w-2.5 border-r border-b border-accent"
                />

                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-background/50 px-4 py-2.5 sm:px-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <TechnicalLabel variant="lime">
                      RECORD 01 — RAMDEOBABA UNIVERSITY
                    </TechnicalLabel>
                    <span className="text-border" aria-hidden="true">
                      |
                    </span>
                    <TechnicalLabel>{EDUCATION_RECORD.duration}</TechnicalLabel>
                  </div>
                  <span className="border border-accent/50 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-accent uppercase">
                    {EDUCATION_RECORD.academicYear} · {EDUCATION_RECORD.status}
                  </span>
                </div>

                <div className="p-5 sm:p-6">
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
                    <div className="space-y-1.5 lg:col-span-5">
                      <h4 className="text-xl font-semibold tracking-[-0.025em] text-foreground sm:text-2xl">
                        {EDUCATION_RECORD.institution}
                      </h4>
                      <p className="font-mono text-xs font-medium tracking-[0.12em] text-foreground/90 uppercase">
                        {EDUCATION_RECORD.degree} — {EDUCATION_RECORD.branch}
                      </p>
                      <p className="font-mono text-xs font-medium tracking-[0.12em] text-accent-secondary uppercase">
                        Specialization: {EDUCATION_RECORD.specialization}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-muted sm:text-[15px] lg:col-span-7">
                      {EDUCATION_RECORD.description}
                    </p>
                  </div>

                  {/* Structured academic metadata */}
                  <dl className="mt-6 grid grid-cols-2 divide-x divide-y divide-border border border-border bg-background/60 font-mono sm:grid-cols-3 lg:grid-cols-5 lg:divide-y-0">
                    {EDUCATION_RECORD.metadata.map((item) => (
                      <div key={item.label} className="p-3">
                        <dt className="text-[9.5px] tracking-[0.14em] text-muted uppercase">
                          {item.label}
                        </dt>
                        <dd
                          className={cn(
                            "mt-1 text-xs font-semibold",
                            item.label === "STATUS"
                              ? "text-accent"
                              : item.label === "SPECIALIZATION"
                                ? "text-accent-secondary"
                                : "text-foreground",
                          )}
                        >
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            </div>
          </FadeIn>

          {/* 3. SECTION B — ACADEMIC PERFORMANCE */}
          <FadeIn inView delay={0.1} yOffset={12}>
            <div aria-labelledby="section-b-performance" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2">
                <h3
                  id="section-b-performance"
                  className="font-mono text-xs font-semibold tracking-[0.16em] text-foreground uppercase"
                >
                  {`SECTION B // ACADEMIC PERFORMANCE`}
                </h3>
                <TechnicalLabel>{ACADEMIC_PERFORMANCE.recordCode}</TechnicalLabel>
              </div>

              <article className="grid grid-cols-1 items-center divide-y divide-border border border-border bg-surface sm:grid-cols-12 sm:divide-x sm:divide-y-0">
                <div className="flex flex-col justify-center p-5 sm:col-span-4 sm:p-6">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                    {ACADEMIC_PERFORMANCE.label}
                  </span>
                  <p className="mt-1.5 font-mono text-4xl font-bold tracking-tight tabular-nums text-accent sm:text-5xl">
                    {ACADEMIC_PERFORMANCE.cgpa}
                  </p>
                </div>

                <div className="space-y-2 p-5 sm:col-span-8 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                      {ACADEMIC_PERFORMANCE.context}
                    </h4>
                    <TechnicalLabel variant="violet">
                      {EDUCATION_RECORD.academicYear} · {EDUCATION_RECORD.branch}
                    </TechnicalLabel>
                  </div>
                  <p className="text-sm leading-relaxed text-muted">
                    Cumulative academic standing across completed semesters at{" "}
                    {EDUCATION_RECORD.institution}.
                  </p>
                </div>
              </article>
            </div>
          </FadeIn>

          {/* 4. SECTION C — ACADEMIC FOCUS */}
          <FadeIn inView delay={0.1} yOffset={14}>
            <div aria-labelledby="section-c-focus" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2">
                <h3
                  id="section-c-focus"
                  className="font-mono text-xs font-semibold tracking-[0.16em] text-foreground uppercase"
                >
                  {`SECTION C // ACADEMIC FOCUS`}
                </h3>
                <TechnicalLabel>03 DOMAINS</TechnicalLabel>
              </div>

              <div className="border border-border bg-border">
                {/* Primary emphasis row: AI/ML & Data Science */}
                <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-2">
                  {primaryDomains.map((domain) => {
                    const isLime = domain.accent === "lime";
                    return (
                      <article
                        key={domain.number}
                        className="flex flex-col justify-between bg-surface p-5 transition-colors hover:bg-surface-elevated/50 sm:p-6"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2 border-b border-border pb-2.5">
                            <span
                              className={cn(
                                "font-mono text-xs font-semibold tracking-[0.14em]",
                                isLime
                                  ? "text-accent"
                                  : "text-accent-secondary",
                              )}
                            >
                              {domain.number}. PRIMARY EXPLORATION
                            </span>
                            <span className="font-mono text-[9.5px] tracking-[0.14em] text-muted uppercase">
                              {domain.fileCode}
                            </span>
                          </div>

                          <h4 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                            {domain.title}
                          </h4>

                          <p className="text-xs leading-relaxed text-muted sm:text-sm">
                            {domain.description}
                          </p>
                        </div>

                        <ul
                          aria-label={`${domain.title} topics`}
                          className="mt-4 flex flex-wrap gap-1.5 border-t border-border/70 pt-3.5"
                        >
                          {domain.topics.map((topic) => (
                            <li
                              key={topic}
                              className={cn(
                                "rounded-[2px] border px-2.5 py-1 font-mono text-[10.5px]",
                                isLime
                                  ? "border-accent/40 bg-background/80 text-foreground"
                                  : "border-accent-secondary/40 bg-background/80 text-foreground",
                              )}
                            >
                              {topic}
                            </li>
                          ))}
                        </ul>
                      </article>
                    );
                  })}
                </div>

                {/* Foundational row: Computer Science Fundamentals */}
                {foundationDomains.map((domain) => (
                  <article
                    key={domain.number}
                    className="mt-px grid grid-cols-1 items-start gap-5 bg-background p-5 transition-colors hover:bg-surface/40 sm:p-6 lg:grid-cols-12 lg:items-center lg:gap-8"
                  >
                    <div className="space-y-2 lg:col-span-6">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs font-semibold tracking-[0.14em] text-muted">
                          {domain.number}. FOUNDATIONAL CORE
                        </span>
                        <span className="text-border" aria-hidden="true">
                          |
                        </span>
                        <span className="font-mono text-[9.5px] tracking-[0.14em] text-muted/80 uppercase">
                          {domain.fileCode}
                        </span>
                      </div>

                      <h4 className="text-base font-semibold tracking-tight text-foreground">
                        {domain.title}
                      </h4>

                      <p className="text-xs leading-relaxed text-muted sm:text-[13px]">
                        {domain.description}
                      </p>
                    </div>

                    <ul
                      aria-label={`${domain.title} topics`}
                      className="flex flex-wrap gap-1.5 lg:col-span-6 lg:justify-end"
                    >
                      {domain.topics.map((topic) => (
                        <li
                          key={topic}
                          className="rounded-[2px] border border-border bg-surface px-2.5 py-1 font-mono text-[10.5px] text-muted"
                        >
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* 5. SECTION D — ACADEMIC PROGRESSION */}
          <FadeIn inView delay={0.12} yOffset={14}>
            <div aria-labelledby="section-d-progression" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2">
                <h3
                  id="section-d-progression"
                  className="font-mono text-xs font-semibold tracking-[0.16em] text-foreground uppercase"
                >
                  {`SECTION D // ACADEMIC PROGRESSION`}
                </h3>
                <TechnicalLabel>2024 — 2026</TechnicalLabel>
              </div>

              <ol
                aria-label="Academic progression timeline from 2024 to 2026"
                className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-3"
              >
                {ACADEMIC_PROGRESSION.map((step, index) => {
                  const isLime = step.accent === "lime";
                  return (
                    <li
                      key={step.year}
                      className="flex flex-col justify-between bg-surface/70 p-5 transition-colors hover:bg-surface sm:p-6"
                    >
                      <div>
                        <div className="flex items-center justify-between border-b border-border pb-3">
                          <span
                            className={cn(
                              "font-mono text-2xl font-bold tracking-tight tabular-nums",
                              isLime ? "text-accent" : "text-accent-secondary",
                            )}
                          >
                            {step.year}
                          </span>
                          <span className="font-mono text-[9.5px] tracking-[0.14em] text-muted uppercase">
                            {`YR_0${index + 1}`}
                          </span>
                        </div>

                        <h4 className="mt-3.5 font-mono text-xs font-semibold tracking-[0.14em] text-foreground uppercase">
                          {step.phase}
                        </h4>

                        <ul className="mt-3 space-y-2 text-xs leading-relaxed text-muted sm:text-[13px]">
                          {step.points.map((point) => (
                            <li key={point} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className={cn(
                                  "mt-1.5 h-1 w-1 shrink-0",
                                  isLime
                                    ? "bg-accent"
                                    : "bg-accent-secondary",
                                )}
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}

