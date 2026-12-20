import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Layout } from "@/components/Layout";
import {
  EXPERIENCE,
  HACKATHONS,
  PROFILE,
  SKILL_GROUPS,
  TRAINING,
} from "@/data/portfolio";

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
};

export default function About() {
  return (
    <Layout>
      <section className="container-editorial pt-14 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <span className="font-mono-meta text-[11px] tracking-[0.14em] uppercase text-[#D94E28]">
              About · {PROFILE.name}
            </span>
            <h1 className="font-serif-display text-4xl sm:text-6xl font-normal tracking-tight mt-2 mb-6 leading-[1.06]">
              Curious by nature.{" "}
              <span className="italic">Engineer by practice.</span>
            </h1>
            <div className="space-y-4 text-base leading-[1.8] text-[#4A4640] max-w-2xl">
              <p>
                I’m studying Robotics and Artificial Intelligence at{" "}
                <strong className="font-semibold text-[#171614]">
                  {PROFILE.college}
                </strong>
                . I like translating technical curiosity into useful things—whether
                that’s a robot navigating a store aisle, or a computer vision
                model reading human intent.
              </p>
              <p>
                Before starting my B.E., I earned a Diploma in Information
                Science at PVP Polytechnic (9.15 / 10 GPA) and interned at
                Scontinent Technologies Pvt. Ltd. working on real-time AI
                validation and optimization.
              </p>
              <p>
                I’m currently looking for an{" "}
                <strong className="font-semibold text-[#171614]">
                  AI/ML internship
                </strong>{" "}
                where I can contribute, learn quickly, and build thoughtful
                systems with an engineering team.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="rounded-2xl border border-[#DCD6CA] bg-[#FBF9F4] overflow-hidden sm:col-span-2 lg:col-span-1">
              <div className="aspect-[4/4.3] overflow-hidden bg-[#EBE6DC]">
                <img
                  src="/rohith.jpg"
                  alt={PROFILE.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="px-5 py-3 flex items-center justify-between border-t border-[#DCD6CA]">
                <span className="text-xs font-medium text-[#171614]">
                  {PROFILE.name}
                </span>
                <span className="font-mono-meta text-[10px] uppercase tracking-[0.1em] text-[#787268]">
                  {PROFILE.location}
                </span>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-[#DCD6CA] bg-[#FBF9F4]">
              <div className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[#787268]">
                Currently Studying
              </div>
              <div className="font-serif-display text-2xl mt-2">
                Robotics &amp; AI
              </div>
              <p className="text-xs text-[#4A4640] mt-1">
                B.E. · Bangalore Institute of Technology · Expected 2028
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-[#DCD6CA] bg-[#FBF9F4]">
              <div className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[#1F3B2E]">
                Academic Foundation
              </div>
              <div className="font-serif-display text-2xl mt-2">
                9.15 <span className="text-base text-[#787268]">/ 10 GPA</span>
              </div>
              <p className="text-xs text-[#4A4640] mt-1">
                Diploma in Information Science · PVP Polytechnic · 2025
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#EBE6DC] border border-[#DCD6CA] sm:col-span-2 lg:col-span-1">
              <div className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[#D94E28] mb-2">
                North Star
              </div>
              <p className="font-serif-display italic text-xl text-[#171614]">
                “{PROFILE.northStar}”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Toolkit */}
      <motion.section
        className="container-editorial py-16 border-t border-[#DCD6CA]"
        {...fadeUp}
      >
        <div className="mb-10">
          <span className="font-mono-meta text-[11px] tracking-[0.14em] uppercase text-[#D94E28]">
            Toolkit
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-normal tracking-tight mt-2">
            What I work <span className="italic">with.</span>
          </h2>
        </div>

        <div className="border-t border-[#DCD6CA]">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.label}
              className="py-6 border-b border-[#DCD6CA] grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
            >
              <h3 className="md:col-span-4 text-sm font-semibold text-[#171614]">
                {group.label}
              </h3>
              <div className="md:col-span-8 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-3.5 py-1.5 rounded-full border border-[#DCD6CA] bg-[#FBF9F4] font-mono-meta text-xs text-[#4A4640] hover:border-[#171614] hover:text-[#171614] transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Experience & Education */}
      <motion.section
        className="container-editorial py-16 border-t border-[#DCD6CA]"
        {...fadeUp}
      >
        <div className="mb-10">
          <span className="font-mono-meta text-[11px] tracking-[0.14em] uppercase text-[#D94E28]">
            Experience &amp; Education
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-normal tracking-tight mt-2">
            Always in <span className="italic">motion.</span>
          </h2>
        </div>

        <div className="space-y-4">
          {EXPERIENCE.map((item) => (
            <div
              key={item.title}
              className="p-6 sm:p-8 rounded-2xl border border-[#DCD6CA] bg-[#FBF9F4] grid grid-cols-1 md:grid-cols-12 gap-4"
            >
              <div className="md:col-span-3 font-mono-meta text-xs text-[#787268]">
                {item.period}
              </div>
              <div className="md:col-span-9">
                <span className="font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[#1F3B2E]">
                  {item.type}
                </span>
                <h3 className="font-serif-display text-2xl font-normal mt-1">
                  {item.title}
                </h3>
                <p className="text-xs font-medium text-[#4A4640] mt-1">
                  {item.org} · {item.location}
                </p>
                <p className="text-sm text-[#4A4640] mt-3 leading-relaxed max-w-2xl">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Hackathons & Training */}
      <motion.section
        className="container-editorial py-16 border-t border-[#DCD6CA]"
        {...fadeUp}
      >
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono-meta text-[11px] tracking-[0.14em] uppercase text-[#D94E28]">
              Outside the Classroom
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-normal tracking-tight mt-2">
              Learning by <span className="italic">doing.</span>
            </h2>
          </div>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 font-mono-meta text-xs text-[#171614] hover:text-[#D94E28] transition-colors"
          >
            Request resume <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h3 className="font-mono-meta text-xs uppercase tracking-[0.12em] text-[#787268] pb-3 border-b border-[#DCD6CA]">
              Hackathons &amp; Competitions
            </h3>
            <div className="divide-y divide-[#DCD6CA]">
              {HACKATHONS.map((entry) => (
                <div key={entry.title} className="py-4 grid grid-cols-12 gap-3">
                  <span className="col-span-3 font-mono-meta text-xs text-[#787268]">
                    {entry.date}
                  </span>
                  <div className="col-span-9">
                    <div className="text-sm font-semibold text-[#171614]">
                      {entry.title}
                    </div>
                    <div className="text-xs text-[#4A4640] mt-0.5">
                      {entry.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono-meta text-xs uppercase tracking-[0.12em] text-[#787268] pb-3 border-b border-[#DCD6CA]">
              Selected Training
            </h3>
            <div className="divide-y divide-[#DCD6CA]">
              {TRAINING.map((entry) => (
                <div key={entry.title} className="py-4 grid grid-cols-12 gap-3">
                  <span className="col-span-3 font-mono-meta text-xs text-[#787268]">
                    {entry.date}
                  </span>
                  <div className="col-span-9">
                    <div className="text-sm font-semibold text-[#171614]">
                      {entry.title}
                    </div>
                    <div className="text-xs text-[#4A4640] mt-0.5">
                      {entry.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>
    </Layout>
  );
}
