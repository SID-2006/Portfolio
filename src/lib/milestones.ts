import type {
  AcademicFocusDomain,
  AcademicPerformanceRecord,
  AcademicProgressionYear,
  EducationRecord,
} from "@/types";

export const MILESTONES_METADATA = [
  { label: "EDUCATION", value: "COMPUTER SCIENCE" },
  { label: "SPECIALIZATION", value: "AI & DATA SCIENCE" },
  { label: "ACADEMIC JOURNEY", value: "2024—2028" },
] as const;

export const EDUCATION_RECORD: EducationRecord = {
  recordCode: "EDU_01.RBU",
  institution: "Ramdeobaba University (RBU)",
  degree: "Bachelor of Technology (B.Tech)",
  branch: "Computer Science and Engineering",
  specialization: "Artificial Intelligence & Data Science",
  duration: "2024–2028",
  status: "Pursuing",
  academicYear: "Third Year",
  description:
    "Currently pursuing a Bachelor of Technology in Computer Science and Engineering with a specialization in Artificial Intelligence and Data Science at Ramdeobaba University. My academic journey focuses on building strong foundations in computing, programming, data-driven problem-solving, and intelligent systems.",
  metadata: [
    { label: "DEGREE", value: "B.Tech" },
    { label: "DEPARTMENT", value: "CSE" },
    { label: "SPECIALIZATION", value: "AI & DATA SCIENCE" },
    { label: "DURATION", value: "2024–2028" },
    { label: "STATUS", value: "PURSUING" },
  ],
};

/**
 * Update `cgpa` below whenever new official academic results are reported.
 */
export const ACADEMIC_PERFORMANCE: AcademicPerformanceRecord = {
  recordCode: "PERF_01.GPA",
  cgpa: "9.35",
  label: "CURRENT CGPA",
  context: "Latest reported academic performance",
};

export const ACADEMIC_FOCUS_DOMAINS: readonly AcademicFocusDomain[] = [
  {
    number: "01",
    fileCode: "FOCUS_01.AI",
    title: "ARTIFICIAL INTELLIGENCE & MACHINE LEARNING",
    description:
      "Exploring machine learning algorithms, model development, computer vision, and practical applications of intelligent systems.",
    topics: [
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "Model evaluation",
      "Neural networks",
    ],
    emphasis: "primary",
    accent: "lime",
  },
  {
    number: "02",
    fileCode: "FOCUS_02.DS",
    title: "DATA SCIENCE & ANALYTICS",
    description:
      "Working with data processing, exploratory analysis, visualization, and statistical techniques to understand data and derive meaningful insights.",
    topics: [
      "Data preprocessing",
      "Exploratory Data Analysis",
      "Statistical analysis",
      "Data visualization",
      "Predictive analytics",
    ],
    emphasis: "primary",
    accent: "violet",
  },
  {
    number: "03",
    fileCode: "FOCUS_03.CS",
    title: "COMPUTER SCIENCE FUNDAMENTALS",
    description:
      "Building a foundation in programming, algorithms, data structures, databases, and computational problem-solving.",
    topics: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
    ],
    emphasis: "foundation",
    accent: "lime",
  },
] as const;

export const ACADEMIC_PROGRESSION: readonly AcademicProgressionYear[] = [
  {
    year: "2024",
    phase: "ACADEMIC BEGINNING",
    accent: "lime",
    points: [
      "Began B.Tech in Computer Science and Engineering (AI & Data Science).",
      "Started building foundations in programming and computer science.",
    ],
  },
  {
    year: "2025",
    phase: "TECHNICAL EXPLORATION",
    accent: "violet",
    points: [
      "Expanded exploration into programming, data science, and machine learning.",
      "Started applying technical concepts through practical projects.",
    ],
  },
  {
    year: "2026",
    phase: "ADVANCED EXPLORATION",
    accent: "lime",
    points: [
      "Continued developing skills in AI/ML and Data Science.",
      "Worked on applied projects involving computer vision, machine learning, and data-driven applications.",
      "Progressed into the third year of the degree.",
    ],
  },
] as const;

