import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Index", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function useBengaluruTime() {
  const formatTime = () => {
    try {
      return new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
    } catch {
      return "15:00";
    }
  };

  const [time, setTime] = useState(formatTime);
  useEffect(() => {
    const id = setInterval(() => setTime(formatTime()), 30000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const blrTime = useBengaluruTime();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F2EB] text-[#171614]">
      {/* Top hairline reading progress */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#D94E28] origin-left z-50 pointer-events-none"
      />

      {/* Editorial Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#F5F2EB]/90 backdrop-blur-md border-b border-[#DCD6CA]">
        <div className="container-editorial h-[74px] flex items-center justify-between gap-6">
          <Link
            href="/"
            className="flex items-center gap-3 group"
            aria-label="Rohith N Home"
          >
            <img
              src="/rohith.jpg"
              alt={PROFILE.name}
              className="w-9 h-9 rounded-full object-cover object-top border border-[#171614] group-hover:border-[#D94E28] transition-colors"
            />
            <div className="flex flex-col leading-none">
              <span className="font-semibold tracking-tight text-[15px]">
                {PROFILE.name}
              </span>
              <span className="font-mono-meta text-[10px] text-[#787268] tracking-[0.06em] mt-1">
                BLR · {blrTime} IST
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center gap-8"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? location === "/"
                  : location.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-[13px] font-medium transition-colors ${
                    isActive
                      ? "text-[#171614]"
                      : "text-[#787268] hover:text-[#171614]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#D94E28]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EBE6DC] border border-[#DCD6CA] font-mono-meta text-[10px] tracking-[0.05em] text-[#1F3B2E]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1F3B2E] animate-pulse" />
              INTERNSHIP READY
            </span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#171614] text-[#F5F2EB] text-[12px] font-medium hover:bg-[#D94E28] transition-colors"
            >
              Say hello
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="md:hidden p-2 -mr-2 text-[#171614]"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[#DCD6CA] bg-[#FBF9F4] px-5 py-5 space-y-3">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? location === "/"
                  : location.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block py-2 text-base font-medium border-b border-[#EBE6DC] ${
                    isActive ? "text-[#D94E28]" : "text-[#171614]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={`mailto:${PROFILE.email}`}
              className="mt-3 w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#171614] text-[#F5F2EB] text-sm font-medium"
            >
              Get in touch <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        )}
      </header>

      {/* Main Content */}
      <div className="flex-1">{children}</div>

      {/* High-contrast Dark Ink Footer */}
      <footer className="bg-[#171614] text-[#F5F2EB] mt-20">
        <div className="container-editorial py-14 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#2E2B27]">
            <div className="md:col-span-6">
              <span className="font-mono-meta text-[11px] tracking-[0.14em] uppercase text-[#A49E94]">
                Available for AI/ML Internships · 2026
              </span>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-normal tracking-tight mt-3 leading-[1.12]">
                Let’s build things that{" "}
                <span className="italic text-[#E87654]">sense, think,</span> and
                matter.
              </h2>
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <div className="font-mono-meta text-[10px] tracking-[0.14em] uppercase text-[#8E887E] mb-3">
                Pages
              </div>
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block text-sm text-[#D6D0C6] hover:text-[#F5F2EB] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <div className="font-mono-meta text-[10px] tracking-[0.14em] uppercase text-[#8E887E] mb-3">
                Connect
              </div>
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-1.5 text-sm text-[#D6D0C6] hover:text-[#E87654] transition-colors"
              >
                {PROFILE.email} <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-sm text-[#D6D0C6] hover:text-[#E87654] transition-colors"
              >
                LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-sm text-[#D6D0C6] hover:text-[#E87654] transition-colors"
              >
                GitHub <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono-meta text-[11px] text-[#8E887E]">
            <span>© 2026 {PROFILE.name} — Bengaluru, Karnataka, India</span>
            <span>Handcrafted static portfolio</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
