import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ChevronLeft, ChevronRight, Target, Wind } from "lucide-react";
import { NINE_STEP_STAGES } from "../data/studioData";

export default function KineticMethod() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = NINE_STEP_STAGES[activeIndex] || NINE_STEP_STAGES[0];

  return (
    <section
      id="nine-step-system"
      className="py-20 sm:py-24 bg-[#121417] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Prev/Next */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="max-w-3xl">
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#10B981]">
              9-STEP KINETIC SYSTEM
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
              The 9-Stage Dhwajam Execution Engine.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/70 leading-relaxed">
              Click any stage from 01 Assess through 09 Review to inspect the exact objective,
              in-session drills, and breathwork cues Coach Raju applies.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (prev) => (prev - 1 + NINE_STEP_STAGES.length) % NINE_STEP_STAGES.length
                )
              }
              aria-label="Previous step"
              className="p-2.5 rounded-full bg-[#1A1D23] border border-white/10 text-white hover:border-[#10B981] hover:text-[#10B981] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-bold text-white/80 px-2 font-display">
              {current.num} / 09
            </span>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % NINE_STEP_STAGES.length)}
              aria-label="Next step"
              className="p-2.5 rounded-full bg-[#1A1D23] border border-white/10 text-white hover:border-[#10B981] hover:text-[#10B981] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* 9 Interactive Stage Pills */}
        <div className="mt-9 grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2">
          {NINE_STEP_STAGES.map((stage, idx) => {
            const active = idx === activeIndex;
            const passed = idx < activeIndex;
            return (
              <button
                key={stage.num}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`rounded-xl p-3 text-left border transition-all cursor-pointer ${
                  active
                    ? "bg-[#10B981] text-[#121417] border-[#10B981] shadow-[0_0_24px_rgba(16,185,129,0.3)]"
                    : passed
                      ? "bg-[#1A1D23] text-white border-[#10B981]/35 hover:border-[#10B981]"
                      : "bg-[#1A1D23]/75 text-white/75 border-white/10 hover:border-white/30 hover:text-white"
                }`}
              >
                <span
                  className={`block text-[10px] font-bold tracking-widest ${
                    active ? "text-[#121417]/80" : "text-[#F59E0B]"
                  }`}
                >
                  {stage.num}
                </span>
                <span className="mt-0.5 block font-display text-xs sm:text-sm font-bold">
                  {stage.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Always-Rendered Stage Detail Card (Zero Blank State on Any Stage 01–09) */}
        <div className="mt-7 rounded-3xl bg-[#1A1D23] border border-white/10 p-6 sm:p-8 lg:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 Cols: Stage Objective & In-Session Drills */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-[#F59E0B] text-[#121417] font-display text-xs font-bold px-3.5 py-1">
                  STAGE {current.num} • {current.label.toUpperCase()}
                </span>
                <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#10B981]">
                  {current.category}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                {current.title}
              </h3>

              <div className="rounded-2xl bg-[#121417] border border-white/10 p-5">
                <div className="flex items-center gap-2 text-[#F59E0B] mb-2">
                  <Target className="w-4 h-4" />
                  <span className="text-[11px] font-bold uppercase tracking-wider">
                    Stage Objective
                  </span>
                </div>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                  {current.objective}
                </p>
              </div>
            </div>

            {/* Right 5 Cols: In-Session Drills + Breathwork Cue */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl bg-[#121417] border border-white/10 p-5">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-white/60 mb-3">
                  In-Session Drills
                </span>
                <ul className="space-y-2.5">
                  {current.drills.map((drill) => (
                    <li key={drill} className="flex items-start gap-2.5 text-sm text-white/85">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span>{drill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#10B981]/10 border border-[#10B981]/30 p-5">
                <div className="flex items-center gap-2 text-[#10B981] mb-1.5">
                  <Wind className="w-4 h-4" />
                  <span className="text-[11px] font-bold uppercase tracking-wider">
                    Sports Yoga Breathwork Cue
                  </span>
                </div>
                <p className="text-sm text-white/90 leading-relaxed">{current.breathCue}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
