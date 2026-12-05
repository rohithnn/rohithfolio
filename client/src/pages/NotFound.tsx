import {
  ArrowLeft,
  ArrowUpRight,
  Compass,
  Home,
  Radio,
  Terminal,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";

// Hosting answers this path with HTTP 404 while still serving the app.
const NOT_FOUND_PATH = "/404";

const QUICK_ROUTES = [
  { label: "Selected Work", href: "/#work", code: "01" },
  { label: "About", href: "/#about", code: "02" },
  { label: "Skills", href: "/#skills", code: "03" },
  { label: "Contact", href: "/#contact", code: "04" },
];

// Render for unknown routes and for items the server confirmed missing (e.g. `/page/:id`).
// The redirect is irreversible: never render while loading, on other errors, or before auth resolves.
export default function NotFound() {
  const [, setLocation] = useLocation();
  const stageRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 404, y: 0 });
  const [attemptedPath, setAttemptedPath] = useState("/404");

  useEffect(() => {
    const currentPath = window.location.pathname;
    if (currentPath && currentPath !== "/") {
      setAttemptedPath(currentPath);
    }

    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);

    // Full-page navigation: a client-side route change sends no request, so no 404 status.
    if (currentPath.replace(/\/$/, "") !== NOT_FOUND_PATH) {
      window.location.replace(NOT_FOUND_PATH);
    }

    return () => robots.remove();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setCoords({ x, y });
  };

  const handleGoHome = () => {
    setLocation("/");
  };

  const handleGoBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      setLocation("/");
    }
  };

  const handleJump = (href: string) => {
    setLocation("/");
    const hash = href.split("#")[1];
    if (hash) {
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    }
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full overflow-hidden bg-[#101312] text-[#eff2eb] flex flex-col justify-between selection:bg-[#dcff62] selection:text-[#101312]"
    >
      {/* Technical background grid + radial mask */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(147,238,224,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(147,238,224,0.045) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          maskImage:
            "radial-gradient(ellipse 75% 70% at 50% 45%, #000 35%, transparent 100%)",
        }}
      />

      {/* Ambient cyan / lime glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-40 left-1/2 -translate-x-1/2 h-[480px] w-[720px] rounded-full blur-[120px] opacity-25"
        style={{
          background:
            "radial-gradient(circle, rgba(147,238,224,0.35) 0%, rgba(220,255,98,0.12) 45%, transparent 72%)",
        }}
      />

      {/* Top header matching portfolio brand */}
      <header className="site-header">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleGoHome();
          }}
          className="brand"
        >
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>
            ROHITH<span className="brand-dot">.</span>N
          </span>
        </a>

        <div className="flex items-center gap-3 px-3 py-1.5 border border-[#2a322d] bg-[#151a18]/90 text-[10px] tracking-[0.14em] uppercase font-['DM_Mono',monospace] text-[#9aa29b]">
          <span className="w-2 h-2 rounded-full bg-[#dcff62] shadow-[0_0_10px_#dcff62] animate-pulse" />
          <span>SIGNAL // 404_UNRESOLVED</span>
        </div>
      </header>

      {/* Main asymmetric stage */}
      <main className="section-wrap relative z-10 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left column: Editorial 404 + actions */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <div className="eyebrow !mb-6">
            <span className="status-dot" />
            <span>TELEMETRY // ROUTE_FAULT</span>
            <span className="eyebrow-line" />
          </div>

          {/* Sculpted 404 display numeral */}
          <div className="relative flex items-baseline gap-2 sm:gap-3 select-none mb-4">
            <span
              className="font-['Space_Grotesk',sans-serif] font-semibold tracking-[-0.07em] leading-none text-[#f1f3ed]"
              style={{ fontSize: "clamp(78px, 13vw, 148px)" }}
            >
              4
            </span>
            <span
              className="relative inline-flex items-center justify-center font-['Space_Grotesk',sans-serif] font-semibold tracking-[-0.07em] leading-none text-[#93eee0]"
              style={{ fontSize: "clamp(78px, 13vw, 148px)" }}
            >
              0
              <span
                aria-hidden="true"
                className="absolute inset-0 -m-2 rounded-full border border-dashed border-[#dcff62]/40 animate-[spin_18s_linear_infinite]"
              />
            </span>
            <span
              className="font-['Space_Grotesk',sans-serif] font-semibold tracking-[-0.07em] leading-none text-[#f1f3ed]"
              style={{ fontSize: "clamp(78px, 13vw, 148px)" }}
            >
              4<span className="text-[#dcff62]">.</span>
            </span>
          </div>

          <h1 className="font-['Space_Grotesk',sans-serif] text-2xl sm:text-4xl font-medium tracking-[-0.04em] text-[#eff2eb] mb-4">
            Signal lost in <span className="text-[#93eee0]">unmapped</span>{" "}
            space.
          </h1>

          <p className="text-sm sm:text-[15px] leading-[1.85] text-[#9aa29b] max-w-lg mb-7">
            The coordinates you requested don’t match any active node in this
            portfolio. The route may have been decommissioned, relocated, or
            never deployed.
          </p>

          {/* Terminal-style fault readout */}
          <div className="w-full max-w-lg mb-8 border border-[#2a322d] bg-[#151a18]/90 px-4 py-3 font-['DM_Mono',monospace] text-[11px] text-[#9aa29b] flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 truncate">
              <Terminal className="w-3.5 h-3.5 text-[#93eee0] shrink-0" />
              <span className="text-[#67716a]">REQ_PATH:</span>
              <span className="text-[#eff2eb] truncate">{attemptedPath}</span>
            </div>
            <span className="shrink-0 text-[10px] px-2 py-0.5 border border-[#dcff62]/30 text-[#dcff62] bg-[#dcff62]/5">
              ERR_404
            </span>
          </div>

          {/* Primary & secondary CTAs */}
          <div
            id="not-found-button-group"
            className="flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={handleGoHome}
              className="button-primary cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span>RETURN TO BASE</span>
            </button>

            <button
              type="button"
              onClick={handleGoBack}
              className="min-h-[47px] px-5 inline-flex items-center justify-center gap-2.5 border border-[#3d4740] bg-[#151a18] text-[#eff2eb] font-['DM_Mono',monospace] text-[11px] tracking-[0.06em] hover:border-[#93eee0] hover:text-[#93eee0] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>PREVIOUS NODE</span>
            </button>
          </div>
        </div>

        {/* Right column: Interactive Radar / Lost-Signal Viewport */}
        <div className="lg:col-span-5">
          <div className="relative border border-[#2a322d] bg-[#151a18]/90 p-6 sm:p-8 overflow-hidden">
            {/* Corner brackets */}
            <span className="scan-corner corner-a" />
            <span className="scan-corner corner-b" />
            <span className="scan-corner corner-c" />
            <span className="scan-corner corner-d" />

            {/* Top viewport bar */}
            <div className="flex items-center justify-between font-['DM_Mono',monospace] text-[9px] tracking-[0.14em] text-[#9aa29b] mb-6">
              <span className="flex items-center gap-2 text-[#93eee0]">
                <Radio className="w-3.5 h-3.5" />
                RADAR_SWEEP // ACTIVE
              </span>
              <span>
                X:{String(coords.x).padStart(2, "0")} · Y:
                {String(coords.y).padStart(2, "0")}
              </span>
            </div>

            {/* Interactive Radar Stage */}
            <div className="relative h-60 sm:h-64 flex items-center justify-center overflow-hidden border border-[#232b26] bg-[#101312]">
              {/* Subtle grid inside radar */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(147,238,224,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(147,238,224,0.08) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />

              {/* Concentric radar rings */}
              <div className="absolute w-48 h-48 rounded-full border border-[#93eee0]/20" />
              <div className="absolute w-32 h-32 rounded-full border border-[#dcff62]/20" />
              <div className="absolute w-16 h-16 rounded-full border border-[#93eee0]/30" />

              {/* Crosshair axes */}
              <div className="absolute inset-x-0 top-1/2 h-px bg-[#2a322d]" />
              <div className="absolute inset-y-0 left-1/2 w-px bg-[#2a322d]" />

              {/* Rotating radar sweep */}
              <div
                aria-hidden="true"
                className="absolute w-48 h-48 rounded-full animate-[spin_5s_linear_infinite]"
                style={{
                  background:
                    "conic-gradient(from 0deg, rgba(147,238,224,0.28) 0deg, rgba(147,238,224,0.04) 55deg, transparent 85deg)",
                }}
              />

              {/* Interactive cursor-reactive blip */}
              <div
                className="absolute w-3 h-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#dcff62] shadow-[0_0_16px_#dcff62] transition-all duration-150 ease-out"
                style={{
                  left: `${Math.min(88, Math.max(12, coords.x))}%`,
                  top: `${Math.min(88, Math.max(12, coords.y))}%`,
                }}
              />

              {/* Center compass icon */}
              <div className="relative z-10 w-11 h-11 rounded-full bg-[#151a18] border border-[#93eee0]/50 grid place-items-center text-[#93eee0] shadow-[0_0_24px_rgba(147,238,224,0.18)]">
                <Compass className="w-5 h-5" />
              </div>

              {/* Scanning laser line */}
              <div className="scan-line" />
            </div>

            {/* Quick-jump nodes */}
            <div className="mt-6">
              <div className="font-['DM_Mono',monospace] text-[9px] tracking-[0.14em] text-[#67716a] uppercase mb-3">
                AVAILABLE_NODES // JUMP_TO
              </div>
              <div className="grid grid-cols-2 gap-2">
                {QUICK_ROUTES.map((item) => (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => handleJump(item.href)}
                    className="group flex items-center justify-between px-3 py-2.5 border border-[#2a322d] bg-[#101312]/80 hover:border-[#93eee0]/60 hover:bg-[#1a201d] transition-colors text-left cursor-pointer"
                  >
                    <span className="flex items-center gap-2 font-['DM_Mono',monospace] text-[10px] text-[#eff2eb] group-hover:text-[#93eee0]">
                      <span className="text-[#67716a]">{item.code}</span>
                      {item.label}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#67716a] group-hover:text-[#dcff62] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer telemetry bar */}
      <footer className="section-wrap site-footer border-t border-[#222925]">
        <span>STATUS: 404_NOT_FOUND // RECOVERY: READY</span>
        <span className="footer-year">PORTFOLIO_SYS // ROHITH</span>
      </footer>
    </div>
  );
}
