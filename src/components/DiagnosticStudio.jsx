import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, Clock, ShieldCheck, Sliders, Sparkles } from "lucide-react";
import {
  DIAGNOSTIC_FOCUSES,
  DIAGNOSTIC_PROFILES,
  getPrescription,
} from "../data/sanctuaryData";

export default function DiagnosticStudio({ onSendPrescription }) {
  const [selectedProfileId, setSelectedProfileId] = useState("athlete");
  const [selectedFocusId, setSelectedFocusId] = useState("relief");

  const activeProfile = DIAGNOSTIC_PROFILES.find((p) => p.id === selectedProfileId);
  const activeFocus = DIAGNOSTIC_FOCUSES.find((f) => f.id === selectedFocusId);
  const rx = getPrescription(selectedProfileId, selectedFocusId);

  return (
    <section
      id="diagnostic-lab"
      className="py-20 sm:py-28 bg-[#F4F7F5] border-b border-[#0D3B2E]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="font-telemetry text-[11px] font-bold tracking-[0.2em] uppercase text-[#1B6B50]">
            CHAPTER 02 • DHWAJAM DIAGNOSTIC &amp; PRESCRIPTION STUDIO
          </span>
          <h2 className="mt-2 font-editorial text-4xl sm:text-5xl font-semibold text-[#0D3B2E] leading-[1.08]">
            Configure Your Living Training Prescription.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#0D3B2E]/75 leading-relaxed">
            No generic packages. Select who you are and what your body needs right now to preview
            how Coach Lomada Raju balances Olympic S&amp;C, Sports Yoga, and Breathwork for you.
          </p>
        </motion.div>

        {/* Interactive 2-Pane Diagnostic Configurator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="mt-11 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left Control Console */}
          <div className="lg:col-span-5 space-y-7">
            {/* Step A: Choose Your Profile */}
            <div className="rounded-3xl bg-[#E6EFEA]/65 border border-[#0D3B2E]/10 p-5 sm:p-6">
              <div className="flex items-center gap-2 mb-4">
                <Sliders className="w-4 h-4 text-[#1B6B50]" />
                <span className="font-telemetry text-[11px] font-bold uppercase tracking-[0.16em] text-[#0D3B2E]">
                  STEP A — CHOOSE YOUR PROFILE
                </span>
              </div>

              <div className="space-y-2">
                {DIAGNOSTIC_PROFILES.map((profile) => {
                  const active = profile.id === selectedProfileId;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      onClick={() => setSelectedProfileId(profile.id)}
                      className={`w-full text-left rounded-2xl px-4 py-3.5 border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        active
                          ? "bg-[#0D3B2E] text-[#F4F7F5] border-[#0D3B2E] shadow-md"
                          : "bg-white/90 text-[#0D3B2E] border-[#0D3B2E]/10 hover:border-[#1B6B50]/50"
                      }`}
                    >
                      <div>
                        <span className="block text-sm font-semibold leading-snug">
                          {profile.label}
                        </span>
                        <span
                          className={`block font-telemetry text-[10px] tracking-wider mt-0.5 ${
                            active ? "text-[#C59B27]" : "text-[#1B6B50]/80"
                          }`}
                        >
                          {profile.tag}
                        </span>
                      </div>
                      <span
                        className={`w-2.5 h-2.5 rounded-full shrink-0 transition-colors ${
                          active ? "bg-[#C59B27]" : "bg-[#0D3B2E]/15"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step B: Select Primary Focus */}
            <div className="rounded-3xl bg-[#E6EFEA]/65 border border-[#0D3B2E]/10 p-5 sm:p-6">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-4 h-4 text-[#C59B27]" />
                <span className="font-telemetry text-[11px] font-bold uppercase tracking-[0.16em] text-[#0D3B2E]">
                  STEP B — SELECT PRIMARY FOCUS
                </span>
              </div>

              <div className="space-y-2">
                {DIAGNOSTIC_FOCUSES.map((focus) => {
                  const active = focus.id === selectedFocusId;
                  return (
                    <button
                      key={focus.id}
                      type="button"
                      onClick={() => setSelectedFocusId(focus.id)}
                      className={`w-full text-left rounded-2xl px-4 py-3.5 border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        active
                          ? "bg-[#1B6B50] text-[#F4F7F5] border-[#1B6B50] shadow-md"
                          : "bg-white/90 text-[#0D3B2E] border-[#0D3B2E]/10 hover:border-[#1B6B50]/50"
                      }`}
                    >
                      <span className="text-sm font-semibold">{focus.label}</span>
                      <span
                        className={`font-telemetry text-[10px] px-2 py-0.5 rounded-full ${
                          active
                            ? "bg-[#0D3B2E]/40 text-[#C59B27]"
                            : "bg-[#E6EFEA] text-[#0D3B2E]/70"
                        }`}
                      >
                        {focus.code}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Prescription Sheet */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#0D3B2E]/15 rounded-3xl shadow-xl p-6 sm:p-8 lg:p-9">
              {/* Sheet Top Telemetry Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#0D3B2E]/10">
                <div>
                  <span className="font-telemetry text-[10px] font-bold tracking-[0.18em] uppercase text-[#1B6B50]">
                    LIVE SANCTUARY PRESCRIPTION • {activeFocus.code}
                  </span>
                  <h3 className="mt-1 font-editorial text-2xl sm:text-3xl font-semibold text-[#0D3B2E]">
                    {activeProfile.label}
                  </h3>
                </div>
                <span className="rounded-full bg-[#E6EFEA] border border-[#0D3B2E]/10 px-3.5 py-1.5 font-telemetry text-[11px] font-bold text-[#0D3B2E]">
                  {activeFocus.label}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selectedProfileId}-${selectedFocusId}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35 }}
                  className="mt-6 space-y-6"
                >
                  {/* Prescription Focus Subtitle */}
                  <div>
                    <span className="font-telemetry text-[10px] uppercase tracking-[0.16em] text-[#C59B27] font-bold">
                      BIOMECHANICAL ROOT CAUSE
                    </span>
                    <h4 className="mt-1 text-base sm:text-lg font-bold text-[#0D3B2E]">
                      {rx.prescriptionTitle}
                    </h4>
                    <p className="mt-2 text-sm text-[#0D3B2E]/75 leading-relaxed">
                      {rx.rootCause}
                    </p>
                  </div>

                  {/* Animated Visual Training Ratio Bar */}
                  <div className="rounded-2xl bg-[#F4F7F5] border border-[#0D3B2E]/10 p-5">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-telemetry text-[10px] font-bold uppercase tracking-[0.16em] text-[#0D3B2E]">
                        PRESCRIBED TRAINING RATIO
                      </span>
                      <span className="font-telemetry text-[10px] text-[#1B6B50]">100% CALIBRATED</span>
                    </div>

                    <div className="h-4 w-full rounded-full overflow-hidden flex bg-[#E6EFEA] p-0.5 gap-0.5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${rx.ratio.strength}%` }}
                        transition={{ duration: 0.65, ease: "easeOut" }}
                        className="h-full rounded-l-full bg-[#0D3B2E]"
                        title={`Strength & Conditioning: ${rx.ratio.strength}%`}
                      />
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${rx.ratio.yoga}%` }}
                        transition={{ duration: 0.65, delay: 0.08, ease: "easeOut" }}
                        className="h-full bg-[#1B6B50]"
                        title={`Sports Yoga & Mobility: ${rx.ratio.yoga}%`}
                      />
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${rx.ratio.breath}%` }}
                        transition={{ duration: 0.65, delay: 0.16, ease: "easeOut" }}
                        className="h-full rounded-r-full bg-[#C59B27]"
                        title={`Breath & Recovery: ${rx.ratio.breath}%`}
                      />
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-3">
                      <div className="flex items-start gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#0D3B2E] mt-1 shrink-0" />
                        <div>
                          <span className="block font-telemetry text-sm font-bold text-[#0D3B2E]">
                            {rx.ratio.strength}%
                          </span>
                          <span className="block text-[11px] text-[#0D3B2E]/70 leading-tight">
                            Strength &amp; Conditioning
                          </span>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#1B6B50] mt-1 shrink-0" />
                        <div>
                          <span className="block font-telemetry text-sm font-bold text-[#1B6B50]">
                            {rx.ratio.yoga}%
                          </span>
                          <span className="block text-[11px] text-[#0D3B2E]/70 leading-tight">
                            Sports Yoga &amp; Mobility
                          </span>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#C59B27] mt-1 shrink-0" />
                        <div>
                          <span className="block font-telemetry text-sm font-bold text-[#9A7617]">
                            {rx.ratio.breath}%
                          </span>
                          <span className="block text-[11px] text-[#0D3B2E]/70 leading-tight">
                            Breath &amp; Recovery
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Key Sanctuary Protocol Elements */}
                  <ul className="space-y-2.5">
                    {rx.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#0D3B2E]/85">
                        <CheckCircle2 className="w-4 h-4 text-[#1B6B50] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Session Structure & Privacy */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                    <div className="rounded-2xl bg-[#E6EFEA]/60 border border-[#0D3B2E]/10 p-4">
                      <div className="flex items-center gap-2 text-[#1B6B50] mb-1">
                        <Clock className="w-4 h-4" />
                        <span className="font-telemetry text-[10px] font-bold uppercase tracking-wider">
                          SESSION CADENCE
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-[#0D3B2E]">
                        {rx.frequency}
                      </p>
                      <p className="text-xs text-[#0D3B2E]/70 mt-0.5">
                        Session length: {rx.duration}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-[#E6EFEA]/60 border border-[#0D3B2E]/10 p-4">
                      <div className="flex items-center gap-2 text-[#1B6B50] mb-1">
                        <ShieldCheck className="w-4 h-4" />
                        <span className="font-telemetry text-[10px] font-bold uppercase tracking-wider">
                          PRIVACY &amp; FORMAT
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-[#0D3B2E]">
                        {rx.privacy}
                      </p>
                    </div>
                  </div>

                  {/* One-Click Send Prescription CTA */}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        onSendPrescription({
                          profile: activeProfile.label,
                          focus: activeFocus.label,
                          prescriptionSummary: `${rx.prescriptionTitle} (S&C ${rx.ratio.strength}% / Yoga ${rx.ratio.yoga}% / Breath ${rx.ratio.breath}%)`,
                        })
                      }
                      className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0D3B2E] hover:bg-[#1B6B50] text-[#F4F7F5] px-7 py-4 text-sm sm:text-base font-semibold transition-all shadow-md cursor-pointer"
                    >
                      <span>Send This Prescription to Coach Raju</span>
                      <ArrowRight className="w-4 h-4 text-[#C59B27]" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
