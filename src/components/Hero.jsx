import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import { BRAND, HERO_GOALS } from "../data/dhwajamData";

export default function Hero({ onBookGoal }) {
  const [selectedId, setSelectedId] = useState(HERO_GOALS[0].id);
  const [videoFailed, setVideoFailed] = useState(false);
  const activeGoal = HERO_GOALS.find((g) => g.id === selectedId) || HERO_GOALS[0];
  const showHeroVideo = Boolean(import.meta.env.VITE_HAS_HERO_VIDEO) && !videoFailed;

  // Subtle mouse-tilt / parallax depth for the Botanical Garden artwork
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);
  const parallaxX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const parallaxY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="top"
      className="bg-[#FAF8F5] border-b border-[#1F4E3D]/10 py-10 sm:py-16 lg:py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Staggered Entrance */}
          <div className="lg:col-span-6 space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="font-heading text-4xl sm:text-5xl lg:text-[3.45rem] font-extrabold text-[#173A2E] leading-[1.08]"
            >
              Strength for Life. Move Better.{" "}
              <span className="text-[#1F4E3D]">Perform at Your Best.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="text-base sm:text-lg text-[#252A27]/80 leading-relaxed max-w-xl"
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
                          : "bg-white text-[#252A27] border-[#1F4E3D]/15 hover:border-[#1F4E3D]/45"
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
                    className="text-sm sm:text-base text-[#252A27]/75 leading-relaxed max-w-xl"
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
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-7 py-4 text-sm sm:text-base font-semibold transition-all hover:-translate-y-0.5 cursor-pointer shadow-sm"
              >
                <span>Book Your 1-on-1 Session</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={BRAND.founderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white hover:bg-[#EEF3EF] text-[#173A2E] border border-[#1F4E3D]/20 px-6 py-4 text-sm sm:text-base font-semibold transition-colors"
              >
                <span>Meet Coach Raju (lomadaraju.com)</span>
                <ArrowUpRight className="w-4 h-4 text-[#C88A4A]" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Seamless Botanical Garden Artwork + Parallax Depth + Outer Badges */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: 900 }}
            className="lg:col-span-6 relative pt-10 pb-10 sm:py-10 px-2"
          >
            <motion.div
              style={{ rotateX, rotateY, x: parallaxX, y: parallaxY }}
              className="relative w-full flex items-center justify-center"
            >
              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
                className="w-full flex items-center justify-center"
              >
                {showHeroVideo ? (
                  <video
                    src="/videos/hero-loop.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    onError={() => setVideoFailed(true)}
                    className="w-full max-w-[620px] h-auto object-contain mix-blend-multiply select-none"
                  />
                ) : (
                  <img
                    src="/images/hero-botanical.png"
                    alt="Dhwajam Botanical Garden coaching, yoga, and athletic movement sanctuary"
                    className="w-full max-w-[620px] h-auto object-contain mix-blend-multiply select-none"
                  />
                )}
              </motion.div>
            </motion.div>

            {/* 3 Staggered Floating Status Badges Around Outer Canopy/Corners */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: [0, -4, 0] }}
              transition={{
                opacity: { duration: 0.45, delay: 0.2 },
                y: { duration: 4.6, repeat: Infinity, ease: "easeInOut" },
              }}
              className="absolute top-0 left-2 sm:top-2 sm:left-3 inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-xs border border-[#1F4E3D]/15 px-3.5 py-1.5 text-[11px] sm:text-xs font-bold text-[#173A2E] shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-[#1F4E3D]" />
              <span>Coach Lomada Raju • NIS S&amp;C</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: [0, 4, 0] }}
              transition={{
                opacity: { duration: 0.45, delay: 0.3 },
                y: { duration: 5.2, repeat: Infinity, ease: "easeInOut" },
              }}
              className="absolute top-0 right-2 sm:top-2 sm:right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-xs border border-[#C88A4A]/40 px-3.5 py-1.5 text-[11px] sm:text-xs font-bold text-[#173A2E] shadow-sm"
            >
              <span>1-on-1 Assessment</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: [0, -3, 0] }}
              transition={{
                opacity: { duration: 0.45, delay: 0.4 },
                y: { duration: 4.8, repeat: Infinity, ease: "easeInOut" },
              }}
              className="absolute bottom-0 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:bottom-2 sm:right-3 inline-flex items-center gap-1.5 rounded-full bg-[#1F4E3D] text-white px-4 py-1.5 text-[11px] sm:text-xs font-semibold shadow-md whitespace-nowrap"
            >
              <MapPin className="w-3.5 h-3.5 text-[#C88A4A]" />
              <span>Botanical Garden, Hyderabad</span>
            </motion.div>
          </div>
        </div>

        {/* Bottom Trust Strip */}
        <div className="mt-10 pt-6 border-t border-[#1F4E3D]/10 flex flex-wrap items-center justify-center sm:justify-between gap-4 text-xs sm:text-sm font-semibold text-[#173A2E]">
          {[
            "2010+ Established",
            "SAI & NIS Patiala Certified",
            "9-Step Individual Progress",
          ].map((item) => (
            <span key={item} className="inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#C88A4A]" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
