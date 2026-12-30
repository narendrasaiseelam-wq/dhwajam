import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, X } from "lucide-react";
import { BRAND } from "../data/dhwajamData";
import { trackWhatsAppClick } from "../utils/trackEvent";

const GOAL_OPTIONS = [
  "Athletes & Sports S&C",
  "Back / Knee Pain Relief",
  "Functional Strength & Mobility",
  "Kids Athletic Training (6–16)",
  "Online Coaching (India)",
  "Sports Yoga & Recovery",
];

export default function EnquiryModal({ initialGoal, onClose }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState(
    GOAL_OPTIONS.includes(initialGoal) ? initialGoal : GOAL_OPTIONS[0]
  );
  const [error, setError] = useState("");

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!phone.trim()) {
      setError("Please enter your phone number.");
      return;
    }
    setError("");

    const message = [
      "Namaste Coach Lomada Raju,",
      "I would like to book an onboarding assessment at Dhwajam:",
      "",
      `• Name: ${name.trim()}`,
      `• Phone: ${phone.trim()}`,
      `• Goal: ${goal}`,
    ].join("\n");

    trackWhatsAppClick(goal, window.location.pathname);
    window.open(
      `https://wa.me/${BRAND.mobileRaw}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
    onClose();
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#141312]/70 backdrop-blur-xs p-4 flex items-center justify-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.97 }}
        transition={{ duration: 0.22 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl bg-[#F7F4EF] border border-[#D8D1C7] p-6 sm:p-7 space-y-5"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#8E2430]">
              Quick Enquiry
            </span>
            <h2 id="enquiry-modal-title" className="font-heading text-xl font-bold text-[#1A1918]">
              Book Your Assessment
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry modal"
            className="min-w-[40px] min-h-[40px] rounded-full border border-[#D8D1C7] hover:bg-[#F1ECE4] flex items-center justify-center text-[#1A1918] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="enq-name" className="block text-xs font-semibold text-[#1A1918] mb-1.5">
              Name
            </label>
            <input
              id="enq-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="w-full min-h-[44px] rounded-lg bg-white border border-[#D8D1C7] focus:border-[#8E2430] focus:outline-none px-3.5 text-sm text-[#1A1918]"
            />
          </div>

          <div>
            <label htmlFor="enq-phone" className="block text-xs font-semibold text-[#1A1918] mb-1.5">
              Phone
            </label>
            <input
              id="enq-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 9XXXXXXXXX"
              className="w-full min-h-[44px] rounded-lg bg-white border border-[#D8D1C7] focus:border-[#8E2430] focus:outline-none px-3.5 text-sm text-[#1A1918]"
            />
          </div>

          <div>
            <label htmlFor="enq-goal" className="block text-xs font-semibold text-[#1A1918] mb-1.5">
              Goal
            </label>
            <select
              id="enq-goal"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full min-h-[44px] rounded-lg bg-white border border-[#D8D1C7] focus:border-[#8E2430] focus:outline-none px-3.5 text-sm text-[#1A1918]"
            >
              {GOAL_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {error && <p className="text-xs font-medium text-[#8E2430]">{error}</p>}

          <button
            type="submit"
            className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#8E2430] hover:bg-[#701B25] text-white px-5 py-3 text-sm font-semibold transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send on WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
}
