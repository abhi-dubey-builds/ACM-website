import { clubDetails } from "../data/mockData";

export default function PillarsSection() {
  return (
    <section id="about" className="border-b border-[#423B34] bg-[#24201C]">
      {/* Section header */}
      <div className="max-w-[1126px] mx-auto px-6 md:px-10 py-5 border-b border-[#423B34]">
        <span className="label-tag">The Chapter</span>
      </div>

      {/* Pillars */}
      <div className="max-w-[1126px] mx-auto">
        {clubDetails.pillars.map((pillar, idx) => (
          <div
            key={pillar.number}
            className={`flex flex-col md:flex-row ${
              idx !== clubDetails.pillars.length - 1 ? "border-b border-[#423B34]" : ""
            }`}
          >
            {/* Number + tag column */}
            <div className="md:w-[200px] shrink-0 px-6 md:px-10 py-8 md:py-12 border-b md:border-b-0 md:border-r border-[#423B34] flex md:flex-col gap-4 md:gap-2 items-center md:items-start bg-[#2D2823]/30">
              <span className="num-label">{pillar.number}</span>
              <span className="label-tag">{pillar.tag}</span>
            </div>

            {/* Content column */}
            <div className="flex-1 px-6 md:px-12 py-8 md:py-12 flex flex-col md:flex-row gap-6 md:gap-16 items-start">
              <h2 className="text-[1.6rem] md:text-[2rem] font-bold leading-tight text-[#EDE6D8] md:w-56 shrink-0 tracking-tight">
                {pillar.heading}
              </h2>
              <p className="text-[#B3A898] text-sm md:text-base leading-relaxed md:max-w-xl font-normal">
                {pillar.body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
