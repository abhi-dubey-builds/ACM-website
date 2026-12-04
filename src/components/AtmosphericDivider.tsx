export default function AtmosphericDivider({
  quote = "CONSTELLATIONS ARE NOT INHERENT TO THE SKY — THEY ARE CONSTRUCTED, DRAWN BETWEEN DISTANT POINTS TO CREATE CONTINUITY.",
}: {
  quote?: string;
}) {
  return (
    <div className="relative w-full overflow-hidden border-y border-[#423B34] bg-[#24201C] py-12 md:py-16">
      {/* Background celestial dust band */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none mix-blend-screen"
        style={{
          backgroundImage:
            "radial-gradient(#EDE6D8 1px, transparent 1px), radial-gradient(#B3A898 1.5px, transparent 1.5px)",
          backgroundSize: "40px 40px, 80px 80px",
          backgroundPosition: "0 0, 20px 20px",
        }}
      />

      {/* Atmospheric sepia dust wave graphic */}
      <div className="absolute inset-0 pointer-events-none opacity-40 overflow-hidden">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-full text-[#B3A898]/20"
          fill="none"
          stroke="currentColor"
        >
          <path
            d="M0,60 Q150,20 300,70 T600,50 T900,80 T1200,40"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <path
            d="M0,80 Q200,40 400,90 T800,60 T1200,70"
            strokeWidth="0.75"
            strokeDasharray="2 8"
          />
          <circle cx="300" cy="70" r="2.5" fill="#EDE6D8" opacity="0.6" />
          <circle cx="600" cy="50" r="3" fill="#EDE6D8" opacity="0.8" />
          <circle cx="900" cy="80" r="2" fill="#EDE6D8" opacity="0.5" />
          <circle cx="150" cy="35" r="1.5" fill="#B3A898" opacity="0.7" />
          <circle cx="750" cy="70" r="2" fill="#B3A898" opacity="0.6" />
          <circle cx="1050" cy="45" r="2.5" fill="#EDE6D8" opacity="0.7" />
        </svg>
      </div>

      <div className="relative max-w-[1126px] mx-auto px-6 md:px-10 text-center">
        <p className="text-xs md:text-sm font-medium tracking-[0.16em] uppercase text-[#B3A898] max-w-3xl mx-auto leading-relaxed">
          {quote}
        </p>
      </div>
    </div>
  );
}

