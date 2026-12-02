import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { HERO_AUDIENCES } from "../data/sanctuaryData";
import BotanicalVisualCard from "./BotanicalVisualCard";

export default function SanctuaryHero({ onOpenDrawer }) {
  const [selectedId, setSelectedId] = useState(HERO_AUDIENCES[0].id);
  const current = HERO_AUDIENCES.find((a) => a.id === selectedId) || HERO_AUDIENCES[0];

  return (
    <section
      id="sanctuary"
      className="relative min-h-screen bg-[#0D3B2E] text-[#F4F7F5] overflow-hidden pt-28 sm:pt-32 pb-16 sm:pb-24 flex flex-col justify-center"
    >
      {/* Subtle Concentric Breath Mandala Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <svg
          viewBox="0 0 900 900"
          className="w-[820px] h-[820px] sm:w-[1120px] sm:h-[1120px] animate-sanctuary-breath"
          fill="none"
        >
          <circle cx="450" cy="450" r="150" stroke="#C59B27" strokeWidth="0.7" strokeDasharray="3 7" />
          <circle cx="450" cy="450" r="245" stroke="#E6EFEA" strokeWidth="0.5" strokeOpacity="0.35" />
          <circle cx="450" cy="450" r="340" stroke="#C59B27" strokeWidth="0.7" strokeOpacity="0.45" strokeDasharray="1 10" />
          <circle cx="450" cy="450" r="425" stroke="#1B6B50" strokeWidth="1" strokeOpacity="0.55" />
        </svg>
        <div className="absolute top-1/3 w-[36rem] h-[36rem] rounded-full bg-[#1B6B50]/25 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Centered Inclusive Headline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full bg-[#144D3D]/85 border border-[#C59B27]/35 px-4 py-1.5 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C59B27]" />
            <span className="font-telemetry text-[10px] sm:text-xs tracking-[0.18em] text-[#E6EFEA] uppercase">
              BOTANICAL GARDEN, GACHIBOWLI • HYDERABAD &amp; LIVE ONLINE
            </span>
          </div>

          <h1 className="mt-6 font-editorial text-4xl sm:text-6xl lg:text-[4.15rem] font-semibold tracking-tight text-[#F4F7F5] leading-[1.06]">
            Stronger Bodies. Pain-Free Spines. Calmer Minds—
            <span className="italic text-[#C59B27]">Built for Every Walk of Life.</span>
          </h1>

          <p className="mt-5 text-sm sm:text-lg text-[#E6EFEA]/85 leading-relaxed max-w-3xl mx-auto">
            Whether you are a busy doctor, public administrator, parent, growing student, or
            competitive athlete—Coach <strong className="text-white font-semibold">Lomada Raju</strong>{" "}
            blends 15+ years of Olympic S&amp;C science with M.Sc. Sports Yoga to rebuild how you
            move, breathe, and live.
          </p>
        </motion.div>

        {/* Interactive 4-Pill Audience Switcher + Live Preview Card Beside It */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.14 }}
          className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* Left 5 Cols: 4 Interactive Audience Pills */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            <div className="space-y-2.5">
              <span className="block font-telemetry text-[10px] font-bold tracking-[0.18em] uppercase text-[#C59B27] px-1">
                CHOOSE WHO YOU ARE TO PREVIEW YOUR PATH
              </span>

              {HERO_AUDIENCES.map((aud) => {
                const active = aud.id === selectedId;
                return (
                  <button
                    key={aud.id}
                    type="button"
                    onClick={() => setSelectedId(aud.id)}
                    className={`w-full text-left rounded-2xl px-4 sm:px-5 py-4 border transition-all duration-300 cursor-pointer flex items-center justify-between gap-3 ${
                      active
                        ? "bg-[#F4F7F5] text-[#0D3B2E] border-[#C59B27] shadow-[0_14px_34px_-12px_rgba(197,155,39,0.45)] -translate-y-0.5"
                        : "bg-[#144D3D]/80 text-[#F4F7F5] border-white/12 hover:border-[#C59B27]/60 hover:bg-[#144D3D]"
                    }`}
                  >
                    <span className="text-sm sm:text-base font-semibold leading-snug">
                      {aud.pill}
                    </span>
                    <span
                      className={`w-2.5 h-2.5 rounded-full shrink-0 transition-colors ${
                        active ? "bg-[#C59B27]" : "bg-white/25"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() =>
                  onOpenDrawer({
                    profile: current.profileLabel,
                    focus: current.focusLabel,
                    track: current.trackName,
                  })
                }
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#C59B27] hover:bg-[#d6ac35] text-[#0D3B2E] px-6 py-3.5 text-sm font-bold transition-all shadow-lg cursor-pointer"
              >
                <span>Reserve 1-on-1 Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#who-we-help"
                className="inline-flex items-center justify-center rounded-full bg-[#144D3D] hover:bg-[#1B6B50] text-[#F4F7F5] border border-[#C59B27]/35 px-5 py-3.5 text-sm font-semibold transition-colors"
              >
                Explore All 6 Tracks
              </a>
            </div>
          </div>

          {/* Right 7 Cols: Live Preview Card Updating Smoothly */}
          <div className="lg:col-span-7">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="h-full rounded-3xl bg-[#144D3D]/95 border border-[#C59B27]/35 p-5 sm:p-7 shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
            >
              {/* Preview Narrative */}
              <div className="md:col-span-6 space-y-4">
                <span className="font-telemetry text-[10px] font-bold tracking-[0.16em] uppercase text-[#C59B27]">
                  {current.eyebrow}
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-white leading-tight">
                  {current.headline}
                </h2>
                <p className="text-xs sm:text-sm text-[#E6EFEA]/85 leading-relaxed">
                  {current.summary}
                </p>

                <ul className="space-y-2 pt-1">
                  {current.outcomes.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs sm:text-sm text-[#F4F7F5]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#C59B27] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Preview Visual: Custom Botanical Biomechanics Diagram (Everyday) OR Verified Photo (Athletes Tab Only) */}
              <div className="md:col-span-6 h-full">
                {current.visualType === "photo" ? (
                  <div className="h-full min-h-[290px] sm:min-h-[320px] rounded-2xl bg-[#0D3B2E] border border-[#C59B27]/30 p-3 flex flex-col justify-between">
                    <div className="relative flex-1 rounded-xl overflow-hidden bg-[#0D3B2E] flex items-center justify-center min-h-[220px]">
                      <img
                        src={current.image}
                        alt={current.headline}
                        className="max-h-[240px] w-full object-contain"
                      />
                    </div>
                    <p className="mt-3 px-1 text-xs text-[#E6EFEA]/85 leading-snug">
                      <span className="font-telemetry text-[10px] text-[#C59B27] mr-1.5">
                        ATHLETE LAB //
                      </span>
                      {current.photoCaption}
                    </p>
                  </div>
                ) : (
                  <BotanicalVisualCard
                    variant={current.diagramVariant}
                    title={current.diagramTitle}
                    subtitle={current.diagramSubtitle}
                    metrics={current.diagramMetrics}
                  />
                )}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
