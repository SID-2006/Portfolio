export interface NetworkLink {
  platform: "github" | "linkedin";
  name: string;
  label: string;
  url: string;
  description: string;
  fileCode: string;
}

export const CONNECTION_METADATA = [
  { label: "STATUS", value: "OPEN TO OPPORTUNITIES" },
  { label: "INTERESTS", value: "AI · ML · DATA SCIENCE" },
  { label: "CHANNEL", value: "DIRECT CONTACT" },
] as const;

export const CONTACT_CONFIG = {
  email: "siddhantwadher31@gmail.com",
  emailSubject: "Professional Inquiry — Portfolio",
  mailtoHref:
    "mailto:siddhantwadher31@gmail.com?subject=Professional%20Inquiry%20%E2%80%94%20Portfolio",
  directMailHref: "mailto:siddhantwadher31@gmail.com",
  contactMessage:
    "Have an opportunity, project idea, or simply want to discuss technology? Feel free to reach out.",
} as const;

export const PROFESSIONAL_NETWORKS: readonly NetworkLink[] = [
  {
    platform: "github",
    name: "GITHUB",
    label: "EXPLORE MY CODE",
    url: "https://github.com/SID-2006",
    description: "Explore my projects, experiments, and development work.",
    fileCode: "NET_01.GIT",
  },
  {
    platform: "linkedin",
    name: "LINKEDIN",
    label: "CONNECT PROFESSIONALLY",
    url: "https://www.linkedin.com/in/siddhant-wadher/",
    description: "Connect with me and explore my professional journey.",
    fileCode: "NET_02.LNK",
  },
] as const;

export const OPPORTUNITIES_CONFIG = {
  recordCode: "AVAIL_01.SYS",
  heading: "OPEN TO MEANINGFUL OPPORTUNITIES",
  description:
    "I'm interested in opportunities where I can apply and expand my knowledge of Artificial Intelligence, Machine Learning, and Data Science while contributing to practical, impactful solutions.",
  interests: [
    "AI / ML",
    "Data Science",
    "Computer Vision",
    "Applied AI",
    "Collaborative Projects",
  ],
} as const;

export const CLOSING_STATEMENT = {
  mainText: "Curiosity drives exploration. Engineering turns ideas into reality.",
  supportingLine: "Thanks for exploring my engineering archive.",
  signatureName: "SIDDHANT WADHER",
  signatureRole: "AI/ML & DATA SCIENCE DEVELOPER",
} as const;

