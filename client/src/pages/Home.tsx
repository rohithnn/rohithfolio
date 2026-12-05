import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Atom,
  BrainCircuit,
  BriefcaseBusiness,
  Check,
  Copy,
  Cpu,
  Eye,
  Github,
  GraduationCap,
  Mail,
  Menu,
  MoveUpRight,
  ScanFace,
  Sparkles,
  X,
} from "lucide-react";

type FilterGroup = "all" | "robotics" | "vision" | "data";

type Project = {
  number: string;
  title: string;
  category: string;
  filterGroup: Exclude<FilterGroup, "all">;
  description: string;
  highlights: string[];
  tags: string[];
  visual: "robot" | "health" | "apex" | "vision" | "access";
  icon: typeof Cpu;
  featured?: boolean;
};

const projects: Project[] = [
  {
    number: "01",
    title: "Autonomous order-picking robot",
    category: "ROBOTICS · AUTONOMY",
    filterGroup: "robotics",
    description:
      "A team-built AI-powered robot designed to pick orders and hand them over inside quick-commerce stores.",
    highlights: [
      "Designed autonomous navigation and object-handover workflow for compact retail aisles.",
      "Integrated perception and actuation pipelines for reliable real-world order fulfillment.",
      "Built collaboratively as an end-to-end physical AI prototype.",
    ],
    tags: ["Robotics", "Autonomous systems", "AI"],
    visual: "robot",
    icon: Cpu,
    featured: true,
  },
  {
    number: "02",
    title: "Swasthya AI",
    category: "PUBLIC HEALTH · FEDERATED AI",
    filterGroup: "data",
    description:
      "A public-health resource and supply-chain platform for real-time visibility into medicine stocks, emergency beds and medical-officer attendance across PHCs and CHCs.",
    highlights: [
      "Unified real-time inventory, bed capacity, and staffing telemetry across primary and community health centers.",
      "Structured around privacy-preserving federated AI principles for distributed health nodes.",
      "Focused on actionable operational visibility for rapid public-health response.",
    ],
    tags: ["Federated AI", "Health systems", "Supply chain"],
    visual: "health",
    icon: BrainCircuit,
  },
  {
    number: "03",
    title: "APEX-PI",
    category: "INDUSTRIAL DATA · PRODUCT INTELLIGENCE",
    filterGroup: "data",
    description:
      "Transforms raw supplier data into structured, searchable and compliant catalog records for industrial distribution.",
    highlights: [
      "Normalizes inconsistent, unstructured supplier feeds into standardized industrial schemas.",
      "Improves catalog searchability, compliance readiness, and downstream analytics.",
      "Built for high-volume B2B industrial product intelligence workflows.",
    ],
    tags: ["Data enrichment", "Industrial AI", "Catalogs"],
    visual: "apex",
    icon: Sparkles,
  },
  {
    number: "04",
    title: "Emotion recognition",
    category: "COMPUTER VISION · MAY 2025",
    filterGroup: "vision",
    description:
      "A computer-vision system for recognizing happy, sad and neutral expressions, with hands-on dataset preprocessing, manual annotation and model validation.",
    highlights: [
      "Curated and manually annotated facial expression samples for clean class balance.",
      "Implemented OpenCV preprocessing, feature extraction, and iterative validation.",
      "Benchmarked multi-class classification across happy, sad, and neutral states.",
    ],
    tags: ["Python", "OpenCV", "Classification"],
    visual: "vision",
    icon: ScanFace,
  },
  {
    number: "05",
    title: "Eye-controlled mouse",
    category: "ACCESSIBILITY · APR 2025",
    filterGroup: "vision",
    description:
      "A computer-vision interaction project presented at the 9th National Techno-Exhibition at Dr. Ambedkar Institute of Technology.",
    highlights: [
      "Translated real-time eye gaze and blink cues into hands-free cursor control.",
      "Designed to improve digital accessibility through low-cost webcam computer vision.",
      "Demonstrated live at the 9th National Techno-Exhibition, Dr. AIT.",
    ],
    tags: ["Computer vision", "Human–computer interaction"],
    visual: "access",
    icon: Eye,
  },
];

const filterOptions: { id: FilterGroup; label: string }[] = [
  { id: "all", label: "ALL (05)" },
  { id: "robotics", label: "ROBOTICS" },
  { id: "vision", label: "AI & VISION" },
  { id: "data", label: "DATA SYSTEMS" },
];

const skillGroups = [
  { label: "Languages", items: ["Python", "MATLAB · basic", "SQL"] },
  {
    label: "AI + machine learning",
    items: [
      "Regression",
      "Classification",
      "Data preprocessing",
      "Feature engineering",
      "Model evaluation",
    ],
  },
  {
    label: "Computer vision + data",
    items: [
      "OpenCV",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Scikit-learn",
      "Power BI",
    ],
  },
  { label: "Tools", items: ["Git", "GitHub", "Jupyter Notebook", "VS Code"] },
];

const navItems = [
  ["Work", "work"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Experience", "experience"],
  ["Contact", "contact"],
];

const sectionReveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.14 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
};

function ProjectArtwork({ variant }: { variant: Project["visual"] }) {
  return (
    <div className={`project-art art-${variant}`} aria-hidden="true">
      {variant === "robot" && (
        <div className="mini-robot-stage">
          <div className="mini-orbit mini-orbit-a" />
          <div className="mini-orbit mini-orbit-b" />
          <div className="robot-shadow" />
          <div className="mini-robot">
            <div className="robot-antenna" />
            <div className="robot-head">
              <i />
              <i />
              <b />
            </div>
            <div className="robot-neck" />
            <div className="robot-body">
              <span />
              <span />
              <span />
            </div>
            <div className="robot-arm robot-arm-left" />
            <div className="robot-arm robot-arm-right" />
            <div className="robot-wheel wheel-left" />
            <div className="robot-wheel wheel-right" />
          </div>
          <span className="art-label art-label-top">AUTONOMOUS / 01</span>
          <span className="art-label art-label-bottom">
            PICK · NAVIGATE · HANDOVER
          </span>
        </div>
      )}
      {variant === "health" && (
        <div className="health-map">
          <div className="health-ring ring-1" />
          <div className="health-ring ring-2" />
          <div className="health-node node-center">
            <span>+</span>
          </div>
          <div className="health-node node-one">Rx</div>
          <div className="health-node node-two">24</div>
          <div className="health-node node-three">PHC</div>
          <div className="health-line line-one" />
          <div className="health-line line-two" />
          <div className="health-line line-three" />
          <span className="art-label art-label-top">LIVE RESOURCE NETWORK</span>
          <span className="art-label art-label-bottom">
            VISIBILITY ACROSS EVERY CENTRE
          </span>
        </div>
      )}
      {variant === "apex" && (
        <div className="data-stack">
          <div className="data-card data-back">
            <span>RAW FEED</span>
            <i />
            <i />
            <i />
          </div>
          <div className="data-card data-front">
            <span>
              CATALOG RECORD <b>✓</b>
            </span>
            <i />
            <i />
            <i />
            <div className="data-pills">
              <b />
              <b />
              <b />
            </div>
          </div>
          <div className="data-orbit" />
          <span className="art-label art-label-top">FROM RAW TO READY</span>
          <span className="art-label art-label-bottom">
            STRUCTURED · SEARCHABLE · COMPLIANT
          </span>
        </div>
      )}
      {variant === "vision" && (
        <div className="vision-scan">
          <div className="scan-frame">
            <div className="scan-face">
              <i />
              <i />
              <b />
              <span />
              <em />
            </div>
            <div className="scan-corner corner-a" />
            <div className="scan-corner corner-b" />
            <div className="scan-corner corner-c" />
            <div className="scan-corner corner-d" />
            <div className="scan-line" />
          </div>
          <div className="emotion-readout">
            <span>CLASSIFICATION</span>
            <b>
              HAPPY <i>86%</i>
            </b>
            <b>
              SAD <i>08%</i>
            </b>
            <b>
              NEUTRAL <i>06%</i>
            </b>
          </div>
        </div>
      )}
      {variant === "access" && (
        <div className="access-art">
          <div className="access-eye">
            <div className="eye-iris" />
            <div className="eye-pupil" />
          </div>
          <div className="cursor-path">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="pointer-shape">
            <ArrowUpRight size={34} />
          </div>
          <span className="art-label art-label-top">EYES → INTENT</span>
          <span className="art-label art-label-bottom">
            ACCESS THROUGH VISION
          </span>
        </div>
      )}
    </div>
  );
}

function HeroMachine() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: Math.round(nx * 16), y: Math.round(ny * -14) });
  };

  return (
    <motion.div
      className="hero-machine"
      aria-label="Decorative animated 3D illustration of a robotics sensor module"
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
    >
      <div className="machine-halo" />
      <div className="machine-orbit orbit-one">
        <span />
      </div>
      <div className="machine-orbit orbit-two">
        <span />
      </div>
      <div className="machine-orbit orbit-three" />
      <div className="machine-platform">
        <div />
        <div />
      </div>
      <div className="sensor-shadow" />
      <div
        className="sensor-unit transition-transform duration-300 ease-out"
        style={{
          transform: `rotateY(${-28 + tilt.x}deg) rotateX(${13 + tilt.y}deg) rotateZ(-5deg)`,
        }}
      >
        <div className="sensor-top">
          <span />
          <span />
          <span />
        </div>
        <div className="sensor-side">
          <div className="sensor-port" />
          <div className="sensor-grille">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className="sensor-face">
          <div className="sensor-rim">
            <div className="sensor-lens">
              <div className="lens-glint" />
              <div className="lens-core" />
            </div>
          </div>
          <div className="sensor-led" />
          <div className="sensor-screw screw-one" />
          <div className="sensor-screw screw-two" />
          <span>R / AI</span>
        </div>
      </div>
      <div className="float-chip chip-coordinate">
        <span>● SYSTEM ONLINE</span>
        <b>12.97° N&nbsp; 77.59° E</b>
      </div>
      <div className="float-chip chip-signal">
        <div className="signal-wave">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <span>VISION ACTIVE</span>
      </div>
      <div className="machine-caption">
        <span>FIG 01</span>
        <span>PERCEPTION MODULE / 3D STUDY</span>
      </div>
    </motion.div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header site-header-sticky">
      <a href="#top" className="brand" aria-label="Rohith N home">
        <span className="brand-mark">
          <span />
          <span />
          <span />
        </span>
        <span>
          ROHITH<span className="brand-dot">.</span>N
        </span>
      </a>
      <nav
        className={open ? "main-nav nav-open" : "main-nav"}
        aria-label="Main navigation"
      >
        {navItems.map(([label, href]) => (
          <a key={href} href={`#${href}`} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a className="nav-contact" href="mailto:rohithn016@gmail.com">
          Let’s talk <MoveUpRight size={14} />
        </a>
      </nav>
      <button
        className="menu-toggle"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<FilterGroup>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.filterGroup === activeFilter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--spot-x",
      `${e.clientX - rect.left}px`
    );
    e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("rohithn016@gmail.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = "mailto:rohithn016@gmail.com";
    }
  };

  return (
    <main id="top">
      <motion.div className="scroll-progress-bar" style={{ scaleX }} />
      <Header />

      <section className="hero section-wrap">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="eyebrow">
            <span className="status-dot" /> ROBOTICS · AI · COMPUTER VISION{" "}
            <span className="eyebrow-line" />
          </div>
          <h1>
            Building intelligence
            <br />
            for the{" "}
            <span className="hero-accent">
              real world<span className="accent-period">.</span>
            </span>
          </h1>
          <p className="hero-intro">
            I’m <strong>Rohith N</strong> — a robotics &amp; AI undergraduate
            exploring the space where machines meet meaningful problems.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#work">
              Explore my work <ArrowDownRight size={17} />
            </a>
            <a className="button-text" href="mailto:rohithn016@gmail.com">
              Get in touch <ArrowUpRight size={15} />
            </a>
          </div>
          <div className="hero-meta">
            <span>
              <b>01</b> / 05&nbsp; SELECTED BUILDS
            </span>
            <span className="meta-rule" />
            <span>BENGALURU, INDIA</span>
            <span className="meta-rule hidden sm:inline-block" />
            <span className="hidden sm:inline-block text-[#93eee0]">
              OPEN TO AI/ML INTERNSHIPS
            </span>
          </div>
        </motion.div>
        <HeroMachine />
        <a className="scroll-cue" href="#work">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={15} />
        </a>
        <div className="hero-vertical">
          ROBOTICS &amp; ARTIFICIAL INTELLIGENCE&nbsp; / &nbsp;2028
        </div>
      </section>

      <motion.section
        id="work"
        className="work-section section-wrap"
        {...sectionReveal}
      >
        <div className="section-heading">
          <div>
            <span className="section-index">01 / SELECTED WORK</span>
            <h2>
              Ideas made <span>tangible.</span>
            </h2>
          </div>
          <p>
            From autonomous machines to applied computer vision, a few things
            I’ve been building and learning.
          </p>
        </div>

        <div
          className="filter-bar"
          role="tablist"
          aria-label="Filter projects by domain"
        >
          {filterOptions.map((option) => {
            const active = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(option.id)}
                className={`filter-pill ${active ? "filter-pill-active" : ""}`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <motion.div layout className="project-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const Icon = project.icon;
              return (
                <motion.article
                  layout
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className={`project-card project-card-interactive ${
                    project.featured && activeFilter === "all"
                      ? "project-featured"
                      : ""
                  }`}
                  key={project.number}
                  onMouseMove={handleCardMouseMove}
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                >
                  <ProjectArtwork variant={project.visual} />
                  <div className="project-content">
                    <div className="project-overline">
                      <span>{project.category}</span>
                      <span className="project-number">{project.number}</span>
                    </div>
                    <div className="project-title-row">
                      <h3>{project.title}</h3>
                      <span className="project-icon">
                        <Icon size={17} />
                      </span>
                    </div>
                    <p>{project.description}</p>
                    <div className="project-footer-row">
                      <div className="tag-row">
                        {project.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      <span className="project-inspect">
                        INSPECT <ArrowUpRight size={12} />
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </motion.section>

      <motion.section
        id="about"
        className="about-section section-wrap"
        {...sectionReveal}
      >
        <div className="about-intro">
          <span className="section-index">
            02 / THE PERSON BEHIND THE PROJECTS
          </span>
          <h2>
            Curious by nature.
            <br />
            <span>Engineer by practice.</span>
          </h2>
          <p>
            I’m studying Robotics and Artificial Intelligence at Bangalore
            Institute of Technology. I like translating technical curiosity into
            useful things — whether that’s a robot moving through a store, or a
            vision model reading a human expression.
          </p>
          <p>
            After a diploma in Information Science, I’m building depth across
            machine learning, computer vision and intelligent systems. I’m
            currently looking for an AI/ML internship where I can contribute,
            learn quickly and build with a thoughtful team.
          </p>
          <a className="button-text" href="mailto:rohithn016@gmail.com">
            Let’s build something useful <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="about-facts">
          <div className="fact-card fact-card-hover">
            <span className="fact-symbol">
              <GraduationCap size={21} />
            </span>
            <span className="fact-label">CURRENTLY</span>
            <h3>Robotics &amp; AI</h3>
            <p>B.E. · Bangalore Institute of Technology · Expected 2028</p>
          </div>
          <div className="fact-card fact-highlight fact-card-hover">
            <span className="fact-symbol">
              <Atom size={21} />
            </span>
            <span className="fact-label">FOUNDATION</span>
            <h3>
              9.15 <small>/ 10</small>
            </h3>
            <p>Diploma in Information Science · PVP Polytechnic · 2025</p>
          </div>
          <div className="fact-quote">
            <span>“</span>
            <p>Build things that sense, think, and make a difference.</p>
            <i>MY NORTH STAR</i>
          </div>
        </div>
      </motion.section>

      <motion.section
        id="skills"
        className="skills-section section-wrap"
        {...sectionReveal}
      >
        <div className="section-heading skills-heading">
          <div>
            <span className="section-index">03 / TOOLKIT</span>
            <h2>
              What I work <span>with.</span>
            </h2>
          </div>
          <p>A practical toolkit for exploring data, models and machines.</p>
        </div>
        <div className="skills-layout">
          <div className="skills-stamp">
            <div>
              <Cpu size={35} strokeWidth={1.15} />
              <span>
                AI
                <br />/ ML
              </span>
            </div>
            <p>
              LEARNING BY
              <br />
              BUILDING
            </p>
          </div>
          <div className="skill-groups">
            {skillGroups.map((group) => (
              <div className="skill-row skill-row-interactive" key={group.label}>
                <h3>{group.label}</h3>
                <div className="tag-row">
                  {group.items.map((item) => (
                    <span className="skill-tag-pill" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        id="experience"
        className="experience-section section-wrap"
        {...sectionReveal}
      >
        <div className="section-heading">
          <div>
            <span className="section-index">04 / EXPERIENCE &amp; LEARNING</span>
            <h2>
              Always in <span>motion.</span>
            </h2>
          </div>
          <p>
            Early-career experience, hands-on learning and a few challenges
            along the way.
          </p>
        </div>
        <div className="timeline">
          <article className="timeline-item timeline-item-hover">
            <div className="timeline-date">JUL 2024 — APR 2025</div>
            <div className="timeline-marker">
              <BriefcaseBusiness size={15} />
            </div>
            <div className="timeline-copy">
              <span className="timeline-type">INDUSTRY EXPERIENCE</span>
              <h3>AI &amp; ML / Data Science Intern</h3>
              <p className="timeline-org">
                Scontinent Technologies Pvt. Ltd. <span>· Bengaluru</span>
              </p>
              <p>
                Gained hands-on exposure to real-time AI projects and
                participated in experimental validation and system optimization.
              </p>
            </div>
          </article>
          <article className="timeline-item timeline-item-hover">
            <div className="timeline-date">2025 — 2028</div>
            <div className="timeline-marker">
              <GraduationCap size={15} />
            </div>
            <div className="timeline-copy">
              <span className="timeline-type">UNDERGRADUATE STUDY</span>
              <h3>B.E. · Robotics &amp; Artificial Intelligence</h3>
              <p className="timeline-org">
                Bangalore Institute of Technology <span>· Expected 2028</span>
              </p>
              <p>
                Exploring robotics, intelligent systems and the foundations of
                artificial intelligence.
              </p>
            </div>
          </article>
          <article className="timeline-item timeline-item-hover">
            <div className="timeline-date">2025</div>
            <div className="timeline-marker">
              <Check size={15} />
            </div>
            <div className="timeline-copy">
              <span className="timeline-type">DIPLOMA · GPA 9.15 / 10</span>
              <h3>Diploma · Information Science</h3>
              <p className="timeline-org">
                PVP Polytechnic · Department of Technical Education
              </p>
              <p>
                Built a foundation in information science before continuing into
                robotics and AI.
              </p>
            </div>
          </article>
        </div>
      </motion.section>

      <motion.section
        className="extras-section section-wrap"
        {...sectionReveal}
      >
        <div className="extras-heading">
          <span className="section-index">05 / OUTSIDE THE CLASSROOM</span>
          <h2>
            Learning by <span>doing.</span>
          </h2>
        </div>
        <div className="extras-columns">
          <div className="extra-column">
            <h3>Hackathons &amp; competitions</h3>
            <div className="extra-entry">
              <span>SEP 2026</span>
              <p>
                <strong>DSUDevHack 3.0</strong>
                <br />
                36-hour hackathon · Dayananda Sagar University
              </p>
            </div>
            <div className="extra-entry">
              <span>MAR 2026</span>
              <p>
                <strong>Robo Race · Build for Bengaluru</strong>
                <br />
                NOTARC · Participated with a robotic prototype
              </p>
            </div>
          </div>
          <div className="extra-column">
            <h3>Selected training</h3>
            <div className="extra-entry">
              <span>NOV 2026</span>
              <p>
                <strong>PLC hands-on workshop</strong>
                <br />
                Tech Topia 2.0 · Bangalore Institute of Technology
              </p>
            </div>
            <div className="extra-entry">
              <span>FEB 2026</span>
              <p>
                <strong>Robotics &amp; Controls Job Simulation</strong>
                <br />
                Johnson &amp; Johnson · Forage
              </p>
            </div>
            <div className="extra-entry">
              <span>SEP 2026</span>
              <p>
                <strong>AI-Powered F1 Analytics Agent</strong>
                <br />
                Labs: OnAir · McLaren Racing
              </p>
            </div>
            <div className="extra-entry">
              <span>2024–25</span>
              <p>
                <strong>AI, data science &amp; app development</strong>
                <br />
                DataMites · Great Learning · SkillEcted
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        id="contact"
        className="contact-section section-wrap"
        {...sectionReveal}
      >
        <div className="contact-orbit contact-orbit-a" />
        <div className="contact-orbit contact-orbit-b" />
        <div className="contact-copy">
          <span className="section-index">06 / YOUR NEXT AI/ML INTERN?</span>
          <h2>
            Let’s make
            <br />
            the future <span>work.</span>
          </h2>
          <p>
            Open to AI/ML internship opportunities, thoughtful collaborations
            and conversations about intelligent systems.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a className="button-primary" href="mailto:rohithn016@gmail.com">
              Start a conversation <ArrowRight size={17} />
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="copy-email-btn"
            >
              {copiedEmail ? (
                <>
                  <Check size={14} className="text-[#dcff62]" />
                  <span>COPIED EMAIL</span>
                </>
              ) : (
                <>
                  <Copy size={14} />
                  <span>COPY EMAIL</span>
                </>
              )}
            </button>
          </div>
        </div>
        <div className="contact-details">
          <a href="mailto:rohithn016@gmail.com">
            <Mail size={16} /> rohithn016@gmail.com <ArrowUpRight size={14} />
          </a>
          <a
            href="https://linkedin.com/in/rohithn016"
            target="_blank"
            rel="noreferrer"
          >
            <MoveUpRight size={16} /> LinkedIn <ArrowUpRight size={14} />
          </a>
          <a
            href="https://github.com/rohithnn"
            target="_blank"
            rel="noreferrer"
          >
            <Github size={16} /> GitHub <ArrowUpRight size={14} />
          </a>
          <span className="contact-location">
            BENGALURU, KARNATAKA · INDIA
          </span>
        </div>
      </motion.section>

      <footer className="site-footer section-wrap">
        <a href="#top" className="brand footer-brand">
          <span className="brand-mark">
            <span />
            <span />
            <span />
          </span>
          <span>
            ROHITH<span className="brand-dot">.</span>N
          </span>
        </a>
        <span>DESIGNED TO THINK BEYOND THE SCREEN.</span>
        <a href="#top" className="back-top">
          BACK TO TOP <ArrowUp size={13} />
        </a>
        <span className="footer-year">© 2026</span>
      </footer>

      {/* Project Telemetry Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="project-modal-panel"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
            >
              <span className="scan-corner corner-a" />
              <span className="scan-corner corner-b" />
              <span className="scan-corner corner-c" />
              <span className="scan-corner corner-d" />

              <div className="flex items-center justify-between border-b border-[#2a322d] pb-4 mb-5">
                <span className="font-['DM_Mono',monospace] text-[10px] tracking-[0.14em] text-[#93eee0]">
                  BUILD // {selectedProject.number} · {selectedProject.category}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 border border-[#2a322d] text-[#9aa29b] hover:text-[#dcff62] hover:border-[#dcff62] transition-colors cursor-pointer"
                  aria-label="Close project details"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="mb-5 overflow-hidden border border-[#272f2a]">
                <ProjectArtwork variant={selectedProject.visual} />
              </div>

              <h3
                id="modal-project-title"
                className="font-['Space_Grotesk',sans-serif] text-2xl sm:text-3xl font-semibold tracking-[-0.035em] text-[#eff2eb] mb-3"
              >
                {selectedProject.title}
              </h3>

              <p className="text-sm leading-relaxed text-[#9aa29b] mb-5">
                {selectedProject.description}
              </p>

              <div className="mb-6">
                <div className="font-['DM_Mono',monospace] text-[9px] tracking-[0.14em] text-[#67716a] mb-2.5">
                  SYSTEM HIGHLIGHTS
                </div>
                <ul className="space-y-2">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#d2d7d1]"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#dcff62] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#2a322d]">
                <div className="tag-row !mt-0">
                  {selectedProject.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <a
                  href={`mailto:rohithn016@gmail.com?subject=${encodeURIComponent(
                    `Regarding: ${selectedProject.title}`
                  )}`}
                  className="button-primary"
                >
                  Discuss this build <ArrowUpRight size={15} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
