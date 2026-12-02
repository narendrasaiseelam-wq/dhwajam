import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { HERO_WINDOW_SLIDES } from "../data/sanctuaryData";

export default function SanctuaryHero({ onOpenDrawer }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_WINDOW_SLIDES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [paused]);

  const current = HERO_WINDOW_SLIDES[activeIndex];

  return (
    <section
      id="sanctuary"
      className="relative min-h-screen bg-[#0D3B2E] text-[#F4F7F5] overflow-hidden pt-28 sm:pt-32 pb-24 flex flex-col justify-center"
    >
      {/* Subtle Concentric Breath-and-Movement SVG Mandala Ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <svg
          viewBox="0 0 900 900"
          className="w-[780px] h-[780px] sm:w-[1050px] sm:h-[1050px] -mt-28 animate-sanctuary-breath"
          fill="none"
        >
          <circle cx="450" cy="450" r="140" stroke="#C59B27" strokeWidth="0.8" strokeDasharray="3 7" />
          <circle cx="450" cy="450" r="220" stroke="#E6EFEA" strokeWidth="0.6" strokeOpacity="0.45" />
          <circle cx="450" cy="450" r="305" stroke="#C59B27" strokeWidth="0.7" strokeOpacity="0.55" strokeDasharray="1 9" />
          <circle cx="450" cy="450" r="390" stroke="#E6EFEA" strokeWidth="0.5" strokeOpacity="0.3" />
          <circle cx="450" cy="450" r="440" stroke="#1B6B50" strokeWidth="1" strokeOpacity="0.6" />
          {/* 12 Subtle Radial Breath Spokes */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x1 = 450 + Math.cos(angle) * 140;
            const y1 = 450 + Math.sin(angle) * 140;
            const x2 = 450 + Math.cos(angle) * 390;
            const y2 = 450 + Math.sin(angle) * 390;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#C59B27"
                strokeWidth="0.5"
                strokeOpacity="0.32"
              />
            );
          })}
        </svg>

        <svg
          viewBox="0 0 700 700"
          className="absolute w-[620px] h-[620px] sm:w-[820px] sm:h-[820px] -mt-28 animate-sanctuary-breath-reverse"
          fill="none"
        >
          <circle cx="350" cy="350" r="260" stroke="#C59B27" strokeWidth="0.6" strokeDasharray="8 12" />
          <circle cx="350" cy="350" r="185" stroke="#1B6B50" strokeWidth="0.8" />
        </svg>

        {/* Soft Emerald Ambient Glow */}
        <div className="absolute top-1/4 w-[34rem] h-[34rem] rounded-full bg-[#1B6B50]/25 blur-3xl" />
      </div>

      {/* Centered Editorial Hero Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Telemetry Eyebrow */}
          <div className="inline-flex items-center gap-2.5 rounded-full bg-[#144D3D]/80 border border-[#C59B27]/35 px-4 py-1.5 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C59B27]" />
            <span className="font-telemetry text-[10px] sm:text-xs tracking-[0.18em] text-[#E6EFEA] uppercase">
              BOTANICAL GARDEN, GACHIBOWLI • IN-PERSON &amp; LIVE ONLINE
            </span>
          </div>

          {/* Oversized Cormorant Garamond Headline */}
          <h1 className="mt-6 font-editorial text-4xl sm:text-6xl lg:text-[4.65rem] font-medium tracking-tight text-[#F4F7F5] leading-[1.04]">
            Where Olympic Science Meets{" "}
            <span className="italic text-[#C59B27]">Stillness &amp; Longevity.</span>
          </h1>

          {/* Subheadline */}
          <p className="mt-5 text-sm sm:text-lg text-[#E6EFEA]/85 leading-relaxed max-w-2xl mx-auto font-normal">
            Founded by International S&amp;C Coach{" "}
            <strong className="font-semibold text-white">Lomada Raju</strong>—a private 1-on-1
            performance and recovery sanctuary uniting NIS strength biomechanics with authentic
            Sports Yoga.
          </p>

          {/* Dual Action CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href="#diagnostic-lab"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#C59B27] hover:bg-[#d4aa34] text-[#0D3B2E] px-7 py-3.5 text-sm font-bold transition-all shadow-lg"
            >
              <span>Build Your Training Prescription</span>
              <ArrowDown className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => onOpenDrawer()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#144D3D] hover:bg-[#1B6B50] text-[#F4F7F5] border border-[#C59B27]/35 px-7 py-3.5 text-sm font-semibold transition-all cursor-pointer"
            >
              <span>Reserve 1-on-1 Assessment</span>
              <ArrowRight className="w-4 h-4 text-[#C59B27]" />
            </button>
          </div>
        </motion.div>

        {/* Wide Panoramic Sanctuary Window (3-Second Crossfade, Uncropped) */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.18, ease: "easeOut" }}
          className="mt-11 sm:mt-14"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="rounded-3xl border border-[#C59B27]/30 overflow-hidden bg-[#144D3D] shadow-2xl">
            {/* Panoramic Uncropped Stage with Blurred Ambient Backdrop */}
            <div className="relative h-[280px] sm:h-[380px] lg:h-[430px] w-full overflow-hidden bg-[#144D3D]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  {/* Blurred Ambient Backdrop */}
                  <img
                    src={current.image}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-35"
                  />
                  <div className="absolute inset-0 bg-[#0D3B2E]/45" />
                  {/* Uncropped Foreground Subject */}
                  <img
                    src={current.image}
                    alt={current.title}
                    className="relative z-10 max-h-full max-w-full object-contain p-2 sm:p-4"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Top-left Telemetry Pill */}
              <div className="absolute top-4 left-4 z-20 rounded-full bg-[#0D3B2E]/85 backdrop-blur-md border border-[#C59B27]/30 px-3.5 py-1.5">
                <span className="font-telemetry text-[10px] sm:text-[11px] tracking-[0.14em] text-[#C59B27] uppercase">
                  {current.telemetry}
                </span>
              </div>

              {/* Top-right Controls */}
              <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? "Resume preview" : "Pause preview"}
                  className="p-2 rounded-full bg-[#0D3B2E]/80 hover:bg-[#1B6B50] text-[#F4F7F5] border border-white/15 transition-colors cursor-pointer"
                >
                  {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (prev) => (prev - 1 + HERO_WINDOW_SLIDES.length) % HERO_WINDOW_SLIDES.length
                    )
                  }
                  aria-label="Previous slide"
                  className="p-2 rounded-full bg-[#0D3B2E]/80 hover:bg-[#1B6B50] text-[#F4F7F5] border border-white/15 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % HERO_WINDOW_SLIDES.length)}
                  aria-label="Next slide"
                  className="p-2 rounded-full bg-[#0D3B2E]/80 hover:bg-[#1B6B50] text-[#F4F7F5] border border-white/15 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Clean Caption Footer Bar */}
            <div className="px-5 sm:px-7 py-4 bg-[#0D3B2E]/90 border-t border-[#C59B27]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#F4F7F5] leading-snug">
                  {current.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#E6EFEA]/80 mt-0.5">{current.caption}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {HERO_WINDOW_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View ${slide.title}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex
                        ? "w-8 bg-[#C59B27]"
                        : "w-2 bg-[#E6EFEA]/30 hover:bg-[#E6EFEA]/60"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
