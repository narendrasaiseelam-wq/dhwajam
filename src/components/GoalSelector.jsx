import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Flame,
  HeartPulse,
  Sparkles,
  Trophy,
} from "lucide-react";

const GOAL_TILES = [
  {
    id: "stiffness",
    label: "Back, Neck or Knee Stiffness",
    icon: HeartPulse,
    whatWeCheck:
      "Coach Raju checks how your spine, neck, shoulders, hips, and knees move—spotting tight spots causing daily aches.",
    howWeSolve:
      "Gentle open-air sports yoga, posture correction, and joint mobility drills that relieve stiffness without forcing heavy weights.",
    passGoal: "Yoga, Mobility & Recovery",
  },
  {
    id: "stamina",
    label: "Low Stamina / Want to Get Fit",
    icon: Flame,
    whatWeCheck:
      "We look at your breathing pace, core stability, daily energy levels, and realistic weekly routine.",
    howWeSolve:
      "Step-by-step bodyweight and kettlebell conditioning in fresh air paired with practical Indian home-food habits.",
    passGoal: "General Fitness & Weight Loss",
  },
  {
    id: "sport",
    label: "Sport Speed & Injury Prevention",
    icon: Trophy,
    whatWeCheck:
      "We test your balance, single-leg control, landing mechanics, and joint strength around your sport calendar.",
    howWeSolve:
      "SAI & NIS Patiala athletic conditioning for explosive first-step speed, agility, and injury-proof joints.",
    passGoal: "ATH Pro (Athletic Performance)",
  },
  {
    id: "kids",
    label: "Kids' Posture & Balance",
    icon: Activity,
    whatWeCheck:
      "We observe natural coordination, posture habits from school/screens, and safe landing balance.",
    howWeSolve:
      "Fun, low-pressure outdoor balance beams, agility ladders, and movement games that build lifelong confidence.",
    passGoal: "Youth Development",
  },
];

export default function GoalSelector({ onSelectGoal }) {
  const [selectedId, setSelectedId] = useState(GOAL_TILES[0].id);
  const active = GOAL_TILES.find((t) => t.id === selectedId) || GOAL_TILES[0];

  return (
    <section
      id="whats-holding-you-back"
      className="bg-[#FAF8F5] border-b border-[#1F4E3D]/12 py-14 sm:py-20 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#173A2E]">
            What brings you to Dhwajam?
          </h2>
          <p className="mt-2 text-base text-[#252A27]/75 leading-relaxed">
            Tap what feels closest to you right now&mdash;see how we help in one glance.
          </p>
        </div>

        {/* 4 Clickable Tiles (2x2 on mobile, 4-column row on desktop) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {GOAL_TILES.map((tile) => {
            const Icon = tile.icon;
            const isSelected = tile.id === selectedId;
            return (
              <motion.button
                key={tile.id}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedId(tile.id)}
                className={`relative text-left rounded-2xl p-4 sm:p-5 border transition-colors cursor-pointer flex flex-col justify-between gap-3.5 min-h-[116px] ${
                  isSelected
                    ? "bg-[#1F4E3D] text-white border-[#1F4E3D] shadow-sm"
                    : "bg-white text-[#173A2E] border-[#1F4E3D]/12 hover:border-[#1F4E3D]/40"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    isSelected
                      ? "bg-white/15 text-[#C88A4A]"
                      : "bg-[#EEF3EF] text-[#1F4E3D]"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-heading text-sm sm:text-base font-bold leading-snug">
                  {tile.label}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Interactive 3-Column Result Summary Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl bg-white border border-[#1F4E3D]/12 p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
          >
            <div className="lg:col-span-4 space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C88A4A]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>What we check</span>
              </span>
              <p className="text-sm text-[#252A27]/85 leading-relaxed">
                {active.whatWeCheck}
              </p>
            </div>

            <div className="lg:col-span-4 space-y-1.5 lg:border-l lg:border-[#1F4E3D]/12 lg:pl-6">
              <span className="block text-xs font-semibold text-[#1F4E3D]">
                How we solve it
              </span>
              <p className="text-sm text-[#252A27]/85 leading-relaxed">
                {active.howWeSolve}
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectGoal(active.passGoal)}
                className="w-full lg:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-6 py-3 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Book a 1-on-1 Check for This</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
