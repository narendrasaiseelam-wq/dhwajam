import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, CheckCircle2, Leaf, MapPin } from "lucide-react";
import { BRAND } from "../data/dhwajamData";

const SANCTUARY_PILLARS = [
  {
    id: "mobility-posture",
    label: "1-on-1 Mobility & Posture",
    shortLabel: "Mobility & Posture",
    desktopPos: "lg:top-8 lg:left-4",
    practice:
      "Every journey begins with unhurried spine, hip, and shoulder screening—using gentle stall-bar decompression and joint-range drills to unwind years of desk stiffness.",
    whyItWorks:
      "Restoring clean alignment before adding load lets stiff backs, necks, and knees heal naturally instead of compensating.",
  },
  {
    id: "sports-yoga",
    label: "Sports Yoga & Breathwork",
    shortLabel: "Sports Yoga",
    desktopPos: "lg:top-20 lg:right-4",
    practice:
      "Rooted in M.Sc. Sports Yoga and open-air nasal pranayama beneath Botanical Garden's canopy—pairing active flexibility with calm nervous-system recovery.",
    whyItWorks:
      "Slow, structured breathing lowers workday cortisol, deepens sleep quality, and accelerates tissue recovery between sessions.",
  },
  {
    id: "strength-agility",
    label: "Functional Strength & Agility",
    shortLabel: "Strength & Agility",
    desktopPos: "lg:bottom-8 lg:right-6",
    practice:
      "Applies SAI & NIS Patiala conditioning science through bodyweight mastery, kettlebells, resistance bands, and natural outdoor footwork—never ego-lifting.",
    whyItWorks:
      "Builds resilient, balanced strength that translates directly into pain-free daily living, youth coordination, and athletic longevity.",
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
    <div className="absolute inset-0 bg-gradient-to-br from-[#DCE8DF] via-[#E8EFE9] to-[#F4EFE6]">
      {/* Exact Frame 0 Canvas Snapshot Layer */}
      <canvas
        ref={snapshotCanvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.09]"
      />

      <div
        className={`absolute inset-0 transition-opacity duration-300 ${
          videoReady ? "opacity-100" : "opacity-0"
        }`}
      >
        <video
          ref={videoARef}
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.09]"
        >
          <source src="/videos/hero-living.mp4" type="video/mp4" />
        </video>

        <video
          ref={videoBRef}
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.09]"
        >
          <source src="/videos/hero-living.mp4" type="video/mp4" />
        </video>
      </div>
    </div>
  );
}

export default function Hero() {
  const [activePillarId, setActivePillarId] = useState(SANCTUARY_PILLARS[0].id);

  const activePillar =
    SANCTUARY_PILLARS.find((p) => p.id === activePillarId) || SANCTUARY_PILLARS[0];

  const scrollToMethod = () => {
    const target =
      document.getElementById("method") || document.getElementById("roadmap");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      className="relative bg-[#FAF8F5] border-b border-[#1F4E3D]/10 md:min-h-[650px] lg:min-h-[720px] flex flex-col justify-between overflow-hidden"
    >
      {/* Desktop Full-Bleed Living Botanical Garden Background */}
      <div className="hidden md:block absolute inset-0 overflow-hidden pointer-events-none">
        <DualLayerSanctuaryVideo />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#FAF8F5] via-[#FAF8F5]/94 via-42% to-transparent to-76%" />
      </div>

      {/* Foreground Content Layer */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-5 pb-8 md:pt-24 md:pb-10 w-full flex-1 flex flex-col justify-between gap-7 md:gap-10">
        {/* Mobile-Only Living Botanical Garden Window (< md) */}
        <div className="md:hidden">
          <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#1F4E3D]/18 shadow-md bg-[#E8EFE9]">
            <DualLayerSanctuaryVideo />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#173A2E]/60 to-transparent pointer-events-none" />
            <div className="absolute inset-x-3 bottom-3 z-10 flex justify-center">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F5]/92 backdrop-blur-md border border-[#C88A4A]/50 px-3.5 py-1.5 text-[11px] font-bold text-[#173A2E] shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#C88A4A] shrink-0" />
                <span>Botanical Garden • Kondapur, Hyderabad</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Warm Story-First Editorial Introduction + 3-Pillar Explorer */}
          <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 self-start rounded-full bg-[#C88A4A]/14 border border-[#C88A4A]/45 px-3.5 py-1.5 text-[10px] sm:text-[11px] font-extrabold tracking-[0.16em] uppercase text-[#8A5A25]"
            >
              <MapPin className="w-3.5 h-3.5 text-[#C88A4A] shrink-0" />
              <span>DHWAJAM SANCTUARY • BOTANICAL GARDEN, HYDERABAD</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="text-4xl sm:text-5xl lg:text-[3.55rem] font-bold text-[#1F4E3D] leading-[1.1] tracking-tight"
            >
              Where Breath Meets Natural Strength.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="text-sm sm:text-base text-[#252A27]/85 leading-relaxed max-w-xl"
            >
              Founded in 2010 by SAI &amp; NIS Patiala certified coach Lomada Raju, Dhwajam is an
              open-air strength, mobility, and sports yoga sanctuary inside Hyderabad&rsquo;s
              Botanical Garden&mdash;built to help everyday bodies, athletes, and focused minds move
              pain-free without crowded gyms or loud machines.
            </motion.p>

            {/* Interactive "Three Pillars of Dhwajam" Switcher */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="space-y-3 pt-1"
            >
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#747B76]">
                <Leaf className="w-3.5 h-3.5 text-[#C88A4A]" />
                <span>Three Pillars of Dhwajam</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {SANCTUARY_PILLARS.map((pillar) => {
                  const isActive = pillar.id === activePillarId;
                  return (
                    <motion.button
                      key={pillar.id}
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setActivePillarId(pillar.id)}
                      className={`relative min-h-[44px] rounded-full px-4 py-2 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                        isActive
                          ? "text-white border-[#1F4E3D]"
                          : "bg-white/95 text-[#252A27] border-[#1F4E3D]/18 hover:border-[#1F4E3D]/50 shadow-2xs"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-pillar-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#1F4E3D]"
                        />
                      )}
                      <span className="relative z-10">{pillar.label}</span>
                    </motion.button>
                  );
                })}
              </div>

              {/* Concise, Informative Sanctuary Insight Card */}
              <div className="rounded-3xl bg-white/92 backdrop-blur-md border border-[#1F4E3D]/15 shadow-sm p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePillar.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-2.5"
                  >
                    <p className="text-sm text-[#173A2E] font-medium leading-relaxed">
                      {activePillar.practice}
                    </p>
                    <p className="text-xs sm:text-sm text-[#52635C] leading-relaxed border-t border-[#1F4E3D]/10 pt-2.5">
                      <span className="font-bold text-[#C88A4A] uppercase tracking-wider text-[10px] mr-1.5">
                        Why It Works:
                      </span>
                      {activePillar.whyItWorks}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Calm Invitation-Style Navigation Links (Zero Pushy Sales CTAs) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 pt-1"
            >
              <button
                type="button"
                onClick={scrollToMethod}
                className="inline-flex items-center gap-2 self-start min-h-[44px] rounded-full bg-[#EEF3EF] hover:bg-[#1F4E3D] text-[#1F4E3D] hover:text-white border border-[#1F4E3D]/25 px-5 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <span>See How We Rebuild Strength (9-Step Method)</span>
                <ArrowDown className="w-4 h-4 shrink-0" />
              </button>

              <a
                href={BRAND.founderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 self-start text-xs sm:text-sm font-semibold text-[#173A2E]/80 hover:text-[#C88A4A] transition-colors py-1"
              >
                <span>About Coach Lomada Raju</span>
                <ArrowUpRight className="w-4 h-4 text-[#C88A4A]" />
              </a>
            </motion.div>
          </div>

          {/* Desktop Right Column: Synced Interactive Garden Pins */}
          <div className="hidden md:flex lg:col-span-6 relative flex-col justify-between lg:block gap-3 lg:min-h-[430px] pt-2 lg:pt-0">
            <div className="flex flex-wrap gap-2.5 lg:contents">
              {SANCTUARY_PILLARS.map((pillar, idx) => {
                const isSelected = pillar.id === activePillarId;
                return (
                  <motion.button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillarId(pillar.id)}
                    aria-pressed={isSelected}
                    animate={{
                      y: isSelected ? [-2, 2, -2] : [0, -3, 0],
                      scale: isSelected ? 1.04 : 1,
                    }}
                    transition={{
                      y: { duration: 4.2 + idx * 0.6, repeat: Infinity, ease: "easeInOut" },
                      scale: { type: "spring", stiffness: 320, damping: 24 },
                    }}
                    className={`lg:absolute ${pillar.desktopPos} inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-bold backdrop-blur-md border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#173A2E] text-white border-[#C88A4A] ring-4 ring-[#C88A4A]/25 shadow-xl"
                        : "bg-[#FAF8F5]/90 text-[#173A2E] border-[#1F4E3D]/20 hover:border-[#C88A4A] shadow-sm"
                    }`}
                  >
                    <span className="relative flex h-2.5 w-2.5 shrink-0">
                      {isSelected && (
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C88A4A] opacity-75" />
                      )}
                      <span
                        className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                          isSelected ? "bg-[#C88A4A]" : "bg-[#1F4E3D]/70"
                        }`}
                      />
                    </span>
                    <span>{pillar.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Quiet 3-Item Heritage Strip */}
        <div className="pt-4 border-t border-[#1F4E3D]/15 flex flex-wrap items-center justify-center sm:justify-between gap-2.5 sm:gap-4 text-xs sm:text-sm font-semibold text-[#173A2E]">
          {[
            "Est. 2010 in Hyderabad",
            "SAI & NIS Patiala Certified",
            "100% Personal 1-on-1 Guidance",
          ].map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F5]/88 backdrop-blur-xs px-3 py-1"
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
