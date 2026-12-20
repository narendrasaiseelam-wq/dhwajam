import { motion } from "framer-motion";
import { Activity, HeartPulse, Trees, UserCheck } from "lucide-react";

const PHILOSOPHY_PILLARS = [
  {
    number: "01",
    icon: Activity,
    title: "Build Clean Movement First",
    description:
      "Fix stiffness and posture before lifting heavy—so your back, knees, and shoulders move comfortably.",
  },
  {
    number: "02",
    icon: HeartPulse,
    title: "Strength + Breath + Recovery",
    description:
      "Combine physical conditioning with sports yoga and proper recovery for lasting energy and calm focus.",
  },
  {
    number: "03",
    icon: UserCheck,
    title: "1-on-1 Personal Guidance",
    description:
      "Every body has a different history, so training is tailored to you—never copy-pasted from a generic chart.",
  },
];

export default function AboutPhilosophy() {
  return (
    <section
      id="about"
      className="bg-[#EFECE6] border-b border-[#DCD6CC] py-16 sm:py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        {/* About Dhwajam Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#1E1D1B] leading-tight">
              About Dhwajam &amp; our philosophy
            </h2>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F7F4EF] border border-[#DCD6CC] px-3.5 py-1.5 text-xs font-medium text-[#1E1D1B]">
              <Trees className="w-3.5 h-3.5 text-[#B5485D]" />
              <span>Founded 2024 • Botanical Garden, Kondapur</span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4 text-base text-[#5C5852] leading-relaxed">
            <p>
              Dhwajam was started in 2024 by Coach Lomada Raju with a straightforward idea: real
              fitness should not require loud, crowded gyms or one-size-fits-all workouts. Set
              inside Hyderabad&rsquo;s Sri Kotla Vijayabhaskara Reddy Botanical Garden, Dhwajam is
              an open-air strength, fitness, and sports yoga centre built for genuine, long-term
              physical development.
            </p>
            <p>
              Whether you are a competitive athlete preparing for your season, a doctor or busy
              professional easing daily stiffness, or a student building healthy posture, every
              session is coached 1-on-1 in fresh air around your body&rsquo;s needs.
            </p>
          </div>
        </div>

        {/* Our Philosophy — 3 Clear Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PHILOSOPHY_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="rounded-2xl bg-[#F7F4EF] border border-[#DCD6CC] p-6 sm:p-7 flex flex-col gap-4 transition-colors hover:border-[#E5C9CE]"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-full bg-[#F4E5E8] border border-[#E5C9CE] text-[#B5485D] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold text-[#B5485D]">{pillar.number}</span>
                </div>
                <div className="space-y-2">
                  <h3 className="font-heading text-lg font-bold text-[#1E1D1B]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#5C5852] leading-relaxed">
                    {pillar.description}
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
