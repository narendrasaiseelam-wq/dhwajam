import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, MinusCircle } from "lucide-react";

const COMPARISON_ROWS = [
  {
    id: "goal",
    dimension: "Goal",
    regularGym: "Pumping isolated muscles / aesthetics",
    dhwajam: "Building real power, speed, posture & pain-free movement",
  },
  {
    id: "start",
    dimension: "Starting Point",
    regularGym: "Straight into heavy weights",
    dhwajam: "Full posture, joint & movement screening first",
  },
  {
    id: "pain",
    dimension: "Back & Knee Pain",
    regularGym: "Often worsens stiffness or skips painful moves",
    dhwajam: "Targets the root biomechanical cause to rebuild strength safely",
  },
  {
    id: "ratio",
    dimension: "Coaching Ratio",
    regularGym: "1 trainer split across 8–12 people",
    dhwajam:
      "Personal 1-on-1 assessment & progress reviews, plus supervised individualized daily training",
  },
  {
    id: "environment",
    dimension: "Environment",
    regularGym: "Closed AC rooms & loud music",
    dhwajam: "Fresh open-air coaching inside Botanical Garden",
  },
];

export default function GymVsDhwajam({ onBookSession }) {
  const [activeRowId, setActiveRowId] = useState("goal");

  return (
    <section
      id="comparison"
      className="bg-[#F7F4EF] border-b border-[#D8D1C7] py-16 sm:py-22 scroll-mt-[72px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#1A1918]">
            Regular Gym vs. Advanced Strength &amp; Conditioning
          </h2>
          <p className="mt-2.5 text-base text-[#595550] leading-relaxed">
            See in simple terms why athletes and people with joint pain get different results here.
          </p>
        </div>

        {/* Interactive 5-Row Side-by-Side Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Left Card: Regular Gym */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl bg-[#F1ECE4] border border-[#D8D1C7] p-6 sm:p-7 flex flex-col"
          >
            <div className="pb-4 mb-2 border-b border-[#D8D1C7] flex items-center justify-between">
              <span className="font-heading text-lg font-bold text-[#1A1918]/85">
                Regular Gym
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#595550]">
                Standard Floor
              </span>
            </div>

            <div className="divide-y divide-[#D8D1C7]/80 flex-1">
              {COMPARISON_ROWS.map((row) => {
                const isSelected = activeRowId === row.id;
                return (
                  <button
                    key={row.id}
                    type="button"
                    onClick={() => setActiveRowId(row.id)}
                    onMouseEnter={() => setActiveRowId(row.id)}
                    className={`w-full text-left py-4 px-3 -mx-3 rounded-lg transition-colors cursor-pointer flex items-start gap-3 ${
                      isSelected ? "bg-[#F7F4EF]" : "hover:bg-[#F7F4EF]/60"
                    }`}
                  >
                    <MinusCircle className="w-4 h-4 text-[#595550]/70 shrink-0 mt-1" />
                    <div className="space-y-0.5">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#595550]">
                        {row.dimension}
                      </span>
                      <span className="block text-sm sm:text-[15px] text-[#595550] leading-snug">
                        {row.regularGym}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right Card: Dhwajam S&C */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl bg-[#1A1918] text-[#F7F4EF] border border-[#1A1918] p-6 sm:p-7 flex flex-col justify-between gap-5"
          >
            <div>
              <div className="pb-4 mb-2 border-b border-white/12 flex items-center justify-between gap-2">
                <span className="font-heading text-lg font-bold text-[#F7F4EF]">
                  Dhwajam S&amp;C
                </span>
                <span className="rounded-full bg-[#8E2430] px-3 py-0.5 text-[11px] font-semibold text-white">
                  Dhwajam Guided S&amp;C
                </span>
              </div>

              <div className="divide-y divide-white/10">
                {COMPARISON_ROWS.map((row) => {
                  const isSelected = activeRowId === row.id;
                  return (
                    <button
                      key={row.id}
                      type="button"
                      onClick={() => setActiveRowId(row.id)}
                      onMouseEnter={() => setActiveRowId(row.id)}
                      className={`w-full text-left py-4 px-3 -mx-3 rounded-lg transition-colors cursor-pointer flex items-start gap-3 ${
                        isSelected ? "bg-[#8E2430]/20 ring-1 ring-[#8E2430]/50" : "hover:bg-white/5"
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#8E2430] shrink-0 mt-1" />
                      <div className="space-y-0.5">
                        <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#F6E9EB]/80">
                          {row.dimension}
                        </span>
                        <span className="block text-sm sm:text-[15px] font-medium text-[#F7F4EF] leading-snug">
                          {row.dhwajam}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-white/12">
              <motion.button
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onBookSession()}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#F6E9EB] hover:text-white transition-colors cursor-pointer"
              >
                <span>Experience Guided S&amp;C Coaching</span>
                <ArrowRight className="w-4 h-4 text-[#8E2430]" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
