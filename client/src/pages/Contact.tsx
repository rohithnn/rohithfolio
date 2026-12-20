import { useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Mail, MapPin, Send } from "lucide-react";
import { Layout } from "@/components/Layout";
import { PROFILE } from "@/data/portfolio";

const TOPICS = [
  "AI/ML Internship",
  "Project Collaboration",
  "Robotics & Vision",
  "Just saying hello",
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `[Portfolio] ${topic}${name ? ` — from ${name}` : ""}`;
    const body = message.trim()
      ? `${message.trim()}\n\n— ${name || "Visitor"}`
      : `Hi Rohith,\n\nI'd love to connect regarding ${topic.toLowerCase()}.`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <Layout>
      <section className="container-editorial pt-14 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Details */}
          <div className="lg:col-span-5">
            <span className="font-mono-meta text-[11px] tracking-[0.14em] uppercase text-[#D94E28]">
              Contact · Bengaluru, India
            </span>
            <h1 className="font-serif-display text-4xl sm:text-6xl font-normal tracking-tight mt-2 mb-5 leading-[1.06]">
              Let’s make the future <span className="italic">work.</span>
            </h1>
            <p className="text-base leading-relaxed text-[#4A4640] mb-8">
              Open to AI/ML internship opportunities, thoughtful engineering
              collaborations, and conversations about robotics and computer
              vision.
            </p>

            <div className="space-y-3 mb-8">
              <div className="p-4 rounded-2xl border border-[#DCD6CA] bg-[#FBF9F4] flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 text-sm font-medium hover:text-[#D94E28] transition-colors truncate"
                >
                  <Mail className="w-4 h-4 text-[#D94E28] shrink-0" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EBE6DC] font-mono-meta text-[11px] text-[#171614] hover:bg-[#171614] hover:text-[#F5F2EB] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1F3B2E]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-2xl border border-[#DCD6CA] bg-[#FBF9F4] flex items-center justify-between text-sm font-medium hover:border-[#171614] transition-colors"
              >
                <span>LinkedIn · /in/rohithn016</span>
                <ArrowUpRight className="w-4 h-4 text-[#787268]" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-2xl border border-[#DCD6CA] bg-[#FBF9F4] flex items-center justify-between text-sm font-medium hover:border-[#171614] transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <Github className="w-4 h-4 text-[#787268]" />
                  GitHub · @rohithnn
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#787268]" />
              </a>
            </div>

            <div className="inline-flex items-center gap-2 font-mono-meta text-xs text-[#787268]">
              <MapPin className="w-3.5 h-3.5 text-[#D94E28]" />
              <span>Bengaluru, Karnataka · India (IST / UTC+5:30)</span>
            </div>
          </div>

          {/* Right Column: Static-Friendly Note Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleComposeSubmit}
              className="p-6 sm:p-10 rounded-3xl border border-[#DCD6CA] bg-[#FBF9F4] shadow-[0_20px_50px_rgba(23,22,20,0.04)]"
            >
              <div className="flex items-center justify-between pb-5 mb-6 border-b border-[#EBE6DC]">
                <h2 className="font-serif-display text-2xl font-normal">
                  Send a quick note
                </h2>
                <span className="font-mono-meta text-[10px] uppercase tracking-[0.1em] text-[#787268]">
                  Opens your email app
                </span>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[#787268] mb-2">
                    Topic
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`px-3.5 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                          topic === item
                            ? "bg-[#171614] text-[#F5F2EB]"
                            : "bg-[#EBE6DC] text-[#4A4640] hover:text-[#171614]"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[#787268] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Priya Sharma"
                    className="w-full px-4 py-3 rounded-xl border border-[#DCD6CA] bg-[#F5F2EB] text-sm text-[#171614] placeholder:text-[#9A948A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[#787268] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the role, project, or idea..."
                    className="w-full px-4 py-3 rounded-xl border border-[#DCD6CA] bg-[#F5F2EB] text-sm text-[#171614] placeholder:text-[#9A948A] resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#171614] text-[#F5F2EB] text-sm font-medium hover:bg-[#D94E28] transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Open in Email App
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
}
