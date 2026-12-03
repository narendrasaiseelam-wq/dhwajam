import { motion } from "framer-motion";
import { ArrowRight, Award, Heart, Sun, Users } from "lucide-react";
import { HELP_CARDS } from "../data/dhwajamContent";

const CARD_ICONS = {
  heart: Heart,
  sun: Sun,
  users: Users,
  award: Award,
};

export default function WhoWeHelp({ onSelectPlan }) {
  return (
    <section id="how-we-help" className="py-20 sm:py-24 bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="text-sm font-bold text-[#C87D32]">How Dhwajam Helps You</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#1C2B25] leading-tight">
            Thoughtful care for every stage of life.
          </h2>
          <p className="mt-3 text-base text-[#52635C] leading-relaxed">
            No loud gyms, no confusing routines—just warm, personal guidance tailored to your body
            and daily schedule.
          </p>
        </motion.div>

        {/* 4 Spacious, Friendly White Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {HELP_CARDS.map((card, idx) => {
            const Icon = CARD_ICONS[card.icon] || Heart;
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group rounded-[2rem] bg-white border border-[#1F4E3D]/10 shadow-sm hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-15px_rgba(31,78,61,0.12)] transition-all duration-500 p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#EEF3EF] text-[#1F4E3D] flex items-center justify-center group-hover:bg-[#1F4E3D] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>

                  <p className="mt-5 text-xs font-semibold text-[#C87D32]">{card.audience}</p>
                  <h3 className="mt-1.5 text-2xl font-bold text-[#1C2B25] leading-snug">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-base text-[#52635C] leading-relaxed">
                    {card.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {card.highlights.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-[#FAF8F5] border border-[#1F4E3D]/10 px-3.5 py-1.5 text-xs font-semibold text-[#1F4E3D]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-[#1F4E3D]/8">
                  <button
                    type="button"
                    onClick={() => onSelectPlan({ plan: card.title })}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#1F4E3D] hover:text-[#C87D32] transition-colors cursor-pointer"
                  >
                    <span>Book a visit for this</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
