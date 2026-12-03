import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, MapPin, MessageCircle, ShieldCheck, X } from "lucide-react";
import { STUDIO_BRAND, STUDIO_TRACKS } from "../data/studioData";

const MODES = [
  "Offline Checkup (Botanical Garden, Hyderabad)",
  "1-on-1 Live Online Assessment",
];

export default function BookingDrawer({ onClose, preset }) {
  const [selectedTrack, setSelectedTrack] = useState(
    preset?.track || STUDIO_TRACKS[0].title
  );
  const [mode, setMode] = useState(MODES[0]);
  const [visitorName, setVisitorName] = useState("");
  const [notes, setNotes] = useState("");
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
      setError("Please share your name so Coach Lomada Raju can address you personally.");
      return;
    }
    setError("");

    const lines = [
      "Namaste Coach Lomada Raju,",
      "I would like to book my 60-minute Offline Biomechanical & Breath Checkup at Dhwajam.",
      "",
      `• Name: ${visitorName.trim()}`,
      `• Selected Track: ${selectedTrack}`,
      `• Preferred Mode: ${mode}`,
      notes.trim() ? `• Goals / Pain Notes: ${notes.trim()}` : null,
    ].filter(Boolean);

    const url = `https://wa.me/${STUDIO_BRAND.whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Book Offline Checkup at Dhwajam"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-xs"
      />

      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 320, damping: 32 }}
        className="relative z-10 w-full max-w-lg h-full bg-[#1A1D23] border-l border-white/10 shadow-2xl flex flex-col text-white"
      >
        {/* Header */}
        <div className="bg-[#121417] px-6 py-5 flex items-start justify-between gap-4 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shrink-0">
              <img
                src={STUDIO_BRAND.logo}
                alt="Dhwajam"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#10B981]">
                60-MINUTE BIOMECHANICAL CHECKUP
              </span>
              <h3 className="font-display text-xl font-bold text-white leading-tight">
                Book Your Offline Visit
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking drawer"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-white/65 mb-2">
              1. Select Your Track
            </label>
            <div className="space-y-1.5">
              {STUDIO_TRACKS.map((track) => {
                const active = selectedTrack === track.title;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => setSelectedTrack(track.title)}
                    className={`w-full text-left rounded-xl px-3.5 py-2.5 border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                      active
                        ? "bg-[#10B981]/15 text-white border-[#10B981]"
                        : "bg-[#121417] text-white/80 border-white/10 hover:border-white/30"
                    }`}
                  >
                    <div>
                      <span className="block text-xs sm:text-sm font-bold leading-snug">
                        {track.title}
                      </span>
                      <span className="block text-[10px] text-white/55 mt-0.5">
                        {track.audience}
                      </span>
                    </div>
                    {active && <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-white/65 mb-2">
              2. Preferred Mode
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {MODES.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`rounded-xl px-3.5 py-2.5 text-left text-xs font-bold border transition-colors cursor-pointer ${
                    mode === m
                      ? "bg-[#F59E0B]/15 text-[#F59E0B] border-[#F59E0B]"
                      : "bg-[#121417] text-white/75 border-white/10 hover:border-white/30"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="studio-visitor-name"
              className="block text-[11px] font-bold uppercase tracking-wider text-white/65 mb-1.5"
            >
              3. Your Full Name *
            </label>
            <input
              id="studio-visitor-name"
              type="text"
              value={visitorName}
              onChange={(e) => {
                setVisitorName(e.target.value);
                if (error) setError("");
              }}
              placeholder="e.g., Dr. Karthik Menon / Vikram Rao"
              className="w-full rounded-xl bg-[#121417] border border-white/15 focus:border-[#10B981] focus:outline-none px-4 py-3 text-sm text-white"
            />
          </div>

          <div>
            <label
              htmlFor="studio-notes"
              className="block text-[11px] font-bold uppercase tracking-wider text-white/65 mb-1.5"
            >
              4. Pain Areas, Goals or Preferred Time (Optional)
            </label>
            <textarea
              id="studio-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Lower-back stiffness after long work hours, preferred 6:30 AM slot..."
              className="w-full rounded-xl bg-[#121417] border border-white/15 focus:border-[#10B981] focus:outline-none px-4 py-3 text-sm text-white resize-none"
            />
          </div>

          {error && (
            <p className="rounded-xl bg-[#F59E0B]/15 border border-[#F59E0B]/40 px-3.5 py-2.5 text-xs font-semibold text-[#F59E0B]">
              {error}
            </p>
          )}

          <div className="pt-3 border-t border-white/10 space-y-3">
            <div className="flex items-center gap-2 text-xs text-white/65">
              <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0" />
              <span>
                Strictly confidential. Sends directly via WhatsApp to{" "}
                <strong className="text-white">{STUDIO_BRAND.whatsappDisplay}</strong>.
              </span>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F59E0B] hover:bg-[#fbbf24] text-[#121417] px-6 py-4 text-sm font-bold transition-colors shadow-lg cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Confirm Offline Checkup on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-white/55">
              <MapPin className="w-3.5 h-3.5 text-[#10B981]" />
              <span>{STUDIO_BRAND.addressShort}</span>
            </div>
          </div>
        </form>
      </motion.aside>
    </div>
  );
}
