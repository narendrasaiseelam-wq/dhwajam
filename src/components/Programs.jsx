import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

const FILTER_TABS = [
  { id: "all", label: "All Programs" },
  { id: "athletes", label: "Athletes & Teams" },
  { id: "doctors", label: "Doctors & Healthcare" },
  { id: "youth", label: "Kids & Youth" },
  { id: "executives", label: "Executives & Online" },
];

const PROGRAM_CARDS = [
  {
    id: "athletes",
    category: "Sport & Competition",
    title: "Athletes & Teams",
    image: "/images/programs/athletes.png",
    imageAlt: "Coach Lomada Raju guiding an athlete with kettlebell and agility ladder",
    checklist: [
      "Sport-specific movement & form",
      "Explosive speed, power & stamina",
      "Strong, pain-free joints across seasons",
    ],
    passGoal: "Sports Performance",
  },
  {
    id: "doctors",
    category: "Clinical Stamina & Posture",
    title: "Doctors & Healthcare",
    image: "/images/programs/doctors.png",
    imageAlt: "Coach guiding a doctor in spinal mobility on wooden stall bars",
    checklist: [
      "Posture care for long standing hours",
      "Back, neck & shoulder relief",
      "All-day energy & recovery habits",
    ],
    passGoal: "Back/Neck Relief",
  },
  {
    id: "youth",
    category: "Ages 6–16 & Students",
    title: "Kids & Youth",
    image: "/images/programs/youth.png",
    imageAlt: "Coach guiding kids on balance beam and agility ladder in Botanical Garden",
    checklist: [
      "Balance, coordination & posture habits",
      "Active outdoor play & natural agility",
      "Supportive, low-pressure coaching",
    ],
    passGoal: "Kids/Youth",
  },
  {
    id: "executives",
    category: "Leaders & Online Hybrid",
    title: "Executives & Online Coaching",
    image: "/images/programs/executives.png",
    imageAlt: "Coach guiding an executive with resistance bands outdoors",
    checklist: [
      "1-on-1 personal training plan",
      "Breathing habits for calm & focus",
      "Botanical Garden or live online sessions",
    ],
    passGoal: "General Strength",
  },
];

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
      className="bg-[#EEF3EF]/65 border-b border-[#1F4E3D]/10 py-16 sm:py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Clean Modern Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#173A2E]">
              Find the right training for your life.
            </h2>
            <p className="mt-2.5 text-base text-[#252A27]/75 leading-relaxed">
              Every program starts with a 1-on-1 check-up and adapts to your schedule and comfort.
            </p>
          </div>

          {/* Clean Touch-Scrollable Filter Strip */}
          <div className="-mx-4 px-4 lg:mx-0 lg:px-0 flex overflow-x-auto no-scrollbar gap-1.5 pb-1">
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectFilter(tab.id)}
                  className={`relative min-h-[40px] rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                    isActive
                      ? "bg-[#1F4E3D] text-white border-[#1F4E3D]"
                      : "bg-white text-[#252A27]/80 border-[#1F4E3D]/12 hover:border-[#1F4E3D]/35"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Uniform Modern 4-Column Cards (Horizontal Snap-Carousel on Mobile) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className={`mt-10 ${
              isFilteredSingle
                ? "grid grid-cols-1 max-w-md mx-auto gap-6"
                : "flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 -mx-4 px-4 no-scrollbar md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6 items-stretch"
            }`}
          >
            {visibleCards.map((card) => (
              <motion.article
                key={card.id}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.2 }}
                className={`${
                  isFilteredSingle
                    ? "w-full"
                    : "w-[84vw] max-w-[330px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink"
                } rounded-2xl overflow-hidden bg-white border border-[#1F4E3D]/10 shadow-sm hover:shadow-md transition-shadow flex flex-col`}
              >
                {/* Edge-to-Edge 16:10 Artwork Container */}
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#EEF3EF]">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover object-[50%_75%] scale-[1.16]"
                  />
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div>
                      <span className="text-xs font-semibold text-[#C88A4A]">
                        {card.category}
                      </span>
                      <h3 className="mt-1 font-heading text-lg font-bold text-[#173A2E] leading-snug">
                        {card.title}
                      </h3>
                    </div>

                    <ul className="space-y-2">
                      {card.checklist.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#252A27]/80 leading-snug"
                        >
                          <Check className="w-4 h-4 text-[#1F4E3D] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRequestPass(card.passGoal)}
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Book 1-on-1 Session</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Clean Mobile Dot Indicators (< md) */}
        {!isFilteredSingle && (
          <div className="mt-5 flex md:hidden items-center justify-center gap-2">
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
        )}
      </div>
    </section>
  );
}
