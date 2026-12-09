"use client";

import { useSyncExternalStore } from "react";
import { Container, GitHubIcon, LinkedInIcon, MailIcon, TechnicalLabel } from "@/components/ui";
import { CONTACT_CONFIG, PROFESSIONAL_NETWORKS } from "@/lib/connection";

const emptySubscribe = () => () => {};
const FALLBACK_YEAR = 2026;

function useCurrentYear(): number {
  return useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => FALLBACK_YEAR,
  );
}

/**
 * Minimal portfolio footer integrated with Chapter 06 and aligned with the desktop chapter rail.
 */
export function Footer() {
  const year = useCurrentYear();
  const github = PROFESSIONAL_NETWORKS.find((n) => n.platform === "github");
  const linkedin = PROFESSIONAL_NETWORKS.find((n) => n.platform === "linkedin");

  return (
    <footer className="border-t border-border bg-background lg:pl-60">
      <Container className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <TechnicalLabel variant="lime">Siddhant Wadher</TechnicalLabel>
            <span className="text-border" aria-hidden="true">
              /
            </span>
            <TechnicalLabel>AI/ML &amp; Data Science Developer</TechnicalLabel>
          </div>
          <p className="font-mono text-[10px] tracking-[0.12em] text-muted/85 uppercase">
            &copy; {year} Siddhant Wadher. All rights reserved.
          </p>
        </div>

        <nav
          aria-label="Footer contact and social links"
          className="flex flex-wrap items-center gap-4 font-mono text-[11px]"
        >
          <a
            href={CONTACT_CONFIG.directMailHref}
            data-cursor="link"
            className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <MailIcon className="h-3.5 w-3.5" />
            <span>{CONTACT_CONFIG.email}</span>
          </a>

          {github && (
            <a
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="link"
              aria-label="Siddhant Wadher on GitHub"
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          )}

          {linkedin && (
            <a
              href={linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="link"
              aria-label="Siddhant Wadher on LinkedIn"
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
          )}
        </nav>
      </Container>
    </footer>
  );
}
