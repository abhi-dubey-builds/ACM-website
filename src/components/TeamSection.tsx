import { useState } from "react";
import { Code2, Link, ExternalLink } from "lucide-react";
import { executiveBoard, technicalExecutives } from "../data/mockData";
import type { TeamMember } from "../types";

function MemberCard({ member }: { member: TeamMember }) {
  const [colorized, setColorized] = useState(false);

  return (
    <div
      className="group flex flex-col border border-[#423B34] overflow-hidden cursor-pointer bg-[#2D2823]"
      onClick={() => setColorized((c) => !c)}
    >
      {/* Portrait with warm sepia monochrome default -> natural color on hover/tap */}
      <div className="relative overflow-hidden aspect-[3/4] bg-[#24201C]">
        <img
          src={member.avatarUrl}
          alt={member.name}
          className={`w-full h-full object-cover object-top transition-all duration-500 ${colorized
              ? "grayscale-0 sepia-0 contrast-100 scale-105"
              : "grayscale contrast-125 sepia-[.35] group-hover:grayscale-0 group-hover:sepia-0 group-hover:contrast-100 group-hover:scale-105"
            }`}
        />
      </div>

      {/* Info */}
      <div className="p-5 flex flex-col gap-2 bg-[#2D2823]">
        <h3 className="text-base font-bold text-[#EDE6D8] leading-snug tracking-tight">
          {member.name}
        </h3>
        <span className="label-tag">{member.role}</span>
        <p className="text-xs font-normal text-[#B3A898] leading-relaxed mt-1">
          {member.bio}
        </p>

        {/* Socials */}
        <div className="flex gap-3 mt-3">
          {member.socials.github && (
            <a
              href={member.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-[#B3A898] hover:text-[#EDE6D8] transition-colors"
              aria-label="GitHub"
            >
              <Code2 size={14} />
            </a>
          )}
          {member.socials.linkedin && (
            <a
              href={member.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-[#B3A898] hover:text-[#EDE6D8] transition-colors"
              aria-label="LinkedIn"
            >
              <Link size={14} />
            </a>
          )}
          {member.socials.website && (
            <a
              href={member.socials.website}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-[#B3A898] hover:text-[#EDE6D8] transition-colors"
              aria-label="Website"
            >
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function TeamGroup({
  title,
  number,
  members,
}: {
  title: string;
  number: string;
  members: TeamMember[];
}) {
  return (
    <div className="border-b border-[#423B34] last:border-b-0">
      {/* Sub-header */}
      <div className="max-w-[1126px] mx-auto px-6 md:px-10 py-5 border-b border-[#423B34] flex items-center gap-4 bg-[#2D2823]/20">
        <span className="text-sm font-semibold text-[#423B34]">{number}</span>
        <span className="w-px h-4 bg-[#423B34]" />
        <span className="label-tag">{title}</span>
      </div>

      <div className="max-w-[1126px] mx-auto px-6 md:px-10 py-10 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {members.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function TeamSection() {
  return (
    <section id="team" className="border-b border-[#423B34] bg-[#24201C]">
      <div className="max-w-[1126px] mx-auto px-6 md:px-10 py-5 border-b border-[#423B34]">
        <span className="label-tag">The Team</span>
      </div>
      <TeamGroup title="Executive Board" number="01" members={executiveBoard} />
      <TeamGroup title="Technical Executives" number="02" members={technicalExecutives} />
    </section>
  );
}
