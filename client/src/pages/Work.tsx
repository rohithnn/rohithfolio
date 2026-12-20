import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { Layout } from "@/components/Layout";
import { ProjectBlueprint } from "@/components/EditorialVisuals";
import {
  PROFILE,
  PROJECTS,
  type DomainFilter,
  type ProjectItem,
} from "@/data/portfolio";

const FILTERS: { id: DomainFilter; label: string }[] = [
  { id: "all", label: "All (05)" },
  { id: "robotics", label: "Robotics" },
  { id: "vision", label: "AI & Vision" },
  { id: "data", label: "Data Systems" },
];

export default function Work() {
  const [filter, setFilter] = useState<DomainFilter>("all");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.domain === filter);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <Layout>
      <section className="container-editorial pt-14 pb-20">
        <div className="max-w-2xl mb-10">
          <span className="font-mono-meta text-[11px] tracking-[0.14em] uppercase text-[#D94E28]">
            Selected Work · 2025–2026
          </span>
          <h1 className="font-serif-display text-4xl sm:text-6xl font-normal tracking-tight mt-2 mb-4">
            Projects &amp; <span className="italic">experiments.</span>
          </h1>
          <p className="text-base text-[#4A4640] leading-relaxed">
            A curated archive of robotics prototypes, computer vision models,
            and applied data systems. Click any card to inspect its highlights.
          </p>
        </div>

        {/* Filter Tabs */}
        <div
          className="flex flex-wrap gap-2 pb-8 mb-10 border-b border-[#DCD6CA]"
          role="tablist"
          aria-label="Filter projects"
        >
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.id)}
                className={`px-4 py-2 rounded-full font-mono-meta text-xs transition-colors cursor-pointer ${
                  active
                    ? "bg-[#171614] text-[#F5F2EB]"
                    : "bg-[#FBF9F4] border border-[#DCD6CA] text-[#4A4640] hover:border-[#171614]"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                onClick={() => setSelected(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(project);
                  }
                }}
                className={`group rounded-2xl border border-[#DCD6CA] bg-[#FBF9F4] overflow-hidden hover:border-[#171614] transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col ${
                  project.featured && filter === "all"
                    ? "md:col-span-2 md:grid md:grid-cols-2"
                    : ""
                }`}
              >
                <div
                  className={
                    project.featured && filter === "all"
                      ? "h-64 md:h-full"
                      : "h-56"
                  }
                >
                  <ProjectBlueprint variant={project.visual} />
                </div>

                <div className="p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between font-mono-meta text-[10px] tracking-[0.12em] uppercase text-[#787268] mb-3">
                      <span>{project.category}</span>
                      <span>
                        {project.number} · {project.year}
                      </span>
                    </div>
                    <h2 className="font-serif-display text-2xl sm:text-3xl font-normal tracking-tight group-hover:text-[#D94E28] transition-colors mb-3">
                      {project.title}
                    </h2>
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
                      Read notes <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-[#171614]/60 backdrop-blur-sm grid place-items-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-title"
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#FBF9F4] border border-[#DCD6CA] p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#DCD6CA]">
                <span className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[#787268]">
                  {selected.number} · {selected.category} · {selected.year}
                </span>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close modal"
                  className="p-2 rounded-full border border-[#DCD6CA] hover:bg-[#171614] hover:text-[#F5F2EB] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="h-52 rounded-xl overflow-hidden border border-[#DCD6CA] mb-6">
                <ProjectBlueprint variant={selected.visual} />
              </div>

              <h2
                id="case-study-title"
                className="font-serif-display text-3xl font-normal tracking-tight mb-2"
              >
                {selected.title}
              </h2>
              <div className="font-mono-meta text-xs text-[#D94E28] mb-4">
                {selected.role}
              </div>

              <p className="text-sm leading-relaxed text-[#4A4640] mb-6">
                {selected.summary}
              </p>

              <div className="mb-6">
                <h3 className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#787268] mb-3">
                  Key Highlights
                </h3>
                <ul className="space-y-2.5">
                  {selected.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-[#171614]"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#D94E28] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#DCD6CA]">
                <div className="flex flex-wrap gap-2">
                  {selected.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full bg-[#EBE6DC] font-mono-meta text-[10px] text-[#4A4640]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                    `Regarding ${selected.title}`
                  )}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#171614] text-[#F5F2EB] text-xs font-medium hover:bg-[#D94E28] transition-colors"
                >
                  Discuss this build <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
