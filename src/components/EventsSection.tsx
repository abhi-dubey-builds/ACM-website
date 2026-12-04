import { useState } from "react";
import { Calendar, MapPin, ArrowUpRight } from "lucide-react";
import { events } from "../data/mockData";
import type { ACMEvent, EventStatus } from "../types";

type Filter = "all" | EventStatus;

function EventCard({ event }: { event: ACMEvent }) {
  const [colorized, setColorized] = useState(false);
  const isUpcoming = event.status === "upcoming";

  const dateStr = new Date(event.date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div
      className={`group relative flex flex-col border border-[#423B34] overflow-hidden cursor-pointer transition-colors duration-300 ${
        isUpcoming ? "bg-[#2D2823]" : "bg-[#24201C]"
      }`}
      onClick={() => setColorized((c) => !c)}
    >
      {/* Image with warm sepia monochrome default -> natural color on hover/tap */}
      <div className="relative overflow-hidden aspect-[16/9] bg-[#2D2823]">
        <img
          src={event.imageUrl}
          alt={event.title}
          className={`w-full h-full object-cover transition-all duration-500 ${
            colorized
              ? "grayscale-0 sepia-0 contrast-100 scale-105"
              : "grayscale contrast-125 sepia-[.35] group-hover:grayscale-0 group-hover:sepia-0 group-hover:contrast-100 group-hover:scale-105"
          }`}
        />
        {/* Category badge */}
        <span className="absolute top-3 left-3 text-[10px] font-semibold tracking-wide uppercase px-2 py-1 bg-[#24201C]/85 text-[#B3A898] border border-[#423B34]/60 backdrop-blur-sm">
          {event.category}
        </span>
        {/* Status pill */}
        <span
          className={`absolute top-3 right-3 text-[10px] font-semibold tracking-wide uppercase px-2 py-1 ${
            isUpcoming
              ? "bg-[#EDE6D8] text-[#24201C]"
              : "bg-[#2D2823] text-[#B3A898] border border-[#423B34]"
          }`}
        >
          {isUpcoming ? "Upcoming" : "Past"}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-6 gap-3">
        <h3 className="text-lg font-bold leading-snug tracking-tight text-[#EDE6D8]">
          {event.title}
        </h3>

        <div className="flex flex-col gap-1.5 text-[#B3A898]">
          <div className="flex items-center gap-2">
            <Calendar size={12} className="text-[#B3A898]" />
            <span className="text-[11px] font-medium">{dateStr}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={12} className="text-[#B3A898]" />
            <span className="text-[11px] font-medium truncate">{event.location}</span>
          </div>
        </div>

        <p className="text-sm leading-relaxed flex-1 font-normal text-[#B3A898]">
          {event.summary}
        </p>

        {event.ctaUrl && (
          <a
            href={event.ctaUrl}
            onClick={(e) => e.stopPropagation()}
            className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold text-[#EDE6D8] hover:text-[#EDE6D8]/80 transition-colors group/link pt-2"
          >
            {event.ctaLabel ?? "Learn More"}
            <ArrowUpRight
              size={13}
              className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
            />
          </a>
        )}
      </div>
    </div>
  );
}

export default function EventsSection() {
  const [filter, setFilter] = useState<Filter>("all");

  const filtered =
    filter === "all" ? events : events.filter((e) => e.status === filter);

  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: "All" },
    { key: "upcoming", label: "Upcoming" },
    { key: "past", label: "Past" },
  ];

  return (
    <section id="events" className="border-b border-[#423B34] bg-[#24201C]">
      {/* Header row */}
      <div className="max-w-[1126px] mx-auto px-6 md:px-10 py-5 border-b border-[#423B34] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <span className="label-tag">Events</span>
        {/* Filter tabs */}
        <div className="flex">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`text-[11px] font-semibold px-4 py-2 border border-[#423B34] transition-all duration-200 cursor-pointer -ml-px first:ml-0 ${
                filter === f.key
                  ? "bg-[#EDE6D8] text-[#24201C] border-[#EDE6D8] z-10 relative"
                  : "text-[#B3A898] hover:text-[#EDE6D8] bg-[#24201C]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-[1126px] mx-auto px-6 md:px-10 py-10 md:py-14">
        {filtered.length === 0 ? (
          <p className="text-xs text-[#B3A898] text-center py-12">No events found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {filtered.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
