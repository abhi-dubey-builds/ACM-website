import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { clubDetails } from "../data/mockData";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Events", href: "#events" },
  { label: "Team", href: "#team" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? "bg-[#24201C]/90 backdrop-blur-md border-b border-[#423B34]"
        : "bg-transparent"
        }`}
    >
      <nav className="relative max-w-[1126px] mx-auto px-6 md:px-10 h-14 flex items-center justify-between">
        {/* Wordmark */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-3"
        >
          <span className="text-xs font-semibold tracking-widest text-[#B3A898] uppercase select-none">
            {clubDetails.acronym}
          </span>
          <span className="w-px h-3.5 bg-[#423B34]" />
          <span className="text-xs font-semibold tracking-widest text-[#EDE6D8] uppercase select-none">

          </span>
        </a>

        {/* Desktop nav — centered in the middle */}
        <ul className="hidden md:flex items-center gap-8 md:absolute md:left-1/2 md:-translate-x-1/2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNav(link.href)}
                className="text-xs font-medium text-[#B3A898] hover:text-[#EDE6D8] transition-colors duration-200 cursor-pointer"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Right CTA */}
        <div className="hidden md:block">
          <button
            onClick={() => handleNav("#join")}
            className="text-xs font-semibold px-4 py-2 border border-[#423B34] text-[#EDE6D8] hover:bg-[#EDE6D8] hover:text-[#24201C] hover:border-[#EDE6D8] transition-all duration-200 cursor-pointer"
          >
            Join Us
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-[#B3A898] hover:text-[#EDE6D8] transition-colors"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-64 border-b border-[#423B34]" : "max-h-0"
          } bg-[#24201C]/98 backdrop-blur-md`}
      >
        <ul className="px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNav(link.href)}
                className="text-xs font-medium text-[#B3A898] hover:text-[#EDE6D8] transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            </li>
          ))}
          <li>
            <button
              onClick={() => handleNav("#join")}
              className="text-xs font-semibold px-4 py-2 border border-[#423B34] text-[#EDE6D8] hover:bg-[#EDE6D8] hover:text-[#24201C] w-full cursor-pointer"
            >
              Join Us
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
