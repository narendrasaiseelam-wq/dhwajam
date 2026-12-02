import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { NINE_STAGE_FLOW } from "../data/sanctuaryData";
import BotanicalVisualCard from "./BotanicalVisualCard";

export default function KineticMethod() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = NINE_STAGE_FLOW[activeIndex] || NINE_STAGE_FLOW[0];
  const progressPercent = (activeIndex / (NINE_STAGE_FLOW.length - 1)) * 100;

  return (
    <section
      id="nine-stage-flow"
      className="py-20 sm:py-28 bg-[#E6EFEA] border-b border-[#0D3B2E]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Controls */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="max-w-3xl">
            <span className="font-telemetry text-[11px] font-bold tracking-[0.2em] uppercase text-[#1B6B50]">
              THE 9-STEP METHOD • HORIZONTAL KINETIC RIBBON
            </span>
            <h2 className="mt-2 font-editorial text-4xl sm:text-5xl font-semibold text-[#0D3B2E] leading-[1.08]">
              How Dhwajam Rebuilds Your Body, Step by Step.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#0D3B2E]/75 leading-relaxed">
              Every doctor, public leader, parent, student, and athlete moves through the same
              calm, scientific 9-stage progression—calibrated to your starting point.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (prev) => (prev - 1 + NINE_STAGE_FLOW.length) % NINE_STAGE_FLOW.length
                )
              }
              aria-label="Previous stage"
              className="p-3 rounded-full bg-white border border-[#0D3B2E]/15 text-[#0D3B2E] hover:bg-[#0D3B2E] hover:text-[#F4F7F5] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-telemetry text-xs font-bold text-[#0D3B2E] px-2">
              {current.num} / 09
            </span>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % NINE_STAGE_FLOW.length)}
              aria-label="Next stage"
              className="p-3 rounded-full bg-white border border-[#0D3B2E]/15 text-[#0D3B2E] hover:bg-[#0D3B2E] hover:text-[#F4F7F5] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Horizontal 9-Node Kinetic Ribbon */}
        <div className="mt-10 overflow-x-auto no-scrollbar pb-2">
          <div className="relative min-w-[760px] pt-3 pb-2 px-2">
            {/* Base Track */}
            <div className="absolute top-[26px] left-6 right-6 h-[3px] bg-[#0D3B2E]/12 rounded-full" />
            {/* Animated Living Emerald Progress Track */}
            <motion.div
              className="absolute top-[26px] left-6 h-[3px] bg-[#1B6B50] rounded-full origin-left"
              animate={{
                width: `calc(${progressPercent}% - ${progressPercent === 100 ? 48 : 24}px)`,
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              style={{ maxWidth: "calc(100% - 48px)" }}
            />

            <div className="relative grid grid-cols-9 gap-2">
              {NINE_STAGE_FLOW.map((stage, idx) => {
                const isActive = idx === activeIndex;
                const isComplete = idx < activeIndex;
                return (
                  <button
                    key={stage.num}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="group flex flex-col items-center text-center cursor-pointer focus:outline-none"
                  >
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center font-telemetry text-[10px] font-bold transition-all border-2 ${
                        isActive
                          ? "bg-[#C59B27] text-[#0D3B2E] border-[#0D3B2E] scale-115 shadow-md"
                          : isComplete
                            ? "bg-[#1B6B50] text-[#F4F7F5] border-[#1B6B50]"
                            : "bg-white text-[#0D3B2E]/70 border-[#0D3B2E]/20 group-hover:border-[#1B6B50]"
                      }`}
                    >
                      {stage.num}
                    </span>
                    <span
                      className={`mt-2.5 text-xs font-semibold transition-colors ${
                        isActive
                          ? "text-[#0D3B2E] font-bold"
                          : "text-[#0D3B2E]/65 group-hover:text-[#0D3B2E]"
                      }`}
                    >
                      {stage.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Asymmetric Session Spotlight Stage (Always Renders Cleanly — Zero Blank State) */}
        <div className="mt-8 rounded-3xl bg-white border border-[#0D3B2E]/12 shadow-xl overflow-hidden">
          <motion.div
            key={current.num}
            initial={{ opacity: 0.2, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Left Editorial Details (7 cols) */}
            <div className="lg:col-span-7 p-6 sm:p-9 lg:p-11 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-[#0D3B2E] text-[#C59B27] font-telemetry text-xs font-bold px-3.5 py-1">
                  STAGE {current.num}
                </span>
                <span className="font-editorial italic text-lg sm:text-xl text-[#1B6B50] font-medium">
                  {current.essence}
                </span>
              </div>

              <h3 className="mt-4 font-editorial text-3xl sm:text-4xl font-semibold text-[#0D3B2E] leading-tight">
                {current.title}
              </h3>

              <div className="mt-5 rounded-2xl bg-[#F4F7F5] border border-[#0D3B2E]/10 p-5">
                <span className="font-telemetry text-[10px] font-bold uppercase tracking-[0.16em] text-[#1B6B50]">
                  WHAT HAPPENS INSIDE THIS STAGE
                </span>
                <p className="mt-2 text-sm sm:text-base text-[#0D3B2E]/80 leading-relaxed">
                  {current.whatHappens}
                </p>
              </div>

              <div className="mt-6">
                <div className="flex items-center gap-2 text-[#0D3B2E] mb-3">
                  <Sparkles className="w-4 h-4 text-[#C59B27]" />
                  <span className="font-telemetry text-[10px] font-bold uppercase tracking-[0.16em]">
                    KEY DRILLS &amp; BREATHWORK
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {current.drills.map((drill) => (
                    <span
                      key={drill}
                      className="rounded-full bg-[#E6EFEA] border border-[#0D3B2E]/10 px-4 py-2 text-xs sm:text-sm font-medium text-[#0D3B2E]"
                    >
                      {drill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Visual Stage (5 cols): Custom Botanical Biomechanics Diagram or General Mobility Photo */}
            <div className="lg:col-span-5 bg-[#144D3D] p-5 sm:p-6 flex flex-col justify-center">
              {current.visualType === "photo" ? (
                <div className="flex flex-col justify-between h-full">
                  <div className="relative h-[280px] sm:h-[320px] w-full rounded-2xl overflow-hidden bg-[#0D3B2E] border border-[#C59B27]/25 flex items-center justify-center">
                    <img
                      src={current.image}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-35"
                    />
                    <div className="absolute inset-0 bg-[#0D3B2E]/40" />
                    <img
                      src={current.image}
                      alt={current.title}
                      className="relative z-10 max-h-full max-w-full object-contain p-2"
                    />
                  </div>
                  <p className="mt-4 text-xs sm:text-sm text-[#E6EFEA]/85 leading-relaxed">
                    <span className="font-telemetry text-[11px] text-[#C59B27] mr-1.5">
                      {current.num} //
                    </span>
                    {current.imageNote}
                  </p>
                </div>
              ) : (
                <BotanicalVisualCard
                  variant={current.diagramVariant}
                  title={current.diagramTitle}
                  subtitle={current.diagramSubtitle}
                  metrics={current.diagramMetrics}
                />
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
