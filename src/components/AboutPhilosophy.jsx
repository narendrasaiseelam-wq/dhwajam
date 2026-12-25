import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  HeartPulse,
  Laptop,
  Microscope,
  ShieldCheck,
  Trees,
  Trophy,
  Users,
} from "lucide-react";

const PHILOSOPHY_CARDS = [
  {
    id: "athletes",
    number: "01",
    badge: "01 • Built for Athletes & Sports",
    icon: Trophy,
    title: "Built for Athletes & Sports",
    description:
      "Speed, agility, explosive power, stamina, and injury prevention tailored to your exact sport (cricket, badminton, football, running, swimming, and more).",
    highlight: "Sport-specific strength & season-long joint durability.",
    goal: "ATH Pro (Athletic Performance)",
  },
  {
    id: "pain-care",
    number: "02",
    badge: "02 • Root-Cause Back & Knee Care",
    icon: HeartPulse,
    title: "Root-Cause Back & Knee Care",
    description:
      "Most back and knee pain starts from stiff hips, weak glutes, or poor posture. Instead of temporary pain relief, Coach Raju diagnoses how your body moves and rebuilds lasting stability—trusted by homemakers, IT professionals, and adults 40+.",
    highlight: "Addresses root movement mechanics, not temporary symptom masking.",
    goal: "Yoga, Mobility & Recovery",
  },
  {
    id: "science",
    number: "03",
    badge: "03 • Science, Not Guesswork",
    icon: Microscope,
    title: "Science, Not Guesswork",
    description:
      "Every session starts with a movement and posture check, progressive load planning, and breath-led recovery—never random workouts copied off the internet.",
    highlight: "SAI & NIS Patiala progression methods tailored to your body.",
    goal: "Personal Training",
  },
];

const WHO_WE_HELP_TABS = [
  {
    id: "athletes",
    label: "Athletes & Sports Persons",
    featured: true,
    icon: Trophy,
    headline: "Faster first step, stronger landings, and fewer mid-season injuries.",
    summary:
      "Reaction speed, jump & sprint power, sport-specific endurance, and staying injury-free through the season.",
    focusPoints: [
      "Acceleration, agility & single-leg power",
      "Joint protection for cricket, badminton, football & running",
      "Structured pre-season and competition-phase loads",
    ],
    ctaLabel: "Book Athlete Assessment",
    passGoal: "ATH Pro (Athletic Performance)",
    pagePath: "/badminton-strength-conditioning-hyderabad",
  },
  {
    id: "it-pros",
    label: "IT & Desk Professionals",
    featured: false,
    icon: Laptop,
    headline: "Undo 8–10 hours of laptop posture and recharge steady daily energy.",
    summary:
      "Reversing rounded shoulders, neck tension, lower-back stiffness, and low energy from 8–10 hours at a laptop.",
    focusPoints: [
      "Spine decompression & thoracic/neck mobility",
      "Glute & core reactivation for long sitting hours",
      "Stress-lowering breathwork for deeper sleep",
    ],
    ctaLabel: "Book Desk-Posture Check",
    passGoal: "Yoga, Mobility & Recovery",
    pagePath: "/functional-strength-training-kondapur-gachibowli",
  },
  {
    id: "homemakers",
    label: "Homemakers",
    featured: false,
    icon: ShieldCheck,
    headline: "Build pain-free knees, back support, and real energy for everyday life.",
    summary:
      "Rebuilding knee strength, back support, core stability, and everyday stamina for stairs, bending, and daily work.",
    focusPoints: [
      "Safe knee & hip strengthening without harsh impact",
      "Practical bending, lifting & stair-climbing mechanics",
      "Simple Indian home-food protein & hydration habits",
    ],
    ctaLabel: "Book Personal Assessment",
    passGoal: "General Fitness & Weight Loss",
    pagePath: "/functional-strength-training-kondapur-gachibowli",
  },
  {
    id: "adults-40",
    label: "Adults 40+",
    featured: false,
    icon: Users,
    headline: "Stay strong, balanced, and confident for decades to come.",
    summary:
      "Protecting bone density, joint lubrication, balance, and confident pain-free movement for long-term independence.",
    focusPoints: [
      "Joint-friendly progressive resistance for bone health",
      "Balance & fall-prevention training at your own pace",
      "Coach-supervised safety inside calm open air",
    ],
    ctaLabel: "Book 40+ Mobility Check",
    passGoal: "Personal Training",
    pagePath: "/functional-strength-training-kondapur-gachibowli",
  },
];

export default function AboutPhilosophy({ onBookSession }) {
  const [activeCardId, setActiveCardId] = useState("athletes");
  const [activeTabId, setActiveTabId] = useState("athletes");

  const activeTab =
    WHO_WE_HELP_TABS.find((tab) => tab.id === activeTabId) || WHO_WE_HELP_TABS[0];

  return (
    <section
      id="about"
      className="bg-[#F1ECE4] border-b border-[#D8D1C7] py-16 sm:py-24 scroll-mt-[72px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12 sm:space-y-14">
        {/* Core Explanation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3.5">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#1A1918] leading-tight">
              What is Strength &amp; Conditioning&mdash;and why Dhwajam?
            </h2>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F7F4EF] border border-[#D8D1C7] px-3.5 py-1.5 text-xs font-medium text-[#1A1918]">
              <Trees className="w-3.5 h-3.5 text-[#8E2430]" />
              <span>Founded 2024 &bull; Botanical Garden, Kondapur</span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4 text-base text-[#595550] leading-relaxed">
            <p>
              A regular gym builds isolated muscles for appearance.{" "}
              <strong className="text-[#1A1918] font-semibold">
                Strength &amp; Conditioning (S&amp;C)
              </strong>{" "}
              trains your{" "}
              <strong className="text-[#1A1918] font-semibold">
                whole body as one connected system
              </strong>
              &mdash;joints, posture, core, speed, balance, and breath&mdash;so you perform better
              in your sport and move without pain in daily life.
            </p>
            <p>
              Founded in 2024 at Sri Kotla Vijayabhaskara Reddy Botanical Garden by{" "}
              <strong className="text-[#1A1918] font-semibold">
                SAI &amp; NIS Patiala certified coach Lomada Raju
              </strong>{" "}
              (coaching since 2010), Dhwajam combines sports science, functional strength, and
              sports yoga in fresh open air. Every member begins with a personal 1-on-1 movement
              assessment and receives an individualized training plan&mdash;supported by supervised
              daily sessions and regular progress check-ins.
            </p>
          </div>
        </div>

        {/* 3 Interactive, Fact-Driven Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {PHILOSOPHY_CARDS.map((card, idx) => {
            const Icon = card.icon;
            const isActive = activeCardId === card.id;
            return (
              <motion.button
                key={card.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -3 }}
                onClick={() => setActiveCardId(card.id)}
                onMouseEnter={() => setActiveCardId(card.id)}
                className={`text-left rounded-2xl border p-6 sm:p-7 flex flex-col justify-between gap-5 transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#F7F4EF] border-[#8E2430]/60 shadow-xs"
                    : "bg-[#F7F4EF] border-[#D8D1C7] hover:border-[#8E2430]/40"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`w-11 h-11 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? "bg-[#8E2430] border-[#8E2430] text-white"
                          : "bg-[#F6E9EB] border-[#D8D1C7] text-[#8E2430]"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#8E2430]">
                      {card.number}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#595550]">
                      {card.badge}
                    </span>
                    <h3 className="font-heading text-lg font-bold text-[#1A1918]">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#595550] leading-relaxed">{card.description}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#D8D1C7] flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#1A1918]">{card.highlight}</span>
                  <Activity
                    className={`w-4 h-4 shrink-0 transition-colors ${
                      isActive ? "text-[#8E2430]" : "text-[#595550]/50"
                    }`}
                  />
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Interactive "Who We Help" Tabs */}
        <div className="rounded-2xl bg-[#F7F4EF] border border-[#D8D1C7] p-6 sm:p-8 lg:p-10 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#D8D1C7] pb-5">
            <div className="space-y-1">
              <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8E2430]">
                Who We Help
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#1A1918]">
                Real-world coaching tailored to how you live and compete.
              </h3>
            </div>

            <div
              className="-mx-2 px-2 lg:mx-0 lg:px-0 flex overflow-x-auto no-scrollbar gap-2 pb-1 lg:pb-0"
              role="tablist"
              aria-label="Who Dhwajam helps"
            >
              {WHO_WE_HELP_TABS.map((tab) => {
                const isSelected = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`min-h-[42px] rounded-full px-4 py-2 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                      isSelected
                        ? "bg-[#8E2430] text-white border-[#8E2430]"
                        : "bg-[#F1ECE4] text-[#595550] border-[#D8D1C7] hover:text-[#1A1918] hover:border-[#8E2430]/40"
                    }`}
                  >
                    <span>{tab.label}</span>
                    {tab.featured && !isSelected && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#8E2430]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-7 space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-lg bg-[#F6E9EB] border border-[#D8D1C7] text-[#8E2430] flex items-center justify-center shrink-0">
                    <activeTab.icon className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#8E2430]">
                    {activeTab.label}
                    {activeTab.featured ? " • Featured Focus" : ""}
                  </span>
                </div>

                <h4 className="font-heading text-xl sm:text-2xl font-bold text-[#1A1918] leading-snug">
                  {activeTab.headline}
                </h4>
                <p className="text-sm sm:text-base text-[#595550] leading-relaxed">
                  {activeTab.summary}
                </p>
              </div>

              <div className="lg:col-span-5 rounded-xl bg-[#F1ECE4] border border-[#D8D1C7] p-5 space-y-4">
                <ul className="space-y-2.5">
                  {activeTab.focusPoints.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1A1918]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#8E2430] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => onBookSession?.(activeTab.passGoal)}
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-md bg-[#8E2430] hover:bg-[#701B25] text-white px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>{activeTab.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <Link
                    to={activeTab.pagePath}
                    className="w-full min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-md border border-[#D8D1C7] bg-[#F7F4EF] hover:border-[#8E2430] hover:bg-[#F6E9EB] text-[#1A1918] px-5 py-2 text-xs font-semibold transition-colors"
                  >
                    <span>View Full Program Page</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#8E2430]" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
