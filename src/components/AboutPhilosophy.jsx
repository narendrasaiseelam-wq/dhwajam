import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  HeartPulse,
  Laptop,
  Microscope,
  ShieldCheck,
  Trees,
  Trophy,
  Users,
} from "lucide-react";

const PILLARS_LIST = [
  {
    id: "athletes",
    num: "01",
    title: "Built for Athletes & Sports",
    icon: Trophy,
    line: "Speed, agility, explosive power, and injury prevention built around your sport calendar.",
    to: "/badminton-strength-conditioning-hyderabad",
  },
  {
    id: "pain-care",
    num: "02",
    title: "Root-Cause Back & Knee Care",
    icon: HeartPulse,
    line: "Fix stiff hips, weak glutes, and posture—trusted by IT pros, homemakers, and adults 40+.",
    to: "/functional-strength-training-kondapur-gachibowli",
  },
  {
    id: "science",
    num: "03",
    title: "Science, Not Guesswork",
    icon: Microscope,
    line: "Every plan begins with movement screening, structured progression, and breath-led recovery.",
    to: "/online-strength-conditioning-india",
  },
];

const WHO_WE_HELP_TABS = [
  {
    id: "athletes",
    label: "Athletes & Sports Persons",
    icon: Trophy,
    line: "Faster first step, stronger landings, and fewer mid-season injuries.",
    ctaLabel: "Book Assessment",
    passGoal: "ATH Pro (Athletic Performance)",
    pagePath: "/badminton-strength-conditioning-hyderabad",
  },
  {
    id: "it-pros",
    label: "IT & Desk Professionals",
    icon: Laptop,
    line: "Undo laptop posture, ease neck/back stiffness, and restore daily energy.",
    ctaLabel: "Book Posture Check",
    passGoal: "Yoga, Mobility & Recovery",
    pagePath: "/functional-strength-training-kondapur-gachibowli",
  },
  {
    id: "homemakers",
    label: "Homemakers",
    icon: ShieldCheck,
    line: "Rebuild knee strength, back support, and everyday stamina comfortably.",
    ctaLabel: "Book Assessment",
    passGoal: "General Fitness & Weight Loss",
    pagePath: "/functional-strength-training-kondapur-gachibowli",
  },
  {
    id: "adults-40",
    label: "Adults 40+",
    icon: Users,
    line: "Protect bone density, joint mobility, and confident pain-free balance.",
    ctaLabel: "Book 40+ Check",
    passGoal: "Personal Training",
    pagePath: "/functional-strength-training-kondapur-gachibowli",
  },
];

export default function AboutPhilosophy({ onBookSession }) {
  const [activeTabId, setActiveTabId] = useState("athletes");

  const activeTab =
    WHO_WE_HELP_TABS.find((tab) => tab.id === activeTabId) || WHO_WE_HELP_TABS[0];

  return (
    <section
      id="about"
      className="bg-[#F7F4EF] border-b border-[#D8D1C7] py-14 sm:py-20 scroll-mt-[72px]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 space-y-10 sm:space-y-12">
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-6 space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F1ECE4] border border-[#D8D1C7] px-3 py-1 text-[11px] font-semibold text-[#595550]">
              <Trees className="w-3.5 h-3.5 text-[#8E2430]" />
              <span>Founded 2024 &bull; Botanical Garden</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#1A1918] leading-[1.12]">
              What is Strength &amp; Conditioning&mdash;and why Dhwajam?
            </h2>
          </div>

          <p className="lg:col-span-6 text-[15px] sm:text-base text-[#595550] leading-relaxed lg:pb-1">
            Regular gyms isolate muscles for looks. Strength &amp; Conditioning trains your whole
            body&mdash;joints, posture, core, speed, and breath&mdash;for real sport and pain-free
            life.
          </p>
        </div>

        {/* 3 WisdomFit-Style Hover-Flip Core Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PILLARS_LIST.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Link
                key={pillar.id}
                to={pillar.to}
                className="group relative rounded-2xl bg-[#F1ECE4] hover:bg-[#8E2430] border border-[#D8D1C7] hover:border-[#8E2430] p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-300 ease-out active:scale-[0.98]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="w-11 h-11 rounded-xl bg-[#F7F4EF] group-hover:bg-white/15 border border-[#D8D1C7] group-hover:border-white/25 text-[#8E2430] group-hover:text-[#F7F4EF] flex items-center justify-center transition-colors duration-300">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-bold tracking-wider text-[#8E2430] group-hover:text-[#F6E9EB] transition-colors duration-300">
                      {pillar.num}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-heading text-lg font-bold text-[#1A1918] group-hover:text-[#F7F4EF] transition-colors duration-300">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#595550] group-hover:text-[#F7F4EF]/85 leading-relaxed transition-colors duration-300">
                      {pillar.line}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#D8D1C7] group-hover:border-white/20 transition-colors duration-300">
                  <span className="text-xs font-semibold text-[#1A1918] group-hover:text-[#F7F4EF] transition-colors duration-300">
                    Explore focus
                  </span>
                  <span className="w-9 h-9 rounded-full bg-[#1A1918] group-hover:bg-[#F7F4EF] text-[#F7F4EF] group-hover:text-[#8E2430] flex items-center justify-center transition-all duration-300 group-hover:rotate-45 group-hover:scale-105">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Compact Interactive "Who We Help" Bar */}
        <div className="rounded-2xl bg-[#F1ECE4] border border-[#D8D1C7] p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8E2430]">
              Who We Help
            </span>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Who Dhwajam helps">
              {WHO_WE_HELP_TABS.map((tab) => {
                const isSelected = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`min-h-[38px] rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer active:scale-[0.98] ${
                      isSelected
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

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="pt-4 border-t border-[#D8D1C7] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <p className="text-sm sm:text-base font-medium text-[#1A1918]">{activeTab.line}</p>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onBookSession?.(activeTab.passGoal)}
                  className="min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-md bg-[#8E2430] hover:bg-[#701B25] active:scale-[0.98] text-white px-4 py-2 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>{activeTab.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <Link
                  to={activeTab.pagePath}
                  className="min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-md border border-[#D8D1C7] bg-[#F7F4EF] hover:border-[#8E2430] hover:bg-[#F6E9EB] text-[#1A1918] px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <span>View Full Page</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#8E2430]" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
