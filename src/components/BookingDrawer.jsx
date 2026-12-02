import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Leaf, MessageCircle, ShieldCheck, X } from "lucide-react";
import {
  DIAGNOSTIC_FOCUSES,
  DIAGNOSTIC_PROFILES,
  SANCTUARY_BRAND,
} from "../data/sanctuaryData";

const MODES = [
  "In-Person (Botanical Garden, Hyderabad)",
  "1-on-1 Live Online Coaching",
];

export default function BookingDrawer({ onClose, preset }) {
  const [profile, setProfile] = useState(
    preset?.profile || DIAGNOSTIC_PROFILES[0].label
  );
  const [focus, setFocus] = useState(
    preset?.focus || DIAGNOSTIC_FOCUSES[0].label
  );
  const [mode, setMode] = useState(MODES[0]);
  const [visitorName, setVisitorName] = useState("");
  const [notes, setNotes] = useState(preset?.prescriptionSummary || "");
  const [error, setError] = useState("");

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!visitorName.trim()) {
      setError("Please share your name so Coach Lomada Raju can greet you personally.");
      return;
    }
    setError("");

    const messageLines = [
      "Namaste Coach Lomada Raju,",
      "I would like to reserve a private 1-on-1 consultation at Dhwajam Botanical Sanctuary.",
      "",
      `• Name: ${visitorName.trim()}`,
      `• Profile: ${profile}`,
      `• Primary Focus: ${focus}`,
      `• Preferred Mode: ${mode}`,
      notes.trim() ? `• Prescription / Notes: ${notes.trim()}` : null,
    ].filter(Boolean);

    const url = `https://wa.me/${SANCTUARY_BRAND.whatsappNumber}?text=${encodeURIComponent(
      messageLines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Reserve Private Session at Dhwajam"
    >
      {/* Frosted Emerald Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#0D3B2E]/55 backdrop-blur-xs"
      />

      {/* Right-Hand Slide-Over Drawer */}
      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 320, damping: 32 }}
        className="relative z-10 w-full max-w-lg h-full bg-[#F4F7F5] border-l border-[#0D3B2E]/15 shadow-2xl flex flex-col"
      >
        {/* Drawer Header */}
        <div className="bg-[#0D3B2E] text-[#F4F7F5] px-6 py-5 flex items-start justify-between gap-4 border-b border-[#C59B27]/25 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#F4F7F5] border border-[#C59B27]/40 p-1 flex items-center justify-center shrink-0">
              <img
                src={SANCTUARY_BRAND.logo}
                alt="Dhwajam"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span className="font-telemetry text-[10px] font-bold uppercase tracking-[0.18em] text-[#C59B27]">
                PRIVATE SANCTUARY CONSULTATION
              </span>
              <h3 className="font-editorial text-2xl font-semibold text-white leading-tight">
                Reserve Your 1-on-1 Session
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking drawer"
            className="p-2 rounded-full bg-[#144D3D] hover:bg-[#1B6B50] text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Drawer Form */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto px-6 py-6 space-y-5"
        >
          {/* Profile */}
          <div>
            <label className="block font-telemetry text-[10px] font-bold uppercase tracking-[0.16em] text-[#1B6B50] mb-2">
              1. YOUR PROFILE
            </label>
            <div className="space-y-1.5">
              {DIAGNOSTIC_PROFILES.map((item) => {
                const active = profile === item.label;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setProfile(item.label)}
                    className={`w-full text-left rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold border transition-all flex items-center justify-between cursor-pointer ${
                      active
                        ? "bg-[#0D3B2E] text-[#F4F7F5] border-[#0D3B2E]"
                        : "bg-white text-[#0D3B2E] border-[#0D3B2E]/12 hover:border-[#1B6B50]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <CheckCircle2 className="w-4 h-4 text-[#C59B27] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Focus */}
          <div>
            <label className="block font-telemetry text-[10px] font-bold uppercase tracking-[0.16em] text-[#1B6B50] mb-2">
              2. PRIMARY FOCUS
            </label>
            <div className="grid grid-cols-1 gap-1.5">
              {DIAGNOSTIC_FOCUSES.map((item) => {
                const active = focus === item.label;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFocus(item.label)}
                    className={`w-full text-left rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold border transition-all flex items-center justify-between cursor-pointer ${
                      active
                        ? "bg-[#1B6B50] text-[#F4F7F5] border-[#1B6B50]"
                        : "bg-white text-[#0D3B2E] border-[#0D3B2E]/12 hover:border-[#1B6B50]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`font-telemetry text-[10px] ${
                        active ? "text-[#C59B27]" : "text-[#0D3B2E]/45"
                      }`}
                    >
                      {item.code}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* In-Person vs Online */}
          <div>
            <label className="block font-telemetry text-[10px] font-bold uppercase tracking-[0.16em] text-[#1B6B50] mb-2">
              3. PREFERRED FORMAT
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {MODES.map((m) => {
                const active = mode === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    className={`rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#E6EFEA] text-[#0D3B2E] border-[#1B6B50]"
                        : "bg-white text-[#0D3B2E]/75 border-[#0D3B2E]/12 hover:border-[#1B6B50]/60"
                    }`}
                  >
                    {m}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Name */}
          <div>
            <label
              htmlFor="sanctuary-visitor-name"
              className="block font-telemetry text-[10px] font-bold uppercase tracking-[0.16em] text-[#1B6B50] mb-1.5"
            >
              4. YOUR NAME *
            </label>
            <input
              id="sanctuary-visitor-name"
              type="text"
              value={visitorName}
              onChange={(e) => {
                setVisitorName(e.target.value);
                if (error) setError("");
              }}
              placeholder="e.g., Dr. Kavitha Rao / Rohan Verma"
              className="w-full rounded-xl bg-white border border-[#0D3B2E]/15 focus:border-[#1B6B50] focus:outline-none px-4 py-3 text-sm text-[#0D3B2E]"
            />
          </div>

          {/* Prescription / Notes */}
          <div>
            <label
              htmlFor="sanctuary-notes"
              className="block font-telemetry text-[10px] font-bold uppercase tracking-[0.16em] text-[#1B6B50] mb-1.5"
            >
              5. PRESCRIPTION / INJURY NOTES
            </label>
            <textarea
              id="sanctuary-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Share any pain areas, tournament dates, or preferred time slots..."
              className="w-full rounded-xl bg-white border border-[#0D3B2E]/15 focus:border-[#1B6B50] focus:outline-none px-4 py-3 text-sm text-[#0D3B2E] resize-none"
            />
          </div>

          {error && (
            <p className="rounded-xl bg-[#E6EFEA] border border-[#C59B27] px-3.5 py-2.5 text-xs font-semibold text-[#0D3B2E]">
              {error}
            </p>
          )}

          {/* Privacy & Submit Footer */}
          <div className="pt-3 border-t border-[#0D3B2E]/10 space-y-3">
            <div className="flex items-center gap-2 text-xs text-[#0D3B2E]/70">
              <ShieldCheck className="w-4 h-4 text-[#1B6B50] shrink-0" />
              <span>
                Strictly confidential. Sends directly via WhatsApp to{" "}
                <strong className="text-[#0D3B2E]">{SANCTUARY_BRAND.whatsappDisplay}</strong>.
              </span>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0D3B2E] hover:bg-[#1B6B50] text-[#F4F7F5] px-6 py-4 text-sm font-semibold transition-all shadow-lg cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#C59B27]" />
              <span>Send Consultation on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4 text-[#C59B27]" />
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#1B6B50]">
              <Leaf className="w-3.5 h-3.5" />
              <span>Botanical Garden Road, Gachibowli • Hyderabad</span>
            </div>
          </div>
        </form>
      </motion.aside>
    </div>
  );
}
