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
    title: "60-Min 1-on-1 Garden Check-Up",
    icon: ClipboardCheck,
  },
  {
    id: "blueprint",
    step: "STAGE 02",
    title: "Personal Notes & Indian Food Plan",
    icon: FileText,
  },
  {
    id: "portal",
    step: "STAGE 03",
    title: "Daily Guided Exercises & Member Portal",
    icon: LayoutDashboard,
  },
];

const CHECKUP_NOTES = [
  {
    area: "Back, Neck & Posture",
    status: "Needs Gentle Care",
    statusStyle: "bg-[#C88A4A]/15 text-[#8A5A25] border-[#C88A4A]/35",
    note: "Mild desk stiffness — focus on gentle spine & shoulder opening",
  },
  {
    area: "Hip & Knee Flexibility",
    status: "Needs Gentle Care",
    statusStyle: "bg-[#C88A4A]/15 text-[#8A5A25] border-[#C88A4A]/35",
    note: "Tight hip flexors — daily mobility drills added",
  },
  {
    area: "Breathing & Daily Energy",
    status: "Improving",
    statusStyle: "bg-[#EEF3EF] text-[#1F4E3D] border-[#1F4E3D]/20",
    note: "Steady pace — morning breathwork & stamina build-up",
  },
  {
    area: "Current Fitness Level",
    status: "Good Baseline",
    statusStyle: "bg-[#1F4E3D] text-white border-[#1F4E3D]",
    note: "Beginner-friendly start — safe bodyweight & core foundation",
  },
];

const SAMPLE_DRILLS = [
  {
    id: "sd1",
    title: "Relaxed Morning Breathing Reset",
    meta: "10 mins • Slow, steady breathing",
  },
  {
    id: "sd2",
    title: "Gentle Upper-Back & Shoulder Opening",
    meta: "2 sets × 8 slow reps / side",
  },
  {
    id: "sd3",
    title: "Hip & Lower-Back Relief Stretch",
    meta: "2 sets × 45s / side",
  },
  {
    id: "sd4",
    title: "Core Strength & Glute Bridge Hold",
    meta: "3 sets × 10 controlled reps",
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
            What happens after you join Dhwajam.
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#252A27]/80 leading-relaxed">
            Your coaching doesn&rsquo;t stop after one hour in the park. Every member gets a clear
            body check, a practical Indian food plan, and a personal portal to track daily progress.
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
                className={`text-left min-h-[48px] rounded-2xl p-4 sm:p-5 border transition-all cursor-pointer flex items-start gap-3.5 ${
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
                    <span>Botanical Garden • 60-Min First Visit</span>
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#173A2E]">
                    We check how your body moves before planning your workouts.
                  </h3>
                  <p className="text-sm sm:text-base text-[#252A27]/80 leading-relaxed">
                    Instead of throwing you into an exhausting first workout, Coach Raju calmly
                    checks your posture, joint comfort, breathing, and daily energy in a relaxed
                    1-on-1 garden session.
                  </p>
                  <ul className="space-y-2 pt-1">
                    {[
                      "Simple check of your back, neck, hips, shoulders & knees",
                      "Honest look at your daily energy, sleep & work schedule",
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
                      className="min-h-[44px] inline-flex items-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-6 py-3 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                    >
                      <span>Book Your 60-Min Check-Up</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Realistic 1-on-1 Check-Up Notes Card (Zero Fake /100 Numbers) */}
                <div className="lg:col-span-6 rounded-3xl bg-[#FAF8F5] border border-[#1F4E3D]/15 p-5 sm:p-6 space-y-3.5">
                  <div className="flex items-center justify-between border-b border-[#1F4E3D]/10 pb-3">
                    <span className="font-heading text-sm font-extrabold text-[#173A2E]">
                      1-on-1 Check-Up Notes (Sample)
                    </span>
                    <span className="text-[11px] font-bold text-[#C88A4A]">STEP 01 ASSESS</span>
                  </div>

                  <div className="space-y-2.5">
                    {CHECKUP_NOTES.map((item) => (
                      <div
                        key={item.area}
                        className="rounded-2xl bg-white border border-[#1F4E3D]/10 p-3.5 space-y-1.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs sm:text-sm font-bold text-[#173A2E]">
                            {item.area}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold ${item.statusStyle}`}
                          >
                            {item.status}
                          </span>
                        </div>
                        <p className="text-xs text-[#52635C] leading-relaxed">{item.note}</p>
                      </div>
                    ))}
                  </div>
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
                    <span>Personal Notes &amp; Indian Food Plan</span>
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#173A2E]">
                    Practical home-cooked food—never crash diets.
                  </h3>
                  <p className="text-sm sm:text-base text-[#252A27]/80 leading-relaxed">
                    After your check-up, Coach Raju turns your session notes into a clear personal
                    summary paired with a practical daily meal timing and water plan built around
                    normal Indian home food.
                  </p>
                  <div className="rounded-2xl bg-[#EEF3EF] border border-[#1F4E3D]/15 p-4 flex items-center gap-3">
                    <Droplets className="w-5 h-5 text-[#1F4E3D] shrink-0" />
                    <p className="text-xs text-[#173A2E] font-semibold">
                      Includes daily water reminders synced right inside your Member Portal.
                    </p>
                  </div>
                </div>

                {/* Sample Personal Report + Meal Plan Preview */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-3xl bg-[#173A2E] text-white p-5 space-y-3">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#C88A4A]">
                      COACH RAJU&apos;S NOTES
                    </span>
                    <h4 className="font-heading text-base font-extrabold">
                      Your Personal Focus Summary
                    </h4>
                    <ul className="space-y-2 text-xs text-[#EEF3EF]/90">
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#C88A4A] shrink-0 mt-0.5" />
                        <span>Start with gentle back, neck &amp; shoulder relief first</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#C88A4A] shrink-0 mt-0.5" />
                        <span>3x/week Botanical Garden sessions + 10-min evening stretches</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#C88A4A] shrink-0 mt-0.5" />
                        <span>Review comfort &amp; progress together every few weeks</span>
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-3xl bg-[#FAF8F5] border border-[#1F4E3D]/15 p-5 space-y-2.5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#C88A4A]">
                      SAMPLE DAILY FOOD PLAN
                    </span>
                    {[
                      { slot: "Morning (6:00 AM)", food: "Warm lemon-salt water + 5 soaked almonds" },
                      { slot: "After Session (8:00 AM)", food: "Moong dal chilla or boiled eggs with greens" },
                      { slot: "Lunch (1:30 PM)", food: "Dal/paneer or fish, leafy sabzi, curd & roti/rice" },
                      { slot: "Dinner (8:15 PM)", food: "Light soup + sautéed paneer/tofu 2 hrs before sleep" },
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
                    <span>Personal Member Portal</span>
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#173A2E]">
                    Stay consistent between sessions with your own login.
                  </h3>
                  <p className="text-sm sm:text-base text-[#252A27]/80 leading-relaxed">
                    Try ticking off the sample exercises on the right—every member gets their own
                    User ID &amp; Password to track daily stretches, meals, water, and notes from
                    Coach Raju.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenPortal()}
                    className="min-h-[44px] inline-flex items-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-6 py-3.5 text-xs sm:text-sm font-bold transition-colors shadow-sm cursor-pointer"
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
                          className={`w-full min-h-[44px] text-left rounded-2xl px-4 py-3 border transition-all flex items-center gap-3 cursor-pointer ${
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
