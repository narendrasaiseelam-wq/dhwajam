import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { id: "about", label: "About & Philosophy", href: "/#about" },
  { id: "programs", label: "Programs", href: "/#programs" },
  { id: "system", label: "5-Step System", href: "/#system" },
  { id: "founder", label: "Coaching Team", href: "/#founder" },
  { id: "location", label: "Location & FAQ", href: "/#location" },
];

export default function Navbar({ onBookSession }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const sectionIds = ["about", "programs", "system", "founder", "vision", "location"];
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target?.id) {
          const id = visible.target.id === "vision" ? "location" : visible.target.id;
          setActiveSection(id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleMobileNavClick = (href) => {
    setMobileOpen(false);
    const id = href.replace("/#", "");
    if (window.location.pathname !== "/") {
      window.location.href = href;
      return;
    }
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 60);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F7F4EF]/95 backdrop-blur-md border-b border-[#D8D1C7]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-4">
        {/* Left: Brand Wordmark */}
        <a href="/#top" className="flex flex-col leading-none shrink-0">
          <span className="font-display text-[28px] sm:text-[30px] font-bold tracking-[0.02em] text-[#1A1918] uppercase">
            DHWAJAM
          </span>
          <span className="mt-0.5 text-[9.5px] sm:text-[10px] font-semibold tracking-[0.14em] text-[#595550] uppercase">
            Strength &amp; Conditioning Centre &bull; Hyderabad
          </span>
        </a>

        {/* Center: Clean Single-Line Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-2 text-[13.5px] font-medium transition-colors whitespace-nowrap ${isActive ? "text-[#8E2430] font-semibold" : "text-[#595550] hover:text-[#1A1918]"
                  }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#8E2430]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => onBookSession()}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 h-[42px] rounded-md bg-[#8E2430] hover:bg-[#701B25] text-white px-5 text-[13.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Book a Session</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-md bg-[#F7F4EF] border border-[#D8D1C7] text-[#1A1918] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </motion.button>
        </div>
      </div>

      {/* Full-Width Mobile Navigation Drawer (< lg) */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="lg:hidden fixed inset-x-0 top-[72px] bottom-0 z-40 bg-[#1A1918]/30 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden fixed inset-x-0 top-[72px] z-50 bg-[#F7F4EF]/98 backdrop-blur-md border-b border-[#D8D1C7] px-5 py-5 space-y-4"
            >
              <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
                {NAV_LINKS.map((link) => (
                  <motion.button
                    key={link.href}
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleMobileNavClick(link.href)}
                    className="w-full py-3.5 px-3 rounded-lg text-left text-[15px] font-medium text-[#1A1918] hover:bg-[#F1ECE4] active:bg-[#F1ECE4] transition-colors flex items-center justify-between cursor-pointer"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#8E2430]" />
                  </motion.button>
                ))}
              </nav>

              <div className="pt-3 border-t border-[#D8D1C7]">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setMobileOpen(false);
                    onBookSession();
                  }}
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-md bg-[#8E2430] hover:bg-[#701B25] text-white px-5 py-3 text-sm font-semibold cursor-pointer"
                >
                  <span>Book a Session</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Subtle Reading Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-[#8E2430]"
      />
    </header>
  );
}
