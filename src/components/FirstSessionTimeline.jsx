import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, CheckCircle2 } from "lucide-react";

const TIME_SEGMENTS = [
  {
    id: "talk",
    range: "0–15 min",
    title: "Friendly Talk & Goal Check",
    spanClass: "lg:col-span-3",
    description:
      "Sit under the trees, talk about your daily routine, stiffness, or sport goals—no rush and zero pressure.",
    takeaway: "Coach Raju understands your lifestyle, injury history, and schedule.",
  },
  {
    id: "screen",
    range: "15–35 min",
    title: "Easy Movement & Posture Screen",
    spanClass: "lg:col-span-4",
    description:
      "Simple standing, bending, and shoulder checks with zero heavy weights so we see how your joints actually feel.",
    takeaway: "Pinpoints hidden tightness in your back, neck, hips, or knees.",
  },
  {
    id: "practice",
    range: "35–50 min",
    title: "Guided Breathing & Light Practice",
    spanClass: "lg:col-span-3",
    description:
      "Feel how gentle mobility and breathwork ease tight joints right away in the fresh morning air.",
    takeaway: "Hands-on feel of Dhwajam's calm, pain-free coaching pace.",
  },
  {
    id: "next",
    range: "50–60 min",
    title: "Clear Next Steps",
    spanClass: "lg:col-span-2",
    description:
      "Leave with a practical plan built around your schedule and body—including training days and simple home habits.",
    takeaway: "A clear roadmap you can follow comfortably from day one.",
  },
];

export default function FirstSessionTimeline() {
  const [activeId, setActiveId] = useState(TIME_SEGMENTS[0].id);
  const active = TIME_SEGMENTS.find((s) => s.id === activeId) || TIME_SEGMENTS[0];

  return (
    <section
      id="first-60-minutes"
      className="bg-[#FAF8F5] border-b border-[#1F4E3D]/12 py-14 sm:py-20 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#173A2E]">
              Your first 60 minutes, minute by minute.
            </h2>
            <p className="mt-2 text-base text-[#252A27]/75 leading-relaxed">
              Tap any time block below to see exactly what happens when you visit Botanical Garden.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 self-start sm:self-end rounded-full bg-[#EEF3EF] border border-[#1F4E3D]/12 px-3.5 py-1.5 text-xs font-semibold text-[#1F4E3D]">
            <Clock className="w-3.5 h-3.5 text-[#C88A4A]" />
            <span>60-Min 1-on-1 Session</span>
          </span>
        </div>

        {/* Interactive 4-Segment Proportional Progress Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-2.5">
          {TIME_SEGMENTS.map((seg) => {
            const isActive = seg.id === activeId;
            return (
              <motion.button
                key={seg.id}
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveId(seg.id)}
                className={`${seg.spanClass} relative text-left rounded-2xl p-4 border transition-colors cursor-pointer overflow-hidden ${
                  isActive
                    ? "bg-[#1F4E3D] text-white border-[#1F4E3D]"
                    : "bg-white text-[#173A2E] border-[#1F4E3D]/12 hover:border-[#1F4E3D]/40"
                }`}
              >
                {/* Bottom Amber Active Bar */}
                {isActive && (
                  <motion.span
                    layoutId="first60ActiveSlice"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute bottom-0 inset-x-0 h-1 bg-[#C88A4A]"
                  />
                )}
                <span
                  className={`block text-[11px] font-bold ${
                    isActive ? "text-[#C88A4A]" : "text-[#747B76]"
                  }`}
                >
                  {seg.range}
                </span>
                <span className="mt-1 block font-heading text-xs sm:text-sm font-bold leading-snug">
                  {seg.title}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Concise Active Segment Detail Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="rounded-2xl bg-white border border-[#1F4E3D]/12 p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
          >
            <div className="lg:col-span-7 space-y-2">
              <span className="inline-block rounded-full bg-[#EEF3EF] text-[#1F4E3D] px-3 py-1 text-xs font-semibold">
                {active.range} • {active.title}
              </span>
              <p className="text-base sm:text-lg font-medium text-[#173A2E] leading-relaxed">
                {active.description}
              </p>
            </div>

            <div className="lg:col-span-5 rounded-xl bg-[#FAF8F5] border border-[#1F4E3D]/12 p-4 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#C88A4A] shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-[#52635C] leading-relaxed">
                {active.takeaway}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
