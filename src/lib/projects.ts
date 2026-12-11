import type { ProjectEntry } from "@/types";

export const PROJECTS_METADATA = [
  { label: "SELECTED PROJECTS", value: "06" },
  { label: "PRIMARY DOMAIN", value: "AI & DATA SCIENCE" },
  { label: "PROJECT ARCHIVE", value: "2024—2026" },
] as const;

/**
 * Curated engineering projects displayed in Chapter 03 in exact priority order.
 */
export const ARCHIVE_PROJECTS: readonly ProjectEntry[] = [
  {
    number: "01",
    id: "doctor-dental",
    fileCode: "EXP_01.CV",
    title: "Doctor Dental",
    category: "AI / COMPUTER VISION / HEALTHCARE",
    tier: "flagship",
    githubUrl: "https://github.com/SID-2006/Doctor-Dental-AI",
    liveUrl: "https://doctor-dental-ai.vercel.app/",
    description:
      "An AI-powered dental imaging system designed to analyze panoramic dental X-rays through automated tooth detection, enumeration, disease identification, and orthodontic screening.",
    capabilities: [
      "YOLO11m-based tooth detection and disease identification.",
      "Automatic enumeration of teeth using the FDI numbering system.",
      "Detection of dental conditions such as caries, impacted teeth, and periapical conditions.",
      "Spatial association between detected teeth and potential abnormalities.",
      "Orthodontic screening support.",
      "Automated PDF report generation.",
    ],
    metricGroups: [
      {
        title: "TOOTH DETECTION",
        accent: "lime",
        metrics: [
          { label: "Precision", value: "92.19%" },
          { label: "Recall", value: "93.86%" },
          { label: "mAP@50", value: "95.62%" },
          { label: "mAP@50–95", value: "54.04%" },
        ],
      },
      {
        title: "DISEASE DETECTION",
        accent: "violet",
        metrics: [
          { label: "Precision", value: "58.2%" },
          { label: "Recall", value: "55.7%" },
          { label: "mAP@50", value: "56.3%" },
          { label: "mAP@50–95", value: "37.4%" },
        ],
      },
    ],
    metricDisclaimer:
      "Tooth detection and disease detection are evaluated as two independent YOLO11m models and reported separately.",
    stack: [
      "Python",
      "YOLO11m",
      "Computer Vision",
      "Deep Learning",
      "OpenCV",
    ],
    images: [
      {
        src: "/images/projects/doctor-dental/annotated_enumeration_and_disease.jpg",
        label: "FDI + DISEASE",
        alt: "Panoramic dental X-ray showing automated FDI tooth enumeration bounding boxes alongside detected caries and dental abnormalities",
        caption:
          "Combined YOLO11m inference pairing 32-tooth FDI enumeration boxes with spatial disease localization.",
      },
      {
        src: "/images/projects/doctor-dental/original_panoramic.jpg",
        label: "ORIGINAL X-RAY",
        alt: "Unannotated raw panoramic dental radiograph input prior to model inference",
        caption:
          "Raw panoramic dental radiograph input before automated tooth enumeration and screening.",
      },
      {
        src: "/images/projects/doctor-dental/teeth_enumeration_only.jpg",
        label: "FDI ENUMERATION",
        alt: "Panoramic dental X-ray displaying automated tooth detection and FDI numbering labels",
        caption:
          "Isolated tooth detection and FDI numbering output across upper and lower dental arches.",
      },
      {
        src: "/images/projects/doctor-dental/caries_detection_panoramic.jpg",
        label: "CARIES SCREENING",
        alt: "Panoramic dental radiograph highlighting detected dental caries regions with confidence scores",
        caption:
          "Localized caries detection overlay mapped onto individual tooth bounding regions.",
      },
      {
        src: "/images/projects/doctor-dental/disease_detection_multiclass.jpg",
        label: "MULTICLASS PATHOLOGY",
        alt: "Panoramic dental X-ray demonstrating multiclass pathology detection including caries and impacted teeth",
        caption:
          "Multiclass pathology screening identifying conditions such as caries, impacted teeth, and periapical findings.",
      },
    ],
  },
  {
    number: "02",
    id: "scan-to-excel",
    fileCode: "EXP_02.OCR",
    title: "Scan-to-Excel",
    category: "OCR / COMPUTER VISION / FULL-STACK APPLICATION",
    tier: "featured",
    githubUrl: "https://github.com/SID-2006/Scan-to-Excel",
    description:
      "A document digitization tool that extracts tabular data from scanned documents and images, allowing users to review and correct extracted information before exporting it to Excel.",
    capabilities: [
      "OCR-based text and table extraction.",
      "Image preprocessing using OpenCV.",
      "PaddleOCR integration.",
      "Manual correction of extracted table data.",
      "Excel export for structured data.",
      "Web interface for interacting with the extraction workflow.",
    ],
    workflowSteps: [
      "SCANNED DOCUMENT",
      "OCR EXTRACTION",
      "DATA CORRECTION",
      "EXCEL EXPORT",
    ],
    stack: ["Python", "OpenCV", "PaddleOCR", "Flask", "React"],
    images: [
      {
        src: "/images/projects/scan-to-excel/sample-table-scan.png",
        label: "TABLE INPUT SAMPLE",
        alt: "Scanned multi-column financial table document sample processed for OCR table extraction in Scan-to-Excel",
        caption:
          "Sample scanned tabular document used in the extraction, manual review, and Excel export pipeline.",
      },
    ],
  },
  {
    number: "03",
    id: "game-recommendation-system",
    fileCode: "EXP_03.REC",
    title: "Hybrid Game Recommendation System",
    category: "MACHINE LEARNING / RECOMMENDATION SYSTEMS",
    tier: "archive",
    githubUrl: "https://github.com/SID-2006/Game-Recommendation-System",
    liveUrl: "https://game-recommendation-system-31.streamlit.app/",
    description:
      "A personalized game recommendation system combining content-based filtering, playtime similarity, and mood-driven recommendations to improve game discovery.",
    capabilities: [
      "TF-IDF-based content similarity.",
      "K-Nearest Neighbors for playtime-based recommendations.",
      "Mood-based recommendation engine.",
      "K-Means clustering for user segmentation.",
      "Interactive Streamlit interface.",
    ],
    workflowSteps: [
      "TF-IDF CONTENT",
      "KNN PLAYTIME",
      "MOOD + K-MEANS",
      "HYBRID RANKING",
    ],
    stack: [
      "Python",
      "Scikit-learn",
      "TF-IDF",
      "KNN",
      "K-Means",
      "Streamlit",
    ],
  },
  {
    number: "04",
    id: "maintena-pro",
    fileCode: "EXP_04.PDM",
    title: "Maintena Pro",
    category: "PREDICTIVE MAINTENANCE / MACHINE LEARNING / DATA SCIENCE",
    tier: "archive",
    githubUrl: "https://github.com/SID-2006/Maintena-pro",
    liveUrl: "https://maintena-pro.streamlit.app/",
    description:
      "An industrial predictive maintenance and diagnostics platform for CNC milling equipment, combining machine learning, statistical analysis, and interactive monitoring to support equipment failure analysis.",
    capabilities: [
      "Machine failure prediction using supervised learning.",
      "Random Forest and Bagging model experiments.",
      "Linear regression for process temperature analysis.",
      "K-Means and Gaussian Mixture Model clustering.",
      "PCA-based visualization.",
      "Physics-informed failure rules.",
      "Interactive machine health prediction.",
      "Batch CSV diagnostics and data exploration.",
    ],
    metricGroups: [
      {
        title: "TUNED RANDOM FOREST",
        accent: "lime",
        metrics: [
          { label: "Accuracy", value: "97.4%" },
          { label: "Precision", value: "60.3%" },
          { label: "Recall", value: "68.6%" },
          { label: "F1 Score", value: "0.642" },
        ],
      },
      {
        title: "BAGGING CLASSIFIER",
        accent: "violet",
        metrics: [
          { label: "Accuracy", value: "98.2%" },
          { label: "Precision", value: "86.4%" },
          { label: "Recall", value: "55.9%" },
          { label: "F1 Score", value: "0.679" },
        ],
      },
    ],
    metricDisclaimer:
      "Class imbalance (~3.39% failure rate): accuracy alone is insufficient — precision, recall, and F1 reflect minority-class failure detection.",
    stack: ["Python", "Scikit-learn", "Streamlit", "Plotly", "Pandas"],
  },
  {
    number: "05",
    id: "ai-research-paper-summarizer",
    fileCode: "EXP_05.NLP",
    title: "AI Research Paper Summarizer",
    category: "GENERATIVE AI / NLP / DOCUMENT INTELLIGENCE",
    tier: "archive",
    githubUrl: "https://github.com/SID-2006/AI-Research-Paper-Summarizer",
    description:
      "An AI-focused Streamlit application that extracts text from PDF research papers to produce structured summaries, deeper analyses, interactive flowcharts, context-grounded Q&A, and PDF exports.",
    capabilities: [
      "PDF text extraction using pdfplumber across uploaded academic papers.",
      "Abstract, key-point, and conclusion summarization powered by Google Gemini.",
      "Full-paper context Q&A chat for answering targeted questions.",
      "Local A*-inspired heuristic sentence extractor (f(n) = g(n) + h(n)) with zero API calls.",
      "Interactive Mermaid.js paper structure flowchart generation.",
      "Formatted PDF export of summaries and analyses via Markdown and xhtml2pdf.",
    ],
    workflowSteps: [
      "PDFPLUMBER PARSE",
      "GEMINI + A* SCORING",
      "FLOWCHART + Q&A",
      "PDF EXPORT",
    ],
    stack: [
      "Python",
      "Streamlit",
      "Google Gemini",
      "pdfplumber",
      "Mermaid.js",
      "xhtml2pdf",
    ],
  },
  {
    number: "06",
    id: "cinescope",
    fileCode: "EXP_06.BDT",
    title: "CineScope",
    category: "BIG DATA / DATA ANALYTICS / VISUALIZATION",
    tier: "archive",
    githubUrl: "https://github.com/SID-2006/Movie-Performance-Analysis",
    liveUrl: "https://movie-performance-analysis.streamlit.app/",
    description:
      "A movie performance analysis project exploring approximately 45,466 movie records through distributed PySpark data processing, Spark SQL analytical queries, and interactive Plotly visualizations.",
    capabilities: [
      "Distributed processing of approximately 45,466 movie records with Apache Spark / PySpark.",
      "Preprocessing pipeline handling malformed records and nested JSON genre normalization.",
      "Spark SQL analytical queries for multi-attribute exploration and trends.",
      "Multi-page Streamlit analytics covering genres, budgets, revenues, ratings, and data quality.",
      "Interactive Plotly visualizations for exploring dataset patterns.",
    ],
    workflowSteps: [
      "45,466 RECORDS",
      "PYSPARK DATAFRAMES",
      "SPARK SQL QUERIES",
      "PLOTLY ANALYTICS",
    ],
    stack: [
      "Python",
      "Apache Spark",
      "PySpark",
      "Spark SQL",
      "Streamlit",
      "Plotly",
      "Pandas",
    ],
  },
] as const;

