import type {
  CertificationRecord,
  HackathonRecord,
  LeadershipRecord,
  TechnicalMilestone,
} from "@/types";

export const FIELD_LOG_METADATA = [
  { label: "FIELD RECORDS", value: "SELECTED" },
  { label: "LEADERSHIP", value: "STUDENT & TECHNICAL COMMUNITIES" },
  { label: "DEVELOPMENT", value: "CONTINUOUS LEARNING" },
] as const;

export const LEADERSHIP_RECORDS: readonly LeadershipRecord[] = [
  {
    recordCode: "REC_01.ORG",
    organization: "Rotaract Club of RCOEM",
    role: "Technical Team Member",
    duration: "September 2025 – August 2026",
    durationLabel: "1 Year",
    status: "COMPLETED",
    description:
      "Contributed to the technical initiatives of Rotaract RCOEM, including involvement in the development of the club's website and technical activities.",
    highlights: [
      "Technical team involvement",
      "Website development contribution",
      "Collaboration within a student organization",
      "Participation in technical initiatives",
    ],
    logo: {
      src: "/images/logos/rotaract.svg",
      alt: "Rotaract RCOEM emblem",
      lightBackdrop: true,
    },
  },
] as const;

export const HACKATHON_RECORDS: readonly HackathonRecord[] = [
  {
    recordCode: "ACH_01.COMP",
    competition: "Digital Campus on Google Cloud Hack Sprint 2026",
    achievement: "3RD PLACE",
    scale: "140 TEAMS",
    projectDeveloped: "Doctor Dental (Dr. DentalAI)",
    projectAnchorId: "project-doctor-dental",
    verificationUrl: "https://lnkd.in/p/dAMnaeKm",
    description:
      "Secured 3rd place among 140 teams at the Digital Campus on Google Cloud Hack Sprint 2026. Alongside my teammates, I developed Doctor Dental (Dr. DentalAI), an AI-powered dental imaging solution designed to analyze panoramic dental X-rays and support dental assessment.",
    highlights: [
      "AI-powered dental image analysis.",
      "Automated tooth detection and enumeration.",
      "Identification of potential dental abnormalities.",
      "Visual overlays on dental scans.",
      "Structured diagnostic summaries to support orthodontic and restorative planning.",
    ],
    certificateImage: {
      src: "/images/field-log/google-cloud-hacksprint-2026-certificate.jpg",
      alt: "Official Certificate of Participation awarding 3rd Place to Siddhant Wadher at Digital Campus 2.0 on Google Cloud Hack Sprint in collaboration with Google Cloud and Ramdeobaba University",
      caption:
        "Official certificate for 3rd Place at Digital Campus 2.0 on Google Cloud #HackSprint (Google Cloud & Ramdeobaba University).",
    },
  },
] as const;

export const CERTIFICATIONS: readonly CertificationRecord[] = [
  {
    number: "01",
    name: "Problem Solving (Basic)",
    issuer: "HackerRank",
    issuedDate: "October 2026",
    credentialId: "9DE25671D873",
    logo: {
      src: "/images/logos/hackerrank.svg",
      alt: "HackerRank logo",
    },
  },
  {
    number: "02",
    name: "Data Analyst",
    issuer: "DataCamp",
    issuedDate: "August 2026",
    credentialId: "cac716c63de27d9b50aa2aeedbbbe11870364023",
    logo: {
      src: "/images/logos/datacamp.svg",
      alt: "DataCamp logo",
    },
  },
  {
    number: "03",
    name: "Python for Data Science, AI & Development",
    issuer: "IBM",
    issuedDate: "December 2025",
    credentialId: "XBJU1I4UOSZ0",
    logo: {
      src: "/images/logos/ibm.svg",
      alt: "IBM logo",
      lightBackdrop: true,
    },
  },
  {
    number: "04",
    name: "Crash Course on Python",
    issuer: "Google",
    issuedDate: "November 2025",
    credentialId: "DVHEJEBHFHT1",
    logo: {
      src: "/images/logos/google.svg",
      alt: "Google logo",
      lightBackdrop: true,
    },
  },
  {
    number: "05",
    name: "Google Prompting Essentials",
    issuer: "Google",
    issuedDate: "June 2025",
    credentialId: "30NV7ZR31QNN",
    logo: {
      src: "/images/logos/google.svg",
      alt: "Google logo",
      lightBackdrop: true,
    },
  },
  {
    number: "06",
    name: "Google AI Essentials",
    issuer: "Coursera",
    issuedDate: "March 2025",
    credentialId: null,
    logo: {
      src: "/images/logos/coursera.svg",
      alt: "Coursera logo",
      lightBackdrop: true,
    },
  },
  {
    number: "07",
    name: "Artificial Intelligence, Data Analysis",
    issuer: "Coursera",
    issuedDate: null,
    credentialId: "ZZo289NWTD6aNvPTVrw-9g",
    logo: {
      src: "/images/logos/coursera.svg",
      alt: "Coursera logo",
      lightBackdrop: true,
    },
  },
] as const;

export const LINKEDIN_CREDENTIALS_URL =
  "https://www.linkedin.com/in/siddhant-wadher/";

export const TECHNICAL_MILESTONE: TechnicalMilestone = {
  recordCode: "MLS_01.DSA",
  metric: "400+",
  label: "PROBLEMS SOLVED",
  platform: "LeetCode",
  domain: "Data Structures & Algorithms",
  description:
    "Consistent problem-solving practice across data structures, algorithms, and programming challenges.",
  profileUrl: "https://leetcode.com/u/Siddhant_302/",
};
