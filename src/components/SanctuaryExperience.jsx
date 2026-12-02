import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Leaf,
  MapPin,
  XCircle,
} from "lucide-react";
import {
  COMPARISON_MODES,
  FIRST_60_TIMELINE,
  SANCTUARY_BRAND,
} from "../data/sanctuaryData";

export default function SanctuaryExperience({ onOpenDrawer }) {
  const [compareView, setCompareView] = useState("sanctuary");
  const [activeBlockId, setActiveBlockId] = useState(FIRST_60_TIMELINE[0].id);

  const activeComparison = COMPARISON_MODES[compareView];
  const activeBlock =
    FIRST_60_TIMELINE.find((b) => b.id === activeBlockId) || FIRST_60_TIMELINE[0];

  return (
    <section
      id="first-60-mins"
      className="py-20 sm:py-28 bg-[#F4F7F5] border-b border-[#0D3B2E]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Part 1: Interactive Toggle Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="font-telemetry text-[11px] font-bold tracking-[0.2em] uppercase text-[#1B6B50]">
                CHAPTER 04 • THE DHWAJAM DIFFERENCE
              </span>
              <h2 className="mt-2 font-editorial text-4xl sm:text-5xl font-semibold text-[#0D3B2E] leading-[1.08]">
                A Different World From Commercial Gyms.
              </h2>
            </div>

            {/* Interactive Toggle Switch */}
            <div
              role="tablist"
              aria-label="Compare Ordinary Commercial Gym vs The Dhwajam Sanctuary"
              className="inline-flex rounded-full bg-[#E6EFEA] border border-[#0D3B2E]/12 p-1.5 self-start lg:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={compareView === "commercial"}
                onClick={() => setCompareView("commercial")}
                className={`rounded-full px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  compareView === "commercial"
                    ? "bg-white text-[#0D3B2E] shadow-sm"
                    : "text-[#0D3B2E]/65 hover:text-[#0D3B2E]"
                }`}
              >
                Ordinary Commercial Gym
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={compareView === "sanctuary"}
                onClick={() => setCompareView("sanctuary")}
                className={`rounded-full px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  compareView === "sanctuary"
                    ? "bg-[#0D3B2E] text-[#F4F7F5] shadow-sm"
                    : "text-[#0D3B2E]/65 hover:text-[#0D3B2E]"
                }`}
              >
                The Dhwajam Sanctuary
              </button>
            </div>
          </div>

          {/* Animated Comparison Stage */}
          <div className="mt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={compareView}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                className={`rounded-3xl p-6 sm:p-9 lg:p-10 border transition-colors ${
                  compareView === "sanctuary"
                    ? "bg-[#0D3B2E] text-[#F4F7F5] border-[#0D3B2E] shadow-xl"
                    : "bg-white text-[#0D3B2E] border-[#0D3B2E]/15 shadow-sm"
                }`}
              >
                <div className="max-w-3xl">
                  <span
                    className={`font-telemetry text-[10px] font-bold uppercase tracking-[0.18em] ${
                      compareView === "sanctuary" ? "text-[#C59B27]" : "text-[#0D3B2E]/55"
                    }`}
                  >
                    {activeComparison.badge}
                  </span>
                  <h3 className="mt-2 font-editorial text-2xl sm:text-4xl font-semibold leading-tight">
                    {activeComparison.headline}
                  </h3>
                  <p
                    className={`mt-3 text-sm sm:text-base leading-relaxed ${
                      compareView === "sanctuary" ? "text-[#E6EFEA]/80" : "text-[#0D3B2E]/70"
                    }`}
                  >
                    {activeComparison.summary}
                  </p>
                </div>

                <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeComparison.points.map((pt) => (
                    <div
                      key={pt.title}
                      className={`rounded-2xl p-5 border flex items-start gap-3.5 ${
                        compareView === "sanctuary"
                          ? "bg-[#144D3D]/80 border-[#C59B27]/20"
                          : "bg-[#F4F7F5] border-[#0D3B2E]/10"
                      }`}
                    >
                      {compareView === "sanctuary" ? (
                        <CheckCircle2 className="w-5 h-5 text-[#C59B27] shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-5 h-5 text-[#0D3B2E]/45 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <h4 className="text-sm sm:text-base font-bold leading-snug">{pt.title}</h4>
                        <p
                          className={`mt-1 text-xs sm:text-sm leading-relaxed ${
                            compareView === "sanctuary" ? "text-[#E6EFEA]/80" : "text-[#0D3B2E]/70"
                          }`}
                        >
                          {pt.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Part 2: Your First 60 Minutes Interactive Timeline + Sanctuary Location Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          {/* Left 7 Cols: Interactive 60-Min Timeline */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-[#0D3B2E]/12 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#1B6B50]">
                <Clock className="w-4 h-4" />
                <span className="font-telemetry text-[11px] font-bold uppercase tracking-[0.18em]">
                  YOUR FIRST 60 MINUTES AT DHWAJAM
                </span>
              </div>
              <h3 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#0D3B2E]">
                Unhurried. Diagnostic. Completely Private.
              </h3>

              {/* 3 Clickable Time-Blocks */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {FIRST_60_TIMELINE.map((block) => {
                  const active = block.id === activeBlockId;
                  return (
                    <button
                      key={block.id}
                      type="button"
                      onClick={() => setActiveBlockId(block.id)}
                      className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                        active
                          ? "bg-[#0D3B2E] text-[#F4F7F5] border-[#0D3B2E] shadow-md"
                          : "bg-[#F4F7F5] text-[#0D3B2E] border-[#0D3B2E]/10 hover:border-[#1B6B50]/50"
                      }`}
                    >
                      <span
                        className={`block font-telemetry text-[10px] font-bold tracking-wider ${
                          active ? "text-[#C59B27]" : "text-[#1B6B50]"
                        }`}
                      >
                        {block.window}
                      </span>
                      <span className="mt-1 block text-xs sm:text-sm font-bold leading-snug">
                        {block.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Time-Block Detail */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeBlock.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="mt-5 rounded-2xl bg-[#E6EFEA]/70 border border-[#0D3B2E]/10 p-5"
                >
                  <span className="font-telemetry text-[10px] font-bold uppercase tracking-[0.16em] text-[#1B6B50]">
                    {activeBlock.window} • {activeBlock.subtitle}
                  </span>
                  <p className="mt-2 text-sm sm:text-base text-[#0D3B2E]/85 leading-relaxed">
                    {activeBlock.description}
                  </p>
                  <div className="mt-3.5 inline-flex items-center gap-2 rounded-full bg-white border border-[#0D3B2E]/10 px-3.5 py-1.5 text-xs font-semibold text-[#0D3B2E]">
                    <Leaf className="w-3.5 h-3.5 text-[#1B6B50]" />
                    <span>Outcome: {activeBlock.deliverable}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 pt-5 border-t border-[#0D3B2E]/10 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#0D3B2E]/65">
                Available in-person at Botanical Garden or 1-on-1 Live Online.
              </span>
              <button
                type="button"
                onClick={() =>
                  onOpenDrawer({
                    prescriptionSummary: "First 60-Minute Diagnostic & Custom Training Blueprint",
                  })
                }
                className="inline-flex items-center gap-2 rounded-full bg-[#1B6B50] hover:bg-[#0D3B2E] text-[#F4F7F5] px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Reserve Your First 60 Minutes</span>
                <ArrowRight className="w-4 h-4 text-[#C59B27]" />
              </button>
            </div>
          </div>

          {/* Right 5 Cols: Sanctuary Location Card + Concise Origin Note */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Location Card */}
            <div className="rounded-3xl bg-[#144D3D] text-[#F4F7F5] border border-[#C59B27]/25 p-6 sm:p-7 shadow-lg">
              <div className="flex items-center gap-2 text-[#C59B27]">
                <MapPin className="w-4 h-4" />
                <span className="font-telemetry text-[10px] font-bold uppercase tracking-[0.18em]">
                  SANCTUARY ADDRESS
                </span>
              </div>
              <h4 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold text-white">
                Botanical Garden Road, Kondapur / Gachibowli
              </h4>
              <p className="mt-2 text-xs sm:text-sm text-[#E6EFEA]/80 leading-relaxed">
                {SANCTUARY_BRAND.addressFull}. Surrounded by serene greenery—designed for calm,
                focused 1-on-1 training away from city noise.
              </p>
              <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-telemetry text-[#C59B27]">BY APPOINTMENT ONLY</span>
                <span className="text-[#E6EFEA]/85">Hyderabad &amp; Global Online</span>
              </div>
            </div>

            {/* Concise Sanctuary Origin Note */}
            <div className="flex-1 rounded-3xl bg-white border border-[#0D3B2E]/12 p-6 sm:p-7 shadow-sm flex flex-col justify-between">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-[#144D3D] border border-[#C59B27]/35 shrink-0">
                  <img
                    src="/images/founder-portrait.jpg"
                    alt="Founder Coach Lomada Raju"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <span className="font-telemetry text-[10px] font-bold uppercase tracking-[0.16em] text-[#1B6B50]">
                    SANCTUARY ORIGIN
                  </span>
                  <h4 className="font-editorial text-2xl font-semibold text-[#0D3B2E] leading-tight mt-0.5">
                    Founded by Lomada Raju
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-[#0D3B2E]/75 leading-relaxed">
                    M.Sc. Yoga (University Rank 1), NIS Patiala &amp; SAI Certified, 13-year
                    National Record athlete, and 9 years conditioning Olympic &amp; Paralympic
                    medallists.
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#0D3B2E]/10">
                <a
                  href={SANCTUARY_BRAND.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1B6B50] hover:text-[#0D3B2E] transition-colors"
                >
                  <span>Explore Full Athlete &amp; Medal Archive</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C59B27]" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
