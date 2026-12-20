import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const FOCUS_PILLS = [
  {
    id: "mobility",
    label: "Pain-Free Mobility",
    calloutHint: "Joint Mobility & Fascial Release",
    hotspot: { left: "48.5%", top: "50%" },
    badgeBox: { left: "10%", top: "52%", width: "17%", height: "11%" },
  },
  {
    id: "performance",
    label: "Athletic Performance",
    calloutHint: "Active Muscle Engagement",
    hotspot: { left: "63%", top: "51.5%" },
    badgeBox: { left: "71%", top: "40.5%", width: "17%", height: "11.5%" },
  },
  {
    id: "injury",
    label: "Injury Prevention",
    calloutHint: "Skeletal Alignment Axis",
    hotspot: { left: "58.2%", top: "38.5%" },
    badgeBox: { left: "67%", top: "20.5%", width: "17%", height: "11.5%" },
  },
  {
    id: "resilience",
    label: "Daily Resilience",
    calloutHint: "Balanced Core Anchor",
    hotspot: { left: "55.8%", top: "54%" },
    badgeBox: { left: "70%", top: "59.5%", width: "15.5%", height: "11%" },
  },
];

export default function Hero({ onBookSession }) {
  const [activeFocusId, setActiveFocusId] = useState("mobility");
  const [hoveredFocusId, setHoveredFocusId] = useState(null);

  const highlightedId = hoveredFocusId || activeFocusId;
  const activeFocus = FOCUS_PILLS.find((f) => f.id === highlightedId) || FOCUS_PILLS[0];

  const scrollToPhilosophy = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      className="grid grid-cols-1 lg:grid-cols-2 min-h-[calc(100vh-4.5rem)] w-full bg-[#F7F4EF] border-b border-[#D8D1C7] overflow-hidden"
    >
      {/* Left Column: Solid Warm Bone Editorial Athletic Copy */}
      <div className="flex flex-col justify-between bg-[#F7F4EF] min-w-0">
        <div className="flex-1 flex flex-col justify-center px-6 md:px-12 lg:px-16 py-10 sm:py-12 lg:py-14">
          <div className="max-w-[590px] space-y-6">
            {/* Small Bordered Eyebrow Pill */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#D8D1C7] bg-[#F1ECE4]/80 px-3.5 py-1.5 text-[10.5px] sm:text-[11px] font-semibold tracking-[0.12em] uppercase text-[#595550]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#595550] shrink-0" />
              <span>Athletic Conditioning &bull; Botanical Garden, Hyderabad</span>
            </motion.div>

            {/* Bold Condensed Uppercase H1 */}
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="font-display text-[44px] sm:text-[58px] lg:text-[66px] xl:text-[74px] font-bold uppercase leading-[0.95] tracking-[-0.01em] text-[#1A1918]"
            >
              <span className="block">Strength &amp; Conditioning</span>
              <span className="block">Built For The Human Body.</span>
            </motion.h1>

            {/* 4 Interactive Focus Pills */}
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
                  <motion.button
                    key={pill.id}
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setActiveFocusId(pill.id)}
                    onMouseEnter={() => setHoveredFocusId(pill.id)}
                    onMouseLeave={() => setHoveredFocusId(null)}
                    aria-pressed={isSelected}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[12.5px] sm:text-[13px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${isSelected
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
              className="text-[15px] sm:text-[16px] text-[#595550] leading-[1.65] max-w-[530px]"
            >
              Founded by SAI &amp; NIS Patiala certified coach Lomada Raju. Personal 1-on-1 physical
              conditioning and sports yoga designed to restore alignment, build functional muscle,
              and unlock effortless pain-free movement.
            </motion.p>

            {/* Two Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.18 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1"
            >
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onBookSession()}
                className="inline-flex items-center justify-center gap-2 bg-[#8E2430] hover:bg-[#701B25] text-white px-6 py-3.5 rounded-md text-[14px] font-semibold transition-colors cursor-pointer"
              >
                <span>Book 1-on-1 Session</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={scrollToPhilosophy}
                className="inline-flex items-center justify-center gap-2 bg-transparent border border-[#D8D1C7] text-[#1A1918] px-6 py-3.5 rounded-md text-[14px] font-medium hover:bg-[#F1ECE4] transition-colors cursor-pointer"
              >
                <span>Explore Our Training Philosophy</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Full-Width Hairline Heritage Strip along the Bottom */}
        <div className="border-t border-[#D8D1C7] px-6 md:px-12 lg:px-16 py-4 bg-[#F7F4EF]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10.5px] sm:text-[11px] font-semibold tracking-[0.11em] uppercase text-[#595550]">
            <span>Founded 2024 &bull; Botanical Garden</span>
            <span className="hidden sm:inline text-[#D8D1C7]">|</span>
            <span>SAI &amp; NIS Patiala Certified</span>
            <span className="hidden sm:inline text-[#D8D1C7]">|</span>
            <span>100% Personal 1-on-1</span>
          </div>
        </div>
      </div>

      {/* Right Column: Full-Bleed Side-Angle Lunge Alignment Visual (Native Labels Baked In) */}
      <div className="relative w-full h-[380px] sm:h-[500px] lg:h-full lg:min-h-[calc(100vh-4.5rem)] overflow-hidden lg:border-l border-t lg:border-t-0 border-[#D8D1C7] bg-[#1A1918]">
        <img
          src="/media/hero-lunge-alignment.png"
          alt="Side-angle lunge coaching showing skeletal alignment axis, active muscle engagement, joint mobility, and balanced core anchor inside Botanical Garden wooden pavilion"
          className="w-full h-full object-cover object-center"
        />

        {/* Interactive Synced Pulse Markers (Zero Duplicate Text Labels) */}
        {FOCUS_PILLS.map((pill) => {
          const isHighlighted = highlightedId === pill.id;
          return (
            <button
              key={pill.id}
              type="button"
              onClick={() => setActiveFocusId(pill.id)}
              onMouseEnter={() => setHoveredFocusId(pill.id)}
              onMouseLeave={() => setHoveredFocusId(null)}
              aria-label={`Highlight ${pill.calloutHint}`}
              style={{ left: pill.hotspot.left, top: pill.hotspot.top }}
              className="hidden sm:flex absolute -translate-x-1/2 -translate-y-1/2 z-20 items-center justify-center w-9 h-9 rounded-full cursor-pointer"
            >
              {isHighlighted && (
                <motion.span
                  layoutId="hero-hotspot-ring"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: [1, 1.35, 1], opacity: [0.95, 0.35, 0.95] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-full border-2 border-[#8E2430] bg-[#8E2430]/20"
                />
              )}
              <span
                className={`relative w-2.5 h-2.5 rounded-full border border-white transition-transform duration-200 ${
                  isHighlighted ? "bg-[#8E2430] scale-125" : "bg-white/60 hover:bg-white"
                }`}
              />
            </button>
          );
        })}

        {/* Subtle Synced Highlight Border Over the Active Baked Callout Box */}
        <motion.div
          key={activeFocus.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          aria-hidden="true"
          style={{
            left: activeFocus.badgeBox.left,
            top: activeFocus.badgeBox.top,
            width: activeFocus.badgeBox.width,
            height: activeFocus.badgeBox.height,
          }}
          className="hidden lg:block absolute z-10 rounded-lg border-2 border-[#8E2430]/85 bg-[#8E2430]/10 pointer-events-none"
        />

        {/* Compact Active Focus Caption (Mobile & Desktop Bottom-Left) */}
        <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-20 inline-flex items-center gap-2 rounded-md bg-[#1A1918]/75 backdrop-blur-md border border-white/20 px-3 py-1.5 text-[11px] font-medium text-[#F7F4EF] pointer-events-none">
          <span className="w-1.5 h-1.5 rounded-full bg-[#8E2430] shrink-0" />
          <span>{activeFocus.calloutHint}</span>
        </div>
      </div>
    </section>
  );
}
