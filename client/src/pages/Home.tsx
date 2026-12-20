import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { Layout } from "@/components/Layout";
import { ProjectBlueprint } from "@/components/EditorialVisuals";
import { EXPERIENCE, PROFILE, PROJECTS } from "@/data/portfolio";

const MARQUEE_ITEMS = [
  "Robotics",
  "Autonomous Systems",
  "Computer Vision",
  "Federated AI",
  "Industrial Data",
  "Human–Computer Interaction",
  "Machine Learning",
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
};

export default function Home() {
  const [previewIdx, setPreviewIdx] = useState(0);
  const activePreview = PROJECTS[previewIdx] ?? PROJECTS[0];

  return (
    <Layout>
      {/* Editorial Hero */}
      <section className="container-editorial pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Column: Typography & Narrative */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2.5 font-mono-meta text-[11px] tracking-[0.12em] uppercase text-[#787268] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#D94E28]" />
              <span>
                {PROFILE.role} · {PROFILE.location}
              </span>
            </div>

            <h1 className="font-serif-display text-[clamp(44px,6.2vw,78px)] font-normal leading-[1.01] tracking-[-0.03em] text-[#171614] mb-6">
              Building intelligence for the{" "}
              <span className="italic text-[#D94E28]">real</span> world.
            </h1>

            <p className="text-base sm:text-lg leading-[1.75] text-[#4A4640] max-w-xl mb-8">
              I’m <strong className="font-semibold text-[#171614]">Rohith N</strong>,
              studying Robotics &amp; Artificial Intelligence at{" "}
              {PROFILE.college}. I like turning technical curiosity into
              tangible systems—from autonomous store robots to applied computer
              vision.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-12">
              <Link
                href="/work"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#171614] text-[#F5F2EB] text-sm font-medium hover:bg-[#D94E28] transition-colors"
              >
                Explore selected work
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#C6BFB0] bg-[#FBF9F4] text-[#171614] text-sm font-medium hover:border-[#171614] transition-colors"
              >
                About &amp; background
              </Link>
            </div>

            {/* Key Facts Strip */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-[#DCD6CA] max-w-xl">
              <div>
                <div className="font-mono-meta text-[10px] tracking-[0.1em] uppercase text-[#787268]">
                  Selected Builds
                </div>
                <div className="font-serif-display text-2xl sm:text-3xl mt-1">
                  05
                </div>
              </div>
              <div>
                <div className="font-mono-meta text-[10px] tracking-[0.1em] uppercase text-[#787268]">
                  Diploma GPA
                </div>
                <div className="font-serif-display text-2xl sm:text-3xl mt-1">
                  9.15<span className="text-base text-[#787268]">/10</span>
                </div>
              </div>
              <div>
                <div className="font-mono-meta text-[10px] tracking-[0.1em] uppercase text-[#787268]">
                  B.E. Class
                </div>
                <div className="font-serif-display text-2xl sm:text-3xl mt-1">
                  2028
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Live Interactive Project Dossier */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="rounded-2xl border border-[#DCD6CA] bg-[#FBF9F4] overflow-hidden shadow-[0_20px_50px_rgba(23,22,20,0.06)]">
              <div className="px-5 py-3.5 border-b border-[#DCD6CA] flex items-center justify-between">
                <span className="font-mono-meta text-[10px] tracking-[0.12em] uppercase text-[#787268]">
                  Live Archive Preview
                </span>
                <span className="font-mono-meta text-[10px] text-[#D94E28]">
                  {activePreview.number} / 05
                </span>
              </div>

              <div className="h-52 group">
                <ProjectBlueprint variant={activePreview.visual} />
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <div className="font-mono-meta text-[10px] uppercase tracking-[0.1em] text-[#787268]">
                      {activePreview.category}
                    </div>
                    <h2 className="font-serif-display text-xl font-normal mt-0.5">
                      {activePreview.title}
                    </h2>
                  </div>
                  <Link
                    href="/work"
                    className="shrink-0 w-9 h-9 rounded-full border border-[#DCD6CA] flex items-center justify-center hover:bg-[#171614] hover:text-[#F5F2EB] transition-colors"
                    aria-label={`Open ${activePreview.title} in Work`}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>

                <p className="text-xs leading-relaxed text-[#4A4640] mb-4 line-clamp-2">
                  {activePreview.summary}
                </p>

                {/* Interactive index switcher */}
                <div className="pt-3 border-t border-[#EBE6DC] space-y-1">
                  {PROJECTS.map((project, idx) => {
                    const isSelected = idx === previewIdx;
                    return (
                      <button
                        key={project.slug}
                        type="button"
                        onMouseEnter={() => setPreviewIdx(idx)}
                        onClick={() => setPreviewIdx(idx)}
                        className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-[#EBE6DC] text-[#171614]"
                            : "text-[#787268] hover:text-[#171614]"
                        }`}
                      >
                        <span className="flex items-center gap-2.5 text-xs font-medium truncate">
                          <span className="font-mono-meta text-[10px] text-[#D94E28]">
                            {project.number}
                          </span>
                          <span className="truncate">{project.title}</span>
                        </span>
                        <span className="font-mono-meta text-[10px] shrink-0">
                          {project.year}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Editorial Discipline Marquee */}
      <div className="border-y border-[#DCD6CA] bg-[#FBF9F4] py-4 overflow-hidden">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="inline-flex items-center gap-6 px-6 font-mono-meta text-[11px] tracking-[0.14em] uppercase text-[#4A4640]"
            >
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#D94E28]" />
            </span>
          ))}
        </div>
      </div>

      {/* Selected Work Highlights */}
      <motion.section
        className="container-editorial py-20 md:py-24"
        {...fadeUp}
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="font-mono-meta text-[11px] tracking-[0.14em] uppercase text-[#D94E28]">
              01 / Selected Builds
            </span>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-normal tracking-tight mt-2">
              Ideas made <span className="italic">tangible.</span>
            </h2>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-mono-meta text-xs uppercase tracking-[0.08em] text-[#171614] hover:text-[#D94E28] transition-colors"
          >
            View all 05 projects <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.slice(0, 3).map((project, idx) => (
            <Link
              key={project.slug}
              href="/work"
              className={`group rounded-2xl border border-[#DCD6CA] bg-[#FBF9F4] overflow-hidden hover:border-[#171614] transition-all duration-300 hover:-translate-y-1 ${
                idx === 0 ? "md:col-span-2 grid md:grid-cols-2" : "flex flex-col"
              }`}
            >
              <div className={idx === 0 ? "h-64 md:h-full" : "h-56"}>
                <ProjectBlueprint variant={project.visual} />
              </div>
              <div className="p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between font-mono-meta text-[10px] tracking-[0.12em] uppercase text-[#787268] mb-3">
                    <span>{project.category}</span>
                    <span>{project.number}</span>
                  </div>
                  <h3 className="font-serif-display text-2xl sm:text-3xl font-normal tracking-tight group-hover:text-[#D94E28] transition-colors mb-3">
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4A4640]">
                    {project.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 mt-6 pt-5 border-t border-[#EBE6DC]">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-[#EBE6DC] font-mono-meta text-[10px] text-[#4A4640]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono-meta text-[11px] text-[#171614] group-hover:text-[#D94E28]">
                    Inspect <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </motion.section>

      {/* About & Experience Snapshot */}
      <motion.section
        className="container-editorial py-16 border-t border-[#DCD6CA]"
        {...fadeUp}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4 mb-6">
              <img
                src="/rohith.jpg"
                alt={PROFILE.name}
                className="w-16 h-16 rounded-2xl object-cover object-top border border-[#DCD6CA] shadow-sm"
              />
              <div>
                <span className="font-mono-meta text-[11px] tracking-[0.14em] uppercase text-[#D94E28] block">
                  02 / Perspective
                </span>
                <span className="text-xs text-[#787268]">
                  {PROFILE.name} · {PROFILE.location}
                </span>
              </div>
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-normal tracking-tight mb-5">
              Curious by nature.{" "}
              <span className="italic">Engineer by practice.</span>
            </h2>
            <p className="text-sm leading-[1.8] text-[#4A4640] mb-6">
              After completing my Diploma in Information Science (9.15 / 10),
              I’m now pursuing Robotics &amp; AI at Bangalore Institute of
              Technology—bridging machine learning, computer vision, and
              real-world systems.
            </p>
            <blockquote className="pl-5 border-l-2 border-[#D94E28] py-1 mb-6">
              <p className="font-serif-display italic text-xl text-[#171614]">
                “{PROFILE.northStar}”
              </p>
            </blockquote>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#171614] hover:text-[#D94E28] transition-colors"
            >
              Read full background &amp; toolkit <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {EXPERIENCE.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl border border-[#DCD6CA] bg-[#FBF9F4] flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div>
                  <span className="font-mono-meta text-[10px] tracking-[0.12em] uppercase text-[#1F3B2E]">
                    {item.type}
                  </span>
                  <h3 className="font-serif-display text-xl font-normal mt-1">
                    {item.title}
                  </h3>
                  <p className="text-xs font-medium text-[#4A4640] mt-0.5">
                    {item.org} · {item.location}
                  </p>
                  <p className="text-sm text-[#4A4640] mt-2.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <span className="shrink-0 font-mono-meta text-[11px] text-[#787268] sm:text-right">
                  {item.period}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Warm Contact Callout */}
      <motion.section className="container-editorial pt-8 pb-4" {...fadeUp}>
        <div className="rounded-3xl bg-[#EBE6DC] border border-[#DCD6CA] p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[#1F3B2E] mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#D94E28]" />
              <span>Open for AI/ML Internships</span>
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-normal tracking-tight">
              Have an interesting problem or team? Let’s talk.
            </h2>
          </div>
          <Link
            href="/contact"
            className="shrink-0 inline-flex items-center gap-2.5 px-6 py-4 rounded-full bg-[#171614] text-[#F5F2EB] text-sm font-medium hover:bg-[#D94E28] transition-colors"
          >
            Go to Contact <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </motion.section>
    </Layout>
  );
}
