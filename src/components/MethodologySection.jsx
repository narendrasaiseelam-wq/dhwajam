import { useState, useEffect } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Pause,
  Play,
  Target,
  Wrench,
} from "lucide-react";
import { NINE_STEP_SYSTEM } from "../data/dhwajamData";

export default function MethodologySection({ onBookAssessment }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % NINE_STEP_SYSTEM.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const active = NINE_STEP_SYSTEM[activeIndex];

  return (
    <section id="methodology" className="py-16 sm:py-24 bg-[#FFFFFF] border-b border-[#E5DEC9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Auto-step Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-bold tracking-[0.18em] uppercase text-[#B45309] mb-2">
              THE DHWAJAM METHODOLOGY
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1C241E] tracking-tight leading-tight">
              The 9-Step Execution Roadmap
            </h2>
            <p className="mt-3 text-base text-[#5A635C] leading-relaxed">
              Every athlete, executive, child, and pain-recovery client moves through the same
              disciplined 9-stage progression—calibrated to your body&apos;s starting point.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setAutoPlay((p) => !p)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold border transition-colors cursor-pointer ${
                autoPlay
                  ? "bg-[#B45309] text-white border-[#B45309]"
                  : "bg-[#F6F3EC] text-[#1C241E] border-[#E5DEC9] hover:border-[#B45309]"
              }`}
            >
              {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{autoPlay ? "Pause Auto-Walkthrough" : "Auto-Step All 9 Stages"}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (prev) => (prev - 1 + NINE_STEP_SYSTEM.length) % NINE_STEP_SYSTEM.length
                )
              }
              className="p-2.5 rounded-full bg-[#F6F3EC] border border-[#E5DEC9] text-[#1C241E] hover:border-[#B45309] transition-colors cursor-pointer"
              aria-label="Previous step"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % NINE_STEP_SYSTEM.length)}
              className="p-2.5 rounded-full bg-[#F6F3EC] border border-[#E5DEC9] text-[#1C241E] hover:border-[#B45309] transition-colors cursor-pointer"
              aria-label="Next step"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive 9-Stage Stepper Pills */}
        <div className="mt-8 grid grid-cols-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-2">
          {NINE_STEP_SYSTEM.map((item, idx) => {
            const isActive = idx === activeIndex;
            const isPassed = idx < activeIndex;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => {
                  setAutoPlay(false);
                  setActiveIndex(idx);
                }}
                className={`text-left rounded-2xl p-3 border transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#1C241E] text-white border-[#1C241E] shadow-md ring-2 ring-[#D97706]/50"
                    : isPassed
                      ? "bg-[#F6F3EC] text-[#1C241E] border-[#B45309]/40 hover:border-[#B45309]"
                      : "bg-[#F6F3EC]/60 text-[#434D45] border-[#E5DEC9] hover:bg-[#F6F3EC] hover:border-[#B45309]/40"
                }`}
              >
                <span
                  className={`block text-[11px] font-extrabold tracking-widest ${
                    isActive ? "text-[#D97706]" : "text-[#B45309]"
                  }`}
                >
                  {item.step}
                </span>
                <span className="mt-0.5 block font-display text-xs font-bold leading-snug">
                  {item.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Step Detail Stage */}
        <div className="mt-8 rounded-3xl bg-[#F6F3EC] border border-[#E5DEC9] p-5 sm:p-8 lg:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center rounded-xl bg-[#B45309] text-white font-display font-extrabold text-sm px-3.5 py-1.5">
                  STAGE {active.step} / 09
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#5A635C]">
                  {active.shortTitle}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1C241E] leading-tight">
                {active.title}
              </h3>

              {/* What We Do + How We Execute It */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white border border-[#E5DEC9] p-5">
                  <div className="flex items-center gap-2 text-[#B45309] mb-2">
                    <Target className="w-4 h-4" />
                    <span className="text-xs font-extrabold uppercase tracking-wider">
                      What We Do
                    </span>
                  </div>
                  <p className="text-sm text-[#434D45] leading-relaxed">{active.whatWeDo}</p>
                </div>

                <div className="rounded-2xl bg-white border border-[#E5DEC9] p-5">
                  <div className="flex items-center gap-2 text-[#B45309] mb-2">
                    <Layers className="w-4 h-4" />
                    <span className="text-xs font-extrabold uppercase tracking-wider">
                      How We Execute It
                    </span>
                  </div>
                  <p className="text-sm text-[#434D45] leading-relaxed">{active.howWeExecute}</p>
                </div>
              </div>

              {/* Tools Used */}
              <div className="rounded-2xl bg-white border border-[#E5DEC9] p-4 sm:p-5">
                <div className="flex items-center gap-2 text-[#1C241E] mb-3">
                  <Wrench className="w-4 h-4 text-[#B45309]" />
                  <span className="text-xs font-extrabold uppercase tracking-wider">
                    Tools &amp; Modalities Used
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {active.tools.map((tool) => (
                    <span
                      key={tool}
                      className="inline-flex items-center rounded-full bg-[#F6F3EC] border border-[#E5DEC9] px-3.5 py-1.5 text-xs font-bold text-[#1C241E]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onBookAssessment({
                      goal: `Interested in starting Stage 01 Assessment for the 9-Step Dhwajam System (specifically ${active.shortTitle}).`,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#1C241E] hover:bg-[#B45309] text-white px-6 py-3 text-sm font-bold transition-colors cursor-pointer"
                >
                  <span>Begin With Stage 01 Assessment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <span className="text-xs font-medium text-[#5A635C]">
                  Click any stage 01–09 above to inspect the full progression.
                </span>
              </div>
            </div>

            {/* Right Visual Proof */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#1C241E] p-3 shadow-lg">
                <div className="h-[280px] sm:h-[340px] w-full rounded-xl overflow-hidden bg-[#121814] flex items-center justify-center">
                  <img
                    key={active.step}
                    src={active.image}
                    alt={active.title}
                    className="w-full h-full object-contain"
                  />
                </div>
                <p className="mt-3 px-1 text-xs sm:text-sm text-[#E5DEC9]/90 leading-snug">
                  <span className="font-bold text-[#D97706]">Stage {active.step}: </span>
                  {active.imageCaption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
