import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Leaf, MapPin } from "lucide-react";

const TRUST_HIGHLIGHTS = [
  "1-on-1 Personal Care",
  "Beginner & Family Friendly",
  "2-Week Progress Tracking",
];

export default function Hero({ onOpenBooking, onOpenPortal }) {
  return (
    <section id="top" className="bg-[#FAF8F5] py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Plain, Heartfelt Language */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EEF3EF] border border-[#1F4E3D]/12 px-4 py-2">
              <MapPin className="w-4 h-4 text-[#1F4E3D] shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-[#1F4E3D]">
                Botanical Garden, Hyderabad • In-Person &amp; Online
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#1C2B25] leading-[1.12]">
              Build Lasting Strength, Heal Body Pain &amp; Find{" "}
              <span className="text-[#1F4E3D]">Mental Peace.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#52635C] leading-relaxed">
              Guided personally by International S&amp;C Coach{" "}
              <strong className="font-semibold text-[#1C2B25]">Lomada Raju</strong>—blending gentle
              Sports Yoga, smart strength training, and personal care for everyday people, busy
              professionals, kids, and athletes.
            </p>

            {/* Two Clear Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#2D6A54] text-white px-7 py-4 text-base font-semibold transition-all shadow-sm hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Book Your First Visit</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onOpenPortal("member")}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-[#EEF3EF] text-[#1F4E3D] border border-[#1F4E3D]/20 px-6 py-4 text-base font-semibold transition-colors cursor-pointer"
              >
                <Leaf className="w-4 h-4 text-[#C87D32]" />
                <span>Try Member Portal Demo</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: One Clean, Peaceful Botanical Garden Wellness Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="rounded-3xl bg-white border border-[#1F4E3D]/10 shadow-sm p-4 sm:p-5">
              <div className="relative h-[300px] sm:h-[370px] w-full rounded-2xl overflow-hidden bg-[#EEF3EF]">
                <img
                  src="/images/sindhu-field-mobility.jpg"
                  alt="Peaceful outdoor mobility and Sports Yoga movement at Dhwajam"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 rounded-2xl bg-white/92 backdrop-blur-sm border border-[#1F4E3D]/10 px-4 py-3">
                  <p className="text-xs sm:text-sm font-semibold text-[#1C2B25]">
                    Calm, unhurried movement beside the greenery of Botanical Garden.
                  </p>
                </div>
              </div>

              {/* 3 Simple Trust Highlights */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {TRUST_HIGHLIGHTS.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/8 px-3.5 py-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#1F4E3D] shrink-0" />
                    <span className="text-xs font-semibold text-[#1C2B25] leading-snug">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
