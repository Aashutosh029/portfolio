export type AccentTone = "blue" | "orange";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  context: string;
  accent: AccentTone;
  problem: string;
  approach: string;
  whatIBuilt: string[];
  highlights: string[];
  techStack: string[];
  githubUrl: string | null;
  repoStatusLabel: string;
  demoUrl: string | null;
  demoStatusLabel: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  accent: AccentTone;
  description: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  detail: string;
  accent: AccentTone;
}

export interface CredentialItem {
  title: string;
  issuer: string;
  period?: string;
}

export const SITE_META = {
  name: "Aashutosh Goutam",
  role: "ML & Software Developer",
  tagline:
    "MCA student focused on Machine Learning, Data Science, RAG architectures, and production AI applications.",
  location: "Jaipur, Rajasthan",
  email: "aashutoshgoutam029@gmail.com",
  githubUrl: "https://github.com/Aashutosh029",
  githubHandle: "github.com/Aashutosh029",
  linkedinUrl: "https://www.linkedin.com/in/aashutosh-goutam-1a6a5b37b",
  linkedinHandle: "linkedin.com/in/aashutosh-goutam-1a6a5b37b",
  resumePath: "/resume.pdf",
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "kora",
    index: "01",
    title: "Kora",
    subtitle: "Hybrid RAG System for Research Papers",
    context: "Featured Capstone · Retrieval & Evaluation",
    accent: "blue",
    problem:
      "Dense-only vector search often misses exact technical terminology and citations in dense research PDFs, while ungrounded generation risks hallucinated answers.",
    approach:
      "Built a hybrid RAG pipeline combining BGE-M3 dense + sparse retrieval, Reciprocal Rank Fusion (RRF), cross-encoder reranking, session-isolated ingestion, pgvector HNSW indexing, citation-grounded generation, and explicit query refusal.",
    whatIBuilt: [
      "Built a Retrieval-Augmented Generation (RAG) system using BGE-M3 dense+sparse retrieval, Reciprocal Rank Fusion (RRF), and cross-encoder reranking.",
      "Developed session-isolated ingestion, pgvector HNSW search, citation-grounded generation, and query refusal.",
      "Improved Recall@5 from 0.88 -> 0.96, MRR from 0.742 -> 0.891, and nDCG@5 from 0.812 -> 0.934, with ~2x lower reranking latency.",
    ],
    highlights: [
      "Recall@5: 0.88 -> 0.96",
      "MRR: 0.742 -> 0.891",
      "nDCG@5: 0.812 -> 0.934",
      "~2x lower reranking latency",
    ],
    techStack: [
      "BGE-M3",
      "RRF",
      "Cross-Encoder Reranking",
      "pgvector",
      "FastAPI",
      "Streamlit",
      "Docker",
      "PostgreSQL",
      "Python",
    ],
    githubUrl: "https://github.com/Aashutosh029/rag-capstone",
    repoStatusLabel: "View on GitHub",
    demoUrl: null,
    demoStatusLabel: "Live Demo Pending",
  },
  {
    id: "kaggle-mentor-ai",
    index: "02",
    title: "Kaggle Mentor AI",
    subtitle: "Multi-Agent Data Science Assistant",
    context: "Kaggle & Google 5-Day AI Agents · July 2026",
    accent: "orange",
    problem:
      "Early-stage dataset exploration, baseline model selection, and reproducible EDA documentation require switching across fragmented notebooks, search tools, and scripts.",
    approach:
      "Architected a hierarchical multi-agent system powered by Google ADK and Gemini 2.5 Flash that orchestrates Kaggle dataset search, automated profiling, model-selection guidance, Python analysis tools, persistent SQLite sessions, and PDF/Markdown report export in Streamlit.",
    whatIBuilt: [
      "Built a hierarchical multi-agent AI system for dataset profiling, exploratory data analysis, and machine learning recommendations.",
      "Integrated Kaggle dataset search, automated profiling, model-selection guidance, and Python data analysis tools.",
      "Implemented persistent sessions and automated PDF/Markdown report generation through a Streamlit dashboard.",
    ],
    highlights: [
      "Hierarchical multi-agent workflow",
      "Persistent SQLite session memory",
      "Automated PDF & Markdown reports",
    ],
    techStack: [
      "Google ADK",
      "Gemini 2.5 Flash",
      "Streamlit",
      "SQLite",
      "Pandas",
      "Python",
    ],
    githubUrl: "https://github.com/Aashutosh029/Kaggle-Mentor-AI",
    repoStatusLabel: "View on GitHub",
    demoUrl: null,
    demoStatusLabel: "Live Demo Pending",
  },
  {
    id: "aquamind-ai",
    index: "03",
    title: "AquaMind AI",
    subtitle: "Groundwater Stress Model & Crop Recommendation",
    context: "1M1B Foundation — Green Skills & Applied AI · Jun–Aug 2026",
    accent: "blue",
    problem:
      "Regional agricultural planning across Rajasthan requires unifying fragmented groundwater telemetry, district constraints, and crop suitability rules into one reliable decision-support system.",
    approach:
      "Consolidated 33 districts, 19 crop profiles, 44 regional eligibility mappings, and 10 agro-climatic zones into a PostgreSQL Single Source of Truth, paired with a 4-class groundwater stress classifier (2021–2025 telemetry), a 22-class Random Forest crop pipeline, and a stabilized Streamlit–FastAPI stack.",
    whatIBuilt: [
      "Consolidated 33 districts, 19 crop profiles, 44 regional eligibility mappings, and 10 agro-climatic zones into a PostgreSQL-backed Single Source of Truth.",
      "Developed a 4-class groundwater stress classification model using 2021–2025 telemetry data and worked with a Random Forest crop recommendation pipeline trained across 22 crop classes.",
      "Supported production stabilization across the Streamlit–FastAPI stack, including ML pipeline validation, frontend synchronization, API validation, and UI/UX improvements.",
    ],
    highlights: [
      "4-class groundwater stress model (2021–2025)",
      "22-class Random Forest crop pipeline",
      "33 districts & 10 agro-climatic zones in PostgreSQL",
    ],
    techStack: [
      "PostgreSQL",
      "Scikit-learn",
      "Random Forest",
      "FastAPI",
      "Streamlit",
      "Python",
    ],
    githubUrl: "https://github.com/Aashutosh029/Aqua-mind-ai",
    repoStatusLabel: "View on GitHub",
    demoUrl: null,
    demoStatusLabel: "Live Demo Pending",
  },
  {
    id: "sign-language-recognition",
    index: "04",
    title: "Sign Language Recognition",
    subtitle: "Real-Time Hand Gesture Classification & TTS Mobile App",
    context: "Bachelor's Capstone · Computer Vision & Mobile",
    accent: "orange",
    problem:
      "Bridging real-time communication gaps requires low-latency on-device gesture recognition that translates hand signs into coherent words and spoken output without heavy cloud round-trips.",
    approach:
      "Trained a computer vision model with TensorFlow and OpenCV to classify A–Y hand gestures in real time, then integrated sequential word formation and text-to-speech synthesis inside a native Android application.",
    whatIBuilt: [
      "Developed a real-time computer vision system using OpenCV and TensorFlow to classify A–Y hand gestures.",
      "Integrated gesture recognition with word formation and real-time text-to-speech in an Android application.",
      "Achieved a reported 95% recognition accuracy.",
    ],
    highlights: [
      "A–Y real-time gesture classification",
      "Word formation + live Android TTS",
      "Reported 95% recognition accuracy",
    ],
    techStack: ["TensorFlow", "OpenCV", "Android", "Java", "Python"],
    githubUrl: "https://github.com/Aashutosh029/sign-language-detection-",
    repoStatusLabel: "View on GitHub",
    demoUrl: null,
    demoStatusLabel: "Live Demo Pending",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "ml-ai",
    category: "ML / AI",
    accent: "blue",
    description: "Applied machine learning, retrieval systems, and agentic workflows.",
    items: [
      "Scikit-learn",
      "TensorFlow",
      "OpenCV",
      "Random Forest",
      "Ridge Regression",
      "RAG & Embeddings",
      "BGE-M3 & Reranking",
      "Google ADK",
      "Gemini API",
      "Prompt Engineering",
    ],
  },
  {
    id: "backend",
    category: "Backend",
    accent: "orange",
    description: "API design, model serving, and interactive application layers.",
    items: ["Python", "FastAPI", "Flask", "Streamlit", "SQL", "Java (Android)"],
  },
  {
    id: "data",
    category: "Data",
    accent: "blue",
    description: "Data engineering, preprocessing, relational & vector storage.",
    items: [
      "Pandas",
      "NumPy",
      "EDA",
      "Feature Engineering",
      "Data Preprocessing",
      "PostgreSQL",
      "pgvector",
      "SQLite",
    ],
  },
  {
    id: "tools",
    category: "Tools",
    accent: "orange",
    description: "Containerization, version control, and experimentation environments.",
    items: ["Docker", "Git", "GitHub", "Jupyter Notebook"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "BIT Mesra, Jaipur Off-Campus",
    period: "2025 – 2027",
    detail: "Focus on Machine Learning, Data Science, and Scalable Software Engineering.",
    accent: "blue",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "GLS University, Ahmedabad",
    period: "2021 – 2024",
    detail: "CGPA: 7.38 / 10.0 · Capstone in Real-Time Sign Language Recognition.",
    accent: "orange",
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    title: "5-Day AI Agents: Intensive Vibe Coding Course",
    issuer: "Kaggle & Google",
    period: "July 2026",
  },
  {
    title: "Machine Learning Crash Course",
    issuer: "Google for Developers",
  },
  {
    title: "National AI Skilling Initiative — Phase I",
    issuer: "IICT, Google, YouTube & Ministry of I&B",
  },
  {
    title: "Python Essentials 1 & 2",
    issuer: "Cisco Networking Academy",
  },
];
