import { useState } from "react";
import { LayoutDashboard, Menu, X } from "lucide-react";
import { BRAND } from "../data/dhwajamData";

const NAV_LINKS = [
  { label: "Programs", href: "#programs" },
  { label: "9-Step Method", href: "#roadmap" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
];

export default function Navbar({ onOpenPortal, onBookSession }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#1F4E3D]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-18 sm:h-20 flex items-center justify-between gap-4">
        {/* Brand */}
        <a href="#top" className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-xl bg-white border border-[#1F4E3D]/15 p-1 flex items-center justify-center">
            <img
              src={BRAND.logo}
              alt="Dhwajam"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <span className="block font-heading text-lg font-extrabold tracking-[0.14em] text-[#173A2E]">
              {BRAND.name}
            </span>
            <span className="block text-[11px] font-medium text-[#747B76]">
              {BRAND.subtitle}
            </span>
          </div>
        </a>

        {/* Center Links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[#252A27]/80 hover:text-[#1F4E3D] transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => onOpenPortal("member")}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#EEF3EF] hover:bg-[#1F4E3D]/12 text-[#1F4E3D] border border-[#1F4E3D]/20 px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Portal Preview</span>
          </button>

          <button
            type="button"
            onClick={() => onBookSession()}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            Book 1-on-1
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="md:hidden p-2.5 rounded-xl bg-white border border-[#1F4E3D]/15 text-[#173A2E] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FAF8F5] border-b border-[#1F4E3D]/12 px-4 pt-3 pb-5 space-y-3 shadow-md">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-semibold text-[#252A27] hover:bg-[#EEF3EF]"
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
              className="rounded-full bg-[#EEF3EF] text-[#1F4E3D] border border-[#1F4E3D]/20 px-4 py-3 text-sm font-semibold cursor-pointer"
            >
              Portal Preview
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookSession();
              }}
              className="rounded-full bg-[#1F4E3D] text-white px-4 py-3 text-sm font-semibold cursor-pointer"
            >
              Book 1-on-1
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
