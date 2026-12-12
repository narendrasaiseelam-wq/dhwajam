import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2, MapPin, Sparkles, X } from "lucide-react";
import { BRAND, HERO_GOALS } from "../data/dhwajamData";

const DISCIPLINE_PINS = [
  {
    id: "mobility-posture",
    label: "1-on-1 Mobility & Posture",
    shortLabel: "Mobility & Posture",
    targetGoalId: "mobility",
    passGoal: "Back/Neck Relief",
    activeFor: ["mobility", "executive"],
    desktopPos: "lg:top-6 lg:left-4",
    howCoachTrains:
      "Coach Raju screens spinal alignment, hip-flexor range, and shoulder mechanics—then prescribes targeted decompression and stability drills.",
    bestFor: "Doctors, desk professionals, parents & anyone tired of daily neck, back, or knee stiffness.",
  },
  {
    id: "sports-yoga",
    label: "Sports Yoga & Breathwork",
    shortLabel: "Sports Yoga",
    targetGoalId: "executive",
    passGoal: "General Strength",
    activeFor: ["mobility", "executive"],
    desktopPos: "lg:top-16 lg:right-4",
    howCoachTrains:
      "Blends M.Sc. Sports Yoga postures with structured nasal breathing under fresh morning air to calm the nervous system and restore joint ease.",
    bestFor: "IAS/IPS officers, leaders, and busy adults seeking deep sleep, calm focus, and sustainable energy.",
  },
  {
    id: "strength-agility",
    label: "Functional Strength & Agility",
    shortLabel: "Strength & Agility",
    targetGoalId: "athletic",
    passGoal: "Sports Performance",
    activeFor: ["athletic", "youth"],
    desktopPos: "lg:bottom-4 lg:right-6",
    howCoachTrains:
      "Applies SAI & NIS Patiala strength science—building unilateral power, clean landing mechanics, and injury-proof stamina without ego-lifting.",
    bestFor: "Competitive athletes, sports teams, and youth/students (ages 6–18) building lifelong athleticism.",
  },
];

const CROSSFADE_SECONDS = 1.2;

function DualLayerSanctuaryVideo() {
  const [videoFailed, setVideoFailed] = useState(false);
  const videoARef = useRef(null);
  const videoBRef = useRef(null);

  useEffect(() => {
    const vidA = videoARef.current;
    const vidB = videoBRef.current;
    if (!vidA || !vidB) return;

    let cancelled = false;
    let rafId = null;
    let active = vidA;
    let standby = vidB;
    let fading = false;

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
    vidA.addEventListener("ended", onEndedFallback);
    vidB.addEventListener("ended", onEndedFallback);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      vidA.removeEventListener("ended", onEndedFallback);
      vidB.removeEventListener("ended", onEndedFallback);
      vidA.pause();
      vidB.pause();
    };
  }, []);

  if (videoFailed) {
    return (
      <img
        src="/images/hero-sanctuary.png"
        alt="Botanical Garden movement sanctuary"
        className="w-full h-full object-cover object-center scale-[1.09]"
      />
    );
  }

  return (
    <>
      <video
        ref={videoARef}
        muted
        playsInline
        preload="auto"
        poster="/images/hero-sanctuary.png"
        onError={() => setVideoFailed(true)}
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.09]"
      >
        <source src="/videos/hero-living.mp4" type="video/mp4" />
      </video>

      <video
        ref={videoBRef}
        muted
        playsInline
        preload="auto"
        poster="/images/hero-sanctuary.png"
        onError={() => setVideoFailed(true)}
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.09]"
      >
        <source src="/videos/hero-living.mp4" type="video/mp4" />
      </video>
    </>
  );
}

export default function Hero({ onBookGoal }) {
  const [selectedId, setSelectedId] = useState(HERO_GOALS[0].id);
  const [activePinId, setActivePinId] = useState(null);

  const activeGoal = HERO_GOALS.find((g) => g.id === selectedId) || HERO_GOALS[0];
  const activePin = DISCIPLINE_PINS.find((p) => p.id === activePinId) || null;

  const handlePinClick = (pin) => {
    setSelectedId(pin.targetGoalId);
    setActivePinId((prev) => (prev === pin.id ? null : pin.id));
  };

  return (
    <section
      id="top"
      className="relative bg-[#FAF8F5] border-b border-[#1F4E3D]/10 md:min-h-[640px] lg:min-h-[700px] flex flex-col justify-between overflow-hidden"
    >
      {/* Desktop Full-Bleed Ambient Video Background (Hidden on mobile so mobile shows vibrant dedicated window) */}
      <div className="hidden md:block absolute inset-0 overflow-hidden pointer-events-none">
        <DualLayerSanctuaryVideo />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#FAF8F5] via-[#FAF8F5]/92 via-38% to-transparent to-72%" />
      </div>

      {/* Foreground Content Layer */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-5 pb-8 md:pt-24 md:pb-10 w-full flex-1 flex flex-col justify-between gap-7 md:gap-10">
        {/* Mobile-Only Vibrant Sanctuary Video Window (< md) */}
        <div className="md:hidden space-y-3">
          <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#1F4E3D]/18 shadow-md bg-[#173A2E]">
            <DualLayerSanctuaryVideo />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#173A2E]/70 to-transparent pointer-events-none" />
            <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F5]/92 backdrop-blur-md border border-[#C88A4A]/50 px-3 py-1 text-[10px] font-extrabold tracking-[0.14em] uppercase text-[#8A5A25] shadow-xs">
              <MapPin className="w-3 h-3 text-[#C88A4A]" />
              <span>BOTANICAL GARDEN • HYDERABAD</span>
            </div>
            {/* Mobile Interactive Discipline Pills tucked cleanly along bottom */}
            <div className="absolute inset-x-2.5 bottom-2.5 z-10 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {DISCIPLINE_PINS.map((pin) => {
                const isOpen = activePinId === pin.id;
                const isHighlighted = isOpen || pin.activeFor.includes(selectedId);
                return (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() => handlePinClick(pin)}
                    className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-bold backdrop-blur-md border transition-colors cursor-pointer ${
                      isOpen
                        ? "bg-[#173A2E] text-white border-[#C88A4A]"
                        : isHighlighted
                          ? "bg-[#FAF8F5] text-[#173A2E] border-[#C88A4A]"
                          : "bg-[#FAF8F5]/88 text-[#252A27] border-white/60"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isHighlighted ? "bg-[#C88A4A]" : "bg-[#1F4E3D]"
                      }`}
                    />
                    <span>{pin.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile Sanctuary Focus Popover (renders cleanly below video window without overlapping text) */}
          <AnimatePresence>
            {activePin && (
              <motion.div
                key={`mob-${activePin.id}`}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="rounded-2xl bg-white border border-[#1F4E3D]/20 shadow-md p-4 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#C88A4A]">
                      <Sparkles className="w-3 h-3" />
                      <span>SANCTUARY FOCUS</span>
                    </span>
                    <h3 className="font-heading text-sm font-extrabold text-[#173A2E]">
                      {activePin.label}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActivePinId(null)}
                    aria-label="Close focus details"
                    className="w-8 h-8 rounded-full bg-[#EEF3EF] flex items-center justify-center text-[#173A2E] cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-[#252A27]/85 leading-relaxed">
                  {activePin.howCoachTrains}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActivePinId(null);
                    onBookGoal(activePin.passGoal);
                  }}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#1F4E3D] text-white px-4 py-2.5 text-xs font-bold cursor-pointer"
                >
                  <span>Book This Focus</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Sharp Readable Copy & Interactive Goal Pills */}
          <div className="lg:col-span-6 space-y-4 md:space-y-5 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="hidden md:inline-flex items-center gap-2 self-start rounded-full bg-[#C88A4A]/15 border border-[#C88A4A]/45 px-3.5 py-1.5 text-[11px] font-extrabold tracking-[0.16em] uppercase text-[#8A5A25]"
            >
              <MapPin className="w-3.5 h-3.5 text-[#C88A4A]" />
              <span>BOTANICAL GARDEN • HYDERABAD</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="font-heading text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#173A2E] leading-tight lg:leading-[1.07]"
            >
              Strength for Life. Move Better.{" "}
              <span className="text-[#1F4E3D]">Perform at Your Best.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="text-base sm:text-lg text-[#252A27]/85 leading-relaxed max-w-xl font-medium"
            >
              Personal 1-on-1 coaching inside Botanical Garden, Kondapur, Hyderabad. Focused
              physical conditioning, pain-free mobility, and natural athletic development.
            </motion.p>

            {/* 2x2 Goal Selector Grid on Mobile, Flex-Wrap on sm+ */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="space-y-3 pt-1"
            >
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
                {HERO_GOALS.map((goal) => {
                  const isActive = goal.id === selectedId;
                  return (
                    <motion.button
                      key={goal.id}
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setSelectedId(goal.id)}
                      className={`relative min-h-[44px] rounded-2xl sm:rounded-full px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer text-center ${
                        isActive
                          ? "text-white border-[#1F4E3D]"
                          : "bg-white/95 text-[#252A27] border-[#1F4E3D]/15 hover:border-[#1F4E3D]/45 shadow-2xs"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-focus-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-2xl sm:rounded-full bg-[#1F4E3D]"
                        />
                      )}
                      <span className="relative z-10">{goal.label}</span>
                    </motion.button>
                  );
                })}
              </div>

              <div className="min-h-[3.25rem]">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeGoal.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22 }}
                    className="text-sm sm:text-base text-[#252A27]/85 leading-relaxed max-w-xl"
                  >
                    {activeGoal.takeaway}
                  </motion.p>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.26 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1"
            >
              <button
                type="button"
                onClick={() => onBookGoal(activeGoal.passGoal)}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-7 py-3.5 text-sm sm:text-base font-semibold transition-all hover:-translate-y-0.5 cursor-pointer shadow-md"
              >
                <span>Book Your 1-on-1 Session</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={BRAND.founderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-1.5 rounded-full bg-white/95 hover:bg-[#EEF3EF] text-[#173A2E] border border-[#1F4E3D]/20 px-6 py-3.5 text-sm sm:text-base font-semibold transition-colors shadow-2xs"
              >
                <span>Meet Coach Raju (lomadaraju.com)</span>
                <ArrowUpRight className="w-4 h-4 text-[#C88A4A]" />
              </a>
            </motion.div>
          </div>

          {/* Desktop Right Column: Interactive Sanctuary Hotspot Pins + Focus Popover */}
          <div className="hidden md:flex lg:col-span-6 relative flex-col justify-between lg:block gap-3 lg:min-h-[430px] pt-2 lg:pt-0">
            <div className="flex flex-wrap gap-2.5 lg:contents">
              {DISCIPLINE_PINS.map((pin, idx) => {
                const isOpen = activePinId === pin.id;
                const isHighlighted = isOpen || pin.activeFor.includes(selectedId);
                return (
                  <motion.button
                    key={pin.id}
                    type="button"
                    onClick={() => handlePinClick(pin)}
                    aria-expanded={isOpen}
                    animate={{
                      y: isOpen ? 0 : isHighlighted ? [-2, 2, -2] : [0, -3, 0],
                      scale: isOpen ? 1.04 : isHighlighted ? 1.02 : 1,
                    }}
                    transition={{
                      y: { duration: 4.2 + idx * 0.6, repeat: Infinity, ease: "easeInOut" },
                      scale: { type: "spring", stiffness: 320, damping: 24 },
                    }}
                    className={`lg:absolute ${pin.desktopPos} inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-bold backdrop-blur-md border transition-all cursor-pointer ${
                      isOpen
                        ? "bg-[#173A2E] text-white border-[#C88A4A] ring-4 ring-[#C88A4A]/30 shadow-xl"
                        : isHighlighted
                          ? "bg-[#FAF8F5] text-[#173A2E] border-[#C88A4A] ring-4 ring-[#C88A4A]/20 shadow-lg"
                          : "bg-[#FAF8F5]/88 text-[#252A27]/85 border-[#1F4E3D]/18 hover:border-[#1F4E3D]/50 shadow-sm"
                    }`}
                  >
                    <span className="relative flex h-2.5 w-2.5 shrink-0">
                      {isHighlighted && (
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C88A4A] opacity-75" />
                      )}
                      <span
                        className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                          isHighlighted ? "bg-[#C88A4A]" : "bg-[#1F4E3D]/70"
                        }`}
                      />
                    </span>
                    <span>{pin.label}</span>
                  </motion.button>
                );
              })}
            </div>

            <AnimatePresence>
              {activePin && (
                <motion.div
                  key={activePin.id}
                  initial={{ opacity: 0, y: 12, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  className="lg:absolute lg:bottom-16 lg:left-4 w-full lg:max-w-sm rounded-3xl bg-[#FAF8F5]/95 backdrop-blur-xl border border-[#1F4E3D]/20 shadow-2xl p-5 space-y-3 z-30"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#C88A4A]">
                        <Sparkles className="w-3 h-3" />
                        <span>SANCTUARY FOCUS</span>
                      </span>
                      <h3 className="font-heading text-base font-extrabold text-[#173A2E] mt-0.5">
                        {activePin.label}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActivePinId(null)}
                      aria-label="Close focus details"
                      className="w-7 h-7 rounded-full bg-[#EEF3EF] hover:bg-[#1F4E3D]/15 flex items-center justify-center text-[#173A2E] cursor-pointer shrink-0"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-xs sm:text-sm text-[#252A27]/85 leading-relaxed">
                    {activePin.howCoachTrains}
                  </p>

                  <div className="rounded-2xl bg-[#EEF3EF]/80 border border-[#1F4E3D]/12 px-3.5 py-2.5">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#1F4E3D]">
                      Best For
                    </span>
                    <p className="text-xs text-[#252A27] mt-0.5 leading-snug">
                      {activePin.bestFor}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setActivePinId(null);
                      onBookGoal(activePin.passGoal);
                    }}
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-4 py-2.5 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <span>Book This Focus</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Trust Strip */}
        <div className="pt-4 border-t border-[#1F4E3D]/15 flex flex-wrap items-center justify-center sm:justify-between gap-2.5 sm:gap-4 text-xs sm:text-sm font-semibold text-[#173A2E]">
          {[
            "2010+ Established",
            "SAI & NIS Patiala Certified",
            "9-Step Individual Progress",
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
