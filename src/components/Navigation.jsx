import { useState } from "react";
import { ArrowUpRight, LayoutDashboard, Menu, X } from "lucide-react";
import { NAV_ITEMS, STUDIO_BRAND } from "../data/studioData";

export default function Navigation({
  activeView,
  onSwitchView,
  onOpenDrawer,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSectionClick = (href) => {
    setMobileOpen(false);
    if (activeView !== "public") {
      onSwitchView("public");
      setTimeout(() => {
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: "smooth" });
      }, 80);
    }
  };

  const isPortal = activeView === "portal";

  return (
    <header className="sticky top-0 z-40 bg-[#121417]/90 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-4">
        {/* Left: DHWAJAM Geometric Emblem + Tagline */}
        <button
          type="button"
          onClick={() => {
            onSwitchView("public");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-3 shrink-0 text-left group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-white border border-white/15 p-1 flex items-center justify-center shadow-xs group-hover:border-[#10B981] transition-colors">
            <img
              src={STUDIO_BRAND.logo}
              alt="Dhwajam Emblem"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-lg sm:text-xl font-bold tracking-[0.14em] text-white">
              {STUDIO_BRAND.name}
            </span>
            <span className="block text-[9px] sm:text-[10px] font-semibold tracking-[0.14em] text-[#10B981] uppercase">
              {STUDIO_BRAND.tagline}
            </span>
          </div>
        </button>

        {/* Center Links */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                if (isPortal) {
                  e.preventDefault();
                  handleSectionClick(item.href);
                }
              }}
              className="text-sm font-medium text-white/75 hover:text-[#10B981] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href={STUDIO_BRAND.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden xl:inline-flex items-center gap-1 text-xs font-semibold text-white/65 hover:text-[#F59E0B] transition-colors whitespace-nowrap"
          >
            <span>Coach Portfolio</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => onSwitchView(isPortal ? "public" : "portal")}
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold border transition-all cursor-pointer whitespace-nowrap ${
              isPortal
                ? "bg-[#10B981] text-[#121417] border-[#10B981] shadow-[0_0_24px_rgba(16,185,129,0.35)]"
                : "bg-[#1A1D23] text-white border-white/15 hover:border-[#10B981] hover:text-[#10B981]"
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>{isPortal ? "Exit Portal Demo" : "Member Portal Demo"}</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenDrawer()}
            className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-[#F59E0B] hover:bg-[#fbbf24] text-[#121417] px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Book Offline Checkup</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="lg:hidden p-2.5 rounded-xl bg-[#1A1D23] border border-white/10 text-white hover:border-[#10B981] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#1A1D23] border-b border-white/10 px-4 pt-3 pb-5 shadow-2xl space-y-3">
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  if (isPortal) e.preventDefault();
                  handleSectionClick(item.href);
                }}
                className="px-3.5 py-2.5 rounded-xl text-sm font-semibold text-white/85 hover:bg-white/5 hover:text-[#10B981] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href={STUDIO_BRAND.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#F59E0B] hover:bg-white/5 inline-flex items-center gap-1.5"
            >
              <span>Coach Portfolio</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </nav>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onSwitchView(isPortal ? "public" : "portal");
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#121417] border border-[#10B981]/50 text-[#10B981] px-4 py-3 text-xs font-bold cursor-pointer"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>{isPortal ? "Back to Public Sanctuary" : "Member Portal Demo"}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDrawer();
              }}
              className="inline-flex items-center justify-center rounded-full bg-[#F59E0B] text-[#121417] px-4 py-3 text-xs font-bold cursor-pointer"
            >
              Book Offline Checkup
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
