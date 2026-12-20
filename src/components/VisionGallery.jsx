import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  HeartPulse,
  LayoutDashboard,
  Trees,
  X,
  ZoomIn,
} from "lucide-react";
import { BRAND } from "../data/dhwajamData";

const VISION_PILLARS = [
  {
    icon: Trees,
    title: "Nature as the Training Floor",
    description:
      "Fresh air, open space, and focused 1-on-1 coaching inside Hyderabad's Botanical Garden.",
  },
  {
    icon: HeartPulse,
    title: "Longevity Before Intensity",
    description:
      "Fixing posture, joint mobility, and breathing first so strength stays with you for decades.",
  },
  {
    icon: LayoutDashboard,
    title: "Habits That Last Beyond the Hour",
    description:
      "Practical Indian nutrition, daily mobility drills, and regular WhatsApp check-ins with Coach Raju.",
  },
];

/* Non-identifiable training-form & facility photos only */
const SANCTUARY_GALLERY = [
  {
    id: "sg1",
    title: "Controlled Strength Technique",
    caption: "Focused strength work built around clean alignment and joint safety.",
    image: "/images/barbell-strength-session.jpg",
    objectPos: "object-[50%_20%]",
  },
  {
    id: "sg2",
    title: "Conditioning Floor",
    caption: "Structured 1-on-1 conditioning environment free from crowded gym rush.",
    image: "/images/academy-gym-conditioning.jpg",
    objectPos: "object-[50%_20%]",
  },
  {
    id: "sg3",
    title: "Outdoor Speed & Endurance",
    caption: "Open-air movement, agility, and stamina sessions.",
    image: "/images/academy-track-conditioning.jpg",
    objectPos: "object-[50%_20%]",
  },
  {
    id: "sg4",
    title: "Guided Recovery & Mobility",
    caption: "Post-session stretching and sports yoga to restore ease of movement.",
    image: "/images/court-recovery-stretch.jpg",
    objectPos: "object-[20%_50%]",
  },
];

export default function VisionGallery() {
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const visionCardRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: visionCardRef,
    offset: ["start end", "end start"],
  });
  const contourY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  const activeItem = lightboxIdx !== null ? SANCTUARY_GALLERY[lightboxIdx] : null;

  const showPrev = () => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev - 1 + SANCTUARY_GALLERY.length) % SANCTUARY_GALLERY.length
    );
  };

  const showNext = () => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev + 1) % SANCTUARY_GALLERY.length
    );
  };

  useEffect(() => {
    if (lightboxIdx === null) return undefined;
    const handleKey = (e) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIdx]);

  return (
    <section
      id="vision"
      className="bg-[#EFECE6] border-b border-[#DCD6CC] py-16 sm:py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        {/* Signature Obsidian Clay "Our Vision" Showcase Card */}
        <div
          ref={visionCardRef}
          className="relative rounded-3xl bg-[#23201E] text-[#F7F4EF] border border-[#23201E] overflow-hidden p-7 sm:p-10 lg:p-12"
        >
          {/* Subtle Botanical Contour Lines with Scroll-Linked Depth */}
          <motion.svg
            style={{ y: contourY }}
            aria-hidden="true"
            viewBox="0 0 800 400"
            className="pointer-events-none absolute -right-24 -top-24 w-[520px] h-[520px] opacity-[0.12] text-[#B5485D]"
            fill="none"
          >
            <circle cx="400" cy="200" r="110" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="400" cy="200" r="180" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="400" cy="200" r="250" stroke="currentColor" strokeWidth="1" />
            <path
              d="M120 340 C 260 220, 440 220, 680 80"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="6 8"
            />
          </motion.svg>

          <div className="relative z-10 space-y-8">
            <div className="max-w-4xl space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#B5485D]/20 border border-[#B5485D]/50 px-3.5 py-1.5 text-xs font-semibold text-[#F4E5E8]">
                <Compass className="w-3.5 h-3.5 text-[#B5485D]" />
                <span>Our Vision</span>
              </span>

              <h2 className="font-heading text-2xl sm:text-3xl lg:text-[2.15rem] font-bold tracking-[-0.025em] text-[#F7F4EF] leading-snug">
                To bring disciplined, science-backed strength and sports yoga out of crowded gyms
                and into nature&mdash;so athletes perform longer and everyday people live stronger
                without pain.
              </h2>
            </div>

            {/* 3 Concrete Vision Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {VISION_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="rounded-2xl bg-white/[0.06] backdrop-blur-xs border border-white/12 p-5 sm:p-6 space-y-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#B5485D]/20 border border-[#B5485D]/40 text-[#B5485D] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-heading text-base sm:text-lg font-bold text-[#F7F4EF]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#F7F4EF]/80 leading-relaxed">
                      {pillar.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Interactive Sanctuary Gallery */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#1E1D1B]">
              Inside the training atmosphere
            </h3>
            <a
              href={BRAND.founderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#B5485D] hover:text-[#913548] transition-colors"
            >
              <span>View Coach Raju&rsquo;s tournament milestones at lomadaraju.com</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SANCTUARY_GALLERY.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setLightboxIdx(idx)}
                className="group text-left rounded-2xl overflow-hidden bg-[#F7F4EF] border border-[#DCD6CC] hover:border-[#E5C9CE] transition-colors cursor-pointer flex flex-col"
              >
                <div className="p-2 pb-0">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#EFECE6]">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className={`w-full h-full object-cover ${item.objectPos} group-hover:scale-105 transition-transform duration-500`}
                    />
                    <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-[#F7F4EF]/90 text-[#1E1D1B] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-4 h-4" />
                    </span>
                  </div>
                </div>
                <div className="p-4 space-y-1">
                  <span className="block font-heading text-sm font-bold text-[#1E1D1B]">
                    {item.title}
                  </span>
                  <span className="block text-xs text-[#5C5852] leading-snug">
                    {item.caption}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Lightbox Modal with Prev / Next Navigation */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 bg-[#23201E]/88 backdrop-blur-xs p-4 flex items-center justify-center"
          >
            <motion.div
              key={activeItem.id}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-2xl overflow-hidden bg-white border border-[#DCD6CC]"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close image preview"
                className="absolute top-3 right-3 z-20 min-w-[40px] min-h-[40px] rounded-full bg-[#F7F4EF]/95 hover:bg-white text-[#1E1D1B] border border-[#DCD6CC] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Prev / Next Navigation Arrows */}
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 min-w-[44px] min-h-[44px] rounded-full bg-[#F7F4EF]/92 hover:bg-white text-[#1E1D1B] border border-[#DCD6CC] flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 min-w-[44px] min-h-[44px] rounded-full bg-[#F7F4EF]/92 hover:bg-white text-[#1E1D1B] border border-[#DCD6CC] flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="w-full max-h-[70vh] object-contain bg-[#F7F4EF]"
              />

              <div className="p-4 sm:p-5 bg-white border-t border-[#DCD6CC] flex items-center justify-between gap-4">
                <div>
                  <p className="font-heading text-base font-bold text-[#1E1D1B]">
                    {activeItem.title}
                  </p>
                  <p className="text-xs sm:text-sm text-[#5C5852] mt-0.5">
                    {activeItem.caption}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#B5485D] shrink-0">
                  0{lightboxIdx + 1} / 0{SANCTUARY_GALLERY.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
