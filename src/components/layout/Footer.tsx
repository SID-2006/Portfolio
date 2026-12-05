import { Container, TechnicalLabel } from "@/components/ui";
import { SITE_CONFIG } from "@/lib/site";

/**
 * Editorial archive colophon aligned with the chapter rail layout.
 */
export function Footer() {
  return (
    <footer className="border-t border-border bg-background lg:pl-64">
      <Container className="flex flex-col items-start justify-between gap-3 py-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <TechnicalLabel variant="lime">{SITE_CONFIG.archiveCode}</TechnicalLabel>
          <span className="text-border" aria-hidden="true">
            /
          </span>
          <TechnicalLabel>{SITE_CONFIG.name}</TechnicalLabel>
        </div>
        <TechnicalLabel>
          FILE_INDEX: 00—07 // NEXT.JS + MOTION
        </TechnicalLabel>
      </Container>
    </footer>
  );
}
