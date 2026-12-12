import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Leaf } from "lucide-react";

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
    frameShape: "circle",
    overlayPill: "Explosive Power • Agility • Injury Prevention",
    checklist: [
      "Sport-Specific Biomechanics",
      "Power & Speed",
      "Joint Longevity",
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
    overlayPill: "Spinal Decompression • Posture Care",
    checklist: [
      "Posture Correction for Long Standing",
      "Scapular & Core Release",
      "Stress Stamina",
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
    overlayPill: "Stress Resilience • Core Stability",
    checklist: [
      "1-on-1 Custom Programming",
      "Breath & Stress Adaptation",
      "Botanical Garden / Online Hybrid",
    ],
    ctaLabel: "Secure 1-on-1 Pass",
    passGoal: "General Strength",
    theme: "forest",
  },
];

const OCTAGON_CLIP =
  "polygon(14% 0%, 86% 0%, 100% 14%, 100% 86%, 86% 100%, 14% 100%, 0% 86%, 0% 14%)";

function CardArtwork({ card }) {
  if (card.frameShape === "circle") {
    return (
      <div className="relative mx-auto w-full max-w-[240px]">
        <div className="aspect-square w-full rounded-full overflow-hidden border-2 border-[#1F4E3D]/30 bg-[#EEF3EF] shadow-inner">
          <img
            src={card.image}
            alt={card.imageAlt}
            loading="lazy"
            className="w-full h-full object-cover object-bottom scale-[1.18]"
          />
        </div>
        <div className="-mt-4 relative z-10 mx-auto w-fit max-w-full rounded-full bg-white/95 backdrop-blur-xs border border-[#1F4E3D]/20 px-3 py-1 text-[10px] font-bold text-[#173A2E] shadow-xs text-center">
          {card.overlayPill}
        </div>
      </div>
    );
  }

  if (card.frameShape === "arch-soft") {
    return (
      <div className="relative mx-auto w-full max-w-[250px]">
        <div className="aspect-[4/3.6] w-full rounded-t-[2.75rem] rounded-b-2xl overflow-hidden border-2 border-[#1F4E3D]/25 bg-white shadow-inner">
          <img
            src={card.image}
            alt={card.imageAlt}
            loading="lazy"
            className="w-full h-full object-cover object-bottom scale-[1.18]"
          />
        </div>
        <div className="-mt-4 relative z-10 mx-auto w-fit max-w-full rounded-full bg-white/95 backdrop-blur-xs border border-[#1F4E3D]/20 px-3 py-1 text-[10px] font-bold text-[#173A2E] shadow-xs text-center">
          {card.overlayPill}
        </div>
      </div>
    );
  }

  if (card.frameShape === "dome") {
    return (
      <div className="relative mx-auto w-full max-w-[250px]">
        <div className="aspect-[4/3.8] w-full rounded-t-full rounded-b-xl overflow-hidden border-2 border-[#C88A4A]/50 bg-[#FAF8F5] shadow-inner">
          <img
            src={card.image}
            alt={card.imageAlt}
            loading="lazy"
            className="w-full h-full object-cover object-bottom scale-[1.18]"
          />
        </div>
        <div className="-mt-4 relative z-10 mx-auto w-fit max-w-full rounded-full bg-[#FAF8F5]/95 backdrop-blur-xs border border-[#C88A4A]/45 px-3 py-1 text-[10px] font-bold text-[#173A2E] shadow-xs text-center">
          {card.overlayPill}
        </div>
      </div>
    );
  }

  // Octagonal / faceted frame for Card 4 (Executives)
  return (
    <div className="relative mx-auto w-full max-w-[250px]">
      <div
        className="aspect-[4/3.6] w-full p-[2px] bg-[#C88A4A]/70 shadow-md"
        style={{ clipPath: OCTAGON_CLIP }}
      >
        <div
          className="w-full h-full overflow-hidden bg-[#173A2E]"
          style={{ clipPath: OCTAGON_CLIP }}
        >
          <img
            src={card.image}
            alt={card.imageAlt}
            loading="lazy"
            className="w-full h-full object-cover object-bottom scale-[1.18]"
          />
        </div>
      </div>
      <div className="-mt-4 relative z-10 mx-auto w-fit max-w-full rounded-full bg-[#F4EFE6] border border-[#C88A4A] px-3 py-1 text-[10px] font-extrabold text-[#173A2E] shadow-sm text-center">
        {card.overlayPill}
      </div>
    </div>
  );
}

export default function Programs({ onRequestPass }) {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleCards =
    activeFilter === "all"
      ? PROGRAM_CARDS
      : PROGRAM_CARDS.filter((c) => c.id === activeFilter);

  const isFilteredSingle = activeFilter !== "all";

  return (
    <section
      id="programs"
      className="relative bg-[#EEF3EF]/75 border-b border-[#1F4E3D]/10 py-16 sm:py-24 overflow-hidden scroll-mt-20"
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
            className="mt-2.5 text-4xl md:text-5xl font-bold text-[#1F4E3D] tracking-tight leading-[1.12]"
          >
            Choose Your Focus. Rebuild Your Strength.
          </h2>
        </div>

        {/* Horizontal Pill Filter Bar on Soft Sage Track */}
        <div className="mt-8 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full bg-white/90 border border-[#1F4E3D]/15 p-1.5 shadow-sm">
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative rounded-full px-3.5 sm:px-4 py-2 text-[11px] font-bold tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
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

        {/* 4-Column Dynamic Editorial Bento Grid */}
        <motion.div
          layout
          className={`mt-12 grid gap-6 items-stretch ${
            isFilteredSingle
              ? "grid-cols-1 max-w-md mx-auto"
              : "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
          }`}
        >
          <AnimatePresence mode="popLayout">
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
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  whileHover={{ y: -8, scale: 1.01 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.06,
                    scale: { type: "spring", stiffness: 320, damping: 24 },
                    y: { type: "spring", stiffness: 320, damping: 24 },
                  }}
                  className={`rounded-[1.75rem] border p-2.5 shadow-sm hover:shadow-xl transition-shadow flex flex-col ${cardSurfaceClasses}`}
                >
                  <div
                    className={`rounded-[1.35rem] p-5 flex-1 flex flex-col justify-between gap-5 ${innerFrameClasses}`}
                  >
                    {/* Top Badge & Serif Title */}
                    <div className="text-center space-y-2.5">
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

                    {/* Shaped Botanical Artwork + Overlay Pill */}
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

                    {/* CTA Button */}
                    <button
                      type="button"
                      onClick={() => onRequestPass(card.passGoal)}
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-bold transition-colors shadow-xs cursor-pointer ${ctaClasses}`}
                    >
                      <span>{card.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
