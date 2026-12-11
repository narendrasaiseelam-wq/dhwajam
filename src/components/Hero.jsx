import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import { BRAND, HERO_GOALS } from "../data/dhwajamData";

const DISCIPLINE_PINS = [
  {
    id: "mobility-posture",
    label: "1-on-1 Mobility & Posture",
    targetGoalId: "mobility",
    activeFor: ["mobility", "executive"],
    desktopPos: "lg:top-6 lg:left-4",
  },
  {
    id: "sports-yoga",
    label: "Sports Yoga & Breathwork",
    targetGoalId: "mobility",
    activeFor: ["mobility"],
    desktopPos: "lg:top-16 lg:right-4",
  },
  {
    id: "strength-agility",
    label: "Functional Strength & Agility",
    targetGoalId: "athletic",
    activeFor: ["athletic", "youth"],
    desktopPos: "lg:bottom-4 lg:right-6",
  },
];

export default function Hero({ onBookGoal }) {
  const [selectedId, setSelectedId] = useState(HERO_GOALS[0].id);
  const [videoFailed, setVideoFailed] = useState(false);
  const [activeSlot, setActiveSlot] = useState("A");

  const videoARef = useRef(null);
  const videoBRef = useRef(null);
  const crossfadingRef = useRef(false);

  const activeGoal = HERO_GOALS.find((g) => g.id === selectedId) || HERO_GOALS[0];

  // Start primary layer A cleanly on mount
  useEffect(() => {
    const vidA = videoARef.current;
    if (!vidA) return;
    vidA.play().catch(() => {});
  }, []);

  const triggerCrossfade = (currentSlot) => {
    if (crossfadingRef.current) return;
    const nextSlot = currentSlot === "A" ? "B" : "A";
    const nextVideo = nextSlot === "A" ? videoARef.current : videoBRef.current;
    if (!nextVideo) return;

    crossfadingRef.current = true;
    nextVideo.currentTime = 0;
    nextVideo.play().catch(() => {});
    setActiveSlot(nextSlot);

    setTimeout(() => {
      crossfadingRef.current = false;
    }, 950);
  };

  const handleTimeUpdate = (slot) => {
    if (slot !== activeSlot || crossfadingRef.current) return;
    const video = slot === "A" ? videoARef.current : videoBRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 1.2) return;

    if (video.duration - video.currentTime <= 0.85) {
      triggerCrossfade(slot);
    }
  };

  return (
    <section
      id="top"
      className="relative bg-[#FAF8F5] border-b border-[#1F4E3D]/10 min-h-[640px] lg:min-h-[700px] flex flex-col justify-between overflow-hidden"
    >
      {/* Dual-Layer Seamless Crossfade Ambient Video + Corner Crop */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {!videoFailed ? (
          <>
            <video
              ref={videoARef}
              muted
              playsInline
              preload="auto"
              poster="/images/hero-sanctuary.png"
              onTimeUpdate={() => handleTimeUpdate("A")}
              onEnded={() => triggerCrossfade("A")}
              onError={() => setVideoFailed(true)}
              className={`absolute inset-0 w-full h-full object-cover object-center scale-[1.09] transition-opacity duration-[800ms] ease-in-out ${
                activeSlot === "A" ? "opacity-100" : "opacity-0"
              }`}
            >
              <source src="/videos/hero-living.mp4" type="video/mp4" />
            </video>

            <video
              ref={videoBRef}
              muted
              playsInline
              preload="auto"
              poster="/images/hero-sanctuary.png"
              onTimeUpdate={() => handleTimeUpdate("B")}
              onEnded={() => triggerCrossfade("B")}
              onError={() => setVideoFailed(true)}
              className={`absolute inset-0 w-full h-full object-cover object-center scale-[1.09] transition-opacity duration-[800ms] ease-in-out ${
                activeSlot === "B" ? "opacity-100" : "opacity-0"
              }`}
            >
              <source src="/videos/hero-living.mp4" type="video/mp4" />
            </video>
          </>
        ) : (
          <img
            src="/images/hero-sanctuary.png"
            alt="Botanical Garden movement sanctuary"
            className="w-full h-full object-cover object-center scale-[1.09]"
          />
        )}

        {/* Tightened Directional Warm Ivory Contrast Wash */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F5] via-[#FAF8F5]/90 to-[#FAF8F5]/30 lg:bg-gradient-to-r lg:from-[#FAF8F5] lg:via-[#FAF8F5]/92 lg:via-38% lg:to-transparent lg:to-72%" />
      </div>

      {/* Foreground Content Layer (pt-24 clears sticky navbar cleanly) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-24 pb-8 sm:pt-24 sm:pb-10 w-full flex-1 flex flex-col justify-between gap-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Sharp Readable Copy & Interactive Goal Pills */}
          <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 self-start rounded-full bg-[#C88A4A]/15 border border-[#C88A4A]/45 px-3.5 py-1.5 text-[11px] font-extrabold tracking-[0.16em] uppercase text-[#8A5A25]"
            >
              <MapPin className="w-3.5 h-3.5 text-[#C88A4A]" />
              <span>BOTANICAL GARDEN • HYDERABAD</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#173A2E] leading-[1.07]"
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

            {/* 4 Interactive Goal Selector Pills */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="space-y-3 pt-1"
            >
              <div className="flex flex-wrap gap-2">
                {HERO_GOALS.map((goal) => {
                  const isActive = goal.id === selectedId;
                  return (
                    <motion.button
                      key={goal.id}
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setSelectedId(goal.id)}
                      className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                        isActive
                          ? "text-white border-[#1F4E3D]"
                          : "bg-white/95 text-[#252A27] border-[#1F4E3D]/15 hover:border-[#1F4E3D]/45 shadow-2xs"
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
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
            >
              <button
                type="button"
                onClick={() => onBookGoal(activeGoal.passGoal)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-7 py-4 text-sm sm:text-base font-semibold transition-all hover:-translate-y-0.5 cursor-pointer shadow-md"
              >
                <span>Book Your 1-on-1 Session</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={BRAND.founderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white/95 hover:bg-[#EEF3EF] text-[#173A2E] border border-[#1F4E3D]/20 px-6 py-4 text-sm sm:text-base font-semibold transition-colors shadow-2xs"
              >
                <span>Meet Coach Raju (lomadaraju.com)</span>
                <ArrowUpRight className="w-4 h-4 text-[#C88A4A]" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Interactive Sanctuary Discipline Pins (Synced With Goal Pills) */}
          <div className="lg:col-span-6 relative flex flex-wrap lg:block gap-2.5 lg:min-h-[420px] pt-2 lg:pt-0">
            {DISCIPLINE_PINS.map((pin, idx) => {
              const isHighlighted = pin.activeFor.includes(selectedId);
              return (
                <motion.button
                  key={pin.id}
                  type="button"
                  onClick={() => setSelectedId(pin.targetGoalId)}
                  animate={{
                    y: isHighlighted ? [-2, 2, -2] : [0, -3, 0],
                    scale: isHighlighted ? 1.03 : 1,
                  }}
                  transition={{
                    y: { duration: 4.2 + idx * 0.6, repeat: Infinity, ease: "easeInOut" },
                    scale: { type: "spring", stiffness: 320, damping: 24 },
                  }}
                  className={`lg:absolute ${pin.desktopPos} inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-bold backdrop-blur-md border transition-all cursor-pointer ${
                    isHighlighted
                      ? "bg-[#FAF8F5] text-[#173A2E] border-[#C88A4A] ring-4 ring-[#C88A4A]/25 shadow-lg"
                      : "bg-[#FAF8F5]/85 text-[#252A27]/85 border-[#1F4E3D]/18 hover:border-[#1F4E3D]/50 shadow-sm"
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
        </div>

        {/* Bottom Trust Strip */}
        <div className="pt-5 border-t border-[#1F4E3D]/15 flex flex-wrap items-center justify-center sm:justify-between gap-4 text-xs sm:text-sm font-semibold text-[#173A2E]">
          {[
            "2010+ Established",
            "SAI & NIS Patiala Certified",
            "9-Step Individual Progress",
          ].map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F5]/85 backdrop-blur-xs px-3 py-1"
            >
              <CheckCircle2 className="w-4 h-4 text-[#C88A4A]" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
