import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle, Phone, X } from "lucide-react";
import { DHWAJAM_BRAND, PROGRAMS } from "../../data/dhwajamData";

export default function EnquiryModal({ onClose, presetProgram }) {
  const [name, setName] = useState("");
  const [program, setProgram] = useState(presetProgram || PROGRAMS[0].title);
  const [message, setMessage] = useState("");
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
      setError("Please enter your name before opening WhatsApp.");
      return;
    }
    setError("");

    const lines = [
      "Namaste Coach Lomada Raju / Dhwajam Team,",
      "I would like to enquire about starting at Dhwajam Strength & Conditioning Centre.",
      "",
      `Name: ${name.trim()}`,
      `Program of Interest: ${program}`,
      message.trim() ? `Enquiry Details: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${DHWAJAM_BRAND.mobileRaw}?text=${encodeURIComponent(lines)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Enquire with Dhwajam on WhatsApp"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#173A2E]/60 backdrop-blur-xs"
      />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.25 }}
        className="relative z-10 w-full max-w-lg bg-[#FAF8F5] border border-[#252A27]/15 shadow-2xl overflow-hidden my-auto"
      >
        <div className="bg-[#173A2E] text-white px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#C88A4A]">
              START AT DHWAJAM
            </span>
            <h2 className="mt-1 font-heading text-xl font-bold text-white">
              Enquire or Request an Assessment
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry dialog"
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <p className="text-sm text-[#747B76] leading-relaxed">
            Submitting this form opens WhatsApp with your message pre-filled so our team can
            respond personally and share available assessment timings.
          </p>

          <div>
            <label htmlFor="enquiry-name" className="block text-xs font-bold uppercase tracking-wider text-[#252A27] mb-1.5">
              Your Name *
            </label>
            <input
              id="enquiry-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError("");
              }}
              placeholder="Enter your full name"
              className="w-full bg-white border border-[#252A27]/20 focus:border-[#1F4E3D] focus:outline-none px-4 py-3 text-sm text-[#252A27]"
            />
          </div>

          <div>
            <label htmlFor="enquiry-program" className="block text-xs font-bold uppercase tracking-wider text-[#252A27] mb-1.5">
              Program of Interest
            </label>
            <select
              id="enquiry-program"
              value={program}
              onChange={(e) => setProgram(e.target.value)}
              className="w-full bg-white border border-[#252A27]/20 focus:border-[#1F4E3D] focus:outline-none px-4 py-3 text-sm text-[#252A27]"
            >
              {PROGRAMS.map((p) => (
                <option key={p.id} value={p.title}>
                  {p.title}
                </option>
              ))}
              <option value="General Enquiry">General Enquiry</option>
            </select>
          </div>

          <div>
            <label htmlFor="enquiry-message" className="block text-xs font-bold uppercase tracking-wider text-[#252A27] mb-1.5">
              General Enquiry / Goals (Optional)
            </label>
            <textarea
              id="enquiry-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us briefly about your sport, profession, or physical goals..."
              className="w-full bg-white border border-[#252A27]/20 focus:border-[#1F4E3D] focus:outline-none px-4 py-3 text-sm text-[#252A27] resize-none"
            />
          </div>

          {error && (
            <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 px-4 py-2.5">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-6 py-3.5 text-sm font-semibold transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Message on WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          <div className="pt-3 border-t border-[#252A27]/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#747B76]">
            <span className="inline-flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#1F4E3D]" />
              <span>{DHWAJAM_BRAND.mobileDisplay} / {DHWAJAM_BRAND.landlineDisplay}</span>
            </span>
            <span>Timings: {DHWAJAM_BRAND.timings}</span>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
