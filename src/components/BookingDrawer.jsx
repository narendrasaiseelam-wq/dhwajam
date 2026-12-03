import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle, X } from "lucide-react";
import { DHWAJAM_INFO, HELP_CARDS } from "../data/dhwajamContent";

const VISIT_MODES = ["In-Person at Botanical Garden", "Online 1-on-1 Session"];

export default function BookingDrawer({ onClose, preset }) {
  const [selectedGoal, setSelectedGoal] = useState(
    preset?.plan || HELP_CARDS[0].title
  );
  const [visitMode, setVisitMode] = useState(VISIT_MODES[0]);
  const [name, setName] = useState("");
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
    if (!name.trim()) {
      setError("Please enter your name so Coach Raju knows who is visiting.");
      return;
    }
    setError("");

    const message = [
      "Namaste Coach Lomada Raju,",
      "I would like to book my first visit at Dhwajam.",
      "",
      `Name: ${name.trim()}`,
      `What I'm looking for: ${selectedGoal}`,
      `Preferred format: ${visitMode}`,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${DHWAJAM_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Book a Visit at Dhwajam"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#1C2B25]/35 backdrop-blur-xs"
      />

      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 310, damping: 32 }}
        className="relative z-10 w-full max-w-md h-full bg-[#FAF8F5] border-l border-[#1F4E3D]/12 shadow-2xl flex flex-col"
      >
        <div className="bg-white px-6 py-5 border-b border-[#1F4E3D]/10 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-[#C87D32]">Warm, Personal First Checkup</p>
            <h3 className="text-xl font-extrabold text-[#1C2B25]">Book a Visit</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-2 rounded-full bg-[#EEF3EF] hover:bg-[#1F4E3D]/15 text-[#1C2B25] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
          <div>
            <label className="block text-sm font-bold text-[#1C2B25] mb-2">
              How can Dhwajam help you?
            </label>
            <div className="space-y-2">
              {HELP_CARDS.map((card) => {
                const active = selectedGoal === card.title;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setSelectedGoal(card.title)}
                    className={`w-full text-left rounded-2xl px-4 py-3 border text-sm font-semibold flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                      active
                        ? "bg-[#1F4E3D] text-white border-[#1F4E3D]"
                        : "bg-white text-[#1C2B25] border-[#1F4E3D]/12 hover:border-[#1F4E3D]/40"
                    }`}
                  >
                    <span>{card.title}</span>
                    {active && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-[#1C2B25] mb-2">
              How would you like to meet?
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {VISIT_MODES.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setVisitMode(m)}
                  className={`rounded-2xl px-3.5 py-2.5 text-xs font-semibold border transition-colors cursor-pointer ${
                    visitMode === m
                      ? "bg-[#EEF3EF] text-[#1F4E3D] border-[#1F4E3D]"
                      : "bg-white text-[#52635C] border-[#1F4E3D]/12"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="visit-name" className="block text-sm font-bold text-[#1C2B25] mb-1.5">
              Your Name *
            </label>
            <input
              id="visit-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError("");
              }}
              placeholder="e.g., Dr. Karthik / Lakshmi Devi"
              className="w-full rounded-2xl bg-white border border-[#1F4E3D]/15 focus:border-[#1F4E3D] focus:outline-none px-4 py-3 text-sm text-[#1C2B25]"
            />
          </div>

          <div>
            <label htmlFor="visit-notes" className="block text-sm font-bold text-[#1C2B25] mb-1.5">
              Anything you&apos;d like Coach Raju to know? (Optional)
            </label>
            <textarea
              id="visit-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Back stiffness from work, preferred morning time..."
              className="w-full rounded-2xl bg-white border border-[#1F4E3D]/15 focus:border-[#1F4E3D] focus:outline-none px-4 py-3 text-sm text-[#1C2B25] resize-none"
            />
          </div>

          {error && (
            <p className="rounded-2xl bg-[#EEF3EF] border border-[#C87D32] px-4 py-2.5 text-xs font-semibold text-[#1C2B25]">
              {error}
            </p>
          )}

          <div className="pt-2 space-y-2.5">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#2D6A54] text-white px-6 py-4 text-sm font-bold transition-colors shadow-sm cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Continue on WhatsApp</span>
            </button>
            <p className="text-center text-xs text-[#52635C]">
              Direct &amp; private message to {DHWAJAM_INFO.whatsappDisplay}
            </p>
          </div>
        </form>
      </motion.aside>
    </div>
  );
}
