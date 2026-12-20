import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Compass, HeartPulse, LayoutDashboard, Trees } from "lucide-react";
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

export default function VisionGallery() {
  const visionCardRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: visionCardRef,
    offset: ["start end", "end start"],
  });
  const contourY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  return (
    <section
      id="vision"
      className="bg-[#F1ECE4] border-b border-[#D8D1C7] py-16 sm:py-24 scroll-mt-[72px]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        {/* Signature High-Contrast Charcoal "Our Vision" Banner */}
        <div
          ref={visionCardRef}
          className="relative rounded-2xl bg-[#1A1918] text-[#F7F4EF] border border-[#1A1918] overflow-hidden p-7 sm:p-10 lg:p-12"
        >
          <motion.svg
            style={{ y: contourY }}
            aria-hidden="true"
            viewBox="0 0 800 400"
            className="pointer-events-none absolute -right-24 -top-24 w-[520px] h-[520px] opacity-[0.14] text-[#8E2430]"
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
              <span className="inline-flex items-center gap-2 rounded-full bg-[#8E2430]/20 border border-[#8E2430]/50 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#F6E9EB]">
                <Compass className="w-3.5 h-3.5 text-[#8E2430]" />
                <span>Our Vision</span>
              </span>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[-0.01em] text-[#F7F4EF] leading-[1.02]">
                Science-backed strength &amp; sports yoga out of crowded gyms and into nature.
              </h2>
            </div>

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
                    className="rounded-xl bg-white/[0.05] border border-white/12 p-5 sm:p-6 space-y-3"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#8E2430]/20 border border-[#8E2430]/40 text-[#8E2430] flex items-center justify-center">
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

        {/* Sanctuary Atmosphere: Motion Video + Low-Lunge Skeletal Alignment Study */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h3 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-[-0.01em] text-[#1A1918]">
                Inside The Sanctuary Atmosphere
              </h3>
            </div>
            <a
              href={BRAND.founderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#8E2430] hover:text-[#701B25] transition-colors"
            >
              <span>View Coach Raju&rsquo;s career milestones at lomadaraju.com</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Animated Sanctuary Motion Loop */}
            <div className="lg:col-span-7 rounded-xl overflow-hidden bg-[#F7F4EF] border border-[#D8D1C7] flex flex-col">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1A1918]">
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover scale-[1.12] origin-top-left"
                >
                  <source src="/media/sanctuary-motion.mp4" type="video/mp4" />
                </video>
              </div>
              <div className="p-5 flex items-center justify-between gap-4 border-t border-[#D8D1C7]">
                <div>
                  <p className="font-heading text-sm sm:text-base font-bold text-[#1A1918]">
                    Open-Air Botanical Garden Floor
                  </p>
                  <p className="text-xs sm:text-sm text-[#595550] mt-0.5">
                    Calm morning light, natural shade, and uninterrupted 1-on-1 coaching focus.
                  </p>
                </div>
                <span className="hidden sm:inline-flex items-center rounded-full bg-[#F6E9EB] border border-[#D8D1C7] px-3 py-1 text-[11px] font-semibold text-[#8E2430] shrink-0">
                  Live Loop
                </span>
              </div>
            </div>

            {/* Skeletal Low-Lunge Coaching Guide */}
            <div className="lg:col-span-5 rounded-xl overflow-hidden bg-[#F7F4EF] border border-[#D8D1C7] flex flex-col">
              <div className="relative aspect-[4/3] lg:aspect-auto lg:flex-1 min-h-[260px] w-full overflow-hidden bg-[#1A1918]">
                <img
                  src="/media/lunge-skeletal-guide.png"
                  alt="Hands-on 1-on-1 low lunge spinal alignment and core bracing guidance inside the wooden pavilion"
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-5 border-t border-[#D8D1C7]">
                <p className="font-heading text-sm sm:text-base font-bold text-[#1A1918]">
                  Precision Cueing &amp; Alignment
                </p>
                <p className="text-xs sm:text-sm text-[#595550] mt-0.5">
                  Hands-on ribcage, hip, and spine checks ensure every repetition builds resilience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
