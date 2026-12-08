import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";
import { DHWAJAM_BRAND, NAV_ROUTES } from "../../data/dhwajamData";

export default function Navbar({ onOpenEnquiry }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#252A27]/10 shadow-xs"
          : "bg-[#FAF8F5] border-b border-[#252A27]/8"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between gap-4">
        {/* Brand Identity */}
        <NavLink to="/" className="flex items-center gap-3 shrink-0 group">
          <div className="w-10 h-10 bg-white border border-[#252A27]/12 p-1 flex items-center justify-center">
            <img
              src={DHWAJAM_BRAND.logo}
              alt="Dhwajam emblem"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <span className="block font-heading text-lg font-extrabold tracking-[0.14em] text-[#173A2E]">
              {DHWAJAM_BRAND.name}
            </span>
            <span className="block text-[11px] font-medium text-[#747B76]">
              {DHWAJAM_BRAND.subtitle}
            </span>
          </div>
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
          {NAV_ROUTES.map((route) => (
            <NavLink
              key={route.path}
              to={route.path}
              end={route.path === "/"}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors whitespace-nowrap py-1 border-b-2 ${
                  isActive
                    ? "text-[#1F4E3D] border-[#C88A4A] font-semibold"
                    : "text-[#252A27]/80 border-transparent hover:text-[#1F4E3D]"
                }`
              }
            >
              {route.label}
            </NavLink>
          ))}
        </nav>

        {/* Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenEnquiry()}
            className="hidden sm:inline-flex items-center gap-2 bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
          >
            <span>Start Your Journey</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2.5 border border-[#252A27]/15 bg-white text-[#252A27] hover:border-[#1F4E3D] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF8F5] border-b border-[#252A27]/12 px-4 sm:px-6 pt-3 pb-6 shadow-lg">
          <nav className="flex flex-col divide-y divide-[#252A27]/8" aria-label="Mobile Navigation">
            {NAV_ROUTES.map((route) => (
              <NavLink
                key={route.path}
                to={route.path}
                end={route.path === "/"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `py-3.5 text-base font-medium transition-colors ${
                    isActive ? "text-[#1F4E3D] font-bold" : "text-[#252A27]"
                  }`
                }
              >
                {route.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenEnquiry();
            }}
            className="mt-4 w-full inline-flex items-center justify-center gap-2 bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-5 py-3.5 text-sm font-semibold transition-colors cursor-pointer"
          >
            <span>Start Your Journey</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}
