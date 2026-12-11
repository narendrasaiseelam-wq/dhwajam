import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import { BRAND, HERO_GOALS } from "../data/dhwajamData";

export default function Hero({ onBookGoal }) {
  const [selectedId, setSelectedId] = useState(HERO_GOALS[0].id);
  const [videoFailed, setVideoFailed] = useState(false);
  const activeGoal = HERO_GOALS.find((g) => g.id === selectedId) || HERO_GOALS[0];

  return (
    <section
      id="top"
      className="relative bg-[#FAF8F5] border-b border-[#1F4E3D]/10 min-h-[620px] lg:min-h-[680px] flex flex-col justify-between overflow-hidden"
    >
      {/* Full-Bleed Ambient Video + Corner Crop (Hides Corner Watermarks) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {!videoFailed ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/images/hero-sanctuary.png"
            onError={() => setVideoFailed(true)}
            className="w-full h-full object-cover object-center scale-[1.09]"
          >
            <source src="/videos/hero-living.mp4" type="video/mp4" />
          </video>
        ) : (
          <img
            src="/images/hero-sanctuary.png"
            alt="Botanical Garden movement sanctuary"
            className="w-full h-full object-cover object-center scale-[1.09]"
          />
        )}

        {/* Warm Ivory Directional Contrast Wash */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F5]/95 via-[#FAF8F5]/85 to-[#FAF8F5]/40 lg:bg-gradient-to-r lg:from-[#FAF8F5]/95 lg:via-[#FAF8F5]/80 lg:to-[#FAF8F5]/15" />
      </div>

      {/* Foreground Content Layer */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-12 pb-8 sm:pt-16 sm:pb-10 w-full flex-1 flex flex-col justify-between gap-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Left Column: Sharp Readable Copy & Interactive Goal Pills */}
          <div className="lg:col-span-6 space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#173A2E] leading-[1.07]"
            >
              Strength for Life. Move Better.{" "}
              <span className="text-[#1F4E3D]">Perform at Your Best.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="text-base sm:text-lg text-[#252A27]/85 leading-relaxed max-w-xl font-medium"
            >
              Personal 1-on-1 coaching inside Botanical Garden, Kondapur, Hyderabad. Focused
              physical conditioning, pain-free mobility, and natural athletic development.
            </motion.p>

            {/* 4 Interactive Goal Selector Pills */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="space-y-3 pt-1"
            >
              <div className="flex flex-wrap gap-2">
                {HERO_GOALS.map((goal) => {
                  const isActive = goal.id === selectedId;
                  return (
                    <motion.button
                      key={goal.id}
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setSelectedId(goal.id)}
                      className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                        isActive
                          ? "text-white border-[#1F4E3D]"
                          : "bg-white/95 text-[#252A27] border-[#1F4E3D]/15 hover:border-[#1F4E3D]/45 shadow-2xs"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-focus-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#1F4E3D]"
                        />
                      )}
                      <span className="relative z-10">{goal.label}</span>
                    </motion.button>
                  );
                })}
              </div>

              <div className="min-h-[3.25rem]">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeGoal.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22 }}
                    className="text-sm sm:text-base text-[#252A27]/85 leading-relaxed max-w-xl"
                  >
                    {activeGoal.takeaway}
                  </motion.p>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.26 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
            >
              <button
                type="button"
                onClick={() => onBookGoal(activeGoal.passGoal)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-7 py-4 text-sm sm:text-base font-semibold transition-all hover:-translate-y-0.5 cursor-pointer shadow-md"
              >
                <span>Book Your 1-on-1 Session</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={BRAND.founderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white/95 hover:bg-[#EEF3EF] text-[#173A2E] border border-[#1F4E3D]/20 px-6 py-4 text-sm sm:text-base font-semibold transition-colors shadow-2xs"
              >
                <span>Meet Coach Raju (lomadaraju.com)</span>
                <ArrowUpRight className="w-4 h-4 text-[#C88A4A]" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Clean Bottom-Right Sanctuary Badges Tucked Along Edge */}
          <div className="lg:col-span-6 flex flex-wrap items-center justify-start lg:justify-end gap-2.5 pt-4 lg:pt-0 lg:self-end">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/92 backdrop-blur-xs border border-[#1F4E3D]/15 px-3.5 py-1.5 text-[11px] sm:text-xs font-bold text-[#173A2E] shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#1F4E3D]" />
              <span>Coach Lomada Raju • NIS S&amp;C</span>
            </span>

            <span className="inline-flex items-center rounded-full bg-white/92 backdrop-blur-xs border border-[#C88A4A]/40 px-3.5 py-1.5 text-[11px] sm:text-xs font-bold text-[#173A2E] shadow-sm">
              1-on-1 Assessment
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1F4E3D]/95 backdrop-blur-xs text-white px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold shadow-sm">
              <MapPin className="w-3.5 h-3.5 text-[#C88A4A]" />
              <span>Botanical Garden, Hyderabad</span>
            </span>
          </div>
        </div>

        {/* Bottom Trust Strip */}
        <div className="pt-5 border-t border-[#1F4E3D]/15 flex flex-wrap items-center justify-center sm:justify-between gap-4 text-xs sm:text-sm font-semibold text-[#173A2E]">
          {[
            "2010+ Established",
            "SAI & NIS Patiala Certified",
            "9-Step Individual Progress",
          ].map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F5]/80 backdrop-blur-xs px-3 py-1"
            >
              <CheckCircle2 className="w-4 h-4 text-[#C88A4A]" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
