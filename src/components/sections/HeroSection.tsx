"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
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
 * Editorial Chapter 00 / INTRODUCTION hero section for The Engineer's Archive.
 */
export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [exploreNotice, setExploreNotice] = useState(false);

  const activeSocialLinks = SITE_CONFIG.socialLinks.filter(
    (social): social is ConfiguredSocialLink => Boolean(social.href),
  );

  useEffect(() => {
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % SITE_CONFIG.roles.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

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
      className="relative flex min-h-[calc(100svh-3.5rem)] items-center overflow-hidden border-b border-border py-14 sm:py-20 lg:min-h-svh lg:py-24"
    >
      {/* Subtle blueprint grid backdrop */}
      <div
        aria-hidden="true"
        className="archive-grid pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_75%_65%_at_55%_45%,#000_30%,transparent_100%)]"
      />

      <Container className="relative z-10">
        {/* Top technical archive metadata row */}
        <FadeIn delay={0.04} yOffset={10}>
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4 sm:mb-14">
            <div className="flex flex-wrap items-center gap-3">
              <TechnicalLabel variant="lime">
                00 / INTRODUCTION
              </TechnicalLabel>
              <span className="text-border" aria-hidden="true">
                |
              </span>
              <TechnicalLabel>FILE: 00_INTRO.SYS</TechnicalLabel>
            </div>

            <div className="inline-flex items-center gap-2.5 border border-border bg-surface px-3 py-1.5">
              <span className="relative flex h-2 w-2" aria-hidden="true">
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
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="font-mono text-[10px] font-medium tracking-[0.16em] text-foreground uppercase sm:text-[11px]">
                {SITE_CONFIG.availabilityLabel}
              </span>
            </div>
          </div>
        </FadeIn>

        {/* Asymmetric editorial grid */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left primary editorial column */}
          <div className="lg:col-span-7">
            <FadeIn delay={0.1} yOffset={14}>
              <div className="flex flex-wrap items-center gap-3">
                <TechnicalLabel variant="bordered">
                  SUBJECT: {SITE_CONFIG.name}
                </TechnicalLabel>

                <div
                  aria-live="polite"
                  className="inline-flex h-7 items-center overflow-hidden border border-border bg-background px-2.5"
                >
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={SITE_CONFIG.roles[roleIndex]}
                      initial={{
                        opacity: 0,
                        y: prefersReducedMotion ? 0 : 8,
                      }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{
                        opacity: 0,
                        y: prefersReducedMotion ? 0 : -8,
                      }}
                      transition={{
                        duration: prefersReducedMotion ? 0.1 : 0.28,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="font-mono text-[11px] font-medium tracking-[0.16em] text-accent-secondary uppercase"
                    >
                      {SITE_CONFIG.roles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.18} yOffset={18} className="mt-6">
              <h1
                id="hero-heading"
                className="text-[clamp(2.75rem,6.6vw,5.5rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-foreground"
              >
                <span className="block">Engineer.</span>
                <span className="block text-accent">Builder.</span>
                <span className="block">Explorer.</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.26} yOffset={16} className="mt-7">
              <p className="max-w-xl border-l-2 border-accent/60 pl-5 text-base leading-relaxed text-muted sm:text-lg">
                {SITE_CONFIG.description}
              </p>
            </FadeIn>

            <FadeIn delay={0.34} yOffset={14} className="mt-9">
              <div className="flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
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
                      size="md"
                      fullWidth
                      aria-label={`${social.label} profile`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{social.label}</span>
                    </Button>
                  );
                })}
              </div>

              {exploreNotice && (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-4 font-mono text-xs tracking-[0.12em] text-accent-secondary uppercase"
                >
                  03 / EXPERIMENTS — Chapter scheduled for next build phase.
                </p>
              )}
            </FadeIn>
          </div>

          {/* Right engineering schematic / digital archive visual */}
          <FadeIn delay={0.2} yOffset={18} className="lg:col-span-5">
            <ArchiveSchematic />
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}

