import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ZONES = [
  {
    id: "speed",
    num: "01",
    title: "Athletic Speed & Agility",
    shortTitle: "Speed & Agility",
    tagline: "First-step explosiveness, safe lunge landings, and tournament durability.",
    image: "/media/posture-overhead-alignment.png",
    objectPos: "object-top",
    to: "/badminton-strength-conditioning-hyderabad",
    cta: "Explore Badminton S&C",
  },
  {
    id: "pain-care",
    num: "02",
    title: "Root-Cause Back & Knee Care",
    shortTitle: "Back & Knee Care",
    tagline: "Screen stiff hips and weak glutes to rebuild lasting, pain-free joint stability.",
    image: "/images/hero-pavilion.jpg",
    objectPos: "object-top",
    to: "/functional-strength-training-kondapur-gachibowli",
    cta: "Explore Functional Strength",
  },
  {
    id: "strength",
    num: "03",
    title: "Functional Strength & Mobility",
    shortTitle: "Strength & Mobility",
    tagline: "Connected full-body strength built outdoors—zero crowded AC machines.",
    image: "/media/posture-hamstring-hinge.png",
    objectPos: "object-[50%_20%] scale-[1.12]",
    to: "/functional-strength-training-kondapur-gachibowli",
    cta: "View Program",
  },
  {
    id: "kids",
    num: "04",
    title: "Kids Athletic Development (6–16)",
    shortTitle: "Kids Development",
    tagline: "Screen-free balance, coordination, and posture foundations for growing bodies.",
    image: "/media/posture-core-balance.png",
    objectPos: "object-top",
    to: "/kids-athletic-training-kondapur-hyderabad",
    cta: "Explore Kids Training",
  },
  {
    id: "yoga",
    num: "05",
    title: "Breath & Sports Yoga Recovery",
    shortTitle: "Sports Yoga",
    tagline: "Guided nasal breathing and joint decompression for deeper sleep and calm focus.",
    image: "/images/hero-botanical.png",
    objectPos: "object-center",
    to: "/online-strength-conditioning-india",
    cta: "Explore Online & Yoga",
  },
];

export default function TrainingZones() {
  const [activeId, setActiveId] = useState(ZONES[0].id);
  const [mobileIdx, setMobileIdx] = useState(0);
  const carouselRef = useRef(null);

  const handleMobileScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const stepWidth = el.scrollWidth / ZONES.length;
    if (stepWidth > 0) {
      const idx = Math.round(el.scrollLeft / stepWidth);
      setMobileIdx(Math.max(0, Math.min(ZONES.length - 1, idx)));
    }
  };

  const scrollToZone = (idx) => {
    setMobileIdx(idx);
    const el = carouselRef.current;
    if (!el || !el.children[idx]) return;
    el.children[idx].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  return (
    <section
      id="training-zones"
      className="bg-[#141312] text-[#F7F4EF] border-b border-white/10 py-14 sm:py-20 scroll-mt-[72px]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F6E9EB]/80">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8E2430]" />
              <span>5 Training Zones</span>
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-[-0.01em] text-[#F7F4EF] leading-[0.98]">
              Explore How We Train
            </h2>
          </div>
          <p className="text-sm text-[#F7F4EF]/65 max-w-sm">
            Hover or tap any zone to expand what we build inside Botanical Garden.
          </p>
        </div>

        {/* Desktop: Interactive Horizontal Expanding Panels */}
        <div className="hidden lg:flex gap-3 h-[430px] w-full">
          {ZONES.map((zone) => {
            const isActive = activeId === zone.id;
            return (
              <motion.div
                key={zone.id}
                layout
                onMouseEnter={() => setActiveId(zone.id)}
                onClick={() => setActiveId(zone.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveId(zone.id);
                  }
                }}
                aria-expanded={isActive}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`relative rounded-2xl overflow-hidden border cursor-pointer flex flex-col justify-between transition-colors ${
                  isActive
                    ? "flex-[3.4] border-[#8E2430]"
                    : "flex-[1] border-white/15 hover:border-white/35"
                }`}
              >
                <img
                  src={zone.image}
                  alt={zone.title}
                  loading="lazy"
                  className={`absolute inset-0 w-full h-full object-cover ${zone.objectPos} transition-transform duration-500 ${
                    isActive ? "scale-100" : "scale-105 opacity-70"
                  }`}
                />
                <div
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    isActive
                      ? "bg-gradient-to-t from-[#141312]/92 via-[#141312]/35 to-[#141312]/20"
                      : "bg-[#141312]/65"
                  }`}
                />

                {/* Top Number */}
                <div className="relative z-10 p-5 flex items-center justify-between">
                  <span
                    className={`inline-flex items-center justify-center rounded-md px-2.5 py-1 text-xs font-bold tracking-wider ${
                      isActive ? "bg-[#8E2430] text-white" : "bg-white/10 text-[#F7F4EF]"
                    }`}
                  >
                    {zone.num}
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="relative z-10 p-5">
                  {isActive ? (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-3 max-w-md"
                    >
                      <h3 className="font-display text-3xl font-bold uppercase leading-[1.02] text-[#F7F4EF]">
                        {zone.title}
                      </h3>
                      <p className="text-sm text-[#F7F4EF]/85 leading-relaxed">{zone.tagline}</p>
                      <Link
                        to={zone.to}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 rounded-md bg-[#8E2430] hover:bg-[#701B25] text-white px-4 py-2 text-xs font-semibold transition-colors"
                      >
                        <span>{zone.cta}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </motion.div>
                  ) : (
                    <p className="font-heading text-sm font-bold text-[#F7F4EF] leading-snug">
                      {zone.shortTitle}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile / Tablet: Swipeable Snap Carousel + Indicator Dots */}
        <div className="lg:hidden space-y-4">
          <div
            ref={carouselRef}
            onScroll={handleMobileScroll}
            className="-mx-5 px-5 flex overflow-x-auto snap-x snap-mandatory scroll-pl-5 gap-4 pb-2 no-scrollbar"
          >
            {ZONES.map((zone) => (
              <article
                key={zone.id}
                className="w-[82vw] max-w-[320px] shrink-0 snap-center rounded-2xl overflow-hidden border border-white/15 bg-[#1A1918] flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={zone.image}
                    alt={zone.title}
                    loading="lazy"
                    className={`w-full h-full object-cover ${zone.objectPos}`}
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center rounded-md bg-[#8E2430] px-2.5 py-1 text-xs font-bold text-white">
                    {zone.num}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <h3 className="font-heading text-base font-bold text-[#F7F4EF]">
                      {zone.title}
                    </h3>
                    <p className="text-xs text-[#F7F4EF]/75 leading-relaxed">{zone.tagline}</p>
                  </div>
                  <Link
                    to={zone.to}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F6E9EB] hover:text-white active:scale-[0.98] transition-transform w-fit"
                  >
                    <span>{zone.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#8E2430]" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Mobile Active Counter, Dots & Subtle Swipe Hint */}
          <div className="flex items-center justify-between gap-3 px-0.5">
            <span className="text-xs font-semibold tracking-wider text-[#F7F4EF]/80 tabular-nums">
              0{mobileIdx + 1} <span className="text-[#F7F4EF]/40">/ 0{ZONES.length}</span>
            </span>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Training zones">
              {ZONES.map((zone, idx) => {
                const active = idx === mobileIdx;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`View zone ${zone.num}: ${zone.title}`}
                    onClick={() => scrollToZone(idx)}
                    className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                      active ? "w-6 bg-[#8E2430]" : "w-2 bg-white/25 hover:bg-white/45"
                    }`}
                  />
                );
              })}
            </div>

            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#F7F4EF]/55">
              <span>Swipe</span>
              <ArrowRight className="w-3 h-3" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
