import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

const FILTER_TABS = [
  { id: "all", label: "All 5 Programs" },
  { id: "ath-pro", label: "ATH Pro" },
  { id: "youth", label: "Youth Development" },
  { id: "general", label: "General Fitness" },
  { id: "personal", label: "Personal Training" },
  { id: "yoga", label: "Yoga & Recovery" },
];

const PROGRAM_CARDS = [
  {
    id: "ath-pro",
    category: "01 • Competitive Athletes",
    title: "ATH Pro (Athletic Performance)",
    description:
      "Sport-specific strength, speed, agility, and injury prevention for competitive athletes.",
    image: "/images/programs/athletes.png",
    imageAlt: "Coach Lomada Raju guiding an athlete with kettlebell and agility ladder",
    imagePos: "object-[50%_80%] scale-[1.22]",
    checklist: [
      "Sport-specific strength & explosive power",
      "Speed, agility & clean landing mechanics",
      "Joint durability & injury prevention across seasons",
    ],
    passGoal: "ATH Pro (Athletic Performance)",
    pagePath: "/badminton-strength-conditioning-hyderabad",
  },
  {
    id: "youth",
    category: "02 • Kids & Students",
    title: "Youth Development",
    description:
      "Coordination, balance, posture habits, and safe athletic foundations for kids and students.",
    image: "/images/programs/youth.png",
    imageAlt: "Coach guiding kids on balance beam and agility ladder in Botanical Garden",
    imagePos: "object-[50%_80%] scale-[1.22]",
    checklist: [
      "Coordination, balance & healthy posture habits",
      "Safe athletic foundations & active outdoor agility",
      "Supportive, age-appropriate coaching pace",
    ],
    passGoal: "Youth Development",
    pagePath: "/kids-athletic-training-kondapur-hyderabad",
  },
  {
    id: "general",
    category: "03 • Everyday Fitness",
    title: "General Fitness & Weight Loss",
    description:
      "Sustainable stamina, fat loss, core strength, and daily energy without joint overload.",
    image: "/images/programs/executives.png",
    imageAlt: "Coach guiding outdoor functional conditioning with resistance bands",
    imagePos: "object-[50%_80%] scale-[1.22]",
    checklist: [
      "Sustainable fat loss & steady daily stamina",
      "Core strength without harsh joint impact",
      "Practical Indian food & hydration habits",
    ],
    passGoal: "General Fitness & Weight Loss",
    pagePath: "/functional-strength-training-kondapur-gachibowli",
  },
  {
    id: "personal",
    category: "04 • Individualized Plan",
    title: "Personal Training",
    description:
      "Tailored training plan built around your schedule, goals, and current fitness level—with coach supervision.",
    image: "/images/hero-botanical.png",
    imageAlt: "Open-air individualized coaching inside Botanical Garden",
    imagePos: "object-[50%_55%] scale-[1.08]",
    checklist: [
      "Personal 1-on-1 onboarding assessment & progress reviews",
      "Flexible Botanical Garden or guided online slots",
      "Individualized plan & WhatsApp check-ins with Coach Raju",
    ],
    passGoal: "Personal Training",
    pagePath: "/online-strength-conditioning-india",
  },
  {
    id: "yoga",
    category: "05 • Sports Yoga & Mobility",
    title: "Yoga, Mobility & Recovery",
    description:
      "Sports yoga, breathwork, and joint flexibility to relieve back/neck stiffness and speed up recovery.",
    image: "/images/programs/doctors.png",
    imageAlt: "Coach guiding spinal mobility and posture relief on wooden stall bars",
    imagePos: "object-[50%_82%] scale-[1.26]",
    checklist: [
      "Back, neck & shoulder stiffness relief",
      "Guided breathing for calm focus & sleep",
      "Joint flexibility & faster post-workout recovery",
    ],
    passGoal: "Yoga, Mobility & Recovery",
    pagePath: "/functional-strength-training-kondapur-gachibowli",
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
      className="bg-[#F1ECE4] border-b border-[#D8D1C7] py-16 sm:py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Clean Modern Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#1A1918]">
              Our 5 training programs
            </h2>
            <p className="mt-2.5 text-base text-[#595550] leading-relaxed">
              Every program starts with a personal baseline check and adapts to your goals and
              daily schedule.
            </p>
          </div>

          {/* Touch-Scrollable Filter Pills */}
          <div className="-mx-4 px-4 lg:mx-0 lg:px-0 flex overflow-x-auto no-scrollbar gap-1.5 pb-1">
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectFilter(tab.id)}
                  className={`min-h-[40px] rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                    isActive
                      ? "bg-[#8E2430] text-[#F7F4EF] border-[#8E2430]"
                      : "bg-[#F7F4EF] text-[#595550] border-[#D8D1C7] hover:border-[#D8D1C7] hover:text-[#1A1918]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 5 Uniform Modern Cards (Swipe Carousel on Mobile, Clean Grid on Desktop) */}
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
                : "flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 -mx-4 px-4 no-scrollbar md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 items-stretch"
            }`}
          >
            {visibleCards.map((card) => {
              const isAthleteFeatured = card.id === "ath-pro";
              return (
              <motion.article
                key={card.id}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.2 }}
                className={`${
                  isFilteredSingle
                    ? "w-full"
                    : "w-[84vw] max-w-[330px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink"
                } rounded-2xl overflow-hidden bg-[#F7F4EF] border transition-colors flex flex-col ${
                  isAthleteFeatured
                    ? "border-[#8E2430] ring-1 ring-[#8E2430]/20"
                    : "border-[#D8D1C7] hover:border-[#8E2430]/40"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F1ECE4]">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    loading="lazy"
                    className={`w-full h-full object-cover ${card.imagePos}`}
                  />
                  {isAthleteFeatured && (
                    <span className="absolute top-3 left-3 inline-flex items-center rounded-full bg-[#8E2430] text-white px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.06em]">
                      Featured for Sports Persons
                    </span>
                  )}
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div>
                      <span className="inline-block rounded-full bg-[#F6E9EB] border border-[#D8D1C7] px-2.5 py-0.5 text-[11px] font-semibold text-[#701B25]">
                        {card.category}
                      </span>
                      <h3 className="mt-2 font-heading text-lg font-bold text-[#1A1918] leading-snug">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#595550] leading-relaxed">
                        {card.description}
                      </p>
                    </div>

                    <ul className="space-y-1.5 pt-1">
                      {card.checklist.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#1A1918]/85 leading-snug"
                        >
                          <Check className="w-4 h-4 text-[#8E2430] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2.5">
                    <button
                      type="button"
                      onClick={() => onRequestPass(card.passGoal)}
                      className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#8E2430] hover:bg-[#701B25] text-[#F7F4EF] px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <span>Book a Session</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    {card.pagePath && (
                      <Link
                        to={card.pagePath}
                        className="w-full min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D8D1C7] hover:border-[#8E2430] hover:bg-[#F6E9EB] text-[#1A1918] px-4 py-1.5 text-xs font-semibold transition-colors"
                      >
                        <span>View Full Program Page</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#8E2430]" />
                      </Link>
                    )}
                  </div>
                </div>
              </motion.article>
              );
            })}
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
                  mobileSlideIdx === idx ? "w-6 bg-[#8E2430]" : "w-2 bg-[#D8D1C7]"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
