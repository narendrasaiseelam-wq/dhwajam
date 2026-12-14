import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Clock, Pause, Play } from "lucide-react";
import { ROADMAP_STEPS } from "../data/dhwajamData";

export default function RoadmapScrubber() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % ROADMAP_STEPS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const handleManualStep = (idx) => {
    setIsPlaying(false);
    setActiveIdx(idx);
  };

  const current = ROADMAP_STEPS[activeIdx];
  const progressPct = (activeIdx / (ROADMAP_STEPS.length - 1)) * 100;

  return (
    <section
      id="roadmap"
      className="bg-[#FAF8F5] border-b border-[#1F4E3D]/10 py-16 sm:py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Clean Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#173A2E]">
              How we build your fitness, step by step.
            </h2>
            <p className="mt-2 text-base text-[#252A27]/75 leading-relaxed">
              Tap any of the 9 steps below to see how Coach Raju takes you from your first check-up
              to lasting strength.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className={`min-h-[44px] inline-flex items-center justify-center gap-2 self-start sm:self-end rounded-full px-4 py-2 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
              isPlaying
                ? "bg-[#1F4E3D] text-white border-[#1F4E3D]"
                : "bg-white text-[#173A2E] border-[#1F4E3D]/20 hover:border-[#1F4E3D]/45"
            }`}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? "Pause Tour" : "Play Guided Tour"}</span>
          </button>
        </div>

        {/* Visible 9-Step Connected Horizontal Progress Track (Scrollable on Mobile, Full-Width on Desktop) */}
        <div className="mt-10 -mx-4 px-4 lg:mx-0 lg:px-0 overflow-x-auto no-scrollbar pb-2">
          <div className="relative min-w-[680px] lg:min-w-0">
            {/* Background Connecting Track */}
            <div
              aria-hidden="true"
              className="absolute top-5 left-6 right-6 h-[2px] bg-[#1F4E3D]/15"
            />
            {/* Animated Active Progress Fill */}
            <div
              aria-hidden="true"
              className="absolute top-5 left-6 right-6 h-[2px] overflow-hidden"
            >
              <motion.div
                initial={false}
                animate={{ width: `${progressPct}%` }}
                transition={{ type: "spring", stiffness: 200, damping: 26 }}
                className="h-full bg-[#1F4E3D]"
              />
            </div>

            <div className="relative z-10 grid grid-cols-9 gap-2">
              {ROADMAP_STEPS.map((item, idx) => {
                const isActive = idx === activeIdx;
                const isPassed = idx < activeIdx;
                return (
                  <motion.button
                    key={item.step}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleManualStep(idx)}
                    className="group flex flex-col items-center text-center cursor-pointer focus:outline-none"
                  >
                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
                        isActive
                          ? "bg-[#1F4E3D] text-white border-[#1F4E3D] ring-4 ring-[#1F4E3D]/15 shadow-sm"
                          : isPassed
                            ? "bg-[#EEF3EF] text-[#1F4E3D] border-[#1F4E3D]"
                            : "bg-white text-[#747B76] border-[#1F4E3D]/20 group-hover:border-[#1F4E3D]/50"
                      }`}
                    >
                      {item.step}
                    </span>
                    <span
                      className={`mt-2.5 text-xs font-semibold transition-colors ${
                        isActive ? "text-[#173A2E] font-bold" : "text-[#747B76] group-hover:text-[#173A2E]"
                      }`}
                    >
                      {item.name}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active Step Detail Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.step}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="mt-6 rounded-2xl bg-white border border-[#1F4E3D]/12 shadow-xs p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
          >
            <div className="lg:col-span-7 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center rounded-full bg-[#1F4E3D] text-white px-3 py-1 text-xs font-semibold">
                  Step {current.step} — {current.name}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#747B76]">
                  <Clock className="w-3.5 h-3.5 text-[#C88A4A]" />
                  <span>{current.cadence}</span>
                </span>
              </div>

              <p className="text-base sm:text-lg font-medium text-[#173A2E] leading-relaxed">
                {current.callout}
              </p>
            </div>

            <div className="lg:col-span-5 rounded-xl bg-[#EEF3EF]/80 border border-[#1F4E3D]/10 p-5 space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F4E3D]">
                <CheckCircle2 className="w-4 h-4 text-[#C88A4A]" />
                <span>What you get in this step</span>
              </span>
              <p className="font-heading text-base font-bold text-[#173A2E]">
                {current.deliverable}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
