import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";

const PROGRAM_DROPDOWN_ITEMS = [
  {
    label: "Badminton S&C",
    subtitle: "Speed, agility & injury prevention",
    to: "/badminton-strength-conditioning-hyderabad",
  },
  {
    label: "Functional Strength",
    subtitle: "Back/knee care & daily power",
    to: "/functional-strength-training-kondapur-gachibowli",
  },
  {
    label: "Kids Athletic Training",
    subtitle: "Ages 6–16 confidence & balance",
    to: "/kids-athletic-training-kondapur-hyderabad",
  },
  {
    label: "Online S&C (India)",
    subtitle: "Remote guided plans anywhere",
    to: "/online-strength-conditioning-india",
  },
];

const NAV_LINKS_LEFT = [{ id: "about", label: "About & Philosophy", href: "/#about" }];

const NAV_LINKS_RIGHT = [
  { id: "system", label: "5-Step System", href: "/#system" },
  { id: "founder", label: "Coaching Team", href: "/#founder" },
  { id: "location", label: "Location & FAQ", href: "/#location" },
];

export default function Navbar({ onBookSession, onMobileMenuChange }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    onMobileMenuChange?.(mobileOpen);
  }, [mobileOpen, onMobileMenuChange]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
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

  useEffect(() => {
    if (!programsOpen) return undefined;
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProgramsOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") setProgramsOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, [programsOpen]);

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
    <header
      className={`sticky top-0 z-40 w-full backdrop-blur-md border-b transition-colors duration-300 ${
        scrolled
          ? "bg-[#F7F4EF]/90 border-[#D8D1C7]"
          : "bg-[#F7F4EF]/95 border-[#D8D1C7]"
      }`}
    >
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

        {/* Center: Clean Single-Line Links with Programs ▾ Dropdown (Desktop) */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Main Navigation">
          {NAV_LINKS_LEFT.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-2 text-[13.5px] font-medium transition-colors whitespace-nowrap ${
                  isActive ? "text-[#8E2430] font-semibold" : "text-[#595550] hover:text-[#1A1918]"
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

          {/* Programs Hover / Click Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setProgramsOpen(true)}
            onMouseLeave={() => setProgramsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setProgramsOpen((prev) => !prev)}
              aria-expanded={programsOpen}
              aria-haspopup="menu"
              className={`relative py-2 inline-flex items-center gap-1 text-[13.5px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeSection === "programs" || programsOpen
                  ? "text-[#8E2430] font-semibold"
                  : "text-[#595550] hover:text-[#1A1918]"
              }`}
            >
              <span>Programs</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  programsOpen ? "rotate-180" : ""
                }`}
              />
              {activeSection === "programs" && (
                <motion.span
                  layoutId="nav-active-underline"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#8E2430]"
                />
              )}
            </button>

            <AnimatePresence>
              {programsOpen && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[300px] z-50"
                >
                  <div className="rounded-xl border border-[#D8D1C7] bg-[#F7F4EF] shadow-lg p-2 space-y-0.5">
                    {PROGRAM_DROPDOWN_ITEMS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        role="menuitem"
                        onClick={() => setProgramsOpen(false)}
                        className="block rounded-lg px-3.5 py-2.5 hover:bg-[#F6E9EB] transition-colors group"
                      >
                        <span className="block text-[13.5px] font-semibold text-[#1A1918] group-hover:text-[#8E2430] transition-colors">
                          {item.label}
                        </span>
                        <span className="block text-[11.5px] text-[#595550] leading-snug">
                          {item.subtitle}
                        </span>
                      </Link>
                    ))}

                    <div className="pt-1.5 mt-1.5 border-t border-[#D8D1C7]">
                      <a
                        href="/#programs"
                        onClick={() => setProgramsOpen(false)}
                        className="flex items-center justify-between rounded-lg px-3.5 py-2 text-[12px] font-semibold text-[#8E2430] hover:bg-[#F1ECE4] transition-colors"
                      >
                        <span>View All Programs on Home</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {NAV_LINKS_RIGHT.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-2 text-[13.5px] font-medium transition-colors whitespace-nowrap ${
                  isActive ? "text-[#8E2430] font-semibold" : "text-[#595550] hover:text-[#1A1918]"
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

      {/* Crisp Slide-Over Mobile Navigation Drawer (< lg) */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileOpen(false)}
              className="lg:hidden fixed inset-0 z-40 bg-[#141312]/45 backdrop-blur-[2px]"
            />

            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden fixed right-0 top-0 bottom-0 z-50 w-[86vw] max-w-[340px] bg-[#F7F4EF] border-l border-[#D8D1C7] shadow-2xl flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="h-[72px] px-5 border-b border-[#D8D1C7] flex items-center justify-between">
                  <span className="font-display text-2xl font-bold tracking-[0.02em] text-[#1A1918] uppercase">
                    DHWAJAM
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="min-w-[42px] min-h-[42px] rounded-md border border-[#D8D1C7] bg-white flex items-center justify-center text-[#1A1918] active:scale-[0.96] transition-transform cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-5 space-y-5">
                  {/* 4 Dedicated Program Pages */}
                  <div className="space-y-2">
                    <span className="block px-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#8E2430]">
                      Programs
                    </span>
                    <div className="grid grid-cols-1 gap-1.5">
                      {PROGRAM_DROPDOWN_ITEMS.map((item, idx) => (
                        <motion.div
                          key={item.to}
                          initial={{ opacity: 0, x: 12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.24, delay: 0.05 + idx * 0.04 }}
                        >
                          <Link
                            to={item.to}
                            onClick={() => setMobileOpen(false)}
                            className="rounded-lg px-3 py-2.5 bg-[#F1ECE4]/80 hover:bg-[#F6E9EB] active:scale-[0.98] border border-[#D8D1C7] flex items-center justify-between gap-3 transition-all"
                          >
                            <div>
                              <span className="block text-sm font-semibold text-[#1A1918]">
                                {item.label}
                              </span>
                              <span className="block text-[11px] text-[#595550]">
                                {item.subtitle}
                              </span>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#8E2430] shrink-0" />
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Main Section Links */}
                  <div className="border-t border-[#D8D1C7] pt-3">
                    <nav className="flex flex-col gap-0.5" aria-label="Mobile Navigation">
                      {[...NAV_LINKS_LEFT, ...NAV_LINKS_RIGHT].map((link) => (
                        <button
                          key={link.href}
                          type="button"
                          onClick={() => handleMobileNavClick(link.href)}
                          className="w-full py-3 px-2 rounded-lg text-left text-[15px] font-medium text-[#1A1918] hover:bg-[#F1ECE4] active:scale-[0.98] transition-all flex items-center justify-between cursor-pointer"
                        >
                          <span>{link.label}</span>
                          <ArrowRight className="w-4 h-4 text-[#8E2430]" />
                        </button>
                      ))}
                    </nav>
                  </div>
                </div>
              </div>

              <div className="p-5 border-t border-[#D8D1C7] bg-[#F1ECE4]/60">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onBookSession();
                  }}
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-md bg-[#8E2430] hover:bg-[#701B25] active:scale-[0.98] text-white px-5 py-3 text-sm font-semibold transition-all cursor-pointer"
                >
                  <span>Book a Session</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.aside>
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
