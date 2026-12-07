"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { TechnicalLabel } from "@/components/ui";
import { cn } from "@/lib/cn";
import { ARCHIVE_CHAPTERS, SITE_CONFIG } from "@/lib/site";
import type { ChapterItem } from "@/types";
import { ScrollProgress } from "./ScrollProgress";

/**
 * Chapter-based portfolio navigation: fixed left sidebar on desktop and
 * full-screen directory drawer on mobile & tablet viewports.
 */
export function ChapterNavigation() {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(ARCHIVE_CHAPTERS[0].id);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [pendingNotice, setPendingNotice] = useState<string | null>(null);

  const railButtonsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const mobileToggleRef = useRef<HTMLButtonElement | null>(null);

  const activeChapter =
    ARCHIVE_CHAPTERS.find((chapter) => chapter.id === activeId) ??
    ARCHIVE_CHAPTERS[0];

  // Track the currently active chapter accurately across sections of any height.
  useEffect(() => {
    let rafId = 0;

    const updateActiveChapter = () => {
      const mountedChapters = ARCHIVE_CHAPTERS.map((chapter) => ({
        id: chapter.id,
        element: document.getElementById(chapter.id),
      })).filter(
        (item): item is { id: string; element: HTMLElement } =>
          item.element !== null,
      );

      if (mountedChapters.length === 0) return;

      const focalY = window.innerHeight * 0.34;
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 40;

      if (atBottom) {
        const last = mountedChapters[mountedChapters.length - 1];
        setActiveId((prev) => (prev === last.id ? prev : last.id));
        return;
      }

      let currentId = mountedChapters[0].id;
      for (const item of mountedChapters) {
        const rect = item.element.getBoundingClientRect();
        if (rect.top <= focalY) {
          currentId = item.id;
        } else {
          break;
        }
      }

      setActiveId((prev) => (prev === currentId ? prev : currentId));
    };

    const handleScrollOrResize = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        setPendingNotice(null);
        updateActiveChapter();
      });
    };

    updateActiveChapter();
    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, []);

  // Close mobile directory drawer on Escape.
  useEffect(() => {
    if (!isDrawerOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsDrawerOpen(false);
        mobileToggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isDrawerOpen]);

  const navigateToChapter = useCallback(
    (chapter: ChapterItem) => {
      setIsDrawerOpen(false);

      const target = document.getElementById(chapter.id);
      if (target) {
        setActiveId(chapter.id);
        setPendingNotice(null);
        target.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      } else {
        setPendingNotice(
          `${chapter.number} / ${chapter.label} — queued for upcoming portfolio phase`,
        );
      }
    },
    [prefersReducedMotion],
  );

  const handleRailKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      const next = (index + 1) % ARCHIVE_CHAPTERS.length;
      railButtonsRef.current[next]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      const prev =
        (index - 1 + ARCHIVE_CHAPTERS.length) % ARCHIVE_CHAPTERS.length;
      railButtonsRef.current[prev]?.focus();
    }
  };

  return (
    <>
      {/* Mobile & tablet sticky portfolio header bar */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md lg:hidden">
        <div className="flex h-14 items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-2 w-2 bg-accent" />
            <span className="text-xs font-semibold tracking-[0.12em] text-foreground uppercase sm:text-sm">
              {SITE_CONFIG.name}
            </span>
            <span className="hidden text-border sm:inline" aria-hidden="true">
              /
            </span>
            <span className="hidden font-mono text-[11px] tracking-[0.14em] text-accent uppercase sm:inline">
              {activeChapter.number} / {activeChapter.label}
            </span>
          </div>

          <button
            ref={mobileToggleRef}
            type="button"
            data-cursor="button"
            onClick={() => setIsDrawerOpen((prev) => !prev)}
            aria-expanded={isDrawerOpen}
            aria-controls="mobile-chapter-directory"
            aria-label={
              isDrawerOpen
                ? "Close portfolio chapter directory"
                : "Open portfolio chapter directory"
            }
            className="inline-flex h-8 items-center gap-2 rounded-[2px] border border-border bg-surface px-3 font-mono text-[11px] tracking-[0.16em] text-foreground uppercase transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span>{isDrawerOpen ? "CLOSE" : "INDEX"}</span>
            <span className="text-accent">[{activeChapter.number}]</span>
          </button>
        </div>
        <ScrollProgress orientation="horizontal" />
      </header>

      {/* Mobile & tablet distinctive portfolio directory overlay */}
      <AnimatePresence>
        {isDrawerOpen && (
          <motion.div
            id="mobile-chapter-directory"
            role="dialog"
            aria-modal="true"
            aria-label="Siddhant Wadher portfolio chapter directory"
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -12 }}
            transition={{ duration: prefersReducedMotion ? 0.12 : 0.22 }}
            className="fixed inset-x-0 top-14 bottom-0 z-50 flex flex-col justify-between overflow-y-auto border-t border-border bg-background/98 p-6 backdrop-blur-md lg:hidden"
          >
            <div>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                <TechnicalLabel variant="lime">
                  {`${SITE_CONFIG.name} // CHAPTERS`}
                </TechnicalLabel>
                <TechnicalLabel>{SITE_CONFIG.archiveCode}</TechnicalLabel>
              </div>

              <nav aria-label="Siddhant Wadher mobile portfolio chapters">
                <ul className="divide-y divide-border border-y border-border">
                  {ARCHIVE_CHAPTERS.map((chapter) => {
                    const isActive = chapter.id === activeId;
                    return (
                      <li key={chapter.id}>
                        <button
                          type="button"
                          onClick={() => navigateToChapter(chapter)}
                          aria-current={isActive ? "location" : undefined}
                          className={cn(
                            "flex w-full items-center justify-between gap-4 py-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                            isActive
                              ? "text-accent"
                              : "text-foreground hover:text-accent",
                          )}
                        >
                          <div className="flex items-baseline gap-4">
                            <span className="font-mono text-sm font-semibold tabular-nums text-accent">
                              {chapter.number}
                            </span>
                            <span className="text-lg font-medium tracking-tight">
                              {chapter.label}
                            </span>
                          </div>
                          <span className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                            {chapter.fileCode}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {pendingNotice && (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-4 border border-border bg-surface px-3 py-2 font-mono text-[11px] text-accent-secondary"
                >
                  {pendingNotice}
                </p>
              )}
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-border pt-4 font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
              <span>{SITE_CONFIG.portfolioSubtitle}</span>
              <span>ESC TO CLOSE</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop fixed left portfolio chapter rail */}
      <aside
        aria-label="Siddhant Wadher portfolio navigation"
        className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col justify-between border-r border-border bg-background/95 px-4 py-5 lg:flex"
      >
        <div className="space-y-4">
          {/* Personal identity first, archive theme second */}
          <div className="space-y-1 border-b border-border pb-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[13px] font-bold tracking-[0.08em] text-foreground uppercase">
                {SITE_CONFIG.name}
              </p>
              <span aria-hidden="true" className="h-2 w-2 shrink-0 bg-accent" />
            </div>
            <p className="font-mono text-[10px] font-medium tracking-[0.16em] text-accent uppercase">
              {SITE_CONFIG.portfolioSubtitle}
            </p>
            <p className="font-mono text-[9.5px] tracking-[0.13em] text-muted uppercase">
              {SITE_CONFIG.archiveCode}
            </p>
          </div>

          <div className="space-y-2">
            <p className="px-2 font-mono text-[9.5px] tracking-[0.16em] text-muted/80 uppercase">
              PORTFOLIO CHAPTERS
            </p>

            <nav aria-label="Siddhant Wadher portfolio chapters">
              <ul className="space-y-0.5">
                {ARCHIVE_CHAPTERS.map((chapter, index) => {
                  const isActive = chapter.id === activeId;
                  return (
                    <li key={chapter.id}>
                      <button
                        ref={(el) => {
                          railButtonsRef.current[index] = el;
                        }}
                        type="button"
                        data-cursor="link"
                        onClick={() => navigateToChapter(chapter)}
                        onKeyDown={(event) => handleRailKeyDown(event, index)}
                        aria-current={isActive ? "location" : undefined}
                        className={cn(
                          "group relative flex w-full items-center justify-between rounded-[2px] px-2 py-1.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                          isActive
                            ? "bg-surface text-foreground"
                            : "text-muted hover:bg-surface/60 hover:text-foreground",
                        )}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="active-chapter-rail"
                            transition={
                              prefersReducedMotion
                                ? { duration: 0 }
                                : { type: "spring", stiffness: 420, damping: 32 }
                            }
                            aria-hidden="true"
                            className="absolute inset-y-1 left-0 w-[2px] bg-accent"
                          />
                        )}

                        <span className="flex items-center gap-2 pl-1.5 font-mono text-[10.5px] tracking-[0.13em] uppercase">
                          <span
                            className={cn(
                              "tabular-nums transition-colors",
                              isActive
                                ? "text-accent"
                                : "text-muted/70 group-hover:text-accent",
                            )}
                          >
                            {chapter.number}
                          </span>
                          <span className="text-border" aria-hidden="true">
                            /
                          </span>
                          <span className="font-medium">{chapter.label}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {pendingNotice && (
            <p
              role="status"
              aria-live="polite"
              className="border border-border bg-surface px-2.5 py-1.5 font-mono text-[9.5px] leading-relaxed tracking-[0.1em] text-accent-secondary uppercase"
            >
              {pendingNotice}
            </p>
          )}
        </div>

        <div className="space-y-2.5 border-t border-border pt-3.5">
          <ScrollProgress orientation="vertical" showReadout />
          <div className="flex items-center justify-between font-mono text-[9.5px] tracking-[0.14em] text-muted/80 uppercase">
            <span>NAV: ↑↓ / TAB</span>
            <span>2026</span>
          </div>
        </div>
      </aside>
    </>
  );
}
