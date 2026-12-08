import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ROADMAP_STEPS } from "../data/dhwajamData";

export default function RoadmapScrubber() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = ROADMAP_STEPS[activeIdx];

  return (
    <section id="roadmap" className="bg-[#FAF8F5] border-b border-[#1F4E3D]/10 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
              9-STEP PERFORMANCE ROADMAP
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold text-[#173A2E]">
              Assess to Review. Every step tracked.
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                setActiveIdx((p) => (p - 1 + ROADMAP_STEPS.length) % ROADMAP_STEPS.length)
              }
              aria-label="Previous step"
              className="p-2.5 rounded-full bg-white border border-[#1F4E3D]/15 text-[#173A2E] hover:bg-[#EEF3EF] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-bold text-[#1F4E3D] px-2">
              {current.step} / 09
            </span>
            <button
              type="button"
              onClick={() => setActiveIdx((p) => (p + 1) % ROADMAP_STEPS.length)}
              aria-label="Next step"
              className="p-2.5 rounded-full bg-white border border-[#1F4E3D]/15 text-[#173A2E] hover:bg-[#EEF3EF] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive 9-Step Horizontal Scrubber */}
        <div className="mt-10 overflow-x-auto pb-2">
          <div className="min-w-[680px] grid grid-cols-9 gap-2">
            {ROADMAP_STEPS.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`relative rounded-2xl p-3 text-left border transition-colors cursor-pointer ${
                    isActive
                      ? "text-white border-[#1F4E3D]"
                      : "bg-white text-[#252A27] border-[#1F4E3D]/12 hover:border-[#1F4E3D]/40"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="roadmap-active-step"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-2xl bg-[#1F4E3D]"
                    />
                  )}
                  <span
                    className={`relative z-10 block text-[10px] font-bold ${
                      isActive ? "text-[#C88A4A]" : "text-[#747B76]"
                    }`}
                  >
                    {item.step}
                  </span>
                  <span className="relative z-10 mt-0.5 block font-heading text-xs sm:text-sm font-bold">
                    {item.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step 1-Sentence Takeaway */}
        <motion.div
          key={current.step}
          initial={{ opacity: 0.25, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="mt-6 rounded-3xl bg-[#173A2E] text-white p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <span className="font-heading text-3xl sm:text-4xl font-extrabold text-[#C88A4A]">
              {current.step}
            </span>
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-[#EEF3EF]/70">
                Step {current.step} of 09
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
                {current.name}
              </h3>
            </div>
          </div>
          <p className="text-base sm:text-lg text-[#EEF3EF]/90 max-w-2xl leading-relaxed">
            {current.summary}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
