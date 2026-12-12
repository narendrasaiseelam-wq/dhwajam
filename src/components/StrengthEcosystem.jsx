import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Droplets,
  Dumbbell,
  FileText,
  LayoutDashboard,
  Utensils,
} from "lucide-react";

const TABS = [
  {
    id: "assessment",
    step: "STAGE 01",
    title: "60-Min 1-on-1 Garden Assessment",
    icon: ClipboardCheck,
  },
  {
    id: "blueprint",
    step: "STAGE 02",
    title: "Personal Report & Custom Diet Blueprint",
    icon: FileText,
  },
  {
    id: "portal",
    step: "STAGE 03",
    title: "Daily Guided Exercises & Member Portal",
    icon: LayoutDashboard,
  },
];

const SAMPLE_DRILLS = [
  {
    id: "sd1",
    title: "Supine 90/90 Diaphragmatic Breathwork",
    meta: "10 mins • 4s inhale / 6s slow exhale",
  },
  {
    id: "sd2",
    title: "Side-Lying Thoracic Open-Book Rotations",
    meta: "2 sets × 8 reps / side",
  },
  {
    id: "sd3",
    title: "Half-Kneeling Hip-Flexor Release",
    meta: "2 sets × 45s / side",
  },
  {
    id: "sd4",
    title: "Controlled Glute Bridge & Core Hold",
    meta: "3 sets × 10 slow reps",
  },
];

export default function StrengthEcosystem({ onOpenPortal, onBookSession }) {
  const [activeTab, setActiveTab] = useState("assessment");
  const [checkedDrills, setCheckedDrills] = useState(["sd1", "sd2"]);

  const toggleDrill = (id) => {
    setCheckedDrills((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const completionPct = Math.round((checkedDrills.length / SAMPLE_DRILLS.length) * 100);

  return (
    <section
      id="ecosystem"
      className="bg-[#FAF8F5] border-b border-[#1F4E3D]/10 py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
            WHAT HAPPENS WHEN YOU JOIN
          </span>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold text-[#173A2E] leading-tight">
            Your complete strength &amp; habit ecosystem.
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#252A27]/80 leading-relaxed">
            Every Dhwajam member moves through three connected pillars—from your first Botanical
            Garden screening to daily guidance inside your private Member Portal.
          </p>
        </div>

        {/* 3 Interactive Stage Tabs */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-3">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`text-left rounded-2xl p-4 sm:p-5 border transition-all cursor-pointer flex items-start gap-3.5 ${
                  isActive
                    ? "bg-[#173A2E] text-white border-[#173A2E] shadow-md"
                    : "bg-white text-[#252A27] border-[#1F4E3D]/12 hover:border-[#1F4E3D]/40"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    isActive ? "bg-[#1F4E3D] text-[#C88A4A]" : "bg-[#EEF3EF] text-[#1F4E3D]"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <span
                    className={`block text-[10px] font-extrabold uppercase tracking-[0.18em] ${
                      isActive ? "text-[#C88A4A]" : "text-[#747B76]"
                    }`}
                  >
                    {tab.step}
                  </span>
                  <span className="block font-heading text-sm sm:text-base font-extrabold mt-0.5 leading-snug">
                    {tab.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Stage Preview Container */}
        <div className="mt-6 rounded-3xl bg-white border border-[#1F4E3D]/15 shadow-sm p-6 sm:p-9">
          <AnimatePresence mode="wait">
            {activeTab === "assessment" && (
              <motion.div
                key="assessment"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-6 space-y-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF3EF] px-3 py-1 text-xs font-bold text-[#1F4E3D]">
                    <Activity className="w-3.5 h-3.5 text-[#C88A4A]" />
                    <span>Botanical Garden • 60-Min Baseline Screen</span>
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#173A2E]">
                    We listen to your body before prescribing a single rep.
                  </h3>
                  <p className="text-sm sm:text-base text-[#252A27]/80 leading-relaxed">
                    Instead of throwing you into an exhausting first workout, Coach Raju screens
                    your spinal posture, joint mobility, breathing pattern, and stamina baseline in a
                    relaxed 1-on-1 garden session.
                  </p>
                  <ul className="space-y-2 pt-1">
                    {[
                      "Spine, neck, hip & ankle joint-range check",
                      "Breathing cadence & daily fatigue review",
                      "Zero gym pressure—ideal for complete beginners & athletes alike",
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-[#252A27]">
                        <CheckCircle2 className="w-4 h-4 text-[#1F4E3D] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onBookSession()}
                      className="inline-flex items-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-6 py-3 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                    >
                      <span>Book Your 60-Min Assessment</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Visual Baseline Screen Score Preview */}
                <div className="lg:col-span-6 rounded-3xl bg-[#FAF8F5] border border-[#1F4E3D]/15 p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-[#1F4E3D]/10 pb-3">
                    <span className="font-heading text-sm font-extrabold text-[#173A2E]">
                      Sample 1-on-1 Screening Scorecard
                    </span>
                    <span className="text-[11px] font-bold text-[#C88A4A]">STEP 01 ASSESS</span>
                  </div>

                  {[
                    { label: "Posture & Spine Alignment", score: 78, note: "Mild desk-neck stiffness" },
                    { label: "Hip & Shoulder Mobility", score: 72, note: "Right hip-flexor tight" },
                    { label: "Cardio & Stamina Baseline", score: 74, note: "Steady aerobic base" },
                    { label: "Breath & Mental Focus", score: 84, note: "Responds fast to nasal cues" },
                  ].map((metric) => (
                    <div key={metric.label} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-[#173A2E]">{metric.label}</span>
                        <span className="text-[#1F4E3D]">{metric.score}/100</span>
                      </div>
                      <div className="h-2.5 rounded-full bg-white border border-[#1F4E3D]/10 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${metric.score}%` }}
                          transition={{ duration: 0.6, ease: "easeOut" }}
                          className="h-full rounded-full bg-[#1F4E3D]"
                        />
                      </div>
                      <span className="block text-[11px] text-[#747B76]">{metric.note}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === "blueprint" && (
              <motion.div
                key="blueprint"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-5 space-y-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF3EF] px-3 py-1 text-xs font-bold text-[#1F4E3D]">
                    <Utensils className="w-3.5 h-3.5 text-[#C88A4A]" />
                    <span>Personal Health &amp; Indian Diet Blueprint</span>
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#173A2E]">
                    Practical home-cooked nutrition—never crash diets.
                  </h3>
                  <p className="text-sm sm:text-base text-[#252A27]/80 leading-relaxed">
                    After your assessment, Coach Raju converts your session notes into a clear
                    written health summary paired with a practical daily meal timing and hydration
                    plan built around everyday Indian home food.
                  </p>
                  <div className="rounded-2xl bg-[#EEF3EF] border border-[#1F4E3D]/15 p-4 flex items-center gap-3">
                    <Droplets className="w-5 h-5 text-[#1F4E3D] shrink-0" />
                    <p className="text-xs text-[#173A2E] font-semibold">
                      Includes daily hydration targets (2.5L–3L) synced right inside your Member
                      Portal.
                    </p>
                  </div>
                </div>

                {/* Sample Personal Report + Meal Plan Preview */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-3xl bg-[#173A2E] text-white p-5 space-y-3">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#C88A4A]">
                      UPLOADED REPORT SUMMARY
                    </span>
                    <h4 className="font-heading text-base font-extrabold">
                      Coach Raju&apos;s Key Observations
                    </h4>
                    <ul className="space-y-2 text-xs text-[#EEF3EF]/90">
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#C88A4A] shrink-0 mt-0.5" />
                        <span>Focus on thoracic opening &amp; lower-back decompression first</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#C88A4A] shrink-0 mt-0.5" />
                        <span>3x/week Botanical Garden conditioning + 10-min evening mobility</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#C88A4A] shrink-0 mt-0.5" />
                        <span>Re-assess posture &amp; stamina scores after 4 weeks</span>
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-3xl bg-[#FAF8F5] border border-[#1F4E3D]/15 p-5 space-y-2.5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#C88A4A]">
                      SAMPLE DAILY DIET PLAN
                    </span>
                    {[
                      { slot: "Morning (6:00 AM)", food: "Warm lemon-pink salt water + 5 soaked almonds" },
                      { slot: "Post-Session (8:00 AM)", food: "Moong dal chilla or boiled eggs with greens" },
                      { slot: "Lunch (1:30 PM)", food: "Dal/paneer or fish, leafy sabzi, curd & roti/rice" },
                      { slot: "Dinner (8:15 PM)", food: "Light soup + sautéed tofu/paneer 2 hrs before sleep" },
                    ].map((m) => (
                      <div key={m.slot} className="rounded-xl bg-white border border-[#1F4E3D]/10 px-3 py-2">
                        <span className="block text-[10px] font-bold text-[#1F4E3D]">{m.slot}</span>
                        <span className="block text-xs text-[#252A27]">{m.food}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "portal" && (
              <motion.div
                key="portal"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-5 space-y-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF3EF] px-3 py-1 text-xs font-bold text-[#1F4E3D]">
                    <Dumbbell className="w-3.5 h-3.5 text-[#C88A4A]" />
                    <span>Interactive Member Portal</span>
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#173A2E]">
                    Stay consistent between sessions with your personal login.
                  </h3>
                  <p className="text-sm sm:text-base text-[#252A27]/80 leading-relaxed">
                    Try ticking off the sample drills on the right—every member receives their own
                    User ID &amp; Password to track exercises, meals, hydration, and live updates
                    from Coach Raju.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenPortal()}
                    className="inline-flex items-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-6 py-3.5 text-xs sm:text-sm font-bold transition-colors shadow-sm cursor-pointer"
                  >
                    <span>Explore Interactive Member Portal</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Interactive Mini Checklist */}
                <div className="lg:col-span-7 rounded-3xl bg-[#FAF8F5] border border-[#1F4E3D]/15 p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="font-heading text-sm font-extrabold text-[#173A2E] block">
                        Try Ticking Today&apos;s Sample Routine
                      </span>
                      <span className="text-[11px] text-[#747B76]">
                        {checkedDrills.length} of {SAMPLE_DRILLS.length} completed
                      </span>
                    </div>
                    <span className="rounded-full bg-[#1F4E3D] text-white px-3 py-1 text-xs font-extrabold">
                      {completionPct}% Today
                    </span>
                  </div>

                  <div className="h-2 rounded-full bg-white border border-[#1F4E3D]/10 overflow-hidden">
                    <motion.div
                      initial={false}
                      animate={{ width: `${completionPct}%` }}
                      transition={{ type: "spring", stiffness: 160, damping: 22 }}
                      className="h-full rounded-full bg-[#C88A4A]"
                    />
                  </div>

                  <div className="space-y-2.5">
                    {SAMPLE_DRILLS.map((drill) => {
                      const done = checkedDrills.includes(drill.id);
                      return (
                        <button
                          key={drill.id}
                          type="button"
                          onClick={() => toggleDrill(drill.id)}
                          className={`w-full text-left rounded-2xl px-4 py-3 border transition-all flex items-center gap-3 cursor-pointer ${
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
                              {drill.title}
                            </span>
                            <span className="block text-[11px] text-[#747B76]">{drill.meta}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
