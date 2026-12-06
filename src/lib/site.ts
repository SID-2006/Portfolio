import type { ChapterItem, SiteConfig } from "@/types";

export const ARCHIVE_CHAPTERS: readonly ChapterItem[] = [
  {
    number: "00",
    id: "introduction",
    label: "INTRODUCTION",
    href: "#introduction",
    fileCode: "00_INTRO.SYS",
  },
  {
    number: "01",
    id: "origin",
    label: "ORIGIN",
    href: "#origin",
    fileCode: "01_ORIGIN.LOG",
  },
  {
    number: "02",
    id: "arsenal",
    label: "ARSENAL",
    href: "#arsenal",
    fileCode: "02_ARSENAL.CFG",
  },
  {
    number: "03",
    id: "experiments",
    label: "EXPERIMENTS",
    href: "#experiments",
    fileCode: "03_LABS.BIN",
  },
  {
    number: "04",
    id: "field-log",
    label: "FIELD LOG",
    href: "#field-log",
    fileCode: "04_FIELD.MD",
  },
  {
    number: "05",
    id: "milestones",
    label: "MILESTONES",
    href: "#milestones",
    fileCode: "05_RECORD.DAT",
  },
  {
    number: "06",
    id: "connection",
    label: "CONNECTION",
    href: "#connection",
    fileCode: "06_LINK.NET",
  },
  {
    number: "07",
    id: "resume-file",
    label: "RESUME FILE",
    href: "#resume-file",
    fileCode: "07_CV.PDF",
  },
] as const;

export const SITE_CONFIG: SiteConfig = {
  archiveTheme: "THE ENGINEER'S ARCHIVE",
  archiveCode: "ENGINEERING ARCHIVE / SW-01",
  portfolioSubtitle: "DEVELOPER PORTFOLIO",
  name: "SIDDHANT WADHER",
  firstName: "SIDDHANT",
  lastName: "WADHER.",
  roleLines: ["SOFTWARE ENGINEER", "AI & DATA SCIENCE"],
  eyebrowLabel: "PERSONAL PORTFOLIO / 2026",
  pageTitle: "Siddhant Wadher | Software Engineer & AI Developer",
  description:
    "Explore the portfolio of Siddhant Wadher, a Computer Science student specializing in AI & Data Science, software engineering, machine learning and full-stack development.",
  heroIntroduction:
    "I'm a Computer Science student building software, intelligent systems and practical AI solutions. I enjoy turning complex ideas into working products.",
  availabilityLabel: "AVAILABLE FOR OPPORTUNITIES",
  resumeUrl: null,
  chapters: ARCHIVE_CHAPTERS,
  socialLinks: [
    {
      label: "GitHub",
      href: "https://github.com/SID-2006",
      platform: "github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/siddhant-wadher/",
      platform: "linkedin",
    },
  ],
};
