import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  HeartPulse,
  Leaf,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react";
import { SIX_INCLUSIVE_TRACKS } from "../data/sanctuaryData";

const TRACK_ICONS = {
  spine: Activity,
  shield: ShieldCheck,
  leaf: Leaf,
  sparkles: Sparkles,
  heart: HeartPulse,
  trophy: Trophy,
};

export default function ProgramsGrid({ onBookTrack }) {
  return (
    <section
      id="who-we-help"
      className="py-20 sm:py-28 bg-[#F4F7F5] border-b border-[#0D3B2E]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl"
        >
          <span className="font-telemetry text-[11px] font-bold tracking-[0.2em] uppercase text-[#1B6B50]">
            WHO WE HELP • 6 INCLUSIVE SANCTUARY TRACKS
          </span>
          <h2 className="mt-2 font-editorial text-4xl sm:text-5xl font-semibold text-[#0D3B2E] leading-[1.08]">
            Tailored for Real Lives, Demanding Careers &amp; Every Age.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#0D3B2E]/75 leading-relaxed">
            Whether you spend 12 hours in an operating theatre, lead public administration, care
            for a growing family, or train for national podiums—choose the track crafted for your
            body.
          </p>
        </motion.div>

        {/* 3x2 Interactive Grid With Silky Hover Lift, Golden Border Glow & Tag Reveal */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SIX_INCLUSIVE_TRACKS.map((track, idx) => {
            const Icon = TRACK_ICONS[track.iconKey] || Leaf;
            return (
              <motion.article
                key={track.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group relative rounded-3xl bg-white border border-[#0D3B2E]/12 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-2 hover:border-[#C59B27] hover:shadow-[0_22px_50px_-14px_rgba(197,155,39,0.28)]"
              >
                {/* Subtle Top Golden Sheen on Hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#C59B27] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                <div>
                  {/* Icon Container Illumination + Track Badge */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#E6EFEA] border border-[#0D3B2E]/10 text-[#0D3B2E] flex items-center justify-center transition-all duration-300 group-hover:bg-[#C59B27] group-hover:text-[#0D3B2E] group-hover:border-[#C59B27] group-hover:scale-105 group-hover:shadow-[0_0_24px_rgba(197,155,39,0.45)]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-telemetry text-[10px] font-bold tracking-[0.16em] uppercase text-[#1B6B50] bg-[#F4F7F5] border border-[#0D3B2E]/10 px-3 py-1 rounded-full">
                      {track.badge}
                    </span>
                  </div>

                  {/* Audience Subtitle + Track Title */}
                  <p className="mt-5 font-telemetry text-[10px] font-bold uppercase tracking-[0.14em] text-[#9A7617]">
                    {track.audience}
                  </p>
                  <h3 className="mt-1.5 font-editorial text-2xl sm:text-[1.65rem] font-semibold text-[#0D3B2E] leading-snug group-hover:text-[#0D3B2E]">
                    {track.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#0D3B2E]/75 leading-relaxed">
                    {track.description}
                  </p>

                  {/* Smoothly Sliding Focus Tags on Hover */}
                  <div className="mt-5 flex flex-wrap gap-1.5 transition-transform duration-300 ease-out group-hover:translate-x-1">
                    {track.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#F4F7F5] border border-[#0D3B2E]/10 px-3 py-1 text-[11px] font-semibold text-[#0D3B2E]/85 transition-colors duration-300 group-hover:bg-[#E6EFEA] group-hover:border-[#C59B27]/50 group-hover:text-[#0D3B2E]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Book This Track CTA */}
                <div className="mt-7 pt-5 border-t border-[#0D3B2E]/10">
                  <button
                    type="button"
                    onClick={() =>
                      onBookTrack({
                        track: track.title,
                        profile: track.profilePreset,
                        focus: track.focusPreset,
                      })
                    }
                    className="w-full inline-flex items-center justify-between rounded-full bg-[#F4F7F5] group-hover:bg-[#0D3B2E] text-[#0D3B2E] group-hover:text-[#F4F7F5] border border-[#0D3B2E]/12 group-hover:border-[#0D3B2E] px-5 py-3 text-sm font-semibold transition-all duration-300 cursor-pointer"
                  >
                    <span>Book This Track</span>
                    <ArrowRight className="w-4 h-4 text-[#1B6B50] group-hover:text-[#C59B27] transition-transform duration-300 group-hover:translate-x-1" />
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
