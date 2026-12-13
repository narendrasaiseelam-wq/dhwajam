import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Leaf } from "lucide-react";

const FILTER_TABS = [
  { id: "all", label: "ALL PROGRAMS", code: "01" },
  { id: "athletes", label: "ATHLETES & TEAMS", code: "02" },
  { id: "doctors", label: "DOCTORS & SURGEONS", code: "03" },
  { id: "youth", label: "KIDS & YOUTH", code: "04" },
  { id: "executives", label: "EXECUTIVES & LEADERS", code: "05" },
];

const PROGRAM_CARDS = [
  {
    id: "athletes",
    badge: "01 • SPORT & COMPETITION",
    title: "Athletes & Teams",
    image: "/images/programs/athletes.png",
    imageAlt: "Coach Lomada Raju guiding an athlete with kettlebell and agility ladder",
    frameShape: "arch-round",
    overlayPill: "Explosive Power • Agility • Injury Prevention",
    checklist: [
      "Sport-Specific Movement & Form",
      "Power & Speed",
      "Strong, Pain-Free Joints",
    ],
    ctaLabel: "Request 1-on-1 Pass",
    passGoal: "Sports Performance",
    theme: "ivory",
  },
  {
    id: "doctors",
    badge: "02 • CLINICAL STAMINA",
    title: "Doctors & Healthcare",
    image: "/images/programs/doctors.png",
    imageAlt: "Coach guiding a doctor in spinal decompression on wooden stall bars",
    frameShape: "arch-soft",
    overlayPill: "Back, Neck & Shoulder Relief • Posture Care",
    checklist: [
      "Posture Care for Long Standing Hours",
      "Back, Neck & Shoulder Relief",
      "All-Day Energy & Stamina",
    ],
    ctaLabel: "Claim Assessment Pass",
    passGoal: "Back/Neck Relief",
    theme: "sage",
  },
  {
    id: "youth",
    badge: "03 • AGES 6–16",
    title: "Kids & Youth",
    image: "/images/programs/youth.png",
    imageAlt: "Coach guiding kids on balance beam and agility ladder in Botanical Garden",
    frameShape: "dome",
    overlayPill: "Coordination • Natural Agility",
    checklist: [
      "Balance & Posture Habits",
      "Active Play & Agility",
      "Low-Pressure Coaching",
    ],
    ctaLabel: "Request 1-on-1 Pass",
    passGoal: "Kids/Youth",
    theme: "sand",
  },
  {
    id: "executives",
    badge: "04 • LEADERS & RESILIENCE",
    title: "Executives & Online 1-on-1",
    image: "/images/programs/executives.png",
    imageAlt: "Coach guiding an executive with resistance bands and heart-rate monitor outdoors",
    frameShape: "octagon",
    overlayPill: "Calm Focus • Core Strength",
    checklist: [
      "1-on-1 Personal Training Plan",
      "Breathing Habits for Calm & Focus",
      "Botanical Garden / Online Hybrid",
    ],
    ctaLabel: "Secure 1-on-1 Pass",
    passGoal: "General Strength",
    theme: "forest",
  },
];

const OCTAGON_CLIP =
  "polygon(12% 0%, 88% 0%, 100% 14%, 100% 86%, 88% 100%, 12% 100%, 0% 86%, 0% 14%)";

function CardArtwork({ card }) {
  // Clean framing: object-[50%_75%] + scale-[1.16] keeps baked-in top headers neatly cropped out
  const imgClass =
    "w-full h-full object-cover object-[50%_75%] scale-[1.16]";

  if (card.frameShape === "arch-round") {
    return (
      <div className="w-full flex flex-col items-center gap-3">
        <div className="w-full aspect-[4/3] rounded-[2rem] overflow-hidden border-2 border-[#1F4E3D]/25 bg-[#EEF3EF] shadow-inner">
          <img src={card.image} alt={card.imageAlt} loading="lazy" className={imgClass} />
        </div>
        <div className="w-fit max-w-full rounded-full bg-white border border-[#1F4E3D]/20 px-3 py-1 text-[10px] font-bold text-[#173A2E] shadow-2xs text-center">
          {card.overlayPill}
        </div>
      </div>
    );
  }

  if (card.frameShape === "arch-soft") {
    return (
      <div className="w-full flex flex-col items-center gap-3">
        <div className="w-full aspect-[4/3] rounded-t-[2.5rem] rounded-b-2xl overflow-hidden border-2 border-[#1F4E3D]/25 bg-white shadow-inner">
          <img src={card.image} alt={card.imageAlt} loading="lazy" className={imgClass} />
        </div>
        <div className="w-fit max-w-full rounded-full bg-white border border-[#1F4E3D]/20 px-3 py-1 text-[10px] font-bold text-[#173A2E] shadow-2xs text-center">
          {card.overlayPill}
        </div>
      </div>
    );
  }

  if (card.frameShape === "dome") {
    return (
      <div className="w-full flex flex-col items-center gap-3">
        <div className="w-full aspect-[4/3] rounded-t-[3rem] rounded-b-2xl overflow-hidden border-2 border-[#C88A4A]/50 bg-[#FAF8F5] shadow-inner">
          <img src={card.image} alt={card.imageAlt} loading="lazy" className={imgClass} />
        </div>
        <div className="w-fit max-w-full rounded-full bg-[#FAF8F5] border border-[#C88A4A]/45 px-3 py-1 text-[10px] font-bold text-[#173A2E] shadow-2xs text-center">
          {card.overlayPill}
        </div>
      </div>
    );
  }

  // Octagonal / faceted frame for Card 4 (Executives)
  return (
    <div className="w-full flex flex-col items-center gap-3">
      <div
        className="w-full aspect-[4/3] p-[2px] bg-[#C88A4A]/70 shadow-md"
        style={{ clipPath: OCTAGON_CLIP }}
      >
        <div
          className="w-full h-full overflow-hidden bg-[#173A2E]"
          style={{ clipPath: OCTAGON_CLIP }}
        >
          <img src={card.image} alt={card.imageAlt} loading="lazy" className={imgClass} />
        </div>
      </div>
      <div className="w-fit max-w-full rounded-full bg-[#F4EFE6] border border-[#C88A4A] px-3 py-1 text-[10px] font-extrabold text-[#173A2E] shadow-2xs text-center">
        {card.overlayPill}
      </div>
    </div>
  );
}

export default function Programs({ onRequestPass }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [mobileSlideIdx, setMobileSlideIdx] = useState(0);
  const carouselRef = useRef(null);

  const visibleCards =
    activeFilter === "all"
      ? PROGRAM_CARDS
      : PROGRAM_CARDS.filter((c) => c.id === activeFilter);

  const isFilteredSingle = activeFilter !== "all";

  const scrollToSlide = (targetIdx) => {
    const clamped = Math.max(0, Math.min(visibleCards.length - 1, targetIdx));
    setMobileSlideIdx(clamped);
    const el = carouselRef.current;
    if (!el) return;
    const child = el.children[clamped];
    if (child) {
      child.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  };

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el || visibleCards.length <= 1) return;
    const itemWidth = el.scrollWidth / visibleCards.length;
    if (itemWidth > 0) {
      const nextIdx = Math.round(el.scrollLeft / itemWidth);
      setMobileSlideIdx(Math.max(0, Math.min(visibleCards.length - 1, nextIdx)));
    }
  };

  const handleSelectFilter = (filterId) => {
    setActiveFilter(filterId);
    setMobileSlideIdx(0);
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  return (
    <section
      id="programs"
      className="relative bg-[#EEF3EF]/75 border-b border-[#1F4E3D]/10 py-14 sm:py-24 overflow-hidden scroll-mt-20"
    >
      {/* Subtle Botanical Ambient Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#1F4E3D]/[0.04] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#C88A4A]/[0.06] blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Centered Editorial Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center justify-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C88A4A]">
            <Leaf className="w-3.5 h-3.5" />
            <span>INTERACTIVE PROGRAMS</span>
          </span>

          <h2
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="mt-2.5 text-3xl sm:text-4xl md:text-5xl font-bold text-[#1F4E3D] tracking-tight leading-[1.12]"
          >
            Choose Your Focus. Rebuild Your Strength.
          </h2>
        </div>

        {/* Mobile-First Touch-Scrollable Single-Row Filter Strip */}
        <div className="mt-7 -mx-4 px-4 md:mx-0 md:px-0 flex md:justify-center">
          <div className="flex md:inline-flex overflow-x-auto no-scrollbar items-center gap-1.5 rounded-full bg-white/95 border border-[#1F4E3D]/15 p-1.5 shadow-sm max-w-full">
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectFilter(tab.id)}
                  className={`relative min-h-[44px] rounded-full px-4 py-2 text-[11px] font-bold tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? "text-white"
                      : "text-[#252A27]/80 hover:text-[#1F4E3D]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="programs-editorial-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#1F4E3D]"
                    />
                  )}
                  <span className="relative z-10">
                    {tab.label} • {tab.code}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Swipe Controls + Progress Indicator (Hidden on md+) */}
        {!isFilteredSingle && (
          <div className="mt-6 flex md:hidden items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold text-[#173A2E] tracking-wider">
                0{mobileSlideIdx + 1} / 0{visibleCards.length}
              </span>
              <div className="flex items-center gap-1.5">
                {visibleCards.map((c, idx) => (
                  <button
                    key={c.id}
                    type="button"
                    aria-label={`View ${c.title}`}
                    onClick={() => scrollToSlide(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      mobileSlideIdx === idx ? "w-6 bg-[#1F4E3D]" : "w-2 bg-[#1F4E3D]/25"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToSlide(mobileSlideIdx - 1)}
                disabled={mobileSlideIdx === 0}
                aria-label="Previous program"
                className="min-h-[44px] min-w-[44px] rounded-full bg-white border border-[#1F4E3D]/18 flex items-center justify-center text-[#173A2E] disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(mobileSlideIdx + 1)}
                disabled={mobileSlideIdx === visibleCards.length - 1}
                aria-label="Next program"
                className="min-h-[44px] min-w-[44px] rounded-full bg-white border border-[#1F4E3D]/18 flex items-center justify-center text-[#173A2E] disabled:opacity-40 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Mobile Horizontal Swipe Carousel (< md) + Desktop 4-Column Bento Grid (md+) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className={`mt-4 md:mt-12 ${
              isFilteredSingle
                ? "grid grid-cols-1 max-w-md mx-auto gap-6"
                : "flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-4 px-4 no-scrollbar md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6 items-stretch"
            }`}
          >
            {visibleCards.map((card, idx) => {
              const isDark = card.theme === "forest";

              const cardSurfaceClasses =
                card.theme === "ivory"
                  ? "bg-[#FAF8F5] border-[#C88A4A]/35 text-[#173A2E]"
                  : card.theme === "sage"
                    ? "bg-[#EEF3EF] border-[#1F4E3D]/20 text-[#173A2E]"
                    : card.theme === "sand"
                      ? "bg-[#F4EFE6] border-[#C88A4A]/55 text-[#173A2E]"
                      : "bg-[#1F4E3D] border-[#173A2E] text-white";

              const innerFrameClasses =
                card.theme === "sage"
                  ? "border border-dashed border-[#1F4E3D]/25"
                  : card.theme === "sand"
                    ? "border border-[#C88A4A]/45"
                    : card.theme === "forest"
                      ? "border border-[#C88A4A]/30"
                      : "border border-[#C88A4A]/25";

              const badgeClasses = isDark
                ? "bg-[#173A2E] text-[#C88A4A] border-[#C88A4A]/40"
                : card.theme === "sand"
                  ? "bg-[#E7D8C3] text-[#6E471F] border-[#C88A4A]/40"
                  : "bg-white/80 text-[#747B76] border-[#1F4E3D]/15";

              const ctaClasses = isDark
                ? "bg-[#C88A4A] hover:bg-[#b57a3c] text-[#173A2E]"
                : card.theme === "sage"
                  ? "bg-[#173A2E] hover:bg-[#1F4E3D] text-white"
                  : "bg-[#1F4E3D] hover:bg-[#173A2E] text-white";

              return (
                <motion.article
                  key={card.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -8, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.05,
                    scale: { type: "spring", stiffness: 320, damping: 24 },
                    y: { type: "spring", stiffness: 320, damping: 24 },
                  }}
                  className={`${
                    isFilteredSingle
                      ? "w-full"
                      : "w-[84vw] max-w-[330px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink"
                  } rounded-[1.75rem] border p-2.5 shadow-sm hover:shadow-xl transition-shadow flex flex-col ${cardSurfaceClasses}`}
                >
                  <div
                    className={`rounded-[1.35rem] p-5 flex-1 flex flex-col justify-between gap-4 ${innerFrameClasses}`}
                  >
                    {/* Top Badge & Serif Title */}
                    <div className="text-center space-y-2">
                      <span
                        className={`inline-block rounded-full border px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] ${badgeClasses}`}
                      >
                        {card.badge}
                      </span>
                      <h3
                        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                        className={`text-xl font-bold leading-snug ${
                          isDark ? "text-white" : "text-[#173A2E]"
                        }`}
                      >
                        {card.title}
                      </h3>
                    </div>

                    {/* Cleanly Framed Botanical Artwork + Non-Overlapping Pill */}
                    <CardArtwork card={card} />

                    {/* Checklist */}
                    <ul className="space-y-2 pt-1">
                      {card.checklist.map((item) => (
                        <li
                          key={item}
                          className={`flex items-start gap-2 text-xs font-medium leading-snug ${
                            isDark ? "text-[#EEF3EF]/90" : "text-[#252A27]/85"
                          }`}
                        >
                          <Check
                            className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                              isDark ? "text-[#C88A4A]" : "text-[#1F4E3D]"
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA Button (min-h-[44px] touch target) */}
                    <button
                      type="button"
                      onClick={() => onRequestPass(card.passGoal)}
                      className={`w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-bold transition-colors shadow-xs cursor-pointer ${ctaClasses}`}
                    >
                      <span>{card.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
