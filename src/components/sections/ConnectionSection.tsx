"use client";

import { useEffect, useRef, useState } from "react";
import { FadeIn } from "@/components/motion";
import {
  ArrowUpRightIcon,
  Button,
  CheckIcon,
  Container,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  TechnicalLabel,
} from "@/components/ui";
import {
  CLOSING_STATEMENT,
  CONNECTION_METADATA,
  CONTACT_CONFIG,
  OPPORTUNITIES_CONFIG,
  PROFESSIONAL_NETWORKS,
} from "@/lib/connection";

/**
 * Chapter 06 / THE CONNECTION section serving as the closing contact,
 * professional network, availability, and final signature page of the archive.
 */
export function ConnectionSection() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    let didCopy = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT_CONFIG.email);
        didCopy = true;
      }
    } catch {
      didCopy = false;
    }

    if (!didCopy) {
      const textarea = document.createElement("textarea");
      textarea.value = CONTACT_CONFIG.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      didCopy = document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    if (didCopy) {
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2400);
    }
  };

  return (
    <section
      id="connection"
      aria-labelledby="connection-heading"
      className="relative overflow-x-clip border-b border-border py-10 sm:py-12 lg:py-14"
    >
      <Container>
        {/* Chapter header strip */}
        <FadeIn inView delay={0.04} yOffset={8}>
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3 sm:mb-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <TechnicalLabel variant="lime">06 / THE CONNECTION</TechnicalLabel>
              <span className="text-border" aria-hidden="true">
                |
              </span>
              <TechnicalLabel>FILE: 06_LINK.NET</TechnicalLabel>
            </div>

            <TechnicalLabel variant="bordered">
              TERMINAL // FINAL CHAPTER
            </TechnicalLabel>
          </div>
        </FadeIn>

        {/* Chapter introduction + metadata strip */}
        <div className="mb-10 grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-3 lg:col-span-7">
            <FadeIn inView delay={0.08} yOffset={12}>
              <h2
                id="connection-heading"
                className="text-2xl font-semibold leading-[1.14] tracking-[-0.03em] text-foreground sm:text-3xl lg:text-[2.1rem]"
              >
                Have an idea?{" "}
                <span className="text-accent">Let&apos;s connect</span>.
              </h2>
            </FadeIn>

            <FadeIn inView delay={0.12} yOffset={12}>
              <p className="max-w-2xl border-l-2 border-border pl-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                Interested in AI, Machine Learning, Data Science, or building
                something meaningful with technology? I&apos;m always open to
                connecting with people, exploring opportunities, and discussing
                ideas.
              </p>
            </FadeIn>
          </div>

          <FadeIn inView delay={0.16} yOffset={12} className="lg:col-span-5">
            <dl className="grid grid-cols-1 divide-y divide-border border border-border bg-surface font-mono sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {CONNECTION_METADATA.map((item) => (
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
          {/* SECTION A — GET IN TOUCH */}
          <FadeIn inView delay={0.08} yOffset={12}>
            <div aria-labelledby="section-a-contact" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2">
                <h3
                  id="section-a-contact"
                  className="font-mono text-xs font-semibold tracking-[0.16em] text-foreground uppercase"
                >
                  {`SECTION A // GET IN TOUCH`}
                </h3>
                <TechnicalLabel variant="lime">DIRECT_MAIL</TechnicalLabel>
              </div>

              <div className="relative border border-border bg-surface p-5 sm:p-7">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-1 -left-1 h-2.5 w-2.5 border-t border-l border-accent"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-1 -bottom-1 h-2.5 w-2.5 border-r border-b border-accent"
                />

                <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
                  <div className="space-y-3 lg:col-span-7">
                    <div className="inline-flex items-center gap-2 font-mono text-[10.5px] tracking-[0.15em] text-accent uppercase">
                      <MailIcon className="h-3.5 w-3.5" />
                      <span>PROFESSIONAL EMAIL</span>
                    </div>

                    <div>
                      <a
                        href={CONTACT_CONFIG.mailtoHref}
                        data-cursor="link"
                        className="inline-block break-all font-mono text-lg font-semibold tracking-tight text-foreground transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-2xl"
                      >
                        {CONTACT_CONFIG.email}
                      </a>
                    </div>

                    <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-[15px]">
                      {CONTACT_CONFIG.contactMessage}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col xl:flex-row xl:justify-end">
                    <Button
                      href={CONTACT_CONFIG.mailtoHref}
                      variant="primary"
                      size="md"
                      fullWidth
                      aria-label="Send an email to Siddhant Wadher"
                    >
                      <MailIcon className="h-4 w-4" />
                      <span>SEND AN EMAIL</span>
                    </Button>

                    <Button
                      type="button"
                      variant="secondary"
                      size="md"
                      fullWidth
                      onClick={handleCopyEmail}
                      aria-label={
                        copied
                          ? "Email address copied to clipboard"
                          : "Copy email address to clipboard"
                      }
                    >
                      {copied ? (
                        <CheckIcon className="h-4 w-4 text-accent" />
                      ) : (
                        <CopyIcon className="h-4 w-4" />
                      )}
                      <span>{copied ? "COPIED" : "COPY EMAIL"}</span>
                    </Button>
                  </div>
                </div>

                <div
                  role="status"
                  aria-live="polite"
                  className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 font-mono text-[10.5px] tracking-[0.12em] uppercase"
                >
                  <span className="text-muted">
                    SUBJECT: {CONTACT_CONFIG.emailSubject}
                  </span>
                  <span className={copied ? "text-accent" : "text-muted/75"}>
                    {copied
                      ? "EMAIL ADDRESS COPIED TO CLIPBOARD"
                      : "DIRECT MAILTO CHANNEL ACTIVE"}
                  </span>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* SECTION B — PROFESSIONAL NETWORKS */}
          <FadeIn inView delay={0.1} yOffset={12}>
            <div aria-labelledby="section-b-networks" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2">
                <h3
                  id="section-b-networks"
                  className="font-mono text-xs font-semibold tracking-[0.16em] text-foreground uppercase"
                >
                  {`SECTION B // PROFESSIONAL NETWORKS`}
                </h3>
                <TechnicalLabel>02 CHANNELS</TechnicalLabel>
              </div>

              <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2">
                {PROFESSIONAL_NETWORKS.map((network) => {
                  const Icon =
                    network.platform === "github" ? GitHubIcon : LinkedInIcon;

                  return (
                    <a
                      key={network.platform}
                      href={network.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="project"
                      aria-label={`${network.name} — ${network.label}`}
                      className="group flex flex-col justify-between bg-surface/75 p-5 transition-colors hover:bg-surface sm:p-6 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between border-b border-border pb-3">
                          <div className="flex items-center gap-2.5">
                            <Icon className="h-4 w-4 text-accent" />
                            <span className="font-mono text-xs font-semibold tracking-[0.14em] text-foreground uppercase">
                              {network.name}
                            </span>
                          </div>
                          <span className="font-mono text-[9.5px] tracking-[0.14em] text-muted uppercase">
                            {network.fileCode}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <h4 className="font-mono text-sm font-semibold tracking-[0.1em] text-accent transition-colors group-hover:text-foreground">
                            {network.label}
                          </h4>
                          <ArrowUpRightIcon className="h-4 w-4 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                        </div>

                        <p className="text-xs leading-relaxed text-muted sm:text-sm">
                          {network.description}
                        </p>
                      </div>

                      <p className="mt-4 truncate border-t border-border/60 pt-2.5 font-mono text-[10.5px] text-muted/85 transition-colors group-hover:text-foreground">
                        {network.url.replace("https://", "")}
                      </p>
                    </a>
                  );
                })}
              </div>
            </div>
          </FadeIn>

          {/* SECTION C — OPEN TO OPPORTUNITIES */}
          <FadeIn inView delay={0.12} yOffset={12}>
            <div
              aria-labelledby="section-c-opportunities"
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2">
                <h3
                  id="section-c-opportunities"
                  className="font-mono text-xs font-semibold tracking-[0.16em] text-foreground uppercase"
                >
                  {`SECTION C // OPEN TO OPPORTUNITIES`}
                </h3>
                <TechnicalLabel variant="violet">
                  {OPPORTUNITIES_CONFIG.recordCode}
                </TechnicalLabel>
              </div>

              <div className="grid grid-cols-1 items-start gap-6 border border-border bg-surface/50 p-5 sm:p-6 lg:grid-cols-12 lg:items-center lg:gap-8">
                <div className="space-y-2.5 lg:col-span-7">
                  <h4 className="font-mono text-xs font-semibold tracking-[0.16em] text-accent uppercase sm:text-sm">
                    {OPPORTUNITIES_CONFIG.heading}
                  </h4>
                  <p className="text-sm leading-relaxed text-muted sm:text-[15px]">
                    {OPPORTUNITIES_CONFIG.description}
                  </p>
                </div>

                <ul
                  aria-label="Areas of opportunity interest"
                  className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end"
                >
                  {OPPORTUNITIES_CONFIG.interests.map((interest, idx) => (
                    <li
                      key={interest}
                      className={
                        idx < 2
                          ? "rounded-[2px] border border-accent/45 bg-background px-3 py-1 font-mono text-[11px] font-medium text-accent"
                          : "rounded-[2px] border border-border bg-background px-3 py-1 font-mono text-[11px] text-foreground/90"
                      }
                    >
                      {interest}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>

          {/* FINAL CLOSING STATEMENT */}
          <FadeIn inView delay={0.14} yOffset={14}>
            <div className="relative border border-border bg-background/80 px-5 py-8 text-left sm:px-8 sm:py-10">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-1 -left-1 h-2.5 w-2.5 border-t border-l border-accent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-1 -right-1 h-2.5 w-2.5 border-t border-r border-accent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 -left-1 h-2.5 w-2.5 border-b border-l border-accent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-1 -bottom-1 h-2.5 w-2.5 border-r border-b border-accent"
              />

              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div className="max-w-2xl space-y-2.5">
                  <TechnicalLabel variant="lime">
                    ARCHIVE_CLOSING // END_OF_FILE
                  </TechnicalLabel>
                  <p className="text-xl font-semibold leading-snug tracking-[-0.025em] text-foreground sm:text-2xl">
                    &ldquo;{CLOSING_STATEMENT.mainText}&rdquo;
                  </p>
                  <p className="text-sm text-muted">
                    {CLOSING_STATEMENT.supportingLine}
                  </p>
                </div>

                <div className="shrink-0 border-t border-border pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-6">
                  <p className="font-mono text-xs font-semibold tracking-[0.16em] text-foreground uppercase">
                    {CLOSING_STATEMENT.signatureName}
                  </p>
                  <p className="mt-1 font-mono text-[10.5px] tracking-[0.14em] text-accent-secondary uppercase">
                    {CLOSING_STATEMENT.signatureRole}
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}

