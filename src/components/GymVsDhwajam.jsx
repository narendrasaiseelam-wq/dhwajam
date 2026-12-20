import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, MinusCircle } from "lucide-react";

const INDOOR_GYM_POINTS = [
  "Crowded AC rooms & loud music",
  "Generic workout charts copied for everyone",
  "One trainer splitting attention across 8–10 people",
  "Heavy lifting before checking stiffness or posture",
];

const DHWAJAM_POINTS = [
  "Fresh morning air under the trees at Botanical Garden",
  "Personal posture, mobility & breath check first",
  "100% 1-on-1 coaching directly from Coach Lomada Raju",
  "Safe, sustainable strength built around your body",
];

export default function GymVsDhwajam({ onBookSession }) {
  return (
    <section
      id="comparison"
      className="bg-[#F7F4EF] border-b border-[#D8D1C7] py-14 sm:py-20 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#1A1918]">
            Why open-air 1-on-1 beats a crowded gym floor.
          </h2>
          <p className="mt-2 text-base text-[#595550] leading-relaxed">
            No loud music, no guesswork, no sharing a trainer with ten people.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Left Card: Typical Indoor Gym */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl bg-[#F1ECE4] border border-[#D8D1C7] p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-5">
              <div className="pb-4 border-b border-[#D8D1C7]">
                <span className="font-heading text-lg font-bold text-[#1A1918]/80">
                  Typical Indoor Gym
                </span>
              </div>

              <ul className="space-y-3.5">
                {INDOOR_GYM_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm sm:text-[15px] text-[#595550] leading-relaxed"
                  >
                    <MinusCircle className="w-4 h-4 text-[#595550]/70 shrink-0 mt-1" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Card: Dhwajam • Botanical Garden */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl bg-[#23201E] text-[#F7F4EF] border border-[#23201E] p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-5">
              <div className="pb-4 border-b border-white/12 flex items-center justify-between gap-2">
                <span className="font-heading text-lg font-bold text-[#F7F4EF]">
                  Dhwajam • Botanical Garden
                </span>
                <span className="rounded-full bg-[#8E2430]/20 border border-[#8E2430]/50 px-3 py-0.5 text-[11px] font-semibold text-[#F6E9EB]">
                  1-on-1 Sanctuary
                </span>
              </div>

              <ul className="space-y-3.5">
                {DHWAJAM_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm sm:text-[15px] text-[#F7F4EF]/90 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#8E2430] shrink-0 mt-1" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-white/12">
              <motion.button
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onBookSession()}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#F6E9EB] hover:text-[#8E2430] transition-colors cursor-pointer"
              >
                <span>Book Your 1-on-1 Session</span>
                <ArrowRight className="w-4 h-4 text-[#8E2430]" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
