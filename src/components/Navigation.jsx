import { useState, useEffect } from "react";
import { ArrowUpRight, Calendar } from "lucide-react";
import { DOCK_CHAPTERS, SANCTUARY_BRAND } from "../data/sanctuaryData";

export default function Navigation({ onOpenDrawer }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeChapter, setActiveChapter] = useState("sanctuary");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      for (let i = DOCK_CHAPTERS.length - 1; i >= 0; i--) {
        const el = document.getElementById(DOCK_CHAPTERS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveChapter(DOCK_CHAPTERS[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Minimal Top Glass Header */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-[#F4F7F5]/88 backdrop-blur-xl border-b border-[#0D3B2E]/10 shadow-xs"
            : "bg-[#0D3B2E]/35 backdrop-blur-md border-b border-white/10"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-4">
          {/* Left: DHWAJAM Serif Emblem + Location */}
          <a href="#sanctuary" className="flex items-center gap-3 group shrink-0">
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
                className={`block font-telemetry text-[9px] sm:text-[10px] tracking-[0.18em] uppercase transition-colors ${
                  scrolled ? "text-[#1B6B50]" : "text-[#C59B27]"
                }`}
              >
                {SANCTUARY_BRAND.locationTag}
              </span>
            </div>
          </a>

          {/* Right: Portfolio Link + Emerald Pill Button */}
          <div className="flex items-center gap-3 sm:gap-5">
            <a
              href={SANCTUARY_BRAND.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-flex items-center gap-1 text-xs sm:text-sm font-medium transition-colors ${
                scrolled
                  ? "text-[#0D3B2E]/75 hover:text-[#1B6B50]"
                  : "text-[#E6EFEA]/85 hover:text-[#C59B27]"
              }`}
            >
              <span>Portfolio</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => onOpenDrawer()}
              className={`inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-sm ${
                scrolled
                  ? "bg-[#0D3B2E] hover:bg-[#1B6B50] text-[#F4F7F5]"
                  : "bg-[#1B6B50] hover:bg-[#C59B27] text-[#F4F7F5] border border-[#C59B27]/40"
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Private Session</span>
            </button>
          </div>
        </div>
      </header>

      {/* Floating Bottom Sanctuary Dock */}
      <nav
        aria-label="Sanctuary Chapter Navigation"
        className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 max-w-[94vw] bg-[#0D3B2E]/90 backdrop-blur-xl border border-[#C59B27]/30 rounded-full px-2.5 sm:px-3 py-1.5 shadow-2xl"
      >
        <div className="flex items-center gap-0.5 sm:gap-1 overflow-x-auto no-scrollbar">
          {DOCK_CHAPTERS.map((chapter) => {
            const isActive = activeChapter === chapter.id;
            return (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                className={`relative rounded-full px-3 sm:px-4 py-1.5 text-[11px] sm:text-xs font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-[#1B6B50] text-[#F4F7F5] shadow-xs ring-1 ring-[#C59B27]/50"
                    : "text-[#E6EFEA]/75 hover:text-[#F4F7F5] hover:bg-white/10"
                }`}
              >
                {chapter.label}
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
