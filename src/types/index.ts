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

export interface WithChildren {
  children: ReactNode;
}

export interface WithClassName {
  className?: string;
}
