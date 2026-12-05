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
  archiveTitle: string;
  archiveCode: string;
  name: string;
  headline: string;
  description: string;
  availabilityLabel: string;
  roles: readonly string[];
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
