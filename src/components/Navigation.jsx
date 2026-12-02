import { useState, useEffect } from "react";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { SANCTUARY_BRAND, TOP_NAV_LINKS } from "../data/sanctuaryData";

export default function Navigation({ onOpenDrawer }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-400 ${
        scrolled
          ? "bg-[#F4F7F5]/92 backdrop-blur-xl border-b border-[#0D3B2E]/10 shadow-sm"
          : "bg-[#0D3B2E]/50 backdrop-blur-md border-b border-white/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-4">
        {/* Left: DHWAJAM Emblem + Botanical Garden, Hyderabad */}
        <a href="#sanctuary" className="flex items-center gap-3 shrink-0 group">
          <div
            className={`w-10 h-10 rounded-full p-1 flex items-center justify-center transition-colors border ${
              scrolled
                ? "bg-white border-[#0D3B2E]/15"
                : "bg-[#F4F7F5] border-[#C59B27]/50"
            }`}
          >
            <img
              src={SANCTUARY_BRAND.logo}
              alt="Dhwajam Emblem"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <span
              className={`block font-editorial text-xl sm:text-2xl font-semibold tracking-[0.14em] transition-colors ${
                scrolled ? "text-[#0D3B2E]" : "text-[#F4F7F5]"
              }`}
            >
              {SANCTUARY_BRAND.name}
            </span>
            <span
              className={`block font-telemetry text-[9px] sm:text-[10px] tracking-[0.16em] uppercase transition-colors ${
                scrolled ? "text-[#1B6B50]" : "text-[#C59B27]"
              }`}
            >
              {SANCTUARY_BRAND.locationTag}
            </span>
          </div>
        </a>

        {/* Center Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
          {TOP_NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors whitespace-nowrap ${
                scrolled
                  ? "text-[#0D3B2E]/80 hover:text-[#1B6B50]"
                  : "text-[#E6EFEA]/85 hover:text-[#C59B27]"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Coach Portfolio Link + Start Your Journey CTA */}
        <div className="flex items-center gap-3">
          <a
            href={SANCTUARY_BRAND.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden xl:inline-flex items-center gap-1 text-xs font-semibold transition-colors whitespace-nowrap ${
              scrolled
                ? "text-[#0D3B2E]/70 hover:text-[#1B6B50]"
                : "text-[#E6EFEA]/80 hover:text-[#C59B27]"
            }`}
          >
            <span>Coach Portfolio</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => onOpenDrawer()}
            className={`hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-sm ${
              scrolled
                ? "bg-[#0D3B2E] hover:bg-[#1B6B50] text-[#F4F7F5]"
                : "bg-[#C59B27] hover:bg-[#d5aa32] text-[#0D3B2E]"
            }`}
          >
            <span>Start Your Journey</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className={`lg:hidden p-2.5 rounded-xl border transition-colors cursor-pointer ${
              scrolled
                ? "bg-white border-[#0D3B2E]/15 text-[#0D3B2E]"
                : "bg-[#144D3D] border-[#C59B27]/30 text-[#F4F7F5]"
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F4F7F5] border-b border-[#0D3B2E]/12 px-4 pt-3 pb-5 shadow-xl">
          <nav className="flex flex-col gap-1">
            {TOP_NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#0D3B2E] hover:bg-[#E6EFEA] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={SANCTUARY_BRAND.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#1B6B50] hover:bg-[#E6EFEA] inline-flex items-center gap-1.5"
            >
              <span>Coach Portfolio</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </nav>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenDrawer();
            }}
            className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0D3B2E] hover:bg-[#1B6B50] text-[#F4F7F5] px-5 py-3 text-sm font-semibold transition-colors cursor-pointer"
          >
            <span>Start Your Journey</span>
            <ArrowRight className="w-4 h-4 text-[#C59B27]" />
          </button>
        </div>
      )}
    </header>
  );
}
