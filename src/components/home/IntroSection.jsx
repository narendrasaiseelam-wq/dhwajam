import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { TRAINING_PILLARS } from "../../data/dhwajamData";

export default function IntroSection() {
  return (
    <section className="bg-[#EEF3EF] border-b border-[#252A27]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Split Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="aspect-[4/5] w-full bg-[#173A2E] overflow-hidden border border-[#252A27]/12">
              <img
                src="/images/sindhu-stall-bar-core.jpg"
                alt="Core stability and spinal alignment training on stall bars"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <p className="mt-3 text-xs text-[#747B76]">
              Every program begins with movement quality, posture, and the body in front of the
              coach.
            </p>
          </motion.div>

          {/* Right Philosophy & 5 Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 space-y-6"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
              WHO WE ARE &amp; WHO WE TRAIN
            </span>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-[#173A2E] leading-[1.12]">
              Not an ordinary commercial gym. A dedicated centre for individual physical
              development.
            </h2>

            <p className="text-base text-[#252A27]/80 leading-relaxed">
              Dhwajam serves competitive athletes, sports teams, children, students, doctors,
              IAS/IPS officers, and working professionals. Rather than one-size-fits-all workouts,
              Coach Lomada Raju designs structured training grounded in assessment, movement
              quality, strength, conditioning, and recovery.
            </p>

            {/* What Your Training Builds (5 Verified Pillars) */}
            <div className="pt-4 border-t border-[#252A27]/12">
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#1F4E3D] mb-4">
                What Your Training Builds
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                {TRAINING_PILLARS.map((pillar) => (
                  <div key={pillar.key} className="border-l-2 border-[#C88A4A] pl-4">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#747B76]">
                      {pillar.key}
                    </span>
                    <h4 className="font-heading text-base font-bold text-[#173A2E] mt-0.5">
                      {pillar.title}
                    </h4>
                    <p className="text-sm text-[#252A27]/75 mt-1 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#1F4E3D] hover:text-[#C88A4A] transition-colors"
              >
                <span>Read more about Dhwajam</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
