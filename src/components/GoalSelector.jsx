import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Activity, ArrowRight, Flame, HeartPulse, Sparkles, Trophy } from "lucide-react";

const GOAL_CARDS = [
  {
    id: "stiffness",
    label: "Back, Neck & Knee Stiffness",
    icon: HeartPulse,
    whatWeCheck:
      "Coach Raju checks how your spine, neck, shoulders, hips, and knees move—spotting tight spots causing daily aches.",
    howWeSolve:
      "Gentle open-air sports yoga, posture correction, and joint mobility drills that relieve stiffness without forcing heavy weights.",
    passGoal: "Yoga, Mobility & Recovery",
  },
  {
    id: "stamina",
    label: "Stamina & Functional Strength",
    icon: Flame,
    whatWeCheck:
      "We look at your breathing pace, core stability, daily energy levels, and realistic weekly routine.",
    howWeSolve:
      "Step-by-step bodyweight and kettlebell conditioning in fresh air paired with practical Indian home-food habits.",
    passGoal: "General Fitness & Weight Loss",
  },
  {
    id: "speed",
    label: "Sport Speed & Power",
    icon: Trophy,
    whatWeCheck:
      "We test your balance, single-leg control, landing mechanics, and joint strength around your sport calendar.",
    howWeSolve:
      "SAI & NIS Patiala athletic conditioning for explosive first-step speed, agility, and injury-proof joints.",
    passGoal: "ATH Pro (Athletic Performance)",
  },
  {
    id: "posture",
    label: "Postural Fatigue & Balance",
    icon: Activity,
    whatWeCheck:
      "We evaluate standing symmetry, shoulder rounding, hip stability, and neuromuscular coordination.",
    howWeSolve:
      "Targeted core anchoring, breath-led recovery, and progressive balance work that keeps your body light all day.",
    passGoal: "Personal Training",
  },
];

export default function GoalSelector({ onSelectGoal }) {
  const [selectedId, setSelectedId] = useState(GOAL_CARDS[0].id);
  const active = GOAL_CARDS.find((card) => card.id === selectedId) || GOAL_CARDS[0];

  return (
    <section
      id="whats-holding-you-back"
      className="bg-[#F7F4EF] border-b border-[#D8D1C7] py-10 sm:py-12 scroll-mt-[72px]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-5">
        {/* Top Row: Left Heading + 4-Column Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
          <div className="lg:col-span-3 space-y-1">
            <h2 className="font-heading text-[22px] sm:text-[24px] font-bold tracking-[-0.02em] text-[#1A1918] leading-snug">
              What is holding you back?
            </h2>
            <p className="text-[13px] font-medium text-[#595550]">Tap to evaluate</p>
          </div>

          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {GOAL_CARDS.map((card) => {
              const Icon = card.icon;
              const isActive = card.id === selectedId;
              return (
                <motion.button
                  key={card.id}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedId(card.id)}
                  aria-pressed={isActive}
                  className={`text-left rounded-xl border px-4 py-4 transition-colors cursor-pointer flex items-center gap-3 ${isActive
                    ? "bg-[#F6E9EB] border-[#8E2430]"
                    : "bg-[#F7F4EF] border-[#D8D1C7] hover:bg-[#F1ECE4] hover:border-[#8E2430]/40"
                    }`}
                >
                  <span
                    className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${isActive
                      ? "bg-white border-[#8E2430]/30 text-[#8E2430]"
                      : "bg-[#F1ECE4] border-[#D8D1C7] text-[#8E2430]"
                      }`}
                  >
                    <Icon className="w-4 h-4" strokeWidth={1.9} />
                  </span>
                  <span className="text-[13.5px] font-semibold leading-snug text-[#1A1918]">
                    {card.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Smooth 1-Line Check / Solution Strip */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-xl bg-[#F1ECE4] border border-[#D8D1C7] p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center"
          >
            <div className="lg:col-span-4 space-y-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8E2430]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>What we check</span>
              </span>
              <p className="text-[13.5px] text-[#1A1918]/90 leading-relaxed">
                {active.whatWeCheck}
              </p>
            </div>

            <div className="lg:col-span-4 space-y-1 lg:border-l lg:border-[#D8D1C7] lg:pl-6">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#1A1918]">
                How we solve it
              </span>
              <p className="text-[13.5px] text-[#595550] leading-relaxed">{active.howWeSolve}</p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectGoal(active.passGoal)}
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-[#8E2430] hover:bg-[#701B25] active:scale-[0.98] text-white px-5 py-3 text-[13.5px] font-semibold transition-all cursor-pointer"
              >
                <span>Book Your Assessment</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
