import { ArrowDown } from "lucide-react";
import { clubDetails } from "../data/mockData";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center border-b border-[#423B34] bg-[#24201C] px-6 md:px-10 pt-16 overflow-hidden">
      {/* Subtle stardust dot grid */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#EDE6D8 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="max-w-[1126px] mx-auto w-full relative z-10 flex flex-col items-center text-center">
        {/* Headline */}
        <h1
          className="font-extrabold text-[#EDE6D8] mb-6 max-w-5xl leading-[1.0] tracking-[-0.03em] text-center mx-auto"
          style={{ fontSize: "clamp(2.75rem, 7.5vw, 6.5rem)" }}
        >
          {clubDetails.tagline}
        </h1>

        {/* Subheading */}
        <p className="text-[#B3A898] text-base md:text-lg max-w-xl leading-relaxed mb-12 font-normal text-center mx-auto">
          {clubDetails.subheading}
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap justify-center gap-4 items-center">
          <button
            onClick={() =>
              document.querySelector("#events")?.scrollIntoView({ behavior: "smooth" })
            }
            className="text-sm font-semibold px-6 py-3 bg-[#EDE6D8] text-[#24201C] hover:bg-[#EDE6D8]/90 transition-colors duration-200 cursor-pointer shadow-sm"
          >
            See Events
          </button>
          <button
            onClick={() =>
              document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })
            }
            className="text-sm font-medium px-6 py-3 border border-[#423B34] text-[#B3A898] hover:text-[#EDE6D8] hover:border-[#EDE6D8] transition-all duration-200 cursor-pointer bg-[#2D2823]/40"
          >
            Learn More
          </button>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-6 right-0 hidden md:flex flex-col items-center gap-2">
          <span className="label-tag" style={{ writingMode: "vertical-rl" }}>
            Scroll
          </span>
          <ArrowDown size={13} className="text-[#B3A898] animate-bounce mt-1" />
        </div>
      </div>

      {/* Stats counter row */}
      <div className="max-w-[1126px] mx-auto w-full mt-16 pt-6 border-t border-[#423B34] grid grid-cols-3 relative z-10">
        {[
          { value: "5+", label: "Years Active" },
          { value: "200+", label: "Members" },
          { value: "40+", label: "Events Hosted" },
        ].map((stat, i) => (
          <div
            key={i}
            className={`py-4 ${i !== 0 ? "border-l border-[#423B34] pl-6 md:pl-10" : ""}`}
          >
            <p className="text-2xl md:text-3xl font-bold text-[#EDE6D8] tracking-tight">
              {stat.value}
            </p>
            <p className="label-tag mt-1.5">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}