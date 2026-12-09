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

// Alternating y-offsets for the organic undulating wave path
const WAVE_OFFSETS = [22, 6, 20, 4, 24, 6, 20, 4, 22];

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

        {/* Desktop: Organic Undulating SVG Wave Timeline */}
        <div className="hidden lg:block mt-12 relative">
          {/* Undulating Connecting Wave SVG */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 110"
            preserveAspectRatio="none"
            className="w-full h-24 pointer-events-none"
            fill="none"
          >
            <path
              d="M 45 72 C 110 28, 130 28, 170 42 C 215 58, 240 82, 290 66 C 340 50, 360 24, 415 38 C 470 52, 490 84, 545 68 C 600 52, 620 26, 675 40 C 730 54, 750 82, 805 64 C 860 46, 895 28, 955 58"
              stroke="#1F4E3D"
              strokeOpacity="0.22"
              strokeWidth="3"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />
          </svg>

          {/* 9 Interactive Wave Nodes */}
          <div className="-mt-20 relative z-10 grid grid-cols-9 gap-2">
            {ROADMAP_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx] || CheckCircle2;
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  style={{ marginTop: `${WAVE_OFFSETS[idx]}px` }}
                  className="group flex flex-col items-center text-center cursor-pointer focus:outline-none"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center border transition-all duration-300 ${
                      isActive
                        ? "bg-[#1F4E3D] text-white border-[#1F4E3D] scale-110 shadow-md ring-4 ring-[#C88A4A]/30"
                        : "bg-white text-[#173A2E] border-[#1F4E3D]/15 group-hover:border-[#1F4E3D] group-hover:-translate-y-1"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`mt-2.5 text-[11px] font-bold tracking-wider ${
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
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Compact Stepper */}
        <div className="lg:hidden mt-8 grid grid-cols-3 sm:grid-cols-5 gap-2">
          {ROADMAP_STEPS.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`rounded-2xl p-3 text-left border transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#1F4E3D] text-white border-[#1F4E3D]"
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
              </button>
            );
          })}
        </div>

        {/* Crisp Floating Callout Card */}
        <motion.div
          key={current.step}
          initial={{ opacity: 0.25, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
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
            Click any step 01–09
          </span>
        </motion.div>
      </div>
    </section>
  );
}
