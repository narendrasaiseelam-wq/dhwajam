import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, LayoutDashboard, Menu, MessageCircle, X } from "lucide-react";
import { BRAND } from "../data/dhwajamData";

const NAV_LINKS = [
  { label: "Programs", href: "#programs" },
  { label: "9-Step Method", href: "#roadmap" },
  { label: "Location", href: "#location" },
];

export default function Navbar({ onOpenPortal, onBookSession }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Lock body scroll cleanly while full-height mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const whatsappDirectUrl = `https://wa.me/${BRAND.mobileRaw}?text=${encodeURIComponent(
    "Namaste Coach Lomada Raju, I would like to book a 1-on-1 assessment session at Dhwajam (Botanical Garden, Hyderabad)."
  )}`;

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

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white border border-[#1F4E3D]/18 text-[#173A2E] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Full-Height Smooth Warm Ivory Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="md:hidden fixed inset-x-0 top-16 bottom-0 z-50 bg-[#FAF8F5] px-5 pt-6 pb-8 flex flex-col justify-between overflow-y-auto border-t border-[#1F4E3D]/12"
          >
            <div className="space-y-6">
              <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#C88A4A] px-2">
                  Explore Dhwajam
                </span>
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="min-h-[48px] px-4 py-3 rounded-2xl bg-white border border-[#1F4E3D]/10 text-base font-bold text-[#173A2E] flex items-center justify-between active:bg-[#EEF3EF]"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#C88A4A]" />
                  </a>
                ))}
              </nav>

              <div className="space-y-3 pt-2 border-t border-[#1F4E3D]/12">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#C88A4A] px-2 block">
                  Quick Actions
                </span>

                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenPortal();
                  }}
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#EEF3EF] text-[#1F4E3D] border border-[#1F4E3D]/25 px-5 py-3 text-sm font-bold cursor-pointer"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Member &amp; Coach Portal</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onBookSession();
                  }}
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#1F4E3D] text-white px-5 py-3 text-sm font-bold shadow-sm cursor-pointer"
                >
                  <span>Build 1-on-1 Assessment Pass</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#C88A4A] text-[#173A2E] px-5 py-3 text-sm font-bold shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Book 1-on-1 on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-[#1F4E3D]/10 text-center space-y-1">
              <p className="text-xs font-bold text-[#173A2E]">
                Botanical Garden, Kondapur, Hyderabad
              </p>
              <p className="text-xs text-[#747B76]">
                Mobile: {BRAND.mobileDisplay} • Landline: {BRAND.landlineDisplay}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
