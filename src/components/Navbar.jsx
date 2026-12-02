import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BRAND, NAV_LINKS } from "../data/dhwajamData";

export default function Navbar({ onBookAssessment }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#F6F3EC]/95 backdrop-blur-md border-b border-[#E5DEC9] shadow-sm"
          : "bg-[#F6F3EC]/85 backdrop-blur-sm border-b border-[#E5DEC9]/70"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Left: DHWAJAM Emblem + Wordmark */}
        <a href="#home" className="flex items-center gap-3 group shrink-0">
          <div className="w-11 h-11 rounded-xl bg-white border border-[#E5DEC9] p-1 flex items-center justify-center shadow-xs group-hover:border-[#B45309]/50 transition-colors">
            <img
              src={BRAND.logo}
              alt="Dhwajam Emblem"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-lg sm:text-xl font-extrabold tracking-[0.14em] text-[#1C241E]">
              {BRAND.name}
            </span>
            <span className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] text-[#B45309] uppercase">
              {BRAND.tagline}
            </span>
          </div>
        </a>

        {/* Center Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#1C241E]/80 hover:text-[#B45309] transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onBookAssessment()}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#1C241E] hover:bg-[#B45309] text-[#F6F3EC] px-5 py-2.5 text-sm font-semibold transition-colors shadow-sm cursor-pointer"
          >
            <span>Book Assessment</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2.5 rounded-xl bg-white border border-[#E5DEC9] text-[#1C241E] hover:border-[#B45309] transition-colors cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FFFFFF] border-b border-[#E5DEC9] px-4 pt-3 pb-5 shadow-lg">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm font-semibold text-[#1C241E] hover:bg-[#F6F3EC] hover:text-[#B45309] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookAssessment();
            }}
            className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1C241E] hover:bg-[#B45309] text-white px-5 py-3 text-sm font-semibold transition-colors cursor-pointer"
          >
            <span>Book Assessment</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}
