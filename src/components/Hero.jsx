import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";

const FOCUS_PILLS = [
  { id: "mobility", label: "Pain-Free Mobility" },
  { id: "performance", label: "Athletic Performance" },
  { id: "injury", label: "Injury Prevention" },
  { id: "resilience", label: "Daily Resilience" },
];

const PROOF_STATS = [
  { value: "14+ yrs", label: "Coaching" },
  { value: "SAI & NIS", label: "Patiala Certified" },
  { value: "Founded 2024", label: "Botanical Garden" },
];

export default function Hero({ onBookSession }) {
  const [activeFocusId, setActiveFocusId] = useState("mobility");

  return (
    <section
      id="top"
      className="relative w-full min-h-[calc(100vh-4.5rem)] lg:min-h-[640px] lg:max-h-[820px] flex flex-col justify-end lg:justify-center overflow-hidden bg-[#141312] text-[#F7F4EF] border-b border-[#D8D1C7]"
    >
      {/* Full-Bleed Looping Video Background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <video
          src="/media/sanctuary-motion.mp4"
          poster="/images/hero-pavilion.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover object-center scale-[1.12] origin-top-left"
        />

        {/* High-Contrast Dark Scrim Gradient for Crisp Legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#141312]/92 via-[#141312]/65 to-[#141312]/35 lg:bg-gradient-to-r lg:from-[#141312]/90 lg:via-[#141312]/62 lg:to-[#141312]/25"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-10 py-10 sm:py-14 lg:py-16">
        <div className="max-w-[620px] space-y-4 sm:space-y-5">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#141312]/55 backdrop-blur-md px-3.5 py-1.5 text-[10.5px] sm:text-[11px] font-semibold tracking-[0.12em] uppercase text-[#F7F4EF]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#8E2430] shrink-0" />
            <span>Botanical Garden &bull; Hyderabad</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="font-display text-[2.5rem] sm:text-5xl lg:text-[4.1rem] xl:text-[4.5rem] font-bold uppercase leading-[0.98] tracking-[-0.01em] text-[#F7F4EF]"
          >
            <span className="block">Strength &amp; Conditioning</span>
            <span className="block">Built For The Human Body.</span>
          </motion.h1>

          {/* Focus Pills */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Training focus selector"
          >
            {FOCUS_PILLS.map((pill) => {
              const isSelected = activeFocusId === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setActiveFocusId(pill.id)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium border backdrop-blur-md transition-colors cursor-pointer whitespace-nowrap min-h-[34px] active:scale-[0.98] ${
                    isSelected
                      ? "bg-[#8E2430] text-white border-[#8E2430]"
                      : "bg-white/10 text-[#F7F4EF] border-white/25 hover:bg-white/20"
                  }`}
                >
                  {isSelected && (
                    <span className="w-1.5 h-1.5 rounded-full bg-white/90 shrink-0" />
                  )}
                  <span>{pill.label}</span>
                </button>
              );
            })}
          </motion.div>

          {/* Crisp 2-Line Intro */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.14 }}
            className="text-[14.5px] sm:text-base text-[#F7F4EF]/85 leading-[1.6] max-w-[520px]"
          >
            Open-air strength, mobility, and sports yoga trained as one connected system&mdash;for
            faster athletes and pain-free everyday movement.
          </motion.p>

          {/* Side-by-Side CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.18 }}
            className="grid grid-cols-2 sm:flex sm:flex-row items-stretch sm:items-center gap-2.5 pt-1"
          >
            <a
              href="tel:+919666692021"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-[#F7F4EF] px-4 sm:px-5 py-3 rounded-md text-sm font-semibold active:scale-[0.98] transition-all whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#F6E9EB] shrink-0" />
              <span>Call</span>
            </a>

            <button
              type="button"
              onClick={() => onBookSession()}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#8E2430] hover:bg-[#701B25] active:scale-[0.98] text-white px-4 sm:px-6 py-3 rounded-md text-sm font-semibold transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Book a Session</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </motion.div>

          {/* 3-Item Proof Strip */}
          <div className="pt-5 border-t border-white/20 grid grid-cols-3 gap-4 sm:gap-6 max-w-[500px]">
            {PROOF_STATS.map((stat) => (
              <div key={stat.value} className="min-w-0">
                <span className="block font-display text-xl sm:text-2xl font-bold uppercase text-[#F7F4EF] leading-none">
                  {stat.value}
                </span>
                <span className="mt-1 block text-[10.5px] sm:text-[11px] font-medium text-[#F7F4EF]/75 leading-tight">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
