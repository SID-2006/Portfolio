"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { FadeIn } from "@/components/motion";
import {
  ArrowRightIcon,
  Button,
  Container,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  TechnicalLabel,
} from "@/components/ui";
import { SITE_CONFIG } from "@/lib/site";
import type { SocialLink } from "@/types";
import { ArchiveSchematic } from "./ArchiveSchematic";

type ConfiguredSocialLink = SocialLink & { href: string };

/**
 * Compact editorial Chapter 00 / INTRODUCTION hero section tailored to fit
 * comfortably within desktop viewports while maintaining hierarchy and spacing.
 */
export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [exploreNotice, setExploreNotice] = useState(false);

  const activeSocialLinks = SITE_CONFIG.socialLinks.filter(
    (social): social is ConfiguredSocialLink => Boolean(social.href),
  );

  const handleExploreClick = () => {
    const target = document.getElementById("experiments");
    if (target) {
      setExploreNotice(false);
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    } else {
      setExploreNotice(true);
    }
  };

  return (
    <section
      id="introduction"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100svh-3.5rem)] flex-col overflow-x-clip border-b border-border py-5 sm:py-7 lg:min-h-[calc(100svh-3.25rem)] lg:py-6"
    >
      {/* Subtle blueprint grid backdrop */}
      <div
        aria-hidden="true"
        className="archive-grid pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_75%_65%_at_55%_45%,#000_30%,transparent_100%)]"
      />

      <Container className="relative z-10 flex flex-1 flex-col">
        {/* Compact chapter & availability header strip */}
        <FadeIn delay={0.04} yOffset={8}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3 sm:mb-7 lg:mb-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <TechnicalLabel variant="lime">
                00 / INTRODUCTION
              </TechnicalLabel>
              <span className="text-border" aria-hidden="true">
                |
              </span>
              <TechnicalLabel>{SITE_CONFIG.archiveCode}</TechnicalLabel>
            </div>

            <div className="inline-flex items-center gap-2 border border-border bg-surface px-2.5 py-1">
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                {!prefersReducedMotion && (
                  <motion.span
                    animate={{ scale: [1, 1.9, 1], opacity: [0.8, 0, 0.8] }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute inline-flex h-full w-full rounded-full bg-accent"
                  />
                )}
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              <span className="font-mono text-[10px] font-medium tracking-[0.15em] text-foreground uppercase">
                {SITE_CONFIG.availabilityLabel}
              </span>
            </div>
          </div>
        </FadeIn>

        {/* Balanced asymmetric editorial grid centered in remaining viewport space */}
        <div className="my-auto grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-8 lg:gap-10">
          {/* Left primary editorial column */}
          <div className="md:col-span-6 lg:col-span-7">
            <FadeIn delay={0.08} yOffset={10}>
              <TechnicalLabel variant="bordered">
                {SITE_CONFIG.eyebrowLabel}
              </TechnicalLabel>
            </FadeIn>

            <FadeIn delay={0.14} yOffset={14} className="mt-3.5">
              <h1
                id="hero-heading"
                className="text-[clamp(2.35rem,5.1vw,4.25rem)] font-bold leading-[0.92] tracking-[-0.04em] text-foreground"
              >
                <span className="block">{SITE_CONFIG.firstName}</span>
                <span className="block text-accent">{SITE_CONFIG.lastName}</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.2} yOffset={12} className="mt-4">
              <div className="space-y-0.5 font-mono text-xs font-semibold tracking-[0.17em] uppercase sm:text-[13px] lg:text-sm">
                <p className="text-foreground">{SITE_CONFIG.roleLines[0]}</p>
                <p className="text-accent-secondary">
                  {SITE_CONFIG.roleLines[1]}
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.26} yOffset={12} className="mt-4">
              <p className="max-w-lg border-l-2 border-accent/60 pl-4 text-sm leading-relaxed text-muted sm:text-[15px] lg:text-base">
                {SITE_CONFIG.heroIntroduction}
              </p>
            </FadeIn>

            {/* Primary action buttons */}
            <FadeIn delay={0.32} yOffset={10} className="mt-5">
              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                <Button
                  variant="primary"
                  size="md"
                  fullWidth
                  onClick={handleExploreClick}
                >
                  <span>Explore Projects</span>
                  <ArrowRightIcon />
                </Button>

                {SITE_CONFIG.resumeUrl && (
                  <Button
                    href={SITE_CONFIG.resumeUrl}
                    download="Siddhant-Wadher-Resume.pdf"
                    variant="secondary"
                    size="md"
                    fullWidth
                  >
                    <DownloadIcon />
                    <span>Download Resume</span>
                  </Button>
                )}
              </div>
            </FadeIn>

            {/* Compact social links row */}
            {activeSocialLinks.length > 0 && (
              <FadeIn delay={0.38} yOffset={10} className="mt-3">
                <div
                  aria-label="Social links"
                  className="flex flex-wrap items-center gap-2.5"
                >
                  {activeSocialLinks.map((social) => {
                    const Icon =
                      social.platform === "github" ? GitHubIcon : LinkedInIcon;

                    return (
                      <Button
                        key={social.platform}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="secondary"
                        size="sm"
                        aria-label={`${social.label} profile`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span>{social.label}</span>
                      </Button>
                    );
                  })}
                </div>
              </FadeIn>
            )}

            {exploreNotice && (
              <p
                role="status"
                aria-live="polite"
                className="mt-3 font-mono text-[11px] tracking-[0.12em] text-accent-secondary uppercase"
              >
                03 / EXPERIMENTS — Chapter scheduled for next build phase.
              </p>
            )}
          </div>

          {/* Right compact engineering schematic panel */}
          <FadeIn
            delay={0.18}
            yOffset={14}
            className="md:col-span-6 lg:col-span-5"
          >
            <ArchiveSchematic />
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
