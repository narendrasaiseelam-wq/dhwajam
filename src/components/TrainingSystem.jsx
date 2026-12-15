import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, LayoutDashboard } from "lucide-react";

const FIVE_STEPS = [
  {
    step: "01",
    name: "Assess",
    cadence: "Session 1 • 60 Minutes",
    description:
      "60-minute personal posture, mobility, and fitness baseline check with Coach Lomada Raju—looking at how your joints, back, and breathing feel today.",
    deliverable: "Personal Movement & Posture Baseline Notes",
  },
  {
    step: "02",
    name: "Plan",
    cadence: "Week 1 Onboarding",
    description:
      "Custom training, mobility, and simple Indian nutrition roadmap built around your body, goals, and weekly schedule.",
    deliverable: "Custom Training Plan, Food Guide & Portal Login",
  },
  {
    step: "03",
    name: "Train",
    cadence: "Ongoing 1-on-1",
    description:
      "Guided 1-on-1 sessions in fresh air at Botanical Garden (or structured online check-ins) with hands-on form coaching and safe progression.",
    deliverable: "Dedicated 1-on-1 Coaching Sessions",
  },
  {
    step: "04",
    name: "Monitor & Adapt",
    cadence: "Daily & Bi-Weekly",
    description:
      "Track sessions, daily mobility drills, meals, and water inside your Member Portal—and adjust your training smoothly as your body improves.",
    deliverable: "Live Member Portal Tracking & Coach Updates",
  },
  {
    step: "05",
    name: "Perform & Recover",
    cadence: "Long-Term Results",
    description:
      "Build lasting strength, resilience, and healthy recovery habits through sports yoga and breathing for both sport and daily life.",
    deliverable: "Sustainable Strength, Stamina & Recovery Habits",
  },
];

export default function TrainingSystem({ onOpenPortal }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = FIVE_STEPS[activeIdx];
  const progressPct = (activeIdx / (FIVE_STEPS.length - 1)) * 100;

  return (
    <section
      id="system"
      className="bg-[#EEF3EF]/65 border-b border-[#1F4E3D]/10 py-16 sm:py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Clean Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#173A2E]">
              The 5-step training model
            </h2>
            <p className="mt-2.5 text-base text-[#252A27]/75 leading-relaxed">
              A clear, structured process from your first 60-minute assessment to lasting strength
              and recovery.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenPortal()}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 self-start lg:self-end rounded-full bg-white hover:bg-[#1F4E3D] text-[#1F4E3D] hover:text-white border border-[#1F4E3D]/20 px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Preview Member Portal</span>
          </button>
        </div>

        {/* Connected 5-Step Horizontal Progress Track */}
        <div className="mt-10 -mx-4 px-4 md:mx-0 md:px-0 overflow-x-auto no-scrollbar pb-2">
          <div className="relative min-w-[540px] md:min-w-0">
            <div
              aria-hidden="true"
              className="absolute top-5 left-10 right-10 h-[2px] bg-[#1F4E3D]/15"
            />
            <div
              aria-hidden="true"
              className="absolute top-5 left-10 right-10 h-[2px] overflow-hidden"
            >
              <motion.div
                initial={false}
                animate={{ width: `${progressPct}%` }}
                transition={{ type: "spring", stiffness: 200, damping: 26 }}
                className="h-full bg-[#1F4E3D]"
              />
            </div>

            <div className="relative z-10 grid grid-cols-5 gap-2">
              {FIVE_STEPS.map((item, idx) => {
                const isActive = idx === activeIdx;
                const isPassed = idx < activeIdx;
                return (
                  <motion.button
                    key={item.step}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setActiveIdx(idx)}
                    className="group flex flex-col items-center text-center cursor-pointer focus:outline-none"
                  >
                    <span className="relative inline-flex items-center justify-center w-10 h-10">
                      {isActive && (
                        <motion.span
                          layoutId="activeStepIndicator"
                          transition={{ type: "spring", stiffness: 360, damping: 28 }}
                          className="absolute -inset-1 rounded-full bg-[#1F4E3D]/18"
                        />
                      )}
                      <span
                        className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors ${
                          isActive
                            ? "bg-[#1F4E3D] text-white border-[#1F4E3D] shadow-sm"
                            : isPassed
                              ? "bg-white text-[#1F4E3D] border-[#1F4E3D]"
                              : "bg-white text-[#747B76] border-[#1F4E3D]/20 group-hover:border-[#1F4E3D]/50"
                        }`}
                      >
                        {item.step}
                      </span>
                    </span>
                    <span
                      className={`mt-2.5 text-xs sm:text-sm font-semibold transition-colors ${
                        isActive
                          ? "text-[#173A2E] font-bold"
                          : "text-[#747B76] group-hover:text-[#173A2E]"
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
                <span className="inline-flex items-center rounded-full bg-[#1F4E3D] text-white px-3.5 py-1 text-xs font-semibold">
                  {current.step}. {current.name}
                </span>
                <span className="text-xs font-medium text-[#747B76]">{current.cadence}</span>
              </div>

              <p className="text-base sm:text-lg font-medium text-[#173A2E] leading-relaxed">
                {current.description}
              </p>
            </div>

            <div className="lg:col-span-5 rounded-xl bg-[#FAF8F5] border border-[#1F4E3D]/10 p-5 space-y-3">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F4E3D]">
                  <CheckCircle2 className="w-4 h-4 text-[#C88A4A]" />
                  <span>What you receive</span>
                </span>
                <p className="mt-1 font-heading text-base font-bold text-[#173A2E]">
                  {current.deliverable}
                </p>
              </div>

              {current.step === "04" && (
                <button
                  type="button"
                  onClick={() => onOpenPortal()}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F4E3D] hover:text-[#C88A4A] transition-colors cursor-pointer"
                >
                  <span>Open Live Member Portal</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
