import type { ReactNode } from "react";

export interface ChapterItem {
  number: string;
  id: string;
  label: string;
  href: string;
  fileCode: string;
}

export interface SocialLink {
  label: string;
  href: string | null;
  platform: "github" | "linkedin";
}

export interface SiteConfig {
  archiveTheme: string;
  archiveCode: string;
  portfolioSubtitle: string;
  name: string;
  firstName: string;
  lastName: string;
  roleLines: readonly [string, string];
  eyebrowLabel: string;
  pageTitle: string;
  description: string;
  heroIntroduction: string;
  availabilityLabel: string;
  resumeUrl: string | null;
  chapters: readonly ChapterItem[];
  socialLinks: readonly SocialLink[];
}

export interface ProjectImage {
  src: string;
  label: string;
  alt: string;
  caption: string;
}

export interface MetricItem {
  label: string;
  value: string;
}

export interface MetricGroup {
  title: string;
  accent: "lime" | "violet";
  metrics: readonly MetricItem[];
}

export type ProjectTier = "flagship" | "featured" | "archive";

export interface ProjectEntry {
  number: string;
  id: string;
  fileCode: string;
  title: string;
  category: string;
  tier: ProjectTier;
  githubUrl: string;
  liveUrl?: string;
  description: string;
  capabilities: readonly string[];
  stack: readonly string[];
  images?: readonly ProjectImage[];
  metricGroups?: readonly MetricGroup[];
  metricDisclaimer?: string;
  workflowSteps?: readonly string[];
}

export interface WithChildren {
  children: ReactNode;
}

export interface WithClassName {
  className?: string;
}
