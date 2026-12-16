import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  LayoutDashboard,
  Sparkles,
} from "lucide-react";

const FIVE_STEPS = [
  {
    step: "01",
    name: "Assess",
    cadence: "Session 1 • 60 Minutes",
    title: "Your 60-minute personal baseline check",
    description:
      "Before planning any workout, Coach Lomada Raju checks how your back, neck, shoulders, hips, knees, and breathing feel in a calm 1-on-1 session—spotting stiffness or imbalances early.",
  },
  {
    step: "02",
    name: "Plan",
    cadence: "Week 1 Onboarding",
    title: "A realistic routine built around your life",
    description:
      "Coach Raju turns your check-up notes into a custom weekly strength and mobility schedule paired with simple, practical Indian home-food and water habits.",
  },
  {
    step: "03",
    name: "Train",
    cadence: "Ongoing 1-on-1",
    title: "Hands-on coaching in fresh air or live online",
    description:
      "Every movement is coached 1-on-1 at your pace inside Hyderabad's Botanical Garden—or through guided online sessions whenever you travel or live outside the city.",
  },
  {
    step: "04",
    name: "Monitor & Adapt",
    cadence: "Daily & Bi-Weekly",
    title: "Track daily habits and evolve smoothly",
    description:
      "Tick off your short daily stretches, meals, and water inside your Dhwajam Member Portal so Coach Raju can refine your drills as your strength and comfort grow.",
  },
  {
    step: "05",
    name: "Perform & Recover",
    cadence: "Long-Term Results",
    title: "Lasting strength, calm focus, and recovery",
    description:
      "Combine progressive strength with sports yoga and structured breathing so your body stays resilient—whether for pain-free everyday living or competitive sport.",
  },
];

const ASSESS_CHECKS = [
  {
    id: "spine",
    label: "Spine & Posture",
    note: "Checks desk-slouch, neck tightness, and lower-back comfort so we decompress stiffness safely.",
  },
  {
    id: "mobility",
    label: "Hip & Shoulder Mobility",
    note: "Measures comfortable joint range in hips, ankles, and shoulders before adding strength loads.",
  },
  {
    id: "breath",
    label: "Breath & Stamina",
    note: "Observes breathing rhythm and baseline energy to pace your sessions without burnout.",
  },
];

const PLAN_TABS = {
  training: {
    label: "Weekly Training Plan",
    items: [
      "Mon / Wed / Fri — 60-min Botanical Garden 1-on-1 conditioning",
      "Daily — 10-min morning joint & posture mobility flow",
      "Sun — Light outdoor walk & guided breathing reset",
    ],
  },
  food: {
    label: "Indian Home-Food Guide",
    items: [
      "Morning — Warm lemon-salt water + soaked almonds",
      "Meals — Balanced dal, paneer/eggs/fish, leafy sabzi & curd",
      "Evening — Early light dinner + steady daily water target",
    ],
  },
};

const TRAIN_TABS = {
  garden: {
    label: "Botanical Garden 1-on-1",
    items: [
      "Fresh morning air under natural shade—zero crowded gym rush",
      "Direct hands-on posture and form correction by Coach Raju",
      "Bodyweight, kettlebells, resistance bands & sports yoga props",
    ],
  },
  online: {
    label: "Online Guided Check-in",
    items: [
      "Live 1-on-1 video coaching tailored to your home space",
      "Minimal-equipment mobility, core, and strength progressions",
      "Full Member Portal sync so travel never breaks your rhythm",
    ],
  },
};

const MONITOR_HABITS = [
  { id: "mh1", label: "10-min Morning Mobility", sub: "Spine & hip opening before work" },
  { id: "mh2", label: "Post-Session Recovery Stretch", sub: "Calm nasal breathing + hamstrings" },
  { id: "mh3", label: "Coach Progress Review", sub: "Bi-weekly plan refinement in Portal" },
];

const PERFORM_TABS = {
  everyday: {
    label: "Everyday Pain-Free Life",
    items: [
      "Wake up without nagging back, neck, or knee stiffness",
      "Sustained energy through long clinical, office, or family days",
      "Calmer focus and deeper sleep through daily breathing habits",
    ],
  },
  athletic: {
    label: "Athletic Performance",
    items: [
      "Sharper first-step speed, court agility, and explosive power",
      "Injury-proof joint durability across back-to-back tournaments",
      "Faster recovery between heavy training blocks and matches",
    ],
  },
};

export default function TrainingSystem({ onOpenPortal }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [assessCheckId, setAssessCheckId] = useState("spine");
  const [planTab, setPlanTab] = useState("training");
  const [trainTab, setTrainTab] = useState("garden");
  const [checkedHabits, setCheckedHabits] = useState(["mh1", "mh2"]);
  const [performTab, setPerformTab] = useState("everyday");

  const nodeRefs = useRef([]);

  const current = FIVE_STEPS[activeIdx];
  const progressPct = (activeIdx / (FIVE_STEPS.length - 1)) * 100;

  const selectStep = (idx) => {
    const clamped = Math.max(0, Math.min(FIVE_STEPS.length - 1, idx));
    setActiveIdx(clamped);
    // Smoothly auto-center active node on mobile horizontal track
    const node = nodeRefs.current[clamped];
    if (node) {
      node.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  };

  const toggleHabit = (id) => {
    setCheckedHabits((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const scrollToBook = () => {
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
  };

  const activeAssessCheck =
    ASSESS_CHECKS.find((c) => c.id === assessCheckId) || ASSESS_CHECKS[0];

  return (
    <section
      id="system"
      className="bg-[#EEF3EF]/65 border-b border-[#1F4E3D]/10 py-16 sm:py-24 scroll-mt-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10"
      >
        {/* Clean Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#173A2E]">
              The 5-step training model
            </h2>
            <p className="mt-2.5 text-base text-[#252A27]/75 leading-relaxed">
              Click any step below—or walk through with Next Step—to explore how Coach Raju builds
              lasting strength and recovery.
            </p>
          </div>

          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onOpenPortal()}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 self-start lg:self-end rounded-full bg-white hover:bg-[#1F4E3D] text-[#1F4E3D] hover:text-white border border-[#1F4E3D]/20 px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer shadow-2xs"
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Preview Member Portal</span>
          </motion.button>
        </div>

        {/* Animated Connected 5-Step Progress Track */}
        <div className="mt-10 -mx-4 px-4 md:mx-0 md:px-0 overflow-x-auto no-scrollbar pb-2">
          <div className="relative min-w-[540px] md:min-w-0 pt-2">
            {/* Static Track Backing */}
            <div
              aria-hidden="true"
              className="absolute top-7 left-10 right-10 h-[3px] rounded-full bg-[#1F4E3D]/15"
            />
            {/* Spring Animated Forest Green Fill */}
            <div
              aria-hidden="true"
              className="absolute top-7 left-10 right-10 h-[3px] rounded-full overflow-hidden"
            >
              <motion.div
                initial={false}
                animate={{ width: `${progressPct}%` }}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                className="h-full bg-[#1F4E3D]"
              />
            </div>

            <div className="relative z-10 grid grid-cols-5 gap-2">
              {FIVE_STEPS.map((item, idx) => {
                const isActive = idx === activeIdx;
                const isCompleted = idx < activeIdx;
                return (
                  <motion.button
                    key={item.step}
                    ref={(el) => {
                      nodeRefs.current[idx] = el;
                    }}
                    type="button"
                    whileHover={!isActive ? { scale: 1.06 } : undefined}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => selectStep(idx)}
                    className="group flex flex-col items-center text-center cursor-pointer focus:outline-none"
                  >
                    <motion.span
                      animate={{ scale: isActive ? 1.1 : 1 }}
                      transition={{ type: "spring", stiffness: 320, damping: 22 }}
                      className="relative inline-flex items-center justify-center w-10 h-10"
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeStepIndicator"
                          transition={{ type: "spring", stiffness: 320, damping: 26 }}
                          className="absolute -inset-1.5 rounded-full bg-[#1F4E3D]/20"
                        />
                      )}
                      <span
                        className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors ${
                          isActive
                            ? "bg-[#1F4E3D] text-white border-[#1F4E3D] shadow-md"
                            : isCompleted
                              ? "bg-[#1F4E3D] text-white border-[#1F4E3D]"
                              : "bg-white text-[#747B76] border-[#1F4E3D]/20 group-hover:border-[#1F4E3D]/55"
                        }`}
                      >
                        {isCompleted ? <Check className="w-4 h-4" /> : item.step}
                      </span>
                    </motion.span>
                    <span
                      className={`mt-3 text-xs sm:text-sm font-semibold transition-colors ${
                        isActive
                          ? "text-[#173A2E] font-bold"
                          : isCompleted
                            ? "text-[#1F4E3D]"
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

        {/* Interactive Two-Column Step Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 rounded-3xl bg-white border border-[#1F4E3D]/12 shadow-sm p-6 sm:p-8 lg:p-9 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch"
          >
            {/* Left Side: Story & Tactile Prev / Next Controls */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div className="space-y-3.5">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#EEF3EF] text-[#1F4E3D] border border-[#1F4E3D]/15 px-3.5 py-1 text-xs font-semibold">
                  <span>
                    {current.step}. {current.name}
                  </span>
                  <span className="text-[#C88A4A]">•</span>
                  <span className="text-[#52635C]">{current.cadence}</span>
                </span>

                <h3 className="font-heading text-2xl sm:text-[1.7rem] font-bold text-[#173A2E] leading-snug">
                  {current.title}
                </h3>

                <p className="text-sm sm:text-base text-[#252A27]/80 leading-relaxed">
                  {current.description}
                </p>
              </div>

              {/* Tactile Prev / Next Navigation */}
              <div className="pt-4 border-t border-[#1F4E3D]/10 flex flex-wrap items-center justify-between gap-3">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => selectStep(activeIdx - 1)}
                  disabled={activeIdx === 0}
                  aria-label="Previous step"
                  className="min-h-[44px] inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F5] hover:bg-[#EEF3EF] border border-[#1F4E3D]/18 px-4 py-2 text-xs sm:text-sm font-semibold text-[#173A2E] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous</span>
                </motion.button>

                {activeIdx < FIVE_STEPS.length - 1 ? (
                  <motion.button
                    type="button"
                    whileHover={{ x: 2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => selectStep(activeIdx + 1)}
                    className="min-h-[44px] inline-flex items-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors shadow-xs cursor-pointer"
                  >
                    <span>
                      Next: {FIVE_STEPS[activeIdx + 1].step} {FIVE_STEPS[activeIdx + 1].name}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                ) : (
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={scrollToBook}
                    className="min-h-[44px] inline-flex items-center gap-2 rounded-full bg-[#C88A4A] hover:bg-[#b57a3c] text-[#173A2E] px-5 py-2.5 text-xs sm:text-sm font-bold transition-colors shadow-xs cursor-pointer"
                  >
                    <span>Start With Step 01 Assessment</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                )}
              </div>
            </div>

            {/* Right Side: Interactive Step Preview Widget */}
            <div className="lg:col-span-6 rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/12 p-5 sm:p-6 flex flex-col justify-between gap-4">
              {/* STEP 01 INTERACTIVE WIDGET */}
              {current.step === "01" && (
                <>
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#173A2E] flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#C88A4A]" />
                        <span>Tap to see what Coach Raju checks</span>
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {ASSESS_CHECKS.map((chk) => {
                        const selected = chk.id === assessCheckId;
                        return (
                          <motion.button
                            key={chk.id}
                            type="button"
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setAssessCheckId(chk.id)}
                            className={`min-h-[40px] rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                              selected
                                ? "bg-[#1F4E3D] text-white border-[#1F4E3D]"
                                : "bg-white text-[#252A27] border-[#1F4E3D]/18 hover:border-[#1F4E3D]/45"
                            }`}
                          >
                            {chk.label}
                          </motion.button>
                        );
                      })}
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeAssessCheck.id}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18 }}
                        className="rounded-xl bg-white border border-[#1F4E3D]/12 p-4"
                      >
                        <span className="block text-xs font-bold text-[#173A2E]">
                          {activeAssessCheck.label}
                        </span>
                        <p className="mt-1 text-xs sm:text-sm text-[#52635C] leading-relaxed">
                          {activeAssessCheck.note}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="inline-flex items-center gap-2 self-start rounded-full bg-[#EEF3EF] border border-[#1F4E3D]/15 px-3.5 py-1.5 text-xs font-semibold text-[#1F4E3D]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C88A4A]" />
                    <span>Output: Personal Baseline Notes</span>
                  </div>
                </>
              )}

              {/* STEP 02 INTERACTIVE WIDGET */}
              {current.step === "02" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-1.5 rounded-full bg-white border border-[#1F4E3D]/12 p-1">
                    {Object.entries(PLAN_TABS).map(([key, val]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setPlanTab(key)}
                        className={`min-h-[38px] rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          planTab === key
                            ? "bg-[#1F4E3D] text-white"
                            : "text-[#52635C] hover:text-[#173A2E]"
                        }`}
                      >
                        {val.label}
                      </button>
                    ))}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.ul
                      key={planTab}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-2.5"
                    >
                      {PLAN_TABS[planTab].items.map((line) => (
                        <li
                          key={line}
                          className="rounded-xl bg-white border border-[#1F4E3D]/10 px-3.5 py-2.5 text-xs sm:text-sm text-[#252A27] flex items-start gap-2.5"
                        >
                          <Check className="w-4 h-4 text-[#1F4E3D] shrink-0 mt-0.5" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </motion.ul>
                  </AnimatePresence>
                </div>
              )}

              {/* STEP 03 INTERACTIVE WIDGET */}
              {current.step === "03" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-1.5 rounded-full bg-white border border-[#1F4E3D]/12 p-1">
                    {Object.entries(TRAIN_TABS).map(([key, val]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setTrainTab(key)}
                        className={`min-h-[38px] rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          trainTab === key
                            ? "bg-[#1F4E3D] text-white"
                            : "text-[#52635C] hover:text-[#173A2E]"
                        }`}
                      >
                        {val.label}
                      </button>
                    ))}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.ul
                      key={trainTab}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-2.5"
                    >
                      {TRAIN_TABS[trainTab].items.map((line) => (
                        <li
                          key={line}
                          className="rounded-xl bg-white border border-[#1F4E3D]/10 px-3.5 py-2.5 text-xs sm:text-sm text-[#252A27] flex items-start gap-2.5"
                        >
                          <Check className="w-4 h-4 text-[#1F4E3D] shrink-0 mt-0.5" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </motion.ul>
                  </AnimatePresence>
                </div>
              )}

              {/* STEP 04 INTERACTIVE WIDGET */}
              {current.step === "04" && (
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#173A2E]">
                      Try ticking off sample daily habits
                    </span>
                    <span className="rounded-full bg-[#EEF3EF] px-2.5 py-0.5 text-xs font-bold text-[#1F4E3D]">
                      {checkedHabits.length}/{MONITOR_HABITS.length} done
                    </span>
                  </div>

                  <div className="space-y-2">
                    {MONITOR_HABITS.map((habit) => {
                      const done = checkedHabits.includes(habit.id);
                      return (
                        <motion.button
                          key={habit.id}
                          type="button"
                          whileTap={{ scale: 0.98 }}
                          onClick={() => toggleHabit(habit.id)}
                          className={`w-full min-h-[44px] text-left rounded-xl px-3.5 py-2.5 border transition-colors flex items-center gap-3 cursor-pointer ${
                            done
                              ? "bg-[#EEF3EF] border-[#1F4E3D]/30"
                              : "bg-white border-[#1F4E3D]/12 hover:border-[#1F4E3D]/35"
                          }`}
                        >
                          <span
                            className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
                              done
                                ? "bg-[#1F4E3D] border-[#1F4E3D] text-white"
                                : "bg-[#FAF8F5] border-[#1F4E3D]/30 text-transparent"
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                          </span>
                          <div className="min-w-0">
                            <span
                              className={`block text-xs sm:text-sm font-bold ${
                                done ? "line-through text-[#747B76]" : "text-[#173A2E]"
                              }`}
                            >
                              {habit.label}
                            </span>
                            <span className="block text-[11px] text-[#747B76]">{habit.sub}</span>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenPortal()}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F4E3D] hover:text-[#C88A4A] transition-colors cursor-pointer"
                  >
                    <span>Explore Full Member Portal</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* STEP 05 INTERACTIVE WIDGET */}
              {current.step === "05" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-1.5 rounded-full bg-white border border-[#1F4E3D]/12 p-1">
                    {Object.entries(PERFORM_TABS).map(([key, val]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setPerformTab(key)}
                        className={`min-h-[38px] rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          performTab === key
                            ? "bg-[#1F4E3D] text-white"
                            : "text-[#52635C] hover:text-[#173A2E]"
                        }`}
                      >
                        {val.label}
                      </button>
                    ))}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.ul
                      key={performTab}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-2.5"
                    >
                      {PERFORM_TABS[performTab].items.map((line) => (
                        <li
                          key={line}
                          className="rounded-xl bg-white border border-[#1F4E3D]/10 px-3.5 py-2.5 text-xs sm:text-sm text-[#252A27] flex items-start gap-2.5"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#C88A4A] shrink-0 mt-0.5" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </motion.ul>
                  </AnimatePresence>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
