import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const FOCUS_PILLS = [
  {
    id: "mobility",
    label: "Pain-Free Mobility",
    calloutId: "joint-mobility",
  },
  {
    id: "performance",
    label: "Athletic Performance",
    calloutId: "active-muscle",
  },
  {
    id: "injury",
    label: "Injury Prevention",
    calloutId: "skeletal-axis",
  },
  {
    id: "resilience",
    label: "Daily Resilience",
    calloutId: "core-anchor",
  },
];

/* Only 4 unique callout labels, positioned with safe insets inside the photo container */
const CALLOUT_LABELS = [
  {
    id: "skeletal-axis",
    focusId: "injury",
    label: "Skeletal Alignment Axis",
    posClass: "top-6 left-4 md:left-6",
    dotPos: { x: 42.5, y: 22.5 },
    lineStart: { x: 26, y: 12 },
  },
  {
    id: "active-muscle",
    focusId: "performance",
    label: "Active Muscle Engagement",
    posClass: "top-6 right-4 md:right-6",
    dotPos: { x: 56, y: 27 },
    lineStart: { x: 74, y: 12 },
  },
  {
    id: "joint-mobility",
    focusId: "mobility",
    label: "Joint Mobility & Fascial Release",
    posClass: "bottom-6 left-4 md:left-6",
    dotPos: { x: 39, y: 59 },
    lineStart: { x: 24, y: 86 },
  },
  {
    id: "core-anchor",
    focusId: "resilience",
    label: "Balanced Core Anchor",
    posClass: "bottom-6 right-4 md:right-6",
    dotPos: { x: 49, y: 47 },
    lineStart: { x: 76, y: 86 },
  },
];

export default function Hero({ onBookSession }) {
  const [activeFocusId, setActiveFocusId] = useState("mobility");
  const [hoveredFocusId, setHoveredFocusId] = useState(null);

  const highlightedId = hoveredFocusId || activeFocusId;
  const activeCalloutId =
    FOCUS_PILLS.find((f) => f.id === highlightedId)?.calloutId || "joint-mobility";

  const scrollToPhilosophy = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      className="grid grid-cols-1 lg:grid-cols-2 min-h-[calc(100vh-4.5rem)] lg:max-h-[840px] w-full bg-[#F7F4EF] border-b border-[#D8D1C7] overflow-hidden"
    >
      {/* Left Column: Compact Editorial Copy so Entire Hero + Heritage Strip Fit Above the Fold */}
      <div className="flex flex-col justify-between bg-[#F7F4EF] min-w-0">
        <div className="flex-1 flex flex-col justify-center px-6 md:px-10 lg:px-12 xl:px-16 py-8 lg:py-10">
          <div className="max-w-[580px] space-y-4 sm:space-y-5">
            {/* Eyebrow Pill */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#D8D1C7] bg-[#F1ECE4]/80 px-3 py-1 text-[10px] sm:text-[10.5px] font-semibold tracking-[0.11em] uppercase text-[#595550]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#595550] shrink-0" />
              <span>Athletic Conditioning &bull; Botanical Garden, Hyderabad</span>
            </motion.div>

            {/* Tightened Condensed Uppercase Headline (2 balanced lines on desktop) */}
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="font-display text-4xl sm:text-5xl xl:text-[3.5rem] font-bold uppercase leading-[1.03] tracking-[-0.01em] text-[#1A1918]"
            >
              <span className="block">Strength &amp; Conditioning</span>
              <span className="block">Built For The Human Body.</span>
            </motion.h1>

            {/* 4 Compact Focus Pills — Single Row on Desktop */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="flex flex-wrap lg:flex-nowrap gap-1.5"
              role="group"
              aria-label="Training focus selector"
            >
              {FOCUS_PILLS.map((pill) => {
                const isSelected = activeFocusId === pill.id;
                return (
                  <motion.button
                    key={pill.id}
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setActiveFocusId(pill.id)}
                    onMouseEnter={() => setHoveredFocusId(pill.id)}
                    onMouseLeave={() => setHoveredFocusId(null)}
                    aria-pressed={isSelected}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isSelected
                        ? "bg-[#8E2430] text-white border-[#8E2430]"
                        : "bg-transparent text-[#595550] border-[#D8D1C7] hover:border-[#8E2430]/50 hover:text-[#1A1918] hover:bg-[#F1ECE4]"
                    }`}
                  >
                    {isSelected && (
                      <span className="w-1.5 h-1.5 rounded-full bg-white/90 shrink-0" />
                    )}
                    <span>{pill.label}</span>
                  </motion.button>
                );
              })}
            </motion.div>

            {/* Concise Editorial Intro Copy */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.14 }}
              className="text-[14.5px] sm:text-[15.5px] text-[#595550] leading-[1.6] max-w-[520px]"
            >
              Dhwajam is an open-air strength and conditioning centre built for real human
              movement. Whether you are a competitive athlete chasing speed and power, or an
              everyday person looking to move without back and knee pain, we train your body as one
              connected system&mdash;combining posture, mobility, functional strength, and
              breathwork inside Hyderabad&rsquo;s Botanical Garden.
            </motion.p>

            {/* Two Clean Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.18 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1"
            >
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onBookSession()}
                className="inline-flex items-center justify-center gap-2 bg-[#8E2430] hover:bg-[#701B25] text-white px-5 py-3 rounded-md text-[13.5px] sm:text-[14px] font-semibold transition-colors cursor-pointer"
              >
                <span>Book a Session</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={scrollToPhilosophy}
                className="inline-flex items-center justify-center gap-2 bg-transparent border border-[#D8D1C7] text-[#1A1918] px-5 py-3 rounded-md text-[13.5px] sm:text-[14px] font-medium hover:bg-[#F1ECE4] transition-colors cursor-pointer"
              >
                <span>Explore Our Training Philosophy</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Bottom Hairline Heritage Strip */}
        <div className="border-t border-[#D8D1C7] px-6 md:px-10 lg:px-12 xl:px-16 py-3.5 bg-[#F7F4EF]">
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[10px] sm:text-[10.5px] font-semibold tracking-[0.11em] uppercase text-[#595550]">
            <span>Founded 2024 &bull; Botanical Garden</span>
            <span className="hidden sm:inline text-[#D8D1C7]">|</span>
            <span>SAI &amp; NIS Patiala Certified</span>
            <span className="hidden sm:inline text-[#D8D1C7]">|</span>
            <span>Individualized Plans &bull; Coach-Supervised</span>
          </div>
        </div>
      </div>

      {/* Right Column: Clean Text-Free Pavilion Photo + 4 Safe-Inset Unique Callout Labels */}
      <div className="relative w-full h-[380px] sm:h-[460px] lg:h-full overflow-hidden lg:border-l border-t lg:border-t-0 border-[#D8D1C7] bg-[#1A1918]">
        <img
          src="/images/hero-pavilion.jpg"
          alt="Coach guiding single-leg balance and overhead mobility inside Botanical Garden wooden pavilion, Hyderabad"
          className="w-full h-full object-cover object-center"
        />

        {/* Subtle Edge Contrast Vignettes for Crisp Legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/30 pointer-events-none" />

        {/* Subtle White SVG Hairline Connector Lines & Target Dots */}
        <svg
          className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none z-10"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {CALLOUT_LABELS.map((callout) => {
            const isHighlighted = activeCalloutId === callout.id;
            return (
              <g key={callout.id}>
                <line
                  x1={callout.lineStart.x}
                  y1={callout.lineStart.y}
                  x2={callout.dotPos.x}
                  y2={callout.dotPos.y}
                  stroke={isHighlighted ? "#FFFFFF" : "rgba(255,255,255,0.5)"}
                  strokeWidth={isHighlighted ? "0.35" : "0.2"}
                />
                <circle
                  cx={callout.dotPos.x}
                  cy={callout.dotPos.y}
                  r={isHighlighted ? "1.1" : "0.65"}
                  fill={isHighlighted ? "#8E2430" : "#FFFFFF"}
                  stroke="#FFFFFF"
                  strokeWidth="0.3"
                />
              </g>
            );
          })}
        </svg>

        {/* Exactly 4 Unique Interactive Glass Callout Labels (Safe Insets — Never Clipped) */}
        {CALLOUT_LABELS.map((callout) => {
          const isHighlighted = activeCalloutId === callout.id;
          return (
            <motion.button
              key={callout.id}
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveFocusId(callout.focusId)}
              onMouseEnter={() => setHoveredFocusId(callout.focusId)}
              onMouseLeave={() => setHoveredFocusId(null)}
              className={`absolute ${callout.posClass} z-20 inline-flex items-center gap-1.5 backdrop-blur-md text-white text-[10.5px] sm:text-xs font-medium px-2.5 sm:px-3 py-1.5 rounded-md border transition-all duration-200 cursor-pointer max-w-[46%] sm:max-w-none ${
                isHighlighted
                  ? "bg-[#8E2430]/90 border-white/70 shadow-md"
                  : "bg-black/50 border-white/25 hover:bg-black/65 hover:border-white/50"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                  isHighlighted ? "bg-white" : "bg-white/70"
                }`}
              />
              <span className="truncate">{callout.label}</span>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
