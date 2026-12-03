import { motion } from "framer-motion";
import { WORKFLOW_STEPS } from "../data/studioData";

export default function WorkflowStrip() {
  return (
    <section
      id="how-it-works"
      className="py-16 sm:py-22 bg-[#121417] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#10B981]">
              HOW IT WORKS
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
              From First Visit to Tracked Progress.
            </h2>
          </div>
          <p className="text-sm text-white/65 max-w-md">
            Offline precision meets effortless digital continuity—designed for real schedules.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WORKFLOW_STEPS.map((item, idx) => {
            const isTeal = item.accent === "teal";
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="relative rounded-2xl bg-[#1A1D23] border border-white/10 p-6 flex flex-col justify-between hover:border-white/25 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`inline-flex items-center justify-center rounded-xl px-3 py-1 font-display text-xs font-bold ${
                        isTeal
                          ? "bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30"
                          : "bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30"
                      }`}
                    >
                      STEP {item.step}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isTeal ? "bg-[#10B981]" : "bg-[#F59E0B]"
                      }`}
                    />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-white/70 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
