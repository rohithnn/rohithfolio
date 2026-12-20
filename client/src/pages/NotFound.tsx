import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, ArrowUpRight, Compass, Home } from "lucide-react";
import { Layout } from "@/components/Layout";

// Hosting answers this path with HTTP 404 while still serving the app.
const NOT_FOUND_PATH = "/404";

const AVAILABLE_PAGES = [
  { label: "Index", href: "/", note: "Portfolio overview & live preview" },
  { label: "Work", href: "/work", note: "All 05 robotics & AI builds" },
  { label: "About", href: "/about", note: "Story, toolkit & experience" },
  { label: "Contact", href: "/contact", note: "Email & direct links" },
];

// Render for unknown routes and for items the server confirmed missing (e.g. `/page/:id`).
// The redirect is irreversible: never render while loading, on other errors, or before auth resolves.
export default function NotFound() {
  const [, setLocation] = useLocation();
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

  const handleGoBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      setLocation("/");
    }
  };

  return (
    <Layout>
      <section className="container-editorial py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#D94E28] mb-5">
              <Compass className="w-4 h-4" />
              <span>Error 404 · Page not found</span>
            </div>

            <div className="font-serif-display text-[clamp(76px,13vw,144px)] leading-none tracking-[-0.04em] text-[#171614] mb-4 select-none">
              4<span className="italic text-[#D94E28]">0</span>4
            </div>

            <h1 className="font-serif-display text-3xl sm:text-4xl font-normal tracking-tight mb-4">
              This page isn’t in the archive.
            </h1>

            <p className="text-base leading-relaxed text-[#4A4640] max-w-lg mb-6">
              The route you requested doesn’t exist or may have been moved. You
              can head back to the index or jump directly to any of the static
              pages on the right.
            </p>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#DCD6CA] bg-[#FBF9F4] font-mono-meta text-xs text-[#787268] mb-8">
              <span>Requested path:</span>
              <span className="text-[#171614]">{attemptedPath}</span>
            </div>

            <div
              id="not-found-button-group"
              className="flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={() => setLocation("/")}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#171614] text-[#F5F2EB] text-sm font-medium hover:bg-[#D94E28] transition-colors cursor-pointer"
              >
                <Home className="w-4 h-4" />
                Back to Index
              </button>
              <button
                type="button"
                onClick={handleGoBack}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#C6BFB0] bg-[#FBF9F4] text-[#171614] text-sm font-medium hover:border-[#171614] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Go Back
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#DCD6CA] bg-[#FBF9F4] p-6 sm:p-8">
              <div className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#787268] pb-3 mb-2 border-b border-[#EBE6DC]">
                Available Static Pages
              </div>
              <div className="divide-y divide-[#EBE6DC]">
                {AVAILABLE_PAGES.map((page) => (
                  <Link
                    key={page.href}
                    href={page.href}
                    className="group py-4 flex items-center justify-between gap-4 hover:text-[#D94E28] transition-colors"
                  >
                    <div>
                      <div className="font-serif-display text-xl">
                        {page.label}
                      </div>
                      <div className="text-xs text-[#787268]">
                        {page.note}
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#787268] group-hover:text-[#D94E28] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
