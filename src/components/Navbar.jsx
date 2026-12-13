import { useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, LayoutDashboard, Menu, X } from "lucide-react";
import { BRAND } from "../data/dhwajamData";

const DESKTOP_NAV_LINKS = [
  { label: "Programs", href: "#programs" },
  { label: "9-Step Method", href: "#roadmap" },
  { label: "Location", href: "#location" },
];

const MOBILE_NAV_LINKS = [
  { label: "Programs", href: "#programs" },
  { label: "9-Step Method", href: "#roadmap" },
  { label: "The Dhwajam Difference", href: "#difference" },
  { label: "Botanical Garden Location", href: "#location" },
];

export default function Navbar({ onOpenPortal, onBookSession }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const handleMobileNavClick = (href) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 60);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#1F4E3D]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Left: Trident-Leaf Emblem + DHWAJAM */}
        <a href="#top" className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white border border-[#1F4E3D]/15 p-1 flex items-center justify-center">
            <img src={BRAND.logo} alt="Dhwajam" className="w-full h-full object-contain" />
          </div>
          <div className="leading-tight">
            <span className="block font-heading text-base sm:text-lg font-extrabold tracking-[0.14em] text-[#173A2E]">
              {BRAND.name}
            </span>
            <span className="block text-[10px] sm:text-[11px] font-medium text-[#747B76]">
              {BRAND.subtitle}
            </span>
          </div>
        </a>

        {/* Center Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main Navigation">
          {DESKTOP_NAV_LINKS.map((link) => (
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
            onClick={() => onOpenPortal()}
            className="hidden sm:inline-flex items-center gap-1.5 min-h-[44px] rounded-full bg-[#EEF3EF] hover:bg-[#1F4E3D]/12 text-[#1F4E3D] border border-[#1F4E3D]/20 px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Portal Preview</span>
          </button>

          <button
            type="button"
            onClick={() => onBookSession()}
            className="hidden sm:inline-flex items-center justify-center min-h-[44px] rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            Book 1-on-1
          </button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white border border-[#1F4E3D]/18 text-[#173A2E] cursor-pointer shadow-2xs"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </motion.button>
        </div>
      </div>

      {/* Crisp Full-Width Warm Ivory Dropdown Sheet (< md) */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Subtle Backdrop Tap-to-Close */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="md:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-[#173A2E]/25 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="md:hidden fixed inset-x-0 top-16 z-50 bg-[#FAF8F5]/98 backdrop-blur-md border-b border-[#1F4E3D]/15 shadow-xl px-4 py-5 space-y-4"
            >
              <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
                {MOBILE_NAV_LINKS.map((link) => (
                  <motion.button
                    key={link.href}
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleMobileNavClick(link.href)}
                    className="w-full py-3.5 px-4 rounded-xl text-left text-base font-medium text-[#252A27] hover:bg-[#EEF3EF] active:bg-[#EEF3EF] transition-colors flex items-center justify-between cursor-pointer"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#C88A4A]" />
                  </motion.button>
                ))}
              </nav>

              <div className="pt-3 border-t border-[#1F4E3D]/12 flex flex-col gap-2.5">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenPortal();
                  }}
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#1F4E3D] border-2 border-[#1F4E3D] px-5 py-3 text-sm font-bold cursor-pointer"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Open Member &amp; Coach Portal</span>
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setMobileOpen(false);
                    onBookSession();
                  }}
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-5 py-3 text-sm font-bold shadow-sm cursor-pointer"
                >
                  <span>Book 1-on-1 Session</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      {/* Global 2px Reading Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#1F4E3D] to-[#C88A4A]"
      />
    </header>
  );
}
