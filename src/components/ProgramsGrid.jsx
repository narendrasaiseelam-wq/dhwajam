import { motion } from "framer-motion";
import {
  ArrowRight,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Trophy,
  Wind,
} from "lucide-react";
import { STUDIO_TRACKS } from "../data/studioData";

const ICONS = {
  stethoscope: Stethoscope,
  shield: ShieldCheck,
  heart: HeartPulse,
  sparkles: Sparkles,
  wind: Wind,
  trophy: Trophy,
};

export default function ProgramsGrid({ onBookTrack }) {
  return (
    <section
      id="who-we-help"
      className="py-20 sm:py-24 bg-[#121417] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#F59E0B]">
            WHO WE HELP • 6 INCLUSIVE TRACKS
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
            Built for Every Body. Calibrated to Your Life.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/70 leading-relaxed">
            Every member receives a custom track assigned after their offline Botanical Garden
            checkup—with daily drills and 2-week digital check-ins built in.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {STUDIO_TRACKS.map((track, idx) => {
            const Icon = ICONS[track.icon] || Wind;
            const isTeal = track.accent === "teal";
            return (
              <motion.article
                key={track.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`group rounded-2xl bg-[#1A1D23] border border-white/10 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 ${
                  isTeal
                    ? "hover:border-[#10B981]/75 hover:shadow-[0_20px_48px_-14px_rgba(16,185,129,0.22)]"
                    : "hover:border-[#F59E0B]/75 hover:shadow-[0_20px_48px_-14px_rgba(245,158,11,0.22)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-all duration-300 ${
                        isTeal
                          ? "bg-[#10B981]/12 border-[#10B981]/30 text-[#10B981] group-hover:bg-[#10B981] group-hover:text-[#121417]"
                          : "bg-[#F59E0B]/12 border-[#F59E0B]/30 text-[#F59E0B] group-hover:bg-[#F59E0B] group-hover:text-[#121417]"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold tracking-[0.16em] uppercase text-white/55 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
                      {track.badge}
                    </span>
                  </div>

                  <p
                    className={`mt-4 text-[11px] font-bold uppercase tracking-wider ${
                      isTeal ? "text-[#10B981]" : "text-[#F59E0B]"
                    }`}
                  >
                    {track.audience}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-white leading-snug">
                    {track.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-white/70 leading-relaxed">
                    {track.description}
                  </p>

                  {/* Sliding focus tags on hover */}
                  <div className="mt-5 flex flex-wrap gap-1.5 transition-transform duration-300 group-hover:translate-x-1">
                    {track.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#121417] border border-white/10 px-3 py-1 text-[11px] font-medium text-white/80 group-hover:border-white/25 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => onBookTrack({ track: track.title })}
                    className={`w-full inline-flex items-center justify-between rounded-full px-5 py-3 text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                      isTeal
                        ? "bg-[#121417] border-white/10 text-white group-hover:bg-[#10B981] group-hover:text-[#121417] group-hover:border-[#10B981]"
                        : "bg-[#121417] border-white/10 text-white group-hover:bg-[#F59E0B] group-hover:text-[#121417] group-hover:border-[#F59E0B]"
                    }`}
                  >
                    <span>Book Offline Checkup</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
