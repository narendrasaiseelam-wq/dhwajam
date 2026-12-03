import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Bot,
  CalendarCheck,
  MapPin,
  Sparkles,
  TrendingUp,
} from "lucide-react";

export default function KineticHero({ onOpenDrawer, onOpenPortal }) {
  return (
    <section className="relative overflow-hidden bg-[#121417] bg-kinetic-grid border-b border-white/10">
      {/* Subtle Dual Energy Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 w-[28rem] h-[28rem] rounded-full bg-[#10B981]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[30rem] h-[30rem] rounded-full bg-[#F59E0B]/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column (7 Cols): Asymmetric Kinetic Headline & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#1A1D23] border border-white/10 px-4 py-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
              <span className="text-[11px] font-bold tracking-[0.16em] text-white/85 uppercase">
                BOTANICAL GARDEN, GACHIBOWLI • IN-PERSON + DIGITAL TRACKING
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight text-white leading-[1.06]">
              Precision Conditioning.{" "}
              <span className="text-[#10B981]">Breath-Led Recovery.</span>{" "}
              <span className="text-[#F59E0B]">Tracked Every Step.</span>
            </h1>

            <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
              Built by International S&amp;C Coach{" "}
              <strong className="text-white font-semibold">Lomada Raju</strong> for{" "}
              <strong className="text-white font-semibold">
                Doctors, IAS/IPS Officers, Parents, Growing Students &amp; Competitive Athletes
              </strong>
              —uniting 1-on-1 offline biomechanical assessments at Botanical Garden with continuous
              2-week digital tracking and a 24/7 AI Mentor.
            </p>

            {/* Audience Chips */}
            <div className="flex flex-wrap gap-2 pt-1">
              {[
                "🩺 Doctors & Surgeons",
                "🏛️ IAS / IPS & Leaders",
                "🌱 Parents & Pain Relief",
                "🎓 Students (8–18)",
                "🏅 Athletes & Para-Sports",
              ].map((chip) => (
                <span
                  key={chip}
                  className="rounded-full bg-[#1A1D23] border border-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/80"
                >
                  {chip}
                </span>
              ))}
            </div>

            {/* Dual Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onOpenDrawer()}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F59E0B] hover:bg-[#fbbf24] text-[#121417] px-7 py-4 text-sm sm:text-base font-bold transition-all shadow-[0_14px_34px_-12px_rgba(245,158,11,0.55)] hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Book Offline Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onOpenPortal("member")}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1A1D23] hover:bg-[#10B981]/15 text-white border border-[#10B981]/45 px-6 py-4 text-sm sm:text-base font-bold transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#10B981]" />
                <span>Preview Member Portal (Live Demo)</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column (5 Cols): 3-Card Interactive Bento Preview Stack */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Bento Card 1: Offline Biomechanical & Spine Checkup */}
            <button
              type="button"
              onClick={() => onOpenDrawer()}
              className="w-full text-left group rounded-2xl bg-[#1A1D23] border border-white/10 hover:border-[#F59E0B]/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-14px_rgba(245,158,11,0.22)] cursor-pointer"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#F59E0B]/15 border border-[#F59E0B]/30 text-[#F59E0B] flex items-center justify-center shrink-0">
                  <Activity className="w-5 h-5" />
                </div>
                <span className="rounded-full bg-[#F59E0B]/15 text-[#F59E0B] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
                  OFFLINE LAB • HYDERABAD
                </span>
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-white group-hover:text-[#F59E0B] transition-colors">
                Offline Biomechanical &amp; Spine Checkup
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-white/70 leading-relaxed">
                60-minute hands-on posture, joint mobility &amp; breath screen with Coach Lomada
                Raju at Botanical Garden, Gachibowli.
              </p>
            </button>

            {/* Bento Card 2: 2-Week Automated Progress & Readiness Logs */}
            <button
              type="button"
              onClick={() => onOpenPortal("coach")}
              className="w-full text-left group rounded-2xl bg-[#1A1D23] border border-white/10 hover:border-[#10B981]/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-14px_rgba(16,185,129,0.22)] cursor-pointer"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#10B981]/15 border border-[#10B981]/30 text-[#10B981] flex items-center justify-center shrink-0">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <span className="rounded-full bg-[#10B981]/15 text-[#10B981] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
                  BUILT FOR 50+ MEMBERS
                </span>
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-white group-hover:text-[#10B981] transition-colors">
                2-Week Automated Progress &amp; Readiness Logs
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-white/70 leading-relaxed">
                30-second Energy, Sleep &amp; Pain sliders flag high soreness automatically—so Coach
                Raju manages 50+ members in 2 minutes.
              </p>
              <div className="mt-3 flex items-center gap-2 text-[11px] font-semibold text-[#10B981]">
                <CalendarCheck className="w-3.5 h-3.5" />
                <span>Click to inspect Coach Admin Control Center →</span>
              </div>
            </button>

            {/* Bento Card 3: 24/7 Dhwajam AI Mentor */}
            <button
              type="button"
              onClick={() => onOpenPortal("member")}
              className="w-full text-left group rounded-2xl bg-gradient-to-br from-[#1A1D23] to-[#14231F] border border-[#10B981]/30 hover:border-[#10B981] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-14px_rgba(16,185,129,0.28)] cursor-pointer"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#10B981] text-[#121417] flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5" />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 text-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                  24/7 AI MENTOR
                </span>
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-white">
                24/7 Dhwajam AI Mentor
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-white/75 leading-relaxed">
                Instant diet, hydration &amp; evening soreness guidance grounded directly in Coach
                Raju&apos;s uploaded report for your body.
              </p>
              <div className="mt-3 text-[11px] font-semibold text-[#F59E0B]">
                Try interactive AI Mentor inside Member Portal →
              </div>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
