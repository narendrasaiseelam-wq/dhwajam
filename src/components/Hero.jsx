import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Leaf, MapPin } from "lucide-react";

const HERO_GOALS = [
  {
    id: "pain-relief",
    pill: "Relieve Back, Neck & Joint Pain",
    preview:
      "Gentle spine mobility, posture care, and breathwork to erase stiffness from long desk hours, surgeries, or daily strain—without harsh exercises.",
    captionTag: "Spine & Joint Relief",
    captionText: "Gentle Sports Yoga, hip mobility & posture care beside Botanical Garden.",
    bookingPlan: "Relief From Back, Neck & Joint Pain",
  },
  {
    id: "stress-energy",
    pill: "Beat Stress & Boost Daily Energy",
    preview:
      "Calm, private 1-on-1 sessions designed for busy officers, leaders, and professionals to recharge stamina, sleep deeply, and stay mentally sharp.",
    captionTag: "Calm Mind & Daily Energy",
    captionText: "Private, unhurried breathing and stamina sessions away from city noise.",
    bookingPlan: "Calm Mind & Daily Energy",
  },
  {
    id: "family-active",
    pill: "Keep Kids & Parents Active & Fit",
    preview:
      "Beginner-friendly movement, healthy posture, and joyful strength in a supportive, zero-intimidation space for the whole family.",
    captionTag: "Family & Youth Wellness",
    captionText: "Supportive posture, balance, and everyday strength for ages 8 to 70+.",
    bookingPlan: "Healthy Kids, Parents & Active Aging",
  },
  {
    id: "sports-fitness",
    pill: "Train Smarter for Sports & Fitness",
    preview:
      "Proven Olympic-level strength, agility, and injury recovery guidance for badminton, cricket, running, and competitive athletes.",
    captionTag: "Sports Strength & Recovery",
    captionText: "Smart conditioning and injury protection guided by Coach Lomada Raju.",
    bookingPlan: "Sports Strength & Injury Recovery",
  },
];

const TRUST_HIGHLIGHTS = [
  "1-on-1 Personal Care",
  "Zero Gym Intimidation",
  "2-Week Progress Tracking",
];

export default function Hero({ onOpenBooking, onOpenPortal }) {
  const [selectedGoalId, setSelectedGoalId] = useState(HERO_GOALS[0].id);
  const activeGoal = HERO_GOALS.find((g) => g.id === selectedGoalId) || HERO_GOALS[0];

  return (
    <section id="top" className="relative overflow-hidden bg-[#FAF8F5] py-14 sm:py-22">
      {/* Delicate Botanical Leaf-Vein & Concentric Ripple Watermark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 500 500"
        className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] text-[#1F4E3D] opacity-[0.06]"
        fill="none"
      >
        <circle cx="250" cy="250" r="110" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="250" cy="250" r="165" stroke="currentColor" strokeWidth="1" strokeDasharray="5 9" />
        <circle cx="250" cy="250" r="220" stroke="currentColor" strokeWidth="0.9" />
        <path
          d="M120 380 C 170 280, 260 190, 390 110"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M190 295 C 190 235, 225 200, 285 195 C 280 250, 245 290, 190 295 Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Warm Everyday Language + Interactive "I Want To..." Selector */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EEF3EF] border border-[#1F4E3D]/12 px-4 py-2">
              <MapPin className="w-4 h-4 text-[#1F4E3D] shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-[#1F4E3D]">
                Botanical Garden, Hyderabad • In-Person &amp; Online
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1C2B25] leading-[1.12]">
              Stronger Body. Pain-Free Living. Peaceful Mind—
              <span className="text-[#1F4E3D]">Tailored Just for You.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#52635C] leading-relaxed">
              No confusing gym routines or one-size-fits-all workouts. Coach{" "}
              <strong className="font-semibold text-[#1C2B25]">Lomada Raju</strong> combines gentle
              Sports Yoga, smart strength training, and personal care to help you feel light,
              strong, and energetic every day.
            </p>

            {/* Interactive "I Want To..." 4-Pill Selector */}
            <div className="rounded-[2rem] bg-white border border-[#1F4E3D]/10 shadow-sm p-5 space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C87D32]">
                I want to...
              </p>

              <div className="flex flex-wrap gap-2">
                {HERO_GOALS.map((goal) => {
                  const isActive = goal.id === selectedGoalId;
                  return (
                    <button
                      key={goal.id}
                      type="button"
                      onClick={() => setSelectedGoalId(goal.id)}
                      className={`relative rounded-full px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer border ${isActive
                          ? "text-white border-[#1F4E3D]"
                          : "bg-[#FAF8F5] text-[#1C2B25] border-[#1F4E3D]/12 hover:border-[#1F4E3D]/40 hover:bg-[#EEF3EF]"
                        }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-goal-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#1F4E3D]"
                        />
                      )}
                      <span className="relative z-10">{goal.pill}</span>
                    </button>
                  );
                })}
              </div>

              {/* Crisp 2-line Preview Updating Smoothly */}
              <motion.p
                key={activeGoal.id}
                initial={{ opacity: 0.25, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="text-sm text-[#52635C] leading-relaxed pt-1 border-t border-[#1F4E3D]/8"
              >
                {activeGoal.preview}
              </motion.p>
            </div>

            {/* Two Clear CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => onOpenBooking({ plan: activeGoal.bookingPlan })}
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

          {/* Right Column: Interactive Visual & Trust Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="rounded-[2rem] bg-white border border-[#1F4E3D]/10 shadow-sm p-4 sm:p-5 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-15px_rgba(31,78,61,0.12)] transition-all duration-500">
              <div className="relative h-[320px] sm:h-[400px] w-full rounded-2xl overflow-hidden bg-[#EEF3EF]">
                <img
                  src="/images/sindhu-field-mobility.jpg"
                  alt="Welcoming outdoor Botanical Garden mobility and Sports Yoga session"
                  className="w-full h-full object-cover object-center"
                />

                {/* Smoothly Updating Caption Badge Synced With Active Goal Pill */}
                <motion.div
                  key={activeGoal.id}
                  initial={{ opacity: 0.3, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="absolute bottom-3.5 left-3.5 right-3.5 rounded-2xl bg-white/95 backdrop-blur-sm border border-[#1F4E3D]/12 px-4 py-3.5 shadow-sm"
                >
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#C87D32]">
                    {activeGoal.captionTag}
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-[#1C2B25] mt-0.5 leading-snug">
                    {activeGoal.captionText}
                  </p>
                </motion.div>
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
