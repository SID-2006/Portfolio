import { FadeIn } from "@/components/motion";
import {
  ArrowUpRightIcon,
  Button,
  Container,
  DownloadIcon,
  TechnicalLabel,
} from "@/components/ui";
import { SITE_CONFIG } from "@/lib/site";

const RESUME_METADATA = [
  { label: "FORMAT", value: "PDF DOCUMENT" },
  { label: "LENGTH", value: "01 PAGE" },
  { label: "STATUS", value: "AVAILABLE" },
] as const;

const RESUME_SUMMARY_FIELDS = [
  { label: "CANDIDATE", value: "Siddhant Wadher" },
  { label: "DEGREE", value: "B.Tech CSE (AI & Data Science)" },
  { label: "UNIVERSITY", value: "Ramdeobaba University · CGPA 9.35" },
  { label: "TIMELINE", value: "Aug 2024 – Jul 2028" },
  {
    label: "SECTIONS",
    value: "Summary · Skills · Projects · Certifications · Achievements",
  },
] as const;

/**
 * Chapter 07 / THE RESUME FILE section providing an embedded PDF preview,
 * direct download, and new-tab viewing for Siddhant Wadher's resume.
 */
export function ResumeSection() {
  const resumeUrl = SITE_CONFIG.resumeUrl;

  return (
    <section
      id="resume-file"
      aria-labelledby="resume-heading"
      className="relative overflow-x-clip py-10 sm:py-12 lg:py-14"
    >
      <Container>
        {/* Chapter header strip */}
        <FadeIn inView delay={0.04} yOffset={8}>
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3 sm:mb-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <TechnicalLabel variant="lime">07 / THE RESUME FILE</TechnicalLabel>
              <span className="text-border" aria-hidden="true">
                |
              </span>
              <TechnicalLabel>FILE: 07_CV.PDF</TechnicalLabel>
            </div>

            <TechnicalLabel variant="bordered">
              DOCUMENT // CURRICULUM VITAE
            </TechnicalLabel>
          </div>
        </FadeIn>

        {/* Compact introduction & document metadata strip */}
        <div className="mb-8 grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-3 lg:col-span-7">
            <FadeIn inView delay={0.08} yOffset={12}>
              <h2
                id="resume-heading"
                className="text-2xl font-semibold leading-[1.14] tracking-[-0.03em] text-foreground sm:text-3xl lg:text-[2.1rem]"
              >
                Official resume &amp;{" "}
                <span className="text-accent">technical dossier</span>.
              </h2>
            </FadeIn>

            <FadeIn inView delay={0.12} yOffset={12}>
              <p className="max-w-2xl border-l-2 border-border pl-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                A complete single-page overview of my academic record, technical
                skills, AI/ML &amp; software projects, certifications, and
                achievements — ready for download or direct inspection.
              </p>
            </FadeIn>
          </div>

          <FadeIn inView delay={0.16} yOffset={12} className="lg:col-span-5">
            <dl className="grid grid-cols-3 divide-x divide-border border border-border bg-surface font-mono">
              {RESUME_METADATA.map((item) => (
                <div key={item.label} className="p-3">
                  <dt className="text-[9px] tracking-[0.14em] text-muted uppercase">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-[10.5px] font-semibold text-foreground sm:text-xs">
                    {resumeUrl || item.label !== "STATUS"
                      ? item.value
                      : "PENDING"}
                  </dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        </div>

        {resumeUrl ? (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-9">
            {/* Left column: document actions & verified metadata */}
            <FadeIn inView delay={0.1} yOffset={12} className="lg:col-span-4">
              <div className="space-y-5 border border-border bg-surface p-5">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <TechnicalLabel variant="lime">
                    DOCUMENT_SPEC // 07_CV
                  </TechnicalLabel>
                  <TechnicalLabel>PDF</TechnicalLabel>
                </div>

                <div className="flex flex-col gap-3">
                  <Button
                    href={resumeUrl}
                    download="Siddhant_Wadher_Resume.pdf"
                    variant="primary"
                    size="md"
                    fullWidth
                    aria-label="Download Siddhant Wadher resume PDF"
                  >
                    <DownloadIcon className="h-4 w-4" />
                    <span>DOWNLOAD RESUME</span>
                  </Button>

                  <Button
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="md"
                    fullWidth
                    aria-label="Open Siddhant Wadher resume PDF in a new tab"
                  >
                    <span>OPEN IN NEW TAB</span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </Button>
                </div>

                <dl className="divide-y divide-border border-t border-border pt-1 font-mono">
                  {RESUME_SUMMARY_FIELDS.map((field) => (
                    <div key={field.label} className="py-2.5">
                      <dt className="text-[9.5px] tracking-[0.14em] text-muted uppercase">
                        {field.label}
                      </dt>
                      <dd className="mt-0.5 text-[11px] font-medium leading-relaxed text-foreground">
                        {field.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </FadeIn>

            {/* Right column: embedded PDF preview with graceful fallback */}
            <FadeIn inView delay={0.14} yOffset={14} className="lg:col-span-8">
              <div className="relative border border-border bg-surface">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-1 -left-1 h-2.5 w-2.5 border-t border-l border-accent"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-1 -bottom-1 h-2.5 w-2.5 border-r border-b border-accent"
                />

                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-background/60 px-4 py-2.5">
                  <TechnicalLabel variant="lime">
                    EMBEDDED_VIEWER // Siddhant_Wadher_Resume.pdf
                  </TechnicalLabel>
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="link"
                    className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.14em] text-muted uppercase transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span>FULLSCREEN PDF</span>
                    <ArrowUpRightIcon className="h-3 w-3" />
                  </a>
                </div>

                <div className="bg-background">
                  <object
                    data={`${resumeUrl}#view=FitH`}
                    type="application/pdf"
                    aria-label="Embedded PDF preview of Siddhant Wadher's resume"
                    className="h-[460px] w-full sm:h-[620px] lg:h-[760px]"
                  >
                    <div className="flex flex-col items-start justify-center gap-4 p-6 sm:p-8">
                      <TechnicalLabel variant="violet">
                        INLINE PREVIEW UNAVAILABLE ON THIS DEVICE
                      </TechnicalLabel>
                      <p className="max-w-md text-sm leading-relaxed text-muted">
                        Your browser does not support inline PDF rendering. Use
                        the buttons below to open the resume in a new tab or
                        download the PDF directly.
                      </p>
                      <div className="flex flex-wrap gap-3">
                        <Button
                          href={resumeUrl}
                          download="Siddhant_Wadher_Resume.pdf"
                          variant="primary"
                          size="sm"
                        >
                          <DownloadIcon className="h-3.5 w-3.5" />
                          <span>DOWNLOAD RESUME</span>
                        </Button>
                        <Button
                          href={resumeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="secondary"
                          size="sm"
                        >
                          <span>OPEN IN NEW TAB</span>
                          <ArrowUpRightIcon className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  </object>
                </div>
              </div>
            </FadeIn>
          </div>
        ) : (
          <FadeIn inView delay={0.1} yOffset={12}>
            <div className="border border-dashed border-border bg-surface/50 p-6 sm:p-8">
              <TechnicalLabel variant="violet">
                RESUME_FILE // NOT CURRENTLY ATTACHED
              </TechnicalLabel>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                No resume PDF is currently attached in the repository. Add the
                PDF to <code className="text-foreground">public/</code> and
                configure <code className="text-foreground">SITE_CONFIG.resumeUrl</code>.
              </p>
            </div>
          </FadeIn>
        )}
      </Container>
    </section>
  );
}

