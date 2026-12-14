import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ClipboardCheck,
  Droplets,
  Dumbbell,
  Utensils,
} from "lucide-react";

const CHECKUP_NOTES = [
  {
    area: "Lower-back & neck comfort",
    status: "Gentle Care",
    note: "Mild desk stiffness — focus on gentle posture & shoulder opening.",
  },
  {
    area: "Hip & shoulder flexibility",
    status: "Daily Mobility",
    note: "Tight hip flexors — 10-minute home stretches added.",
  },
  {
    area: "Breathing & stamina baseline",
    status: "Steady Start",
    note: "Comfortable aerobic pace — paired with morning breathing habits.",
  },
];

const MEAL_GUIDE = [
  { slot: "Morning", item: "Warm lemon-salt water + 5 soaked almonds" },
  { slot: "After Session", item: "Moong dal chilla or boiled eggs with greens" },
  { slot: "Lunch", item: "Dal, paneer or fish, leafy sabzi, curd & roti/rice" },
  { slot: "Dinner", item: "Light soup + sautéed paneer/tofu 2 hrs before sleep" },
];

const SAMPLE_DRILLS = [
  {
    id: "sd1",
    title: "Relaxed Morning Breathing Reset",
    meta: "8 mins • Slow, steady breathing",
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
];

export default function StrengthEcosystem({ onOpenPortal }) {
  const [checkedDrills, setCheckedDrills] = useState(["sd1"]);

  const toggleDrill = (id) => {
    setCheckedDrills((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="ecosystem"
      className="bg-[#FAF8F5] border-b border-[#1F4E3D]/10 py-16 sm:py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Clean Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#173A2E]">
              Inside your member experience
            </h2>
            <p className="mt-2.5 text-base text-[#252A27]/75 leading-relaxed">
              Coaching continues after your session in the park. Every member receives clear check-up
              notes, practical Indian food habits, and a personal portal to track daily drills.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenPortal()}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 self-start lg:self-end rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-5 py-2.5 text-sm font-semibold transition-colors shadow-xs cursor-pointer"
          >
            <span>Try the Live Member Portal</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 3-Step Client Journey Preview Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Card 1: 60-Min Body & Posture Check */}
          <div className="rounded-2xl bg-white border border-[#1F4E3D]/10 shadow-xs p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#EEF3EF] text-[#1F4E3D] flex items-center justify-center shrink-0">
                  <ClipboardCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#C88A4A]">Step 1</span>
                  <h3 className="font-heading text-base font-bold text-[#173A2E]">
                    60-Min Body &amp; Posture Check
                  </h3>
                </div>
              </div>

              <div className="space-y-2.5">
                {CHECKUP_NOTES.map((item) => (
                  <div
                    key={item.area}
                    className="rounded-xl bg-[#FAF8F5] border border-[#1F4E3D]/10 p-3.5 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#173A2E]">{item.area}</span>
                      <span className="rounded-full bg-[#EEF3EF] text-[#1F4E3D] px-2.5 py-0.5 text-[10px] font-semibold">
                        {item.status}
                      </span>
                    </div>
                    <p className="text-xs text-[#52635C] leading-relaxed">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Practical Indian Food & Hydration Guide */}
          <div className="rounded-2xl bg-white border border-[#1F4E3D]/10 shadow-xs p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#EEF3EF] text-[#1F4E3D] flex items-center justify-center shrink-0">
                  <Utensils className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#C88A4A]">Step 2</span>
                  <h3 className="font-heading text-base font-bold text-[#173A2E]">
                    Practical Indian Food &amp; Hydration Guide
                  </h3>
                </div>
              </div>

              <div className="space-y-2">
                {MEAL_GUIDE.map((meal) => (
                  <div
                    key={meal.slot}
                    className="rounded-xl bg-[#FAF8F5] border border-[#1F4E3D]/10 px-3.5 py-2.5"
                  >
                    <span className="block text-[11px] font-bold text-[#1F4E3D]">{meal.slot}</span>
                    <span className="block text-xs text-[#252A27]/85 mt-0.5">{meal.item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-[#EEF3EF]/80 border border-[#1F4E3D]/10 px-3.5 py-3 flex items-center gap-2.5">
              <Droplets className="w-4 h-4 text-[#1F4E3D] shrink-0" />
              <span className="text-xs font-medium text-[#173A2E]">
                Paired with simple daily water reminders in your portal.
              </span>
            </div>
          </div>

          {/* Card 3: Interactive Daily Drills Checklist */}
          <div className="rounded-2xl bg-white border border-[#1F4E3D]/10 shadow-xs p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#EEF3EF] text-[#1F4E3D] flex items-center justify-center shrink-0">
                    <Dumbbell className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[#C88A4A]">Step 3</span>
                    <h3 className="font-heading text-base font-bold text-[#173A2E]">
                      Interactive Daily Drills
                    </h3>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#1F4E3D]">
                  {checkedDrills.length}/{SAMPLE_DRILLS.length}
                </span>
              </div>

              <p className="text-xs text-[#52635C]">
                Tap the sample stretches below to try how members track daily habits:
              </p>

              <div className="space-y-2.5">
                {SAMPLE_DRILLS.map((drill) => {
                  const done = checkedDrills.includes(drill.id);
                  return (
                    <motion.button
                      key={drill.id}
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => toggleDrill(drill.id)}
                      className={`w-full min-h-[44px] text-left rounded-xl px-3.5 py-3 border transition-colors flex items-center gap-3 cursor-pointer ${
                        done
                          ? "bg-[#EEF3EF] border-[#1F4E3D]/30"
                          : "bg-[#FAF8F5] border-[#1F4E3D]/12 hover:border-[#1F4E3D]/35"
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
                          done
                            ? "bg-[#1F4E3D] border-[#1F4E3D] text-white"
                            : "bg-white border-[#1F4E3D]/30 text-transparent"
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <div className="min-w-0">
                        <span
                          className={`block text-xs font-bold ${
                            done ? "line-through text-[#747B76]" : "text-[#173A2E]"
                          }`}
                        >
                          {drill.title}
                        </span>
                        <span className="block text-[11px] text-[#747B76]">{drill.meta}</span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenPortal()}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#EEF3EF] hover:bg-[#1F4E3D] text-[#1F4E3D] hover:text-white px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Try the Live Member Portal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
