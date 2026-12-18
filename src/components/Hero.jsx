import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CheckCircle2, MapPin, X } from "lucide-react";

const HEADLINE_PHRASES = [
  {
    id: "everyday",
    text: "Everyday Strength.",
    chip: "Everyday Strength",
    pinId: "mobility",
  },
  {
    id: "athletes",
    text: "Competitive Athletes.",
    chip: "Competitive Athletes",
    pinId: "strength",
  },
  {
    id: "pain-free",
    text: "Pain-Free Movement.",
    chip: "Pain-Free Movement",
    pinId: "yoga",
  },
  {
    id: "youth",
    text: "Youth & Fitness.",
    chip: "Youth & Fitness",
    pinId: "strength",
  },
];

const GARDEN_PINS = [
  {
    id: "mobility",
    label: "Pain-Free Mobility",
    desktopPos: "lg:top-10 lg:left-8",
    summary:
      "Gentle posture checks, back and neck relief, and daily joint mobility tailored to stiff muscles.",
  },
  {
    id: "yoga",
    label: "Sports Yoga & Breath",
    desktopPos: "lg:top-24 lg:right-6",
    summary:
      "Guided breathing and flexibility sessions under the trees for calmer focus, balance, and faster recovery.",
  },
  {
    id: "strength",
    label: "Strength & Agility",
    desktopPos: "lg:bottom-12 lg:right-8",
    summary:
      "Progressive bodyweight, kettlebell, and agility coaching built safely around your fitness level.",
  },
];

const CROSSFADE_SECONDS = 1.2;

function DualLayerSanctuaryVideo() {
  const [videoReady, setVideoReady] = useState(false);
  const videoARef = useRef(null);
  const videoBRef = useRef(null);
  const snapshotCanvasRef = useRef(null);

  useEffect(() => {
    const vidA = videoARef.current;
    const vidB = videoBRef.current;
    if (!vidA || !vidB) return;

    let cancelled = false;
    let rafId = null;
    let active = vidA;
    let standby = vidB;
    let fading = false;
    let capturedSnapshot = false;

    const captureFirstFrame = () => {
      if (capturedSnapshot || !vidA.videoWidth || !vidA.videoHeight) return;
      const canvas = snapshotCanvasRef.current;
      if (!canvas) return;
      canvas.width = vidA.videoWidth;
      canvas.height = vidA.videoHeight;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(vidA, 0, 0, canvas.width, canvas.height);
        capturedSnapshot = true;
      }
      setVideoReady(true);
    };

    const configureInitialLayers = () => {
      active.style.zIndex = "2";
      active.style.opacity = "1";
      standby.style.zIndex = "1";
      standby.style.opacity = "1";
      active.playbackRate = 1;
      standby.playbackRate = 1;
      active.play().catch(() => {});
    };

    const completeSwap = () => {
      const oldActive = active;
      active = standby;
      standby = oldActive;
      fading = false;

      active.style.zIndex = "2";
      active.style.opacity = "1";

      standby.style.zIndex = "1";
      standby.pause();
      standby.currentTime = 0;
      standby.style.opacity = "1";
    };

    const tick = () => {
      if (cancelled) return;

      const duration = active.duration;
      if (Number.isFinite(duration) && duration > CROSSFADE_SECONDS + 0.2) {
        const remaining = duration - active.currentTime;

        if (!fading && remaining <= CROSSFADE_SECONDS) {
          fading = true;
          standby.currentTime = 0;
          standby.style.opacity = "1";
          standby.style.zIndex = "1";
          standby.play().catch(() => {});
        }

        if (fading) {
          const nextOpacity = Math.max(0, Math.min(1, remaining / CROSSFADE_SECONDS));
          active.style.opacity = String(nextOpacity);

          if (remaining <= 0.05 || active.ended) {
            completeSwap();
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const onEndedFallback = () => {
      if (cancelled) return;
      if (!fading) {
        standby.currentTime = 0;
        standby.play().catch(() => {});
      }
      completeSwap();
    };

    configureInitialLayers();
    if (vidA.readyState >= 2) {
      window.requestAnimationFrame(captureFirstFrame);
    }
    vidA.addEventListener("loadeddata", captureFirstFrame);
    vidA.addEventListener("playing", captureFirstFrame);
    vidA.addEventListener("ended", onEndedFallback);
    vidB.addEventListener("ended", onEndedFallback);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      vidA.removeEventListener("loadeddata", captureFirstFrame);
      vidA.removeEventListener("playing", captureFirstFrame);
      vidA.removeEventListener("ended", onEndedFallback);
      vidB.removeEventListener("ended", onEndedFallback);
      vidA.pause();
      vidB.pause();
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-[#DCE8DF] via-[#E8EFE9] to-[#F4EFE6]">
      <canvas
        ref={snapshotCanvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover scale-[1.16] origin-top-left"
      />

      <div
        className={`absolute inset-0 w-full h-full transition-opacity duration-300 ${
          videoReady ? "opacity-100" : "opacity-0"
        }`}
      >
        <video
          ref={videoARef}
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover scale-[1.16] origin-top-left"
        >
          <source src="/videos/hero-living.mp4" type="video/mp4" />
        </video>

        <video
          ref={videoBRef}
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover scale-[1.16] origin-top-left"
        >
          <source src="/videos/hero-living.mp4" type="video/mp4" />
        </video>
      </div>
    </div>
  );
}

export default function Hero({ onBookSession }) {
  const [activePinId, setActivePinId] = useState(null);
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const heroRef = useRef(null);
  const activePin = GARDEN_PINS.find((p) => p.id === activePinId) || null;
  const activePhrase = HEADLINE_PHRASES[phraseIdx] || HEADLINE_PHRASES[0];

  // Auto-cycle interactive Strength & Conditioning phrase every 2.8s (pauses on hover/tap)
  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % HEADLINE_PHRASES.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  // Scroll-linked depth: y parallax 0px -> 60px & subtle scale 1 -> 1.035 (combined ~1.16 -> 1.20)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const parallaxScale = useTransform(scrollYProgress, [0, 1], [1, 1.035]);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSelectChip = (idx) => {
    setIsPaused(true);
    setPhraseIdx(idx);
    setActivePinId(HEADLINE_PHRASES[idx].pinId);
  };

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative w-full bg-[#FAF8F5] border-b border-[#1F4E3D]/12 min-h-[calc(100vh-4rem)] lg:h-[calc(100vh-4rem)] lg:min-h-[680px] flex flex-col justify-between overflow-hidden"
    >
      {/* Desktop Full-Height Living Botanical Garden Background with Scroll-Linked Depth */}
      <div className="hidden md:block absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none">
        <motion.div
          style={{ y: parallaxY, scale: parallaxScale }}
          className="absolute inset-0 w-full h-full origin-top-left"
        >
          <DualLayerSanctuaryVideo />
        </motion.div>
        <div className="absolute inset-0 h-full z-10 bg-gradient-to-r from-[#FAF8F5] via-[#FAF8F5]/92 via-42% to-transparent to-74%" />
      </div>

      {/* Foreground Content Layer (tighter mobile top padding to prevent empty gap) */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-3 pb-4 md:pt-10 md:pb-0 w-full flex-1 flex flex-col justify-between gap-5 md:gap-6">
        {/* Mobile-Only Living Botanical Garden Video Window (< md) */}
        <div className="md:hidden">
          <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#1F4E3D]/12 shadow-sm bg-[#E8EFE9]">
            <DualLayerSanctuaryVideo />
            <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#173A2E]/55 to-transparent pointer-events-none" />
            <div className="absolute inset-x-3 bottom-3 z-10 flex justify-center">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F5]/92 backdrop-blur-md border border-[#1F4E3D]/15 px-3.5 py-1 text-[11px] font-semibold text-[#173A2E] shadow-xs">
                <MapPin className="w-3 h-3 text-[#C88A4A]" />
                <span>Botanical Garden • Kondapur, Hyderabad</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
            {/* Left Column: Interactive Strength & Conditioning Headline */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="hidden md:inline-flex items-center gap-2 rounded-full bg-white/90 border border-[#1F4E3D]/15 px-3.5 py-1.5 text-xs font-medium text-[#173A2E] shadow-2xs"
              >
                <MapPin className="w-3.5 h-3.5 text-[#C88A4A] shrink-0" />
                <span>Botanical Garden • Kondapur, Hyderabad</span>
              </motion.div>

              {/* Interactive Cycling Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                className="font-heading text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.12] font-bold tracking-[-0.025em] text-[#173A2E]"
              >
                <span className="block">Strength &amp; Conditioning</span>
                <span className="mt-0.5 flex flex-wrap items-baseline gap-x-2">
                  <span>for</span>
                  <span className="relative inline-block overflow-hidden align-bottom min-h-[1.2em]">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={activePhrase.id}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -16 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="inline-block text-[#1F4E3D] underline decoration-[#C88A4A]/65 decoration-2 underline-offset-4"
                      >
                        {activePhrase.text}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </span>
              </motion.h1>

              {/* 4 Subtle Clickable Mini-Chips */}
              <div
                className="flex flex-wrap gap-1.5 pt-0.5"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                {HEADLINE_PHRASES.map((phrase, idx) => {
                  const isActive = idx === phraseIdx;
                  return (
                    <motion.button
                      key={phrase.id}
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => handleSelectChip(idx)}
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold border transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#1F4E3D] text-white border-[#1F4E3D]"
                          : "bg-white/85 text-[#52635C] border-[#1F4E3D]/15 hover:border-[#1F4E3D]/40 hover:text-[#173A2E]"
                      }`}
                    >
                      {phrase.chip}
                    </motion.button>
                  );
                })}
              </div>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="text-sm sm:text-base lg:text-lg text-[#252A27]/80 leading-relaxed max-w-xl"
              >
                Founded in 2024 by SAI &amp; NIS Patiala certified coach Lomada Raju, Dhwajam is a
                personal training and sports yoga centre inside Sri Kotla Vijayabhaskara Reddy
                Botanical Garden&mdash;helping everyday people and athletes build lasting strength,
                ease body stiffness, and move pain-free.
              </motion.p>

              {/* Two Clean Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16 }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1"
              >
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onBookSession()}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-6 py-3.5 text-sm sm:text-base font-semibold transition-colors shadow-sm cursor-pointer"
                >
                  <span>Book a 1-on-1 Session</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => scrollToSection("about")}
                  className="min-h-[48px] inline-flex items-center justify-center rounded-full bg-white/90 hover:bg-[#EEF3EF] border border-[#1F4E3D]/20 text-[#173A2E] px-6 py-3.5 text-sm sm:text-base font-semibold transition-colors cursor-pointer"
                >
                  Explore About &amp; Philosophy
                </motion.button>
              </motion.div>
            </div>

            {/* Desktop Right Column: Interactive Floating Garden Pins & Glass-Ivory Preview Card */}
            <div className="hidden md:block lg:col-span-6 relative lg:min-h-[380px]">
              {GARDEN_PINS.map((pin) => {
                const isOpen = activePinId === pin.id;
                const isSynced = activePhrase.pinId === pin.id;
                return (
                  <motion.button
                    key={pin.id}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setActivePinId(isOpen ? null : pin.id)}
                    onMouseEnter={() => setActivePinId(pin.id)}
                    aria-expanded={isOpen}
                    className={`lg:absolute ${pin.desktopPos} z-10 mr-2 mb-2 lg:m-0 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold backdrop-blur-md border transition-all cursor-pointer ${
                      isOpen
                        ? "bg-[#173A2E] text-white border-[#C88A4A] shadow-md"
                        : isSynced
                          ? "bg-[#FAF8F5] text-[#173A2E] border-[#C88A4A] shadow-sm"
                          : "bg-[#FAF8F5]/90 text-[#173A2E] border-[#1F4E3D]/18 hover:border-[#C88A4A] shadow-xs"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        isOpen || isSynced ? "bg-[#C88A4A]" : "bg-[#1F4E3D]"
                      }`}
                    />
                    <span>{pin.label}</span>
                  </motion.button>
                );
              })}

              <AnimatePresence>
                {activePin && (
                  <motion.div
                    key={activePin.id}
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="mt-3 lg:mt-0 lg:absolute lg:bottom-8 lg:left-8 max-w-xs rounded-2xl bg-[#FAF8F5]/95 backdrop-blur-md border border-[#1F4E3D]/18 shadow-xl p-4 space-y-2.5 z-30"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-heading text-sm font-bold text-[#173A2E]">
                        {activePin.label}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActivePinId(null)}
                        aria-label="Close focus card"
                        className="w-6 h-6 rounded-full hover:bg-[#EEF3EF] flex items-center justify-center text-[#747B76] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-[#252A27]/80 leading-relaxed">
                      {activePin.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setActivePinId(null);
                        scrollToSection("programs");
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F4E3D] hover:text-[#C88A4A] transition-colors cursor-pointer"
                    >
                      <span>Explore Program</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Flush Bottom Heritage Strip */}
        <div className="relative z-10 pb-4 md:pb-5 pt-3 md:pt-4 border-t border-[#1F4E3D]/12 flex flex-wrap items-center justify-center sm:justify-between gap-2.5 sm:gap-3 text-xs sm:text-sm font-medium text-[#173A2E]">
          {[
            "Founded 2024 • Botanical Garden, Hyderabad",
            "SAI & NIS Patiala Certified Coach",
            "Personal 1-on-1 Guidance",
          ].map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F5]/85 backdrop-blur-xs px-3 py-1"
            >
              <CheckCircle2 className="w-4 h-4 text-[#C88A4A] shrink-0" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
