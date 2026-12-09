"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { TechnicalLabel } from "@/components/ui";

export interface CertificatePreviewProps {
  certificate: {
    src: string;
    alt: string;
    caption: string;
  } | null;
}

/**
 * Archive-framed hackathon certificate preview with accessible click-to-enlarge dialog.
 */
export function CertificatePreview({ certificate }: CertificatePreviewProps) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  if (!certificate) {
    return (
      <div className="border border-dashed border-border bg-background/60 p-4 text-center">
        <TechnicalLabel>CERT_DOC // TO BE ADDED</TechnicalLabel>
      </div>
    );
  }

  return (
    <>
      <div className="relative border border-border bg-background">
        {/* Corner fiducial accents */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-1 -left-1 h-2 w-2 border-t border-l border-accent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-1 -bottom-1 h-2 w-2 border-r border-b border-accent"
        />

        <div className="flex items-center justify-between border-b border-border px-3 py-2">
          <TechnicalLabel variant="lime">
            OFFICIAL_CERT // DOC_01
          </TechnicalLabel>
          <span className="font-mono text-[9.5px] tracking-[0.14em] text-muted uppercase">
            CLICK TO ENLARGE
          </span>
        </div>

        <button
          ref={triggerRef}
          type="button"
          data-cursor="project"
          onClick={() => setIsOpen(true)}
          aria-label="Enlarge official Google Cloud Hack Sprint 2026 certificate"
          className="group relative block w-full overflow-hidden bg-surface focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <Image
              src={certificate.src}
              alt={certificate.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </div>
          <span className="absolute right-2.5 bottom-2.5 border border-border bg-background/90 px-2 py-0.5 font-mono text-[9.5px] tracking-[0.14em] text-foreground uppercase transition-colors group-hover:border-accent group-hover:text-accent">
            VIEW FULLSIZE [+]
          </span>
        </button>

        <p className="border-t border-border px-3 py-2 text-xs leading-relaxed text-muted">
          {certificate.caption}
        </p>
      </div>

      {/* Enlarged certificate modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Official Google Cloud Hack Sprint 2026 certificate preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => {
              setIsOpen(false);
              triggerRef.current?.focus();
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-4xl border border-border bg-surface"
            >
              <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
                <TechnicalLabel variant="lime">
                  OFFICIAL_CERT // DIGITAL CAMPUS 2.0 ON GOOGLE CLOUD
                </TechnicalLabel>
                <button
                  ref={closeRef}
                  type="button"
                  data-cursor="button"
                  onClick={() => {
                    setIsOpen(false);
                    triggerRef.current?.focus();
                  }}
                  aria-label="Close certificate preview"
                  className="rounded-[2px] border border-border bg-background px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-foreground uppercase transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  CLOSE [ESC]
                </button>
              </div>

              <div className="relative aspect-[4/3] w-full bg-background">
                <Image
                  src={certificate.src}
                  alt={certificate.alt}
                  fill
                  sizes="(max-width: 1024px) 95vw, 896px"
                  className="object-contain p-2 sm:p-4"
                />
              </div>

              <p className="border-t border-border px-4 py-2.5 font-mono text-[11px] text-muted">
                {certificate.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

