"use client";

import Image from "next/image";
import { FadeIn } from "@/components/motion";
import {
  ArrowUpRightIcon,
  Button,
  Container,
  TechnicalLabel,
} from "@/components/ui";
import { cn } from "@/lib/cn";
import {
  CERTIFICATIONS,
  FIELD_LOG_METADATA,
  HACKATHON_RECORDS,
  LEADERSHIP_RECORDS,
  LINKEDIN_CREDENTIALS_URL,
  TECHNICAL_MILESTONE,
} from "@/lib/fieldLog";
import { CertificatePreview } from "./CertificatePreview";

function LeetCodeMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4 text-accent"
    >
      <path d="M14.5 4.5 7 12l7.5 7.5" />
      <path d="M11 12h8" />
    </svg>
  );
}

/**
 * Chapter 04 / THE FIELD LOG section documenting community leadership,
 * hackathon recognition, certifications, and problem-solving milestones.
 */
export function FieldLogSection() {
  const scrollToProject = (anchorId: string) => {
    const target = document.getElementById(anchorId);
    if (!target) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    target.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "center",
    });
  };

  return (
    <section
      id="field-log"
      aria-labelledby="field-log-heading"
      className="relative overflow-x-clip border-b border-border py-10 sm:py-12 lg:py-14"
    >
      <Container>
        {/* Chapter header strip */}
        <FadeIn inView delay={0.04} yOffset={8}>
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3 sm:mb-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <TechnicalLabel variant="lime">04 / THE FIELD LOG</TechnicalLabel>
              <span className="text-border" aria-hidden="true">
                |
              </span>
              <TechnicalLabel>FILE: 04_FIELD.MD</TechnicalLabel>
            </div>

            <TechnicalLabel variant="bordered">
              RECORD // ACTIVITY ARCHIVE
            </TechnicalLabel>
          </div>
        </FadeIn>

        {/* Chapter introduction + metadata strip */}
        <div className="mb-10 grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-3 lg:col-span-7">
            <FadeIn inView delay={0.08} yOffset={12}>
              <h2
                id="field-log-heading"
                className="text-2xl font-semibold leading-[1.14] tracking-[-0.03em] text-foreground sm:text-3xl lg:text-[2.1rem]"
              >
                Beyond the build.{" "}
                <span className="text-accent">Into the field</span>.
              </h2>
            </FadeIn>

            <FadeIn inView delay={0.12} yOffset={12}>
              <p className="max-w-2xl border-l-2 border-border pl-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                An overview of my involvement in technical communities,
                collaborative initiatives, competitive experiences, and
                continuous learning. These experiences reflect my contributions
                beyond development through teamwork, responsibility, and active
                participation.
              </p>
            </FadeIn>
          </div>

          <FadeIn inView delay={0.16} yOffset={12} className="lg:col-span-5">
            <dl className="grid grid-cols-1 divide-y divide-border border border-border bg-surface font-mono sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {FIELD_LOG_METADATA.map((item) => (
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
          {/* SECTION A — LEADERSHIP & COMMUNITIES */}
          <FadeIn inView delay={0.08} yOffset={12}>
            <div aria-labelledby="section-a-leadership" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2">
                <h3
                  id="section-a-leadership"
                  className="font-mono text-xs font-semibold tracking-[0.16em] text-foreground uppercase"
                >
                  {`SECTION A // LEADERSHIP & COMMUNITIES`}
                </h3>
                <TechnicalLabel>01 RECORD</TechnicalLabel>
              </div>

              {LEADERSHIP_RECORDS.map((record) => (
                <article
                  key={record.recordCode}
                  className="border border-border bg-surface/60 transition-colors hover:border-accent/40"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-background/40 px-4 py-2.5 sm:px-5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <TechnicalLabel variant="lime">
                        {record.recordCode}
                      </TechnicalLabel>
                      <span className="text-border" aria-hidden="true">
                        |
                      </span>
                      <TechnicalLabel>{record.duration}</TechnicalLabel>
                    </div>
                    <span className="border border-border bg-background px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] text-accent-secondary uppercase">
                      {record.status} · {record.durationLabel}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-6 p-4 sm:p-6 lg:grid-cols-12 lg:gap-8">
                    <div className="flex items-start gap-4 lg:col-span-4">
                      {record.logo && (
                        <div
                          className={cn(
                            "relative h-12 w-12 shrink-0 overflow-hidden rounded-[2px] border border-border p-1.5",
                            record.logo.lightBackdrop
                              ? "bg-white"
                              : "bg-surface-elevated",
                          )}
                        >
                          <Image
                            src={record.logo.src}
                            alt={record.logo.alt}
                            fill
                            unoptimized
                            sizes="48px"
                            className="object-contain p-1.5"
                          />
                        </div>
                      )}
                      <div className="space-y-1">
                        <h4 className="text-lg font-semibold tracking-[-0.02em] text-foreground sm:text-xl">
                          {record.organization}
                        </h4>
                        <p className="font-mono text-xs font-medium tracking-[0.12em] text-accent uppercase">
                          {record.role}
                        </p>
                        <p className="pt-0.5 font-mono text-[11px] text-muted">
                          {record.duration}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3 lg:col-span-8">
                      <p className="text-sm leading-relaxed text-muted sm:text-[15px]">
                        {record.description}
                      </p>

                      <ul
                        aria-label="Key community contributions"
                        className="grid grid-cols-1 gap-2 border-t border-border pt-3 sm:grid-cols-2"
                      >
                        {record.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2 text-xs text-foreground/90 sm:text-[13px]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1 w-1 shrink-0 bg-accent"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </FadeIn>

          {/* SECTION B — HACKATHONS & COMPETITIONS */}
          <FadeIn inView delay={0.1} yOffset={14}>
            <div aria-labelledby="section-b-hackathons" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2">
                <h3
                  id="section-b-hackathons"
                  className="font-mono text-xs font-semibold tracking-[0.16em] text-foreground uppercase"
                >
                  {`SECTION B // HACKATHONS & COMPETITIONS`}
                </h3>
                <TechnicalLabel variant="lime">
                  FLAGSHIP ACHIEVEMENT
                </TechnicalLabel>
              </div>

              {HACKATHON_RECORDS.map((hackathon) => (
                <article
                  key={hackathon.recordCode}
                  className="relative border border-border bg-surface transition-colors hover:border-accent/45"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-1 -left-1 h-2.5 w-2.5 border-t border-l border-accent"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-1 -bottom-1 h-2.5 w-2.5 border-r border-b border-accent"
                  />

                  {/* Top achievement bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-background/50 px-4 py-3 sm:px-5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <TechnicalLabel variant="lime">
                        {`${hackathon.recordCode} // FLAGSHIP RECOGNITION`}
                      </TechnicalLabel>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="border border-accent/60 bg-accent/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-accent uppercase">
                        {hackathon.achievement}
                      </span>
                      <span className="border border-border bg-background px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] text-foreground uppercase">
                        {hackathon.scale}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 items-start gap-7 p-5 sm:p-6 lg:grid-cols-12 lg:gap-8">
                    {/* Left column: competition narrative, highlights & Chapter 03 link */}
                    <div className="space-y-5 lg:col-span-7">
                      <div>
                        <h4 className="text-xl font-semibold tracking-[-0.025em] text-foreground sm:text-2xl">
                          {hackathon.competition}
                        </h4>

                        <dl className="mt-4 grid grid-cols-2 divide-x divide-border border border-border bg-background/60 font-mono sm:grid-cols-3">
                          <div className="p-3">
                            <dt className="text-[9.5px] tracking-[0.14em] text-muted uppercase">
                              STANDING
                            </dt>
                            <dd className="mt-1 text-sm font-semibold text-accent">
                              {hackathon.achievement}
                            </dd>
                          </div>
                          <div className="p-3">
                            <dt className="text-[9.5px] tracking-[0.14em] text-muted uppercase">
                              COMPETITION SCALE
                            </dt>
                            <dd className="mt-1 text-sm font-semibold text-foreground">
                              {hackathon.scale}
                            </dd>
                          </div>
                          <div className="col-span-2 border-t border-border p-3 sm:col-span-1 sm:border-t-0">
                            <dt className="text-[9.5px] tracking-[0.14em] text-muted uppercase">
                              PROJECT BUILT
                            </dt>
                            <dd className="mt-1 text-xs font-semibold text-accent-secondary">
                              {hackathon.projectDeveloped}
                            </dd>
                          </div>
                        </dl>

                        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                          {hackathon.description}
                        </p>
                      </div>

                      <div className="space-y-2 border-t border-border pt-4">
                        <TechnicalLabel>
                          PROJECT_HIGHLIGHTS // HACKATHON BUILD
                        </TechnicalLabel>
                        <ul className="space-y-1.5 text-xs leading-relaxed text-muted sm:text-[13px]">
                          {hackathon.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1 w-1 shrink-0 bg-accent"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Connection to Chapter 03 Flagship Project & LinkedIn verification */}
                      <div className="flex flex-wrap items-center justify-between gap-3 border border-border bg-background/70 p-3.5">
                        <div className="space-y-0.5">
                          <span className="block font-mono text-[10px] tracking-[0.14em] text-accent-secondary uppercase">
                            ARCHIVE CROSS-REFERENCE // CHAPTER 03
                          </span>
                          <p className="text-xs text-muted">
                            Built during this hackathon — inspect full imaging
                            results &amp; model evaluation in{" "}
                            <span className="font-medium text-foreground">
                              03 / THE EXPERIMENTS
                            </span>
                            .
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {hackathon.verificationUrl && (
                            <Button
                              href={hackathon.verificationUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              variant="primary"
                              size="sm"
                              aria-label="Verify Google Cloud Hack Sprint 2026 achievement on LinkedIn"
                            >
                              <span>Verify Achievement</span>
                              <ArrowUpRightIcon className="h-3.5 w-3.5" />
                            </Button>
                          )}

                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() =>
                              scrollToProject(hackathon.projectAnchorId)
                            }
                            aria-label="Navigate to Doctor Dental in Chapter 03"
                          >
                            <span>Inspect Doctor Dental</span>
                            <span aria-hidden="true">↑</span>
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Right column: official certificate preview */}
                    <div className="lg:col-span-5">
                      <CertificatePreview
                        certificate={hackathon.certificateImage}
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </FadeIn>

          {/* SECTION C — CERTIFICATIONS & LEARNING */}
          <FadeIn inView delay={0.1} yOffset={12}>
            <div
              aria-labelledby="section-c-certifications"
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-2">
                <div className="flex flex-wrap items-center gap-3">
                  <h3
                    id="section-c-certifications"
                    className="font-mono text-xs font-semibold tracking-[0.16em] text-foreground uppercase"
                  >
                    {`SECTION C // CERTIFICATIONS & LEARNING`}
                  </h3>
                  <TechnicalLabel>07 CREDENTIALS</TechnicalLabel>
                </div>

                <a
                  href={LINKEDIN_CREDENTIALS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-medium tracking-[0.14em] text-accent uppercase transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  <span>VIEW ALL CREDENTIALS ON LINKEDIN</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="divide-y divide-border border border-border bg-surface/40">
                {CERTIFICATIONS.map((cert) => (
                  <article
                    key={`${cert.number}-${cert.name}`}
                    className="grid grid-cols-1 gap-3 p-4 transition-colors hover:bg-surface sm:grid-cols-12 sm:items-center sm:gap-4 sm:px-5"
                  >
                    <div className="flex items-center gap-3 sm:col-span-6">
                      <span className="font-mono text-xs font-semibold tabular-nums text-accent">
                        {cert.number}
                      </span>
                      {cert.logo && (
                        <div
                          className={cn(
                            "relative h-10 w-10 shrink-0 overflow-hidden rounded-[2px] border border-border",
                            cert.logo.lightBackdrop
                              ? "bg-white"
                              : "bg-background",
                          )}
                        >
                          <Image
                            src={cert.logo.src}
                            alt={cert.logo.alt}
                            fill
                            unoptimized
                            sizes="40px"
                            className="object-contain p-1.5"
                          />
                        </div>
                      )}
                      <div className="min-w-0">
                        <h4 className="text-sm font-medium leading-snug text-foreground sm:text-[15px]">
                          {cert.name}
                        </h4>
                        <p className="mt-0.5 font-mono text-[10.5px] tracking-[0.14em] text-accent-secondary uppercase">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>

                    <div className="font-mono text-[11px] sm:col-span-3">
                      <span className="block text-[9.5px] tracking-[0.14em] text-muted uppercase">
                        ISSUED
                      </span>
                      <span className="text-foreground/90">
                        {cert.issuedDate ?? "Not publicly listed"}
                      </span>
                    </div>

                    <div className="min-w-0 font-mono text-[11px] sm:col-span-3">
                      <span className="block text-[9.5px] tracking-[0.14em] text-muted uppercase">
                        CREDENTIAL ID
                      </span>
                      {cert.credentialId ? (
                        <span className="block break-all text-foreground">
                          {cert.credentialId}
                        </span>
                      ) : (
                        <span className="text-muted">Not publicly listed</span>
                      )}
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1 text-[10px] tracking-[0.12em] text-accent uppercase hover:underline"
                        >
                          <span>View Credential</span>
                          <ArrowUpRightIcon className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* SECTION D — TECHNICAL MILESTONES */}
          <FadeIn inView delay={0.1} yOffset={12}>
            <div aria-labelledby="section-d-milestones" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2">
                <h3
                  id="section-d-milestones"
                  className="font-mono text-xs font-semibold tracking-[0.16em] text-foreground uppercase"
                >
                  {`SECTION D // TECHNICAL MILESTONES`}
                </h3>
                <TechnicalLabel>{TECHNICAL_MILESTONE.recordCode}</TechnicalLabel>
              </div>

              <article className="grid grid-cols-1 items-center divide-y divide-border border border-border bg-surface sm:grid-cols-12 sm:divide-x sm:divide-y-0">
                <div className="flex flex-col justify-center p-5 sm:col-span-4 sm:p-6">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                    VERIFIED MILESTONE
                  </span>
                  <p className="mt-1.5 font-mono text-4xl font-bold tracking-tight tabular-nums text-accent sm:text-5xl">
                    {TECHNICAL_MILESTONE.metric}
                  </p>
                  <p className="mt-1 font-mono text-[11px] font-semibold tracking-[0.16em] text-foreground uppercase">
                    {TECHNICAL_MILESTONE.label}
                  </p>
                </div>

                <div className="space-y-2.5 p-5 sm:col-span-8 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2">
                      <LeetCodeMark />
                      <h4 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                        {TECHNICAL_MILESTONE.platform}
                      </h4>
                    </div>
                    <TechnicalLabel variant="violet">
                      {TECHNICAL_MILESTONE.domain}
                    </TechnicalLabel>
                  </div>

                  <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-[15px]">
                    {TECHNICAL_MILESTONE.description}
                  </p>

                  {TECHNICAL_MILESTONE.profileUrl && (
                    <div className="pt-1">
                      <Button
                        href={TECHNICAL_MILESTONE.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="secondary"
                        size="sm"
                        aria-label="Open Siddhant Wadher LeetCode profile"
                      >
                        <span>View LeetCode Profile</span>
                        <ArrowUpRightIcon className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  )}
                </div>
              </article>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}

