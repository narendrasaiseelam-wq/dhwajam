import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { AUDIENCE_TRACKS } from "../data/dhwajamData";

export default function AudienceSwitcher({ onEnquireTrack }) {
  const [activeId, setActiveId] = useState(AUDIENCE_TRACKS[0].id);
  const current = AUDIENCE_TRACKS.find((t) => t.id === activeId) || AUDIENCE_TRACKS[0];

  return (
    <section id="programs" className="bg-[#EEF3EF] border-b border-[#1F4E3D]/10 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
            WHO WE COACH
          </span>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold text-[#173A2E]">
            Pick your track. See how we coach you.
          </h2>
        </div>

        {/* Interactive Audience Switcher Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {AUDIENCE_TRACKS.map((track) => {
            const isActive = track.id === activeId;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => setActiveId(track.id)}
                className={`relative rounded-full px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                  isActive
                    ? "text-white border-[#1F4E3D]"
                    : "bg-white text-[#252A27] border-[#1F4E3D]/12 hover:border-[#1F4E3D]/40"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="audience-tab-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#1F4E3D]"
                  />
                )}
                <span className="relative z-10">{track.tab}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Spotlight Panel */}
        <motion.div
          key={current.id}
          initial={{ opacity: 0.25, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-8 rounded-3xl bg-white border border-[#1F4E3D]/12 overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12"
        >
          <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-[#173A2E] overflow-hidden">
            <img
              src={current.image}
              alt={current.imageAlt}
              loading="lazy"
              className={`w-full h-full object-cover ${current.objectPosition}`}
            />
          </div>

          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#C88A4A]">
                {current.tab}
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#173A2E] leading-snug">
                {current.headline}
              </h3>

              <ul className="space-y-3 pt-2">
                {current.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-sm sm:text-base text-[#252A27]/85">
                    <Check className="w-5 h-5 text-[#1F4E3D] shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#1F4E3D]/10">
              <button
                type="button"
                onClick={() => onEnquireTrack(current.passGoal)}
                className="inline-flex items-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-6 py-3.5 text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Enquire for This Track</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
