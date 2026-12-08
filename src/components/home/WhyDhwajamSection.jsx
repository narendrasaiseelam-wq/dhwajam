import { motion } from "framer-motion";

const REASONS = [
  {
    number: "01",
    title: "Experienced coaching since 2010",
    detail:
      "Led by Coach Lomada Raju, whose work spans Railways, Hyderabad Cricket Association, Indian National Badminton Team, PBL, and CCL.",
  },
  {
    number: "02",
    title: "Personalised before intense",
    detail:
      "Every program begins with an assessment of movement quality, posture, and current capacity before increasing training load.",
  },
  {
    number: "03",
    title: "Structured 9-step progression",
    detail:
      "From Assess and Analyse through Train, Monitor, Recover, Adapt, Perform, and Review—nothing is left to guesswork.",
  },
  {
    number: "04",
    title: "Natural Botanical Garden setting",
    detail:
      "Located inside Botanical Garden, Kondapur, Gachibowli, Hyderabad—offering calm, focused training away from crowded commercial gyms.",
  },
];

export default function WhyDhwajamSection() {
  return (
    <section className="bg-[#FAF8F5] border-b border-[#252A27]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-4 space-y-4">
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
              WHY DHWAJAM
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#173A2E] leading-tight">
              Built on discipline, science, and long-term physical development.
            </h2>
            <p className="text-sm sm:text-base text-[#747B76] leading-relaxed">
              We focus on movement quality, strength, conditioning, and recovery—so progress lasts
              for seasons and years, not just a few weeks.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {REASONS.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="bg-white border border-[#252A27]/12 p-6 sm:p-7"
              >
                <span className="font-heading text-2xl font-extrabold text-[#C88A4A]">
                  {item.number}
                </span>
                <h3 className="mt-3 font-heading text-xl font-bold text-[#173A2E]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#747B76] leading-relaxed">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
