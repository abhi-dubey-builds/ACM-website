import { clubDetails } from "../data/mockData";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Events", href: "#events" },
  { label: "Team", href: "#team" },
  { label: "Join", href: "#join" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#423B34] bg-[#24201C]">
      <div className="max-w-[1126px] mx-auto px-6 md:px-10">
        {/* Top row */}
        <div className="py-10 flex flex-col md:flex-row justify-between gap-8 border-b border-[#423B34]">
          {/* Brand */}
          <div className="flex flex-col gap-3 max-w-xs">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold tracking-widest text-[#B3A898] uppercase">
                {clubDetails.acronym}
              </span>
              <span className="w-px h-3 bg-[#423B34]" />
              <span className="text-xs font-semibold tracking-widest text-[#EDE6D8] uppercase">

              </span>
            </div>
            <p className="text-xs font-normal text-[#B3A898] leading-relaxed">
              {clubDetails.tagline}
            </p>
          </div>

          {/* Nav */}
          <nav className="flex flex-wrap gap-x-8 gap-y-3 items-start">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-xs font-medium text-[#B3A898] hover:text-[#EDE6D8] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Bottom row */}
        <div className="py-6 flex flex-col sm:flex-row justify-between gap-3 text-xs">
          <span className="font-normal text-[#B3A898]/60">
            © {year} {clubDetails.name}, {clubDetails.university}. All rights reserved.
          </span>
          <span className="font-normal text-[#B3A898]/40">
            Affiliated with the Association for Computing Machinery
          </span>
        </div>
      </div>
    </footer>
  );
}
