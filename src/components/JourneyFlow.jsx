import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { JOURNEY_STEPS } from "../data/dhwajamContent";

export default function JourneyFlow({ onOpenBooking, onOpenPortal }) {
  return (
    <section id="how-it-works" className="py-20 sm:py-24 bg-[#EEF3EF]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-sm font-bold text-[#C87D32]">Your Simple 3-Step Journey</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#1C2B25] leading-tight">
            Calm, clear, and easy to stick with.
          </h2>
          <p className="mt-3 text-base text-[#52635C] leading-relaxed">
            Everything starts with a relaxed in-person conversation at Botanical Garden—and stays
            simple to follow from home.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {JOURNEY_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-[2rem] bg-white border border-[#1F4E3D]/10 shadow-sm hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-15px_rgba(31,78,61,0.12)] transition-all duration-500 p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <span className="inline-flex items-center justify-center rounded-full bg-[#EEF3EF] text-[#1F4E3D] px-4 py-1.5 text-xs font-bold">
                  {step.number}
                </span>
                <h3 className="mt-5 text-xl font-bold text-[#1C2B25] leading-snug">
                  {step.title}
                </h3>
                <p className="mt-3 text-base text-[#52635C] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Gentle CTA Row */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#2D6A54] text-white px-7 py-4 text-base font-semibold transition-colors shadow-sm cursor-pointer"
          >
            <span>Book Your First Visit</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onOpenPortal("member")}
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-white hover:bg-[#FAF8F5] text-[#1F4E3D] border border-[#1F4E3D]/20 px-6 py-4 text-base font-semibold transition-colors cursor-pointer"
          >
            Preview the Member Portal
          </button>
        </div>
      </div>
    </section>
  );
}
