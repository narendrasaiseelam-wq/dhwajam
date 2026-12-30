import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Plus } from "lucide-react";

const STEPS = [
  {
    num: "01",
    name: "Assess",
    subtitle: "Session 1 • 60 min",
    title: "Your personal 1-on-1 baseline check",
    description:
      "Coach Lomada Raju screens posture, joint mobility, and breathing before planning a single workout—spotting stiffness or imbalances early.",
    output: "Personal Baseline Notes",
    focusPills: [
      {
        id: "spine",
        label: "Spine & Posture",
        detail: "Checks desk slouch, neck tightness, and lower-back comfort to decompress safely.",
      },
      {
        id: "mobility",
        label: "Hip & Shoulder Mobility",
        detail: "Measures pain-free joint range in hips, ankles, and shoulders before loading.",
      },
      {
        id: "breath",
        label: "Breath & Stamina",
        detail: "Observes breathing rhythm and baseline energy to pace training without burnout.",
      },
    ],
  },
  {
    num: "02",
    name: "Plan",
    subtitle: "Custom Roadmap",
    title: "A realistic schedule built around your life",
    description:
      "Your baseline notes become an individualized weekly strength and mobility plan paired with simple Indian home-food habits.",
    output: "Custom Weekly Roadmap",
    focusPills: [
      {
        id: "schedule",
        label: "Weekly Split",
        detail: "Balanced conditioning, mobility, and recovery days matched to your real calendar.",
      },
      {
        id: "nutrition",
        label: "Indian Food Guide",
        detail: "Practical protein, hydration, and meal timing built around familiar home cooking.",
      },
      {
        id: "micro",
        label: "10-Min Daily Flow",
        detail: "Short morning joint resets that keep stiffness away between training days.",
      },
    ],
  },
  {
    num: "03",
    name: "Train",
    subtitle: "Supervised Floor",
    title: "Guided, individualized training in fresh air",
    description:
      "Follow your tailored plan under Coach Raju's supervision inside Botanical Garden—or remotely when travelling or outside Hyderabad.",
    output: "Guided Session Progression",
    focusPills: [
      {
        id: "outdoor",
        label: "Open-Air Coaching",
        detail: "Natural morning light and shade—bodyweight, kettlebells, bands, and yoga props.",
      },
      {
        id: "form",
        label: "Live Technique Cues",
        detail: "Real-time alignment corrections so every rep builds joint stability safely.",
      },
      {
        id: "remote",
        label: "Travel / Online Option",
        detail: "Minimal-equipment progressions keep momentum steady whenever you are away.",
      },
    ],
  },
  {
    num: "04",
    name: "Monitor & Adapt",
    subtitle: "Progress Reviews",
    title: "Scheduled 1-on-1 reviews & on-demand support",
    description:
      "Track consistency through scheduled 1-on-1 progress reviews and direct WhatsApp access anytime you face a pain, recovery, or S&C issue.",
    output: "Bi-Weekly Plan Refinement",
    focusPills: [
      {
        id: "review",
        label: "1-on-1 Reviews",
        detail: "Periodic reassessments compare mobility, posture, and strength against Session 1.",
      },
      {
        id: "pain",
        label: "On-Demand Pain Checks",
        detail: "Direct discussion with Coach Raju whenever stiffness, soreness, or travel arises.",
      },
      {
        id: "load",
        label: "Smart Load Updates",
        detail: "Training volume scales smoothly upward as your movement quality improves.",
      },
    ],
  },
  {
    num: "05",
    name: "Perform & Recover",
    subtitle: "Peak Resilience",
    title: "Lasting strength, calm focus & durability",
    description:
      "Blend progressive conditioning with sports yoga and nasal breathwork so your body stays ready for daily life or peak competition.",
    output: "Long-Term Durability",
    focusPills: [
      {
        id: "everyday",
        label: "Pain-Free Daily Life",
        detail: "Easier stairs, longer workday focus, and waking up without nagging stiffness.",
      },
      {
        id: "sport",
        label: "Athletic Readiness",
        detail: "Sharper first-step speed, stronger landings, and fewer mid-season setbacks.",
      },
      {
        id: "recovery",
        label: "Breath & Sleep Reset",
        detail: "Guided down-regulation drills calm the nervous system for deeper recovery.",
      },
    ],
  },
];

export default function TrainingSystem({ onBookSession }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedPillMap, setSelectedPillMap] = useState({
    "01": "spine",
    "02": "schedule",
    "03": "outdoor",
    "04": "review",
    "05": "everyday",
  });
  const [mobileOpenNum, setMobileOpenNum] = useState("01");

  const activeStep = STEPS[activeIdx];
  const activePillId = selectedPillMap[activeStep.num] || activeStep.focusPills[0].id;
  const activePill =
    activeStep.focusPills.find((p) => p.id === activePillId) || activeStep.focusPills[0];

  const handleSelectPill = (stepNum, pillId) => {
    setSelectedPillMap((prev) => ({ ...prev, [stepNum]: pillId }));
  };

  const goPrev = () => setActiveIdx((prev) => Math.max(0, prev - 1));
  const goNext = () => setActiveIdx((prev) => Math.min(STEPS.length - 1, prev + 1));

  return (
    <section
      id="system"
      className="bg-[#F1ECE4] border-b border-[#D8D1C7] py-14 sm:py-20 scroll-mt-[72px]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 space-y-8">
        {/* Section Header */}
        <div className="max-w-2xl space-y-2">
          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#8E2430]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8E2430]" />
            <span>The Dhwajam Method</span>
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#1A1918]">
            The 5-step training model
          </h2>
          <p className="text-sm sm:text-base text-[#595550]">
            1-on-1 attention at key milestones, paired with supervised individualized training.
          </p>
        </div>

        {/* Desktop (>= lg): Sleek 2-Column Interactive Stepper */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Vertical Interactive List */}
          <div className="lg:col-span-4 flex flex-col gap-2" role="tablist" aria-label="5 training steps">
            {STEPS.map((step, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={step.num}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIdx(idx)}
                  className={`relative w-full text-left rounded-xl px-4 py-4 border transition-all duration-200 cursor-pointer flex items-center gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E2430] ${
                    isActive
                      ? "bg-[#F7F4EF] border-[#8E2430] shadow-xs"
                      : "bg-[#F7F4EF]/65 border-[#D8D1C7] hover:bg-[#F7F4EF] hover:translate-x-1"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="system-active-bar"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-[#8E2430]"
                    />
                  )}
                  <span
                    className={`w-9 h-9 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? "bg-[#8E2430] text-white"
                        : "bg-[#F1ECE4] text-[#595550] border border-[#D8D1C7]"
                    }`}
                  >
                    {step.num}
                  </span>
                  <div className="min-w-0">
                    <span className="block font-heading text-base font-bold text-[#1A1918] leading-tight">
                      {step.name}
                    </span>
                    <span className="block text-xs text-[#595550] mt-0.5">{step.subtitle}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Elevated Dark Charcoal Active Spotlight Card */}
          <div className="lg:col-span-8 rounded-2xl bg-[#141312] text-[#F7F4EF] border border-white/10 p-8 flex flex-col justify-between gap-7">
            {/* Top Bar: Step Badge + Prev / Next */}
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/12">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#8E2430]/25 border border-[#8E2430]/60 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#F6E9EB]">
                <span>
                  Step {activeStep.num} / 0{STEPS.length}
                </span>
                <span className="text-white/40">&bull;</span>
                <span>{activeStep.name}</span>
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={activeIdx === 0}
                  aria-label="Previous step"
                  className="min-h-[38px] inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold text-[#F7F4EF] hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  disabled={activeIdx === STEPS.length - 1}
                  aria-label="Next step"
                  className="min-h-[38px] inline-flex items-center gap-1.5 rounded-lg bg-[#8E2430] hover:bg-[#701B25] disabled:opacity-35 disabled:cursor-not-allowed px-3.5 py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer"
                >
                  <span>Next Step</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Animated Active Step Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.num}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6 flex-1"
              >
                <div className="space-y-2.5 max-w-2xl">
                  <h3 className="font-display text-3xl xl:text-4xl font-bold uppercase tracking-[-0.01em] text-[#F7F4EF] leading-[1.04]">
                    {activeStep.title}
                  </h3>
                  <p className="text-[15px] text-[#F7F4EF]/80 leading-relaxed">
                    {activeStep.description}
                  </p>
                </div>

                {/* 3-Pill Interactive Focus Strip */}
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {activeStep.focusPills.map((pill) => {
                      const isSelected = pill.id === activePill.id;
                      return (
                        <button
                          key={pill.id}
                          type="button"
                          onClick={() => handleSelectPill(activeStep.num, pill.id)}
                          aria-pressed={isSelected}
                          className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-semibold border transition-colors cursor-pointer active:scale-[0.98] ${
                            isSelected
                              ? "bg-[#F7F4EF] text-[#1A1918] border-[#F7F4EF]"
                              : "bg-white/[0.06] text-[#F7F4EF]/85 border-white/15 hover:border-white/35"
                          }`}
                        >
                          {pill.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="rounded-xl bg-white/[0.05] border border-white/10 px-4 py-3.5 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#8E2430] shrink-0 mt-0.5" />
                    <p className="text-sm text-[#F7F4EF]/90 leading-relaxed">{activePill.detail}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Bottom Row: Output Badge + Book a Session Trigger */}
            <div className="pt-5 border-t border-white/12 flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 rounded-lg bg-white/[0.07] border border-white/15 px-3.5 py-2 text-xs font-semibold text-[#F6E9EB]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8E2430]" />
                <span>Output: {activeStep.output}</span>
              </span>

              <button
                type="button"
                onClick={() => onBookSession?.()}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F6E9EB] hover:text-white active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>Book a Session</span>
                <ArrowRight className="w-4 h-4 text-[#8E2430]" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet (< lg): Clean Zero-Clipping Vertical Expandable Accordion */}
        <div className="lg:hidden space-y-2.5 pb-2">
          {STEPS.map((step) => {
            const isOpen = mobileOpenNum === step.num;
            const currentPillId = selectedPillMap[step.num] || step.focusPills[0].id;
            const currentPill =
              step.focusPills.find((p) => p.id === currentPillId) || step.focusPills[0];

            return (
              <div
                key={step.num}
                className={`rounded-2xl border overflow-hidden transition-colors ${
                  isOpen
                    ? "bg-[#141312] text-[#F7F4EF] border-[#141312]"
                    : "bg-[#F7F4EF] text-[#1A1918] border-[#D8D1C7]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setMobileOpenNum(isOpen ? "" : step.num)}
                  aria-expanded={isOpen}
                  className="w-full p-4 flex items-center justify-between gap-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8E2430]"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                        isOpen ? "bg-[#8E2430] text-white" : "bg-[#F1ECE4] text-[#8E2430]"
                      }`}
                    >
                      {step.num}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-heading text-base font-bold leading-tight">
                        {step.name}
                      </span>
                      <span
                        className={`block text-[11.5px] mt-0.5 ${
                          isOpen ? "text-[#F7F4EF]/65" : "text-[#595550]"
                        }`}
                      >
                        {step.subtitle}
                      </span>
                    </span>
                  </span>

                  <span
                    className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? "rotate-45 border-white/25 text-[#F7F4EF]"
                        : "border-[#D8D1C7] text-[#8E2430]"
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-5 pt-2 border-t border-white/10 space-y-4">
                        <p className="text-sm text-[#F7F4EF]/85 leading-relaxed">
                          {step.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {step.focusPills.map((pill) => {
                            const selected = pill.id === currentPill.id;
                            return (
                              <button
                                key={pill.id}
                                type="button"
                                onClick={() => handleSelectPill(step.num, pill.id)}
                                className={`min-h-[34px] rounded-full px-3 py-1 text-[11.5px] font-semibold border transition-colors cursor-pointer ${
                                  selected
                                    ? "bg-[#F7F4EF] text-[#1A1918] border-[#F7F4EF]"
                                    : "bg-white/[0.06] text-[#F7F4EF]/80 border-white/15"
                                }`}
                              >
                                {pill.label}
                              </button>
                            );
                          })}
                        </div>

                        <p className="text-xs text-[#F6E9EB]/90 bg-white/[0.05] border border-white/10 rounded-lg p-3 leading-relaxed">
                          {currentPill.detail}
                        </p>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <span className="text-[11px] font-semibold text-[#F6E9EB]/80">
                            Output: {step.output}
                          </span>
                          <button
                            type="button"
                            onClick={() => onBookSession?.()}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-white bg-[#8E2430] px-3.5 py-2 rounded-md cursor-pointer active:scale-[0.98]"
                          >
                            <span>Book a Session</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
