import { Container, TechnicalLabel } from "@/components/ui";
import { SITE_CONFIG } from "@/lib/site";

/**
 * Portfolio colophon aligned with the chapter rail layout.
 */
export function Footer() {
  return (
    <footer className="border-t border-border bg-background lg:pl-60">
      <Container className="flex flex-col items-start justify-between gap-2 py-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-3">
          <TechnicalLabel variant="lime">{SITE_CONFIG.name}</TechnicalLabel>
          <span className="text-border" aria-hidden="true">
            /
          </span>
          <TechnicalLabel>{SITE_CONFIG.portfolioSubtitle}</TechnicalLabel>
        </div>
        <TechnicalLabel>{SITE_CONFIG.archiveCode}</TechnicalLabel>
      </Container>
    </footer>
  );
}
