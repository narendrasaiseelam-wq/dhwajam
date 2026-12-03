import { useState } from "react";
import { Menu, User, X } from "lucide-react";
import { DHWAJAM_INFO } from "../data/dhwajamContent";

const SIMPLE_LINKS = [
  { label: "How We Help", href: "#how-we-help" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Visit Us", href: "#visit-us" },
];

export default function Navbar({ onOpenPortal, onOpenBooking }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#1F4E3D]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
        {/* Left: DHWAJAM + Strength • Health • Mental Peace */}
        <a href="#top" className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-2xl bg-white border border-[#1F4E3D]/12 p-1 flex items-center justify-center shadow-2xs">
            <img
              src={DHWAJAM_INFO.logo}
              alt="Dhwajam"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <span className="block text-lg sm:text-xl font-extrabold tracking-wide text-[#1C2B25]">
              {DHWAJAM_INFO.name}
            </span>
            <span className="block text-xs font-medium text-[#52635C]">
              {DHWAJAM_INFO.tagline}
            </span>
          </div>
        </a>

        {/* Center: Only 3 Simple Links */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
          {SIMPLE_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[#52635C] hover:text-[#1F4E3D] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Only 2 Clear Buttons */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenPortal("member")}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#1F4E3D]/25 bg-white hover:bg-[#EEF3EF] text-[#1F4E3D] px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
          >
            <User className="w-4 h-4" />
            <span>Member Login</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#1F4E3D] hover:bg-[#2D6A54] text-white px-5 py-2.5 text-sm font-semibold transition-colors shadow-xs cursor-pointer"
          >
            Book a Visit
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="md:hidden p-2.5 rounded-xl bg-white border border-[#1F4E3D]/15 text-[#1C2B25] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Friendly Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-[#1F4E3D]/10 px-5 py-5 space-y-3 shadow-md">
          <nav className="flex flex-col gap-1">
            {SIMPLE_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-xl text-base font-semibold text-[#1C2B25] hover:bg-[#EEF3EF]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-[#1F4E3D]/10">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPortal("member");
              }}
              className="rounded-full border border-[#1F4E3D]/25 bg-[#FAF8F5] text-[#1F4E3D] px-4 py-3 text-sm font-semibold cursor-pointer"
            >
              Member Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="rounded-full bg-[#1F4E3D] text-white px-4 py-3 text-sm font-semibold cursor-pointer"
            >
              Book a Visit
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
