import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { BRAND, HERO_GOALS } from "../data/dhwajamData";

export default function Hero({ onBookGoal }) {
  const [selectedId, setSelectedId] = useState(HERO_GOALS[0].id);
  const activeGoal = HERO_GOALS.find((g) => g.id === selectedId) || HERO_GOALS[0];

  return (
    <section
      id="top"
      className="bg-[#FAF8F5] border-b border-[#1F4E3D]/10 min-h-[calc(100vh-5rem)] flex items-center"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EEF3EF] border border-[#1F4E3D]/15 px-4 py-1.5 text-xs font-semibold text-[#1F4E3D]">
              <MapPin className="w-3.5 h-3.5 text-[#C88A4A] shrink-0" />
              <span>{BRAND.address}</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#173A2E] leading-[1.08]">
              Personal 1-on-1 Coaching for{" "}
              <span className="text-[#1F4E3D]">Strength, Mobility &amp; Longevity.</span>
            </h1>

            {/* Interactive Goal Selector Pills */}
            <div className="space-y-3 pt-1">
              <span className="block text-xs font-bold uppercase tracking-[0.16em] text-[#C88A4A]">
                Select Your Focus
              </span>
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
                className="text-base text-[#252A27]/80 leading-relaxed max-w-xl"
              >
                {activeGoal.takeaway}
              </motion.p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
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

          {/* Right Column: Clean Authentic Training Photo (Zero Overlapping Floating Cards) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="rounded-3xl overflow-hidden bg-[#173A2E] border border-[#1F4E3D]/15 shadow-lg">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  key={activeGoal.image}
                  src={activeGoal.image}
                  alt={activeGoal.imageAlt}
                  className="w-full h-full object-cover object-top transition-opacity duration-300"
                />
              </div>
              <div className="bg-white px-6 py-4 flex items-center justify-between gap-4 border-t border-[#1F4E3D]/10">
                <span className="text-xs sm:text-sm font-semibold text-[#173A2E]">
                  {activeGoal.label} • Led by Coach Lomada Raju
                </span>
                <span className="text-xs font-bold text-[#C88A4A] shrink-0">
                  In-Person &amp; Online
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
