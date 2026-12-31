import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, ChevronDown, Phone, X } from "lucide-react";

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

const MOBILE_MAIN_LINKS = [
  { num: "01", id: "about", label: "About & Philosophy", href: "/#about" },
  { num: "02", id: "system", label: "5-Step System", href: "/#system" },
  { num: "03", id: "founder", label: "Coaching Team", href: "/#founder" },
  { num: "04", id: "location", label: "Location & FAQ", href: "/#location" },
];

const NAV_LINKS_LEFT = [MOBILE_MAIN_LINKS[0]];
const NAV_LINKS_RIGHT = MOBILE_MAIN_LINKS.slice(1);

export default function Navbar({ onBookSession, onMobileMenuChange }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  // Pause Lenis & lock body scroll whenever mobile drawer is open
  useEffect(() => {
    onMobileMenuChange?.(mobileOpen);
    if (!mobileOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEsc = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleEsc);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleEsc);
    };
  }, [mobileOpen, onMobileMenuChange]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  const handleDesktopHashClick = (e, href) => {
    if (window.location.pathname === "/" && href.startsWith("/#")) {
      e.preventDefault();
      const id = href.replace("/#", "");
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleMobileNavClick = (href) => {
    setMobileOpen(false);
    const id = href.replace("/#", "");
    if (window.location.pathname !== "/") {
      window.location.href = href;
      return;
    }
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  // Render mobile drawer outside <header> via React Portal to avoid stacking/blur clipping
  const mobileDrawerPortal =
    typeof document !== "undefined"
      ? createPortal(
        <AnimatePresence>
          {mobileOpen && (
            <div
              className="lg:hidden fixed inset-0 z-[999] flex justify-end"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
            >
              {/* Lightweight Solid Backdrop (No blur over live Hero video) */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                onClick={() => setMobileOpen(false)}
                className="fixed inset-0 bg-[#141312]/70"
              />

              {/* GPU-Accelerated Slide-Over Drawer */}
              <motion.aside
                style={{ willChange: "transform" }}
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 w-[88vw] max-w-[360px] h-full bg-[#F7F4EF] border-l border-[#D8D1C7] shadow-2xl flex flex-col justify-between overflow-y-auto"
              >
                <div>
                  {/* Top Bar */}
                  <div className="h-[72px] px-5 border-b border-[#D8D1C7] flex items-center justify-between shrink-0 bg-[#F7F4EF] sticky top-0 z-10">
                    <a
                      href="/#top"
                      onClick={() => setMobileOpen(false)}
                      className="flex flex-col leading-none"
                    >
                      <span className="font-display text-2xl font-bold tracking-[0.03em] text-[#141312] uppercase">
                        DHWAJAM
                      </span>
                      <span className="mt-0.5 text-[9px] font-semibold tracking-[0.14em] text-[#595550] uppercase">
                        Botanical Garden &bull; Hyderabad
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setMobileOpen(false)}
                      aria-label="Close navigation menu"
                      className="h-11 w-11 rounded-full border border-[#D8D1C7] bg-white hover:bg-[#F1ECE4] active:scale-[0.95] flex items-center justify-center text-[#141312] transition-all cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Drawer Body */}
                  <div className="px-5 py-6 space-y-7">
                    {/* Main Navigation with 01–04 Index Numbers */}
                    <nav className="space-y-1" aria-label="Mobile main navigation">
                      {MOBILE_MAIN_LINKS.map((link, idx) => (
                        <motion.button
                          key={link.href}
                          type="button"
                          initial={{ opacity: 0, x: 14 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.28, delay: 0.05 + idx * 0.04 }}
                          onClick={() => handleMobileNavClick(link.href)}
                          className="w-full py-3.5 px-2 border-b border-[#D8D1C7]/80 flex items-center justify-between gap-4 text-left group cursor-pointer active:scale-[0.99] transition-transform"
                        >
                          <span className="flex items-baseline gap-3.5">
                            <span className="text-[11px] font-bold tracking-[0.1em] text-[#8E2430] tabular-nums">
                              {link.num}
                            </span>
                            <span className="font-heading text-lg font-bold text-[#141312] group-hover:text-[#8E2430] transition-colors">
                              {link.label}
                            </span>
                          </span>
                          <ArrowRight className="w-4 h-4 text-[#8E2430] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                        </motion.button>
                      ))}
                    </nav>

                    {/* Highlighted Specialized Programs (All 4 Dedicated Pages) */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between px-1">
                        <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8E2430]">
                          Specialized Programs
                        </span>
                        <span className="text-[10.5px] font-medium text-[#595550]">
                          4 Pages
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-2">
                        {PROGRAM_DROPDOWN_ITEMS.map((item, idx) => (
                          <motion.div
                            key={item.to}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.25, delay: 0.14 + idx * 0.04 }}
                          >
                            <Link
                              to={item.to}
                              onClick={() => setMobileOpen(false)}
                              className="rounded-xl px-3.5 py-3 bg-[#F1ECE4] hover:bg-[#F6E9EB] border border-[#D8D1C7] hover:border-[#8E2430] flex items-center justify-between gap-3 transition-colors active:scale-[0.98]"
                            >
                              <div className="min-w-0">
                                <span className="block text-sm font-bold text-[#141312] truncate">
                                  {item.label}
                                </span>
                                <span className="block text-[11px] text-[#595550] truncate">
                                  {item.subtitle}
                                </span>
                              </div>
                              <ArrowRight className="w-4 h-4 text-[#8E2430] shrink-0" />
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Quick-Action Footer Inside Drawer */}
                <div className="p-5 border-t border-[#D8D1C7] bg-[#F1ECE4] space-y-3 shrink-0 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href="tel:+919666692021"
                      onClick={() => setMobileOpen(false)}
                      className="min-h-[46px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#F7F4EF] border border-[#D8D1C7] text-[#141312] text-sm font-semibold active:scale-[0.98] transition-transform whitespace-nowrap"
                    >
                      <Phone className="w-4 h-4 text-[#8E2430] shrink-0" />
                      <span>Call Now</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        onBookSession();
                      }}
                      className="min-h-[46px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#8E2430] hover:bg-[#701B25] text-white text-sm font-semibold active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap px-3"
                    >
                      <span>Book a Session</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  </div>

                  <p className="text-center text-[11px] font-medium text-[#595550]">
                    Botanical Garden, Kondapur, Hyderabad
                  </p>
                </div>
              </motion.aside>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )
      : null;

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full backdrop-blur-md border-b transition-colors duration-300 ${scrolled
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
                  onClick={(e) => handleDesktopHashClick(e, link.href)}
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
                className={`relative py-2 inline-flex items-center gap-1 text-[13.5px] font-medium transition-colors whitespace-nowrap cursor-pointer ${activeSection === "programs" || programsOpen
                    ? "text-[#8E2430] font-semibold"
                    : "text-[#595550] hover:text-[#1A1918]"
                  }`}
              >
                <span>Programs</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${programsOpen ? "rotate-180" : ""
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
                  onClick={(e) => handleDesktopHashClick(e, link.href)}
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

          {/* Right: Desktop Primary CTA + Animated Morphing Hamburger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => onBookSession()}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 h-[42px] rounded-md bg-[#8E2430] hover:bg-[#701B25] active:scale-[0.98] text-white px-5 text-[13.5px] font-semibold transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Book a Session</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden h-11 w-11 flex flex-col items-center justify-center gap-1.5 rounded-md bg-[#F7F4EF] border border-[#D8D1C7] text-[#141312] active:scale-[0.95] transition-all cursor-pointer"
            >
              <span
                className={`block h-[2px] w-5 rounded-full bg-[#141312] transition-all duration-300 ease-out origin-center ${mobileOpen ? "translate-y-[4px] rotate-45" : ""
                  }`}
              />
              <span
                className={`block h-[2px] w-5 rounded-full bg-[#141312] transition-all duration-300 ease-out origin-center ${mobileOpen ? "-translate-y-[4px] -rotate-45" : ""
                  }`}
              />
            </button>
          </div>
        </div>

        {/* Subtle Reading Progress Bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="h-[2px] w-full origin-left bg-[#8E2430]"
        />
      </header>

      {mobileDrawerPortal}
    </>
  );
}
