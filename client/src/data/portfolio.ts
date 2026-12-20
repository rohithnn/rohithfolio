export type DomainFilter = "all" | "robotics" | "vision" | "data";

export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  category: string;
  year: string;
  domain: Exclude<DomainFilter, "all">;
  summary: string;
  role: string;
  highlights: string[];
  tags: string[];
  visual: "robot" | "health" | "apex" | "vision" | "access";
  featured?: boolean;
}

export const PROFILE = {
  name: "Rohith N",
  monogram: "RN",
  role: "Robotics & AI Undergraduate",
  location: "Bengaluru, India",
  availability: "Open to AI/ML Internships",
  email: "rohithn016@gmail.com",
  linkedin: "https://linkedin.com/in/rohithn016",
  github: "https://github.com/rohithnn",
  degree: "B.E. in Robotics & Artificial Intelligence",
  college: "Bangalore Institute of Technology",
  gradYear: "2028",
  diploma: "Diploma in Information Science (9.15 / 10)",
  polytechnic: "PVP Polytechnic · 2025",
  northStar: "Build things that sense, think, and make a difference.",
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: "autonomous-order-picking-robot",
    number: "01",
    title: "Autonomous order-picking robot",
    category: "Robotics & Autonomy",
    year: "2026",
    domain: "robotics",
    summary:
      "A team-built AI-powered robot designed to pick orders and hand them over inside quick-commerce stores.",
    role: "Robotics & Perception Prototype",
    highlights: [
      "Designed autonomous navigation and object-handover workflow tailored for compact retail aisles.",
      "Integrated perception and actuation pipelines for reliable real-world order fulfillment.",
      "Built collaboratively as an end-to-end physical AI prototype from concept to live testing.",
    ],
    tags: ["Robotics", "Autonomous Systems", "Physical AI"],
    visual: "robot",
    featured: true,
  },
  {
    slug: "swasthya-ai",
    number: "02",
    title: "Swasthya AI",
    category: "Public Health · Federated AI",
    year: "2026",
    domain: "data",
    summary:
      "A public-health resource and supply-chain platform for real-time visibility into medicine stocks, emergency beds and medical-officer attendance across PHCs and CHCs.",
    role: "System Architecture & AI Design",
    highlights: [
      "Unified real-time inventory, bed capacity, and staffing visibility across primary and community health centers.",
      "Structured around privacy-preserving federated AI principles for distributed health nodes.",
      "Focused on actionable operational clarity for rapid public-health coordination.",
    ],
    tags: ["Federated AI", "Health Systems", "Supply Chain"],
    visual: "health",
  },
  {
    slug: "apex-pi",
    number: "03",
    title: "APEX-PI",
    category: "Industrial Data · Product Intelligence",
    year: "2025",
    domain: "data",
    summary:
      "Transforms raw supplier data into structured, searchable and compliant catalog records for industrial distribution.",
    role: "Data Enrichment & Pipeline Design",
    highlights: [
      "Normalizes inconsistent, unstructured supplier feeds into standardized industrial schemas.",
      "Improves catalog searchability, compliance readiness, and downstream analytics.",
      "Built for high-volume B2B industrial product intelligence workflows.",
    ],
    tags: ["Data Enrichment", "Industrial AI", "Catalogs"],
    visual: "apex",
  },
  {
    slug: "emotion-recognition",
    number: "04",
    title: "Emotion recognition",
    category: "Computer Vision",
    year: "May 2025",
    domain: "vision",
    summary:
      "A computer-vision system for recognizing happy, sad and neutral expressions, with hands-on dataset preprocessing, manual annotation and model validation.",
    role: "ML & Computer Vision",
    highlights: [
      "Curated and manually annotated facial expression samples for balanced training classes.",
      "Implemented OpenCV preprocessing, feature extraction, and iterative validation.",
      "Benchmarked multi-class classification across happy, sad, and neutral states.",
    ],
    tags: ["Python", "OpenCV", "Classification"],
    visual: "vision",
  },
  {
    slug: "eye-controlled-mouse",
    number: "05",
    title: "Eye-controlled mouse",
    category: "Accessibility · HCI",
    year: "Apr 2025",
    domain: "vision",
    summary:
      "A computer-vision interaction project presented at the 9th National Techno-Exhibition at Dr. Ambedkar Institute of Technology.",
    role: "Computer Vision & HCI",
    highlights: [
      "Translated real-time eye gaze and blink cues into hands-free cursor control.",
      "Designed to improve digital accessibility using standard webcam computer vision.",
      "Demonstrated live at the 9th National Techno-Exhibition, Dr. AIT.",
    ],
    tags: ["Computer Vision", "Human–Computer Interaction"],
    visual: "access",
  },
];

export const SKILL_GROUPS = [
  {
    label: "Languages",
    items: ["Python", "MATLAB (Basic)", "SQL"],
  },
  {
    label: "AI & Machine Learning",
    items: [
      "Regression",
      "Classification",
      "Data Preprocessing",
      "Feature Engineering",
      "Model Evaluation",
    ],
  },
  {
    label: "Computer Vision & Data",
    items: [
      "OpenCV",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Scikit-learn",
      "Power BI",
    ],
  },
  {
    label: "Developer Tools",
    items: ["Git", "GitHub", "Jupyter Notebook", "VS Code"],
  },
];

export const EXPERIENCE = [
  {
    period: "Jul 2024 — Apr 2025",
    type: "Industry Experience",
    title: "AI & ML / Data Science Intern",
    org: "Scontinent Technologies Pvt. Ltd.",
    location: "Bengaluru",
    description:
      "Gained hands-on exposure to real-time AI projects and participated in experimental validation and system optimization.",
  },
  {
    period: "2025 — 2028",
    type: "Undergraduate Study",
    title: "B.E. · Robotics & Artificial Intelligence",
    org: "Bangalore Institute of Technology",
    location: "Expected 2028",
    description:
      "Exploring robotics, intelligent systems and the mathematical foundations of artificial intelligence.",
  },
  {
    period: "2025",
    type: "Diploma · GPA 9.15 / 10",
    title: "Diploma · Information Science",
    org: "PVP Polytechnic",
    location: "Dept. of Technical Education",
    description:
      "Built a strong engineering foundation in information science before continuing into robotics and AI.",
  },
];

export const HACKATHONS = [
  {
    date: "Sep 2026",
    title: "DSUDevHack 3.0",
    detail: "36-hour hackathon · Dayananda Sagar University",
  },
  {
    date: "Mar 2026",
    title: "Robo Race · Build for Bengaluru",
    detail: "NOTARC · Participated with a robotic prototype",
  },
];

export const TRAINING = [
  {
    date: "Nov 2026",
    title: "PLC hands-on workshop",
    detail: "Tech Topia 2.0 · Bangalore Institute of Technology",
  },
  {
    date: "Feb 2026",
    title: "Robotics & Controls Job Simulation",
    detail: "Johnson & Johnson · Forage",
  },
  {
    date: "Sep 2026",
    title: "AI-Powered F1 Analytics Agent",
    detail: "Labs: OnAir · McLaren Racing",
  },
  {
    date: "2024–25",
    title: "AI, data science & app development",
    detail: "DataMites · Great Learning · SkillEcted",
  },
];
