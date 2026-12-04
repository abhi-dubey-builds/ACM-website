import { useState } from "react";
import { ArrowUpRight, Mail, Code2, Globe } from "lucide-react";
import { clubDetails } from "../data/mockData";

export default function JoinContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="join" className="border-b border-[#423B34] bg-[#24201C]">
      <div className="max-w-[1126px] mx-auto px-6 md:px-10 py-5 border-b border-[#423B34]">
        <span className="label-tag">Join &amp; Contact</span>
      </div>

      <div className="max-w-[1126px] mx-auto px-6 md:px-10 py-14 md:py-20 grid md:grid-cols-2 gap-12 md:gap-20">
        {/* Left — join copy */}
        <div className="flex flex-col gap-8">
          <div>
            <h2 className="text-[2rem] md:text-[2.5rem] font-bold leading-tight text-[#EDE6D8] mb-4 tracking-tight">
              Become part of something bigger.
            </h2>
            <p className="text-[#B3A898] leading-relaxed text-sm md:text-base font-normal">
              Whether you're a first-year just getting started or a final-year
              expert — {clubDetails.name} has a place for you. Show up to an
              event, join a project team, or just hang out at our sessions.
            </p>
          </div>

          {/* Benefits */}
          <ul className="flex flex-col gap-4">
            {[
              "Access to exclusive workshops & industry talks",
              "Competitive programming training & ICPC prep",
              "Open-source project teams & research reading groups",
              "Networking with alumni across top companies",
            ].map((benefit, i) => (
              <li key={i} className="flex items-start gap-4">
                <span className="text-[11px] font-semibold text-[#B3A898] mt-0.5 shrink-0 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-normal text-[#EDE6D8] leading-relaxed">
                  {benefit}
                </span>
              </li>
            ))}
          </ul>

          {/* Social links */}
          <div className="flex flex-col gap-3 pt-6 border-t border-[#423B34]">
            <span className="label-tag">Find Us Online</span>
            <div className="flex gap-6 mt-1">
              {[
                { icon: Mail, label: "Email", href: "mailto:acm@dsu.edu.in" },
                { icon: Code2, label: "GitHub", href: "https://github.com" },
                { icon: Globe, label: "Twitter", href: "https://twitter.com" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-medium text-[#B3A898] hover:text-[#EDE6D8] transition-colors group/social"
                >
                  <Icon size={14} />
                  <span>{label}</span>
                  <ArrowUpRight
                    size={11}
                    className="opacity-0 group-hover/social:opacity-100 transition-opacity"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right — contact form */}
        <div className="flex flex-col gap-6">
          {submitted ? (
            <div className="flex flex-col items-start justify-center h-full gap-4 py-16 bg-[#2D2823] p-8 border border-[#423B34]">
              <span className="text-xs font-semibold tracking-wider uppercase text-[#EDE6D8]">
                Message Received
              </span>
              <p className="text-2xl font-bold text-[#EDE6D8] tracking-tight">
                Thanks, {form.name || "friend"}!
              </p>
              <p className="text-sm font-normal text-[#B3A898]">
                We'll be in touch shortly. Keep an eye on your inbox.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: "", email: "", message: "" });
                }}
                className="mt-4 text-xs font-medium text-[#B3A898] hover:text-[#EDE6D8] transition-colors cursor-pointer"
              >
                ← Send another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5 bg-[#2D2823]/40 p-6 md:p-8 border border-[#423B34]">
              <span className="label-tag">Drop Us a Message</span>

              {[
                { id: "name", label: "Name", type: "text", placeholder: "Your name", key: "name" as const },
                { id: "email", label: "Email", type: "email", placeholder: "you@example.com", key: "email" as const },
              ].map((field) => (
                <div key={field.id} className="flex flex-col gap-2">
                  <label
                    htmlFor={field.id}
                    className="text-[11px] font-medium text-[#B3A898] uppercase tracking-wider"
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    type={field.type}
                    required
                    placeholder={field.placeholder}
                    value={form[field.key]}
                    onChange={(e) => setForm((f) => ({ ...f, [field.key]: e.target.value }))}
                    className="bg-[#24201C] border border-[#423B34] px-4 py-3 text-sm font-normal text-[#EDE6D8] placeholder:text-[#B3A898]/40 focus:outline-none focus:border-[#EDE6D8] transition-colors"
                  />
                </div>
              ))}

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="text-[11px] font-medium text-[#B3A898] uppercase tracking-wider"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  placeholder="Tell us what you're interested in…"
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  className="bg-[#24201C] border border-[#423B34] px-4 py-3 text-sm font-normal text-[#EDE6D8] placeholder:text-[#B3A898]/40 focus:outline-none focus:border-[#EDE6D8] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="text-sm font-semibold px-6 py-3 bg-[#EDE6D8] text-[#24201C] hover:bg-[#EDE6D8]/90 transition-colors duration-200 self-start cursor-pointer mt-2"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
