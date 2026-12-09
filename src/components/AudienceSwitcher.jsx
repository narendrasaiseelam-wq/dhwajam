import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { ILLUSTRATED_PROGRAMS, PROGRAM_FILTERS } from "../data/dhwajamData";

function ProgramMotifSvg({ motif }) {
  return (
    <div className="w-full h-full min-h-[160px] rounded-2xl bg-[#EEF3EF] border border-[#1F4E3D]/10 flex items-center justify-center p-4">
      <svg viewBox="0 0 180 120" className="w-40 h-28" fill="none" aria-hidden="true">
        {motif === "power" && (
          <>
            <circle cx="90" cy="60" r="42" stroke="#1F4E3D" strokeOpacity="0.2" strokeWidth="2" />
            <path d="M40 82 L 75 56 L 100 68 L 140 32" stroke="#1F4E3D" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="140" cy="32" r="7" fill="#C88A4A" />
          </>
        )}
        {motif === "spine" && (
          <>
            <line x1="90" y1="16" x2="90" y2="104" stroke="#C88A4A" strokeWidth="1.5" strokeDasharray="3 4" />
            {[28, 44, 60, 76, 92].map((y) => (
              <rect key={y} x="68" y={y - 4} width="44" height="8" rx="4" fill="#1F4E3D" fillOpacity="0.82" />
            ))}
          </>
        )}
        {motif === "balance" && (
          <>
            <path d="M35 86 C 65 32, 115 32, 145 86" stroke="#1F4E3D" strokeWidth="4" strokeLinecap="round" />
            <circle cx="90" cy="46" r="10" fill="#C88A4A" />
            <circle cx="48" cy="70" r="6" fill="#1F4E3D" />
            <circle cx="132" cy="70" r="6" fill="#1F4E3D" />
          </>
        )}
        {motif === "breath" && (
          <>
            <circle cx="90" cy="60" r="42" stroke="#1F4E3D" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="4 5" />
            <circle cx="90" cy="60" r="28" stroke="#1F4E3D" strokeOpacity="0.55" strokeWidth="2" />
            <circle cx="90" cy="60" r="12" fill="#C88A4A" />
          </>
        )}
      </svg>
    </div>
  );
}

export default function AudienceSwitcher({ onRequestPass }) {
  const [filter, setFilter] = useState("All Programs");

  const visiblePrograms =
    filter === "All Programs"
      ? ILLUSTRATED_PROGRAMS
      : ILLUSTRATED_PROGRAMS.filter((p) => p.filter === filter);

  return (
    <section id="programs" className="bg-[#EEF3EF] border-b border-[#1F4E3D]/10 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
            INTERACTIVE PROGRAMS
          </span>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold text-[#173A2E]">
            Filter by who you are.
          </h2>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {PROGRAM_FILTERS.map((tab) => {
            const isActive = tab === filter;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`relative rounded-full px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                  isActive
                    ? "text-white border-[#1F4E3D]"
                    : "bg-white text-[#252A27] border-[#1F4E3D]/12 hover:border-[#1F4E3D]/40"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="program-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#1F4E3D]"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>

        {/* Illustrated Program Rows with Smooth Layout Filtering */}
        <motion.div layout className="mt-8 space-y-5">
          <AnimatePresence mode="popLayout">
            {visiblePrograms.map((program) => (
              <motion.article
                key={program.id}
                layout
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ type: "spring", stiffness: 280, damping: 26 }}
                className="rounded-3xl bg-white border border-[#1F4E3D]/12 p-5 sm:p-7 shadow-xs hover:shadow-md transition-shadow grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
              >
                <div className="lg:col-span-3">
                  <ProgramMotifSvg motif={program.motif} />
                </div>

                <div className="lg:col-span-6 space-y-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C88A4A]">
                    {program.tag}
                  </span>
                  <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#173A2E]">
                    {program.title}
                  </h3>
                  <p className="text-sm text-[#747B76]">{program.headline}</p>
                  <ul className="space-y-1.5 pt-1">
                    {program.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-xs sm:text-sm text-[#252A27]/85">
                        <Check className="w-4 h-4 text-[#1F4E3D] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-3 flex lg:justify-end">
                  <button
                    type="button"
                    onClick={() => onRequestPass(program.passGoal)}
                    className="w-full lg:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-5 py-3.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Request Assessment Pass</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
