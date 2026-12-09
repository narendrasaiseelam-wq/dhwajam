import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import { BRAND, HERO_GOALS } from "../data/dhwajamData";

export default function Hero({ onBookGoal }) {
  const [selectedId, setSelectedId] = useState(HERO_GOALS[0].id);
  const activeGoal = HERO_GOALS.find((g) => g.id === selectedId) || HERO_GOALS[0];

  return (
    <section
      id="top"
      className="bg-[#FAF8F5] border-b border-[#1F4E3D]/10 py-10 sm:py-16 lg:py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-6"
          >
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.45rem] font-extrabold text-[#173A2E] leading-[1.08]">
              Strength for Life. Move Better.{" "}
              <span className="text-[#1F4E3D]">Perform at Your Best.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#252A27]/80 leading-relaxed max-w-xl">
              Personal 1-on-1 coaching inside Botanical Garden, Kondapur, Hyderabad. Focused
              physical conditioning, pain-free mobility, and natural athletic development.
            </p>

            {/* 4 Interactive Goal Selector Pills */}
            <div className="space-y-3 pt-1">
              <div className="flex flex-wrap gap-2">
                {HERO_GOALS.map((goal) => {
                  const isActive = goal.id === selectedId;
                  return (
                    <button
                      key={goal.id}
                      type="button"
                      onClick={() => setSelectedId(goal.id)}
                      className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                        isActive
                          ? "text-white border-[#1F4E3D]"
                          : "bg-white text-[#252A27] border-[#1F4E3D]/15 hover:border-[#1F4E3D]/45"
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
                    </button>
                  );
                })}
              </div>

              <motion.p
                key={activeGoal.id}
                initial={{ opacity: 0.3, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="text-sm sm:text-base text-[#252A27]/75 leading-relaxed max-w-xl"
              >
                {activeGoal.takeaway}
              </motion.p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => onBookGoal(activeGoal.passGoal)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-7 py-4 text-sm sm:text-base font-semibold transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Book Your 1-on-1 Session</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={BRAND.founderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white hover:bg-[#EEF3EF] text-[#173A2E] border border-[#1F4E3D]/20 px-6 py-4 text-sm sm:text-base font-semibold transition-colors"
              >
                <span>Meet Coach Raju (lomadaraju.com)</span>
                <ArrowUpRight className="w-4 h-4 text-[#C88A4A]" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Seamless Floating Botanical Illustration + 3 Corner Status Pills */}
          <div className="lg:col-span-6 relative py-4 sm:py-6">
            {/* Floating Illustration on Warm Ivory Canvas */}
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full flex items-center justify-center"
            >
              <img
                src="/images/hero-botanical.png"
                alt="Dhwajam Botanical Garden Strength, Mobility & Sports Yoga illustration"
                className="w-full max-w-[580px] h-auto object-contain mix-blend-multiply select-none"
              />
            </motion.div>

            {/* 3 Crisp Floating Status Pills Layered Over Corners */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="absolute top-2 left-1 sm:top-3 sm:left-3 inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-xs border border-[#1F4E3D]/15 px-3.5 py-1.5 text-[11px] sm:text-xs font-bold text-[#173A2E] shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-[#1F4E3D]" />
              <span>Coach Lomada Raju • NIS S&amp;C</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="absolute top-2 right-1 sm:top-3 sm:right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-xs border border-[#C88A4A]/40 px-3.5 py-1.5 text-[11px] sm:text-xs font-bold text-[#173A2E] shadow-sm"
            >
              <span>1-on-1 Assessment</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="absolute bottom-1 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:bottom-3 sm:right-3 inline-flex items-center gap-1.5 rounded-full bg-[#1F4E3D] text-white px-4 py-1.5 text-[11px] sm:text-xs font-semibold shadow-md whitespace-nowrap"
            >
              <MapPin className="w-3.5 h-3.5 text-[#C88A4A]" />
              <span>Botanical Garden, Hyderabad</span>
            </motion.div>
          </div>
        </div>

        {/* Bottom Trust Strip */}
        <div className="mt-12 pt-6 border-t border-[#1F4E3D]/10 flex flex-wrap items-center justify-center sm:justify-between gap-4 text-xs sm:text-sm font-semibold text-[#173A2E]">
          {[
            "2010+ Established",
            "SAI & NIS Patiala Certified",
            "9-Step Individual Progress",
          ].map((item) => (
            <span key={item} className="inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#C88A4A]" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
