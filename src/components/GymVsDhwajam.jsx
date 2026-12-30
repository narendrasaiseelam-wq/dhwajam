import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, MinusCircle } from "lucide-react";

const ROWS = [
  {
    dimension: "Goal",
    regular: "Isolated muscles for looks",
    dhwajam: "Power, posture & pain-free movement",
  },
  {
    dimension: "Assessment",
    regular: "Straight into heavy weights",
    dhwajam: "1-on-1 posture & joint screen first",
  },
  {
    dimension: "Back & Knee Pain",
    regular: "Skips moves or worsens stiffness",
    dhwajam: "Targets root cause safely",
  },
  {
    dimension: "Coaching Ratio",
    regular: "1 trainer for 8–12 people",
    dhwajam: "1-on-1 reviews + supervised plans",
  },
  {
    dimension: "Environment",
    regular: "Closed AC rooms & loud music",
    dhwajam: "Open-air Botanical Garden",
  },
];

export default function GymVsDhwajam({ onBookSession }) {
  return (
    <section
      id="comparison"
      className="bg-[#F7F4EF] border-b border-[#D8D1C7] py-14 sm:py-20 scroll-mt-[72px]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 space-y-7">
        <div className="max-w-xl">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#1A1918]">
            Regular Gym vs. Dhwajam S&amp;C
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#595550]">
            The core difference, scannable in three seconds.
          </p>
        </div>

        {/* Single Clean High-Contrast Rounded-2xl Split Container */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl overflow-hidden border border-[#D8D1C7] grid grid-cols-1 md:grid-cols-2"
        >
          {/* Left: Muted Regular Gym */}
          <div className="bg-[#F1ECE4] p-6 sm:p-8 flex flex-col">
            <div className="pb-4 mb-2 border-b border-[#D8D1C7]">
              <span className="font-heading text-lg font-bold text-[#595550]">Regular Gym</span>
            </div>
            <div className="divide-y divide-[#D8D1C7]">
              {ROWS.map((row) => (
                <div key={row.dimension} className="py-3.5 flex items-start gap-3">
                  <MinusCircle className="w-4 h-4 text-[#595550]/65 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <span className="block text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#595550]">
                      {row.dimension}
                    </span>
                    <span className="block text-sm text-[#595550]">{row.regular}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Bold Dark Charcoal Dhwajam S&C */}
          <div className="bg-[#141312] text-[#F7F4EF] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="pb-4 mb-2 border-b border-white/12 flex items-center justify-between gap-2">
                <span className="font-heading text-lg font-bold text-[#F7F4EF]">
                  Dhwajam S&amp;C
                </span>
                <span className="rounded-full bg-[#8E2430] px-2.5 py-0.5 text-[10.5px] font-semibold text-white">
                  Guided S&amp;C
                </span>
              </div>
              <div className="divide-y divide-white/10">
                {ROWS.map((row) => (
                  <div key={row.dimension} className="py-3.5 flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#8E2430] shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <span className="block text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#F6E9EB]/70">
                        {row.dimension}
                      </span>
                      <span className="block text-sm font-medium text-[#F7F4EF]">
                        {row.dhwajam}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 mt-3 border-t border-white/12">
              <button
                type="button"
                onClick={() => onBookSession()}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#F6E9EB] hover:text-white active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>Experience Guided S&amp;C</span>
                <ArrowRight className="w-4 h-4 text-[#8E2430]" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
