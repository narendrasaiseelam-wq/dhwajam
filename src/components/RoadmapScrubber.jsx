import { useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Dumbbell,
  HeartHandshake,
  RefreshCw,
  SlidersHorizontal,
  Trophy,
} from "lucide-react";
import { ROADMAP_STEPS } from "../data/dhwajamData";

const STEP_ICONS = [
  ClipboardCheck,
  BarChart3,
  Compass,
  Dumbbell,
  Activity,
  HeartHandshake,
  SlidersHorizontal,
  Trophy,
  RefreshCw,
];

// Y positions along a smooth undulating wave inside a 1000x120 viewBox
const WAVE_POINTS = [
  { x: 55, y: 74, mt: 26 },
  { x: 166, y: 34, mt: 2 },
  { x: 277, y: 74, mt: 26 },
  { x: 388, y: 34, mt: 2 },
  { x: 500, y: 74, mt: 26 },
  { x: 611, y: 34, mt: 2 },
  { x: 722, y: 74, mt: 26 },
  { x: 833, y: 34, mt: 2 },
  { x: 945, y: 74, mt: 26 },
];

export default function RoadmapScrubber() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = ROADMAP_STEPS[activeIdx];

  return (
    <section id="roadmap" className="bg-[#FAF8F5] border-b border-[#1F4E3D]/10 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
            9-STEP WAVE ROADMAP
          </span>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold text-[#173A2E]">
            Assess to Review. An organic path to lasting progress.
          </h2>
        </div>

        {/* Desktop: Smooth Thick Sage-Green SVG Wave Path + Warm Amber Milestone Nodes */}
        <div className="hidden lg:block mt-14 relative">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 110"
            preserveAspectRatio="none"
            className="w-full h-28 pointer-events-none"
            fill="none"
          >
            {/* Soft Sage Backing Glow */}
            <path
              d="M 55 74 C 110 74, 111 34, 166 34 C 221 34, 222 74, 277 74 C 332 74, 333 34, 388 34 C 443 34, 444 74, 500 74 C 555 74, 556 34, 611 34 C 666 34, 667 74, 722 74 C 777 74, 778 34, 833 34 C 888 34, 889 74, 945 74"
              stroke="#DCE7DF"
              strokeWidth="12"
              strokeLinecap="round"
            />
            {/* Smooth Thick Sage-Green Wave Path */}
            <path
              d="M 55 74 C 110 74, 111 34, 166 34 C 221 34, 222 74, 277 74 C 332 74, 333 34, 388 34 C 443 34, 444 74, 500 74 C 555 74, 556 34, 611 34 C 666 34, 667 74, 722 74 C 777 74, 778 34, 833 34 C 888 34, 889 74, 945 74"
              stroke="#2D6A54"
              strokeOpacity="0.65"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Animated Active Progress Highlight */}
            <motion.path
              d="M 55 74 C 110 74, 111 34, 166 34 C 221 34, 222 74, 277 74 C 332 74, 333 34, 388 34 C 443 34, 444 74, 500 74 C 555 74, 556 34, 611 34 C 666 34, 667 74, 722 74 C 777 74, 778 34, 833 34 C 888 34, 889 74, 945 74"
              stroke="#C88A4A"
              strokeWidth="5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: activeIdx / (ROADMAP_STEPS.length - 1) }}
              transition={{ type: "spring", stiffness: 180, damping: 24 }}
            />
          </svg>

          {/* 9 Interactive Milestone Nodes */}
          <div className="-mt-24 relative z-10 grid grid-cols-9 gap-2">
            {ROADMAP_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx] || CheckCircle2;
              const isActive = idx === activeIdx;
              const isPassed = idx < activeIdx;
              return (
                <motion.button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  style={{ marginTop: `${WAVE_POINTS[idx].mt}px` }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 360, damping: 22 }}
                  className="group flex flex-col items-center text-center cursor-pointer focus:outline-none"
                >
                  <div className="relative">
                    {isActive && (
                      <motion.span
                        layoutId="wave-node-halo"
                        transition={{ type: "spring", stiffness: 320, damping: 26 }}
                        className="absolute -inset-2 rounded-full bg-[#C88A4A]/25"
                      />
                    )}
                    <div
                      className={`relative w-14 h-14 rounded-full flex items-center justify-center border-2 transition-colors duration-300 shadow-sm ${
                        isActive
                          ? "bg-[#C88A4A] text-[#173A2E] border-[#173A2E]"
                          : isPassed
                            ? "bg-[#1F4E3D] text-[#C88A4A] border-[#1F4E3D]"
                            : "bg-white text-[#173A2E] border-[#2D6A54]/35 group-hover:border-[#C88A4A]"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <span
                    className={`mt-2.5 text-[11px] font-extrabold tracking-wider ${
                      isActive ? "text-[#C88A4A]" : "text-[#747B76]"
                    }`}
                  >
                    {item.step}
                  </span>
                  <span
                    className={`font-heading text-xs font-bold ${
                      isActive ? "text-[#173A2E]" : "text-[#252A27]/80"
                    }`}
                  >
                    {item.name}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Compact Stepper */}
        <div className="lg:hidden mt-8 grid grid-cols-3 sm:grid-cols-5 gap-2.5">
          {ROADMAP_STEPS.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <motion.button
                key={item.step}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveIdx(idx)}
                className={`rounded-2xl p-3 text-left border transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#1F4E3D] text-white border-[#C88A4A]"
                    : "bg-white text-[#252A27] border-[#1F4E3D]/12"
                }`}
              >
                <span
                  className={`block text-[10px] font-bold ${
                    isActive ? "text-[#C88A4A]" : "text-[#747B76]"
                  }`}
                >
                  {item.step}
                </span>
                <span className="block font-heading text-xs font-bold mt-0.5">{item.name}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Crisp Floating Callout Card with Spring Transition */}
        <motion.div
          key={current.step}
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 280, damping: 24 }}
          className="mt-10 rounded-3xl bg-white border border-[#1F4E3D]/15 shadow-sm p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <span className="inline-block rounded-full bg-[#EEF3EF] text-[#1F4E3D] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider">
              STEP {current.step}: {current.name.toUpperCase()}
            </span>
            <p className="pt-2 text-base sm:text-lg font-semibold text-[#173A2E] leading-relaxed">
              {current.callout}
            </p>
          </div>
          <span className="text-xs font-bold text-[#C88A4A] shrink-0">
            Click any milestone 01–09
          </span>
        </motion.div>
      </div>
    </section>
  );
}
