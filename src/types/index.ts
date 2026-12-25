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

export interface LogoAsset {
  src: string;
  alt: string;
  lightBackdrop?: boolean;
}

export interface LeadershipRecord {
  recordCode: string;
  organization: string;
  role: string;
  duration: string;
  durationLabel: string;
  status: "COMPLETED" | "ACTIVE";
  description: string;
  highlights: readonly string[];
  logo?: LogoAsset;
}

export interface HackathonRecord {
  recordCode: string;
  competition: string;
  achievement: string;
  scale: string;
  projectDeveloped: string;
  projectAnchorId: string;
  verificationUrl?: string;
  description: string;
  highlights: readonly string[];
  certificateImage: {
    src: string;
    alt: string;
    caption: string;
  } | null;
}

export interface CertificationRecord {
  number: string;
  name: string;
  issuer: string;
  issuedDate: string | null;
  credentialId: string | null;
  credentialUrl?: string;
  logo?: LogoAsset;
}

export interface TechnicalMilestone {
  recordCode: string;
  metric: string;
  label: string;
  platform: string;
  domain: string;
  description: string;
  profileUrl?: string;
}

export interface EducationRecord {
  recordCode: string;
  institution: string;
  degree: string;
  branch: string;
  specialization: string;
  duration: string;
  status: string;
  academicYear: string;
  description: string;
  metadata: readonly { label: string; value: string }[];
}

export interface AcademicPerformanceRecord {
  recordCode: string;
  cgpa: string;
  label: string;
  context: string;
}

export interface AcademicFocusDomain {
  number: string;
  fileCode: string;
  title: string;
  description: string;
  topics: readonly string[];
  emphasis: "primary" | "foundation";
  accent: "lime" | "violet";
}

export interface AcademicProgressionYear {
  year: string;
  phase: string;
  accent: "lime" | "violet";
  points: readonly string[];
}

export interface WithChildren {
  children: ReactNode;
}

export interface WithClassName {
  className?: string;
}
