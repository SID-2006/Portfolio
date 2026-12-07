"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { FadeIn } from "@/components/motion";
import { Container, TechnicalLabel } from "@/components/ui";
import { cn } from "@/lib/cn";

interface SkillToken {
  name: string;
  highlighted?: boolean;
  note: string;
}

interface ArsenalCategory {
  number: string;
  fileCode: string;
  title: string;
  description: string;
  accent: "lime" | "violet";
  skills: readonly SkillToken[];
}

const ARSENAL_CATEGORIES: readonly ArsenalCategory[] = [
  {
    number: "01",
    fileCode: "AI_ML.MOD",
    title: "AI & MACHINE LEARNING",
    description:
      "Model experimentation, neural architectures, and real-time computer vision.",
    accent: "lime",
    skills: [
      {
        name: "Python",
        highlighted: true,
        note: "Primary language for AI experimentation, scripting, and ML pipelines.",
      },
      {
        name: "Scikit-learn",
        highlighted: true,
        note: "Classical machine learning algorithms, preprocessing, and model evaluation.",
      },
      {
        name: "PyTorch",
        highlighted: true,
        note: "Deep learning experimentation, tensor computation, and neural network training.",
      },
      {
        name: "YOLO",
        highlighted: true,
        note: "Real-time object detection and computer vision inference workflows.",
      },
      {
        name: "OpenCV",
        highlighted: true,
        note: "Image processing, video frame pipelines, and visual feature extraction.",
      },
    ],
  },
  {
    number: "02",
    fileCode: "DATA_SCI.MOD",
    title: "DATA SCIENCE",
    description:
      "Numerical computing, tabular wrangling, and exploratory visualization.",
    accent: "lime",
    skills: [
      {
        name: "NumPy",
        highlighted: true,
        note: "Vectorized array operations and numerical foundations for ML.",
      },
      {
        name: "Pandas",
        highlighted: true,
        note: "Structured dataset cleaning, transformation, and feature engineering.",
      },
      {
        name: "Matplotlib",
        note: "Core scientific plotting and metric visualization.",
      },
      {
        name: "Seaborn",
        note: "Statistical data visualization and distribution analysis.",
      },
      {
        name: "Plotly",
        note: "Interactive analytical charts and visual exploration.",
      },
    ],
  },
  {
    number: "03",
    fileCode: "LANG_CORE.CFG",
    title: "PROGRAMMING",
    description:
      "General-purpose, systems, query, and web scripting languages.",
    accent: "violet",
    skills: [
      {
        name: "Python",
        highlighted: true,
        note: "Core language across AI/ML, data workflows, and backend services.",
      },
      {
        name: "Java",
        note: "Object-oriented design, data structures, and algorithmic problem solving.",
      },
      {
        name: "C",
        note: "Low-level memory concepts and foundational systems programming.",
      },
      {
        name: "SQL",
        note: "Relational querying, schema design, and structured data retrieval.",
      },
      {
        name: "JavaScript",
        note: "Interactive client logic and full-stack web application scripting.",
      },
    ],
  },
  {
    number: "04",
    fileCode: "APP_DEV.SYS",
    title: "DEVELOPMENT",
    description:
      "Interfaces and API backends built to ship practical AI-powered apps.",
    accent: "violet",
    skills: [
      {
        name: "React",
        highlighted: true,
        note: "Component-based user interfaces for interactive web applications.",
      },
      {
        name: "Next.js",
        highlighted: true,
        note: "Full-stack App Router architecture, routing, and server rendering.",
      },
      {
        name: "Node.js",
        note: "JavaScript runtime for backend tooling and server-side services.",
      },
      {
        name: "Express.js",
        note: "Lightweight REST APIs and middleware routing.",
      },
      {
        name: "FastAPI",
        highlighted: true,
        note: "High-speed Python APIs for serving ML models and data endpoints.",
      },
      {
        name: "Flask",
        note: "Minimal Python web services and rapid prototype backends.",
      },
      {
        name: "HTML",
        note: "Semantic document structure and accessible web markup.",
      },
      {
        name: "CSS",
        note: "Responsive layout systems, custom styling, and visual polish.",
      },
      {
        name: "Tailwind CSS",
        note: "Utility-first design system implementation and rapid UI iteration.",
      },
    ],
  },
  {
    number: "05",
    fileCode: "STORAGE.DB",
    title: "DATABASES",
    description:
      "Relational, document, wide-column, graph, and in-memory data stores.",
    accent: "violet",
    skills: [
      {
        name: "MySQL",
        note: "Structured relational persistence and ACID-compliant querying.",
      },
      {
        name: "MongoDB",
        note: "Flexible document storage for JSON-like application schemas.",
      },
      {
        name: "Cassandra",
        note: "Distributed wide-column storage concepts for high-throughput data.",
      },
      {
        name: "Neo4j",
        note: "Graph data modeling and relationship-driven queries.",
      },
      {
        name: "Redis",
        note: "In-memory key-value caching and fast state lookups.",
      },
    ],
  },
  {
    number: "06",
    fileCode: "TOOLING.ENV",
    title: "CLOUD & DEVELOPER TOOLS",
    description:
      "Cloud platform essentials, version control, and API verification.",
    accent: "lime",
    skills: [
      {
        name: "Microsoft Azure",
        highlighted: true,
        note: "Cloud services and deployment environment exploration.",
      },
      {
        name: "Git",
        note: "Distributed version control, branching, and clean commit workflows.",
      },
      {
        name: "GitHub",
        note: "Code hosting, repository management, and project collaboration.",
      },
      {
        name: "Postman",
        note: "API request inspection, testing, and endpoint debugging.",
      },
    ],
  },
] as const;

interface ActiveInspection {
  categoryNumber: string;
  categoryTitle: string;
  fileCode: string;
  skillName: string;
  note: string;
}

const DEFAULT_INSPECTION: ActiveInspection = {
  categoryNumber: ARSENAL_CATEGORIES[0].number,
  categoryTitle: ARSENAL_CATEGORIES[0].title,
  fileCode: ARSENAL_CATEGORIES[0].fileCode,
  skillName: ARSENAL_CATEGORIES[0].skills[0].name,
  note: ARSENAL_CATEGORIES[0].skills[0].note,
};

/**
 * Chapter 02 / THE ARSENAL section showcasing categorized AI/ML, Data Science,
 * programming, development, database, and cloud tooling without arbitrary proficiency bars.
 */
export function ArsenalSection() {
  const [inspected, setInspected] =
    useState<ActiveInspection>(DEFAULT_INSPECTION);

  const inspectSkill = (category: ArsenalCategory, skill: SkillToken) => {
    setInspected({
      categoryNumber: category.number,
      categoryTitle: category.title,
      fileCode: category.fileCode,
      skillName: skill.name,
      note: skill.note,
    });
  };

  return (
    <section
      id="arsenal"
      aria-labelledby="arsenal-heading"
      className="relative overflow-x-clip border-b border-border py-10 sm:py-12 lg:py-14"
    >
      <Container>
        {/* Chapter header strip */}
        <FadeIn inView delay={0.04} yOffset={8}>
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3 sm:mb-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <TechnicalLabel variant="lime">02 / THE ARSENAL</TechnicalLabel>
              <span className="text-border" aria-hidden="true">
                |
              </span>
              <TechnicalLabel>FILE: 02_ARSENAL.CFG</TechnicalLabel>
            </div>

            <TechnicalLabel variant="bordered">
              INDEX // 06 CATEGORIES
            </TechnicalLabel>
          </div>
        </FadeIn>

        {/* Asymmetric two-zone editorial layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column & live module inspector */}
          <div className="space-y-6 lg:sticky lg:top-8 lg:col-span-4">
            <div>
              <FadeIn inView delay={0.08} yOffset={12}>
                <h2
                  id="arsenal-heading"
                  className="text-2xl font-semibold leading-[1.14] tracking-[-0.03em] text-foreground sm:text-3xl lg:text-[2.1rem]"
                >
                  The tools behind the{" "}
                  <span className="text-accent">intelligence</span>.
                </h2>
              </FadeIn>

              <FadeIn inView delay={0.14} yOffset={12} className="mt-4">
                <p className="border-l-2 border-border pl-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                  Technologies organized by domain — anchored in AI, machine
                  learning, and data science, supported by full-stack software,
                  databases, and cloud tooling.
                </p>
              </FadeIn>
            </div>

            {/* Interactive skill readout inspector */}
            <FadeIn inView delay={0.2} yOffset={12}>
              <div
                aria-live="polite"
                className="relative border border-border bg-surface"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-1 -left-1 h-2 w-2 border-t border-l border-accent"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-1 -bottom-1 h-2 w-2 border-r border-b border-accent"
                />

                <div className="flex items-center justify-between border-b border-border px-3.5 py-2">
                  <TechnicalLabel variant="lime">
                    MODULE_INSPECTOR
                  </TechnicalLabel>
                  <TechnicalLabel>{inspected.fileCode}</TechnicalLabel>
                </div>

                <div className="space-y-2 p-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-sm font-semibold tracking-[0.06em] text-foreground">
                      {inspected.skillName}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.14em] text-accent-secondary uppercase">
                      {`${inspected.categoryNumber} // ${inspected.categoryTitle}`}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-muted">
                    {inspected.note}
                  </p>
                </div>

                <div className="border-t border-border bg-background/60 px-3.5 py-1.5 font-mono text-[9.5px] tracking-[0.14em] text-muted/85 uppercase">
                  HOVER OR SELECT ANY TOKEN TO INSPECT
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right structured 6-category technical matrix */}
          <FadeIn inView delay={0.16} yOffset={14} className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2">
              {ARSENAL_CATEGORIES.map((category) => {
                const isLimeCategory = category.accent === "lime";
                return (
                  <article
                    key={category.number}
                    aria-labelledby={`arsenal-cat-${category.number}`}
                    className="flex flex-col justify-between bg-background p-4 sm:p-5"
                  >
                    <div>
                      {/* Category header */}
                      <div className="flex items-center justify-between gap-2 border-b border-border pb-2.5">
                        <div className="flex items-baseline gap-2">
                          <span
                            className={cn(
                              "font-mono text-xs font-semibold tabular-nums",
                              isLimeCategory
                                ? "text-accent"
                                : "text-accent-secondary",
                            )}
                          >
                            {category.number}
                          </span>
                          <span className="text-border" aria-hidden="true">
                            —
                          </span>
                          <h3
                            id={`arsenal-cat-${category.number}`}
                            className="font-mono text-xs font-semibold tracking-[0.12em] text-foreground uppercase"
                          >
                            {category.title}
                          </h3>
                        </div>

                        <span className="font-mono text-[9.5px] tracking-[0.12em] text-muted/75 uppercase">
                          {category.fileCode}
                        </span>
                      </div>

                      {/* Compact technical description */}
                      <p className="mt-2.5 text-xs leading-relaxed text-muted">
                        {category.description}
                      </p>

                      {/* Interactive skill tokens */}
                      <ul
                        aria-label={`${category.title} technologies`}
                        className="mt-3.5 flex flex-wrap gap-1.5"
                      >
                        {category.skills.map((skill) => {
                          const isSelected =
                            inspected.skillName === skill.name &&
                            inspected.categoryNumber === category.number;

                          return (
                            <li key={`${category.number}-${skill.name}`}>
                              <motion.button
                                type="button"
                                data-cursor="link"
                                whileHover={{ y: -1 }}
                                transition={{
                                  type: "spring",
                                  stiffness: 450,
                                  damping: 26,
                                }}
                                onMouseEnter={() =>
                                  inspectSkill(category, skill)
                                }
                                onFocus={() => inspectSkill(category, skill)}
                                onClick={() => inspectSkill(category, skill)}
                                aria-pressed={isSelected}
                                className={cn(
                                  "inline-flex items-center gap-1.5 rounded-[2px] border px-2.5 py-1 font-mono text-[11px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                                  isSelected
                                    ? "border-accent bg-accent/15 text-accent"
                                    : skill.highlighted
                                      ? "border-accent/45 bg-surface text-foreground hover:border-accent hover:text-accent"
                                      : "border-border bg-surface/60 text-muted hover:border-accent-secondary/60 hover:text-foreground",
                                )}
                              >
                                {skill.highlighted && (
                                  <span
                                    aria-hidden="true"
                                    className="h-1.5 w-1.5 rounded-full bg-accent"
                                  />
                                )}
                                <span>{skill.name}</span>
                              </motion.button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    {/* Subtle module footer count */}
                    <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-2 font-mono text-[9.5px] tracking-[0.14em] text-muted/70 uppercase">
                      <span>
                        ITEMS: {String(category.skills.length).padStart(2, "0")}
                      </span>
                      <span>
                        {category.number === "01" || category.number === "02"
                          ? "PRIMARY_DOMAIN"
                          : "SUPPORTING_LAYER"}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
