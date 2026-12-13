import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Compass,
  Dumbbell,
  Gift,
  HeartHandshake,
  Pause,
  Play,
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

// Y positions along a smooth undulating wave inside a 1000x110 viewBox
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
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % ROADMAP_STEPS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const handleManualStep = (idx) => {
    setIsPlaying(false);
    setActiveIdx(idx);
  };

  const current = ROADMAP_STEPS[activeIdx];

  return (
    <section
      id="roadmap"
      className="bg-[#FAF8F5] border-b border-[#1F4E3D]/10 py-16 sm:py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div className="max-w-2xl">
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
              OUR 9-STEP PROCESS
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold text-[#173A2E]">
              How we build your fitness, step by step.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#252A27]/80 leading-relaxed">
              Tap any step below to see how Coach Raju takes you from your first check-up to lasting
              strength and healthy habits.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className={`inline-flex items-center justify-center gap-2 self-start sm:self-end rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
              isPlaying
                ? "bg-[#C88A4A] text-[#173A2E] border-[#C88A4A] shadow-sm"
                : "bg-white text-[#1F4E3D] border-[#1F4E3D]/25 hover:border-[#1F4E3D]"
            }`}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? "Pause Guided Tour" : "Play Guided Tour"}</span>
          </button>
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
                  onClick={() => handleManualStep(idx)}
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
                onClick={() => handleManualStep(idx)}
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

        {/* Upgraded Rich Detail Panel */}
        <motion.div
          key={current.step}
          initial={{ opacity: 0, y: 12, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 280, damping: 24 }}
          className="mt-10 rounded-3xl bg-white border border-[#1F4E3D]/15 shadow-sm p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
        >
          {/* Left: Milestone Title, Cadence & What Happens */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-block rounded-full bg-[#1F4E3D] text-white px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider">
                STEP {current.step}: {current.name.toUpperCase()}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F5] border border-[#1F4E3D]/15 px-3 py-1 text-xs font-bold text-[#747B76]">
                <Clock className="w-3.5 h-3.5 text-[#C88A4A]" />
                <span>{current.cadence}</span>
              </span>
            </div>

            <div>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#747B76]">
                What Happens in This Step
              </span>
              <p className="mt-1 text-base sm:text-lg font-semibold text-[#173A2E] leading-relaxed">
                {current.callout}
              </p>
            </div>
          </div>

          {/* Right: What You Receive Deliverable Card */}
          <div className="lg:col-span-5 rounded-2xl bg-[#EEF3EF] border border-[#1F4E3D]/15 p-5 space-y-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#1F4E3D]">
              <Gift className="w-4 h-4 text-[#C88A4A]" />
              <span>What You Receive</span>
            </span>
            <p className="font-heading text-base sm:text-lg font-extrabold text-[#173A2E]">
              {current.deliverable}
            </p>
            <p className="text-xs text-[#52635C]">
              {isPlaying
                ? "Guided tour playing — click any milestone 01–09 to inspect manually."
                : "Click any milestone 01–09 or tap Play Guided Tour above."}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
