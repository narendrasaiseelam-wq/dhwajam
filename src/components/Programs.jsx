import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";

const FILTER_TABS = [
  { id: "all", label: "All 5" },
  { id: "ath-pro", label: "ATH Pro" },
  { id: "youth", label: "Youth" },
  { id: "general", label: "General Fitness" },
  { id: "personal", label: "Personal Plan" },
  { id: "yoga", label: "Yoga & Recovery" },
];

const PROGRAM_CARDS = [
  {
    id: "ath-pro",
    category: "01 • Athletes",
    title: "ATH Pro (Athletic Performance)",
    description: "Sport-specific speed, explosive power, and injury prevention.",
    image: "/media/posture-overhead-alignment.png",
    imageAlt: "Lateral lunge and overhead alignment coaching for athletes",
    checklist: ["Explosive power & agility", "Safe landing mechanics", "Season-long durability"],
    passGoal: "ATH Pro (Athletic Performance)",
    pagePath: "/badminton-strength-conditioning-hyderabad",
    featured: true,
  },
  {
    id: "youth",
    category: "02 • Ages 6–16",
    title: "Youth Development",
    description: "Screen-free balance, coordination, and posture for growing kids.",
    image: "/media/posture-core-balance.png",
    imageAlt: "Coach guiding single-leg balance and coordination",
    checklist: ["Balance & agility drills", "School-age posture care", "Multi-sport foundation"],
    passGoal: "Youth Development",
    pagePath: "/kids-athletic-training-kondapur-hyderabad",
  },
  {
    id: "general",
    category: "03 • Everyday",
    title: "General Fitness & Fat Loss",
    description: "Sustainable stamina, core strength, and daily energy.",
    image: "/images/hero-pavilion.jpg",
    imageAlt: "Open-air functional strength coaching in Botanical Garden",
    checklist: ["Joint-friendly conditioning", "Practical Indian food guide", "Steady daily stamina"],
    passGoal: "General Fitness & Weight Loss",
    pagePath: "/functional-strength-training-kondapur-gachibowli",
  },
  {
    id: "personal",
    category: "04 • Hybrid / Remote",
    title: "Personal Training",
    description: "Custom plan around your schedule with coach check-ins.",
    image: "/images/hero-botanical.png",
    imageAlt: "Individualized coaching plan inside Botanical Garden",
    checklist: ["1-on-1 baseline check", "Botanical Garden or online", "Bi-weekly progress reviews"],
    passGoal: "Personal Training",
    pagePath: "/online-strength-conditioning-india",
  },
  {
    id: "yoga",
    category: "05 • Recovery",
    title: "Yoga, Mobility & Recovery",
    description: "Sports yoga and breathwork to erase back and neck stiffness.",
    image: "/media/posture-hamstring-hinge.png",
    imageAlt: "Hamstring hinge and spine mobility session",
    imageClass: "object-cover object-[50%_18%] scale-[1.12]",
    checklist: ["Spine & joint relief", "Calm nasal breathwork", "Faster workout recovery"],
    passGoal: "Yoga, Mobility & Recovery",
    pagePath: "/functional-strength-training-kondapur-gachibowli",
  },
];

export default function Programs({ onRequestPass }) {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleCards =
    activeFilter === "all" ? PROGRAM_CARDS : PROGRAM_CARDS.filter((c) => c.id === activeFilter);
  const isFilteredSingle = activeFilter !== "all";

  return (
    <section
      id="programs"
      className="bg-[#F1ECE4] border-b border-[#D8D1C7] py-14 sm:py-20 scroll-mt-[72px]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="max-w-xl">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#1A1918]">
              Our 5 training programs
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#595550]">
              Every program starts with a 1-on-1 movement screen and adapts to your pace.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[38px] rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer active:scale-[0.98] ${
                    isActive
                      ? "bg-[#8E2430] text-white border-[#8E2430]"
                      : "bg-[#F7F4EF] text-[#595550] border-[#D8D1C7] hover:text-[#1A1918]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* WisdomFit-Style Hover-Flip Program Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className={
              isFilteredSingle
                ? "grid grid-cols-1 max-w-md mx-auto gap-6"
                : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch"
            }
          >
            {visibleCards.map((card) => (
              <article
                key={card.id}
                className={`group rounded-2xl overflow-hidden bg-[#F7F4EF] hover:bg-[#8E2430] border hover:border-[#8E2430] flex flex-col transition-all duration-300 ease-out ${
                  card.featured ? "border-[#8E2430]" : "border-[#D8D1C7]"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141312]">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    loading="lazy"
                    className={`${
                      card.imageClass || "w-full h-full object-cover object-top"
                    } transition-transform duration-500 ease-out group-hover:scale-105`}
                  />
                  {card.featured && (
                    <span className="absolute top-3 left-3 rounded-full bg-[#8E2430] group-hover:bg-[#141312] text-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] transition-colors duration-300">
                      Featured
                    </span>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col gap-4">
                  <div className="space-y-1.5">
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#8E2430] group-hover:text-[#F6E9EB] transition-colors duration-300">
                      {card.category}
                    </span>
                    <h3 className="font-heading text-lg font-bold text-[#1A1918] group-hover:text-[#F7F4EF] leading-snug transition-colors duration-300">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#595550] group-hover:text-[#F7F4EF]/85 leading-snug transition-colors duration-300">
                      {card.description}
                    </p>
                  </div>

                  <ul className="space-y-1.5">
                    {card.checklist.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs sm:text-[13px] text-[#1A1918]/85 group-hover:text-[#F7F4EF]/90 transition-colors duration-300"
                      >
                        <Check className="w-3.5 h-3.5 text-[#8E2430] group-hover:text-[#F6E9EB] shrink-0 transition-colors duration-300" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Bottom Action Row with Circular Rotating ↗ Button */}
                  <div className="mt-auto pt-3 border-t border-[#D8D1C7] group-hover:border-white/20 flex items-center justify-between gap-3 transition-colors duration-300">
                    <button
                      type="button"
                      onClick={() => onRequestPass(card.passGoal)}
                      className="text-xs sm:text-sm font-semibold text-[#1A1918] group-hover:text-[#F7F4EF] hover:underline underline-offset-4 cursor-pointer active:scale-[0.98] transition-colors duration-300"
                    >
                      Book a Session
                    </button>

                    <Link
                      to={card.pagePath}
                      aria-label={`View full program page for ${card.title}`}
                      className="w-10 h-10 rounded-full bg-[#1A1918] group-hover:bg-[#F7F4EF] text-[#F7F4EF] group-hover:text-[#8E2430] flex items-center justify-center transition-all duration-300 ease-out group-hover:rotate-45 group-hover:scale-105 shrink-0"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
