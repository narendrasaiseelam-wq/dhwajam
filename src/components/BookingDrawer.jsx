import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Leaf,
  MapPin,
  Sparkles,
  X,
} from "lucide-react";
import { DHWAJAM_INFO } from "../data/dhwajamContent";

const PASS_GOALS = [
  {
    id: "pain",
    label: "Pain & Spine Relief",
    matchPlan: "Relief From Back, Neck & Joint Pain",
    expectation: "Gentle posture, spine & hip screen with zero harsh exercises.",
  },
  {
    id: "stress",
    label: "Stress & Daily Energy",
    matchPlan: "Calm Mind & Daily Energy",
    expectation: "Calm breathwork assessment & energy-restoring routine design.",
  },
  {
    id: "family",
    label: "Kids & Family Fitness",
    matchPlan: "Healthy Kids, Parents & Active Aging",
    expectation: "Supportive movement, balance & posture check for all ages.",
  },
  {
    id: "sports",
    label: "Sports & Athlete Strength",
    matchPlan: "Sports Strength & Injury Recovery",
    expectation: "Athletic strength, mobility & injury-protection evaluation.",
  },
];

const LOCATIONS = [
  {
    id: "in-person",
    label: "Botanical Garden, Hyderabad",
    full: "Botanical Garden Road, Kondapur / Gachibowli, Hyderabad",
  },
  {
    id: "online",
    label: "Live Online",
    full: "1-on-1 Live Video Consultation from Home",
  },
];

const TIME_WINDOWS = ["Morning (6–10 AM)", "Evening (4:30–8:30 PM)"];

function resolveInitialGoal(planName) {
  if (!planName) return PASS_GOALS[0].label;
  const matched = PASS_GOALS.find(
    (g) =>
      g.label.toLowerCase() === planName.toLowerCase() ||
      g.matchPlan.toLowerCase() === planName.toLowerCase()
  );
  return matched ? matched.label : PASS_GOALS[0].label;
}

export default function BookingDrawer({ onClose, preset }) {
  const [selectedGoal, setSelectedGoal] = useState(() =>
    resolveInitialGoal(preset?.plan)
  );
  const [locationId, setLocationId] = useState(LOCATIONS[0].id);
  const [timeWindow, setTimeWindow] = useState(TIME_WINDOWS[0]);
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

  const activeGoalObj =
    PASS_GOALS.find((g) => g.label === selectedGoal) || PASS_GOALS[0];
  const activeLocationObj =
    LOCATIONS.find((l) => l.id === locationId) || LOCATIONS[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name so Coach Raju can personalize your pass.");
      return;
    }
    setError("");

    const message = [
      "Namaste Coach Lomada Raju,",
      "Here is my Dhwajam First-Visit Sanctuary Pass:",
      "",
      `• Visitor Name: ${name.trim()}`,
      `• Focus: ${selectedGoal}`,
      `• Location: ${activeLocationObj.full}`,
      `• Preferred Time: ${timeWindow}`,
      notes.trim() ? `• Notes: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${DHWAJAM_INFO.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Dhwajam First-Visit Sanctuary Pass"
    >
      {/* Soft Frosted-Mist Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#1F4E3D]/25 backdrop-blur-md"
      />

      {/* Centered, Airy Sanctuary Invitation Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        className="relative z-10 w-full max-w-3xl rounded-[2.25rem] bg-[#FAF8F5] border border-[#1F4E3D]/15 shadow-2xl overflow-hidden my-auto"
      >
        {/* Subtle Botanical Leaf-Line Watermark */}
        <svg
          aria-hidden="true"
          viewBox="0 0 320 320"
          className="pointer-events-none absolute -top-12 -right-12 w-72 h-72 text-[#1F4E3D] opacity-[0.06]"
          fill="none"
        >
          <path
            d="M40 280 C 90 190, 175 115, 285 45"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M110 210 C 110 155, 145 120, 200 115 C 195 165, 160 205, 110 210 Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M165 155 C 165 105, 200 72, 250 68 C 245 115, 212 150, 165 155 Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx="160" cy="160" r="135" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" />
        </svg>

        {/* Top Modal Bar */}
        <div className="relative z-10 px-6 sm:px-8 pt-6 pb-4 flex items-center justify-between gap-4 border-b border-[#1F4E3D]/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white border border-[#1F4E3D]/12 p-1 flex items-center justify-center">
              <img
                src={DHWAJAM_INFO.logo}
                alt="Dhwajam"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#C87D32]">
                Personal Sanctuary Invitation
              </p>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#1C2B25]">
                Create Your First-Visit Pass
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Sanctuary Pass"
            className="p-2 rounded-full bg-white border border-[#1F4E3D]/12 hover:bg-[#EEF3EF] text-[#1C2B25] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 2-Column Body: Left 3-Tap Customization + Right Live Pass Preview */}
        <form
          onSubmit={handleSubmit}
          className="relative z-10 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch max-h-[82vh] overflow-y-auto"
        >
          {/* Left Side (7 Cols) — Easy 3-Tap Customization */}
          <div className="lg:col-span-7 space-y-5">
            {/* Tap 1: What brings you to Dhwajam? */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1F4E3D] mb-2">
                1. What brings you to Dhwajam?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {PASS_GOALS.map((goal) => {
                  const active = selectedGoal === goal.label;
                  return (
                    <button
                      key={goal.id}
                      type="button"
                      onClick={() => setSelectedGoal(goal.label)}
                      className={`text-left rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold border transition-all flex items-center justify-between gap-2 cursor-pointer ${
                        active
                          ? "bg-[#1F4E3D] text-white border-[#1F4E3D] shadow-xs"
                          : "bg-white text-[#1C2B25] border-[#1F4E3D]/12 hover:border-[#1F4E3D]/40"
                      }`}
                    >
                      <span>{goal.label}</span>
                      {active && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tap 2: Where & When? */}
            <div className="space-y-2.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
                2. Where &amp; When?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {LOCATIONS.map((loc) => {
                  const active = locationId === loc.id;
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => setLocationId(loc.id)}
                      className={`rounded-2xl px-3.5 py-2.5 text-left text-xs font-semibold border transition-all cursor-pointer ${
                        active
                          ? "bg-[#EEF3EF] text-[#1F4E3D] border-[#1F4E3D]"
                          : "bg-white text-[#52635C] border-[#1F4E3D]/12 hover:border-[#1F4E3D]/35"
                      }`}
                    >
                      {loc.label}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {TIME_WINDOWS.map((tw) => {
                  const active = timeWindow === tw;
                  return (
                    <button
                      key={tw}
                      type="button"
                      onClick={() => setTimeWindow(tw)}
                      className={`rounded-2xl px-3.5 py-2.5 text-left text-xs font-semibold border transition-all cursor-pointer ${
                        active
                          ? "bg-[#EEF3EF] text-[#1F4E3D] border-[#1F4E3D]"
                          : "bg-white text-[#52635C] border-[#1F4E3D]/12 hover:border-[#1F4E3D]/35"
                      }`}
                    >
                      {tw}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tap 3: Your Name & Optional Note */}
            <div className="space-y-3">
              <label
                htmlFor="sanctuary-pass-name"
                className="block text-xs font-bold uppercase tracking-wider text-[#1F4E3D]"
              >
                3. Your Name &amp; Optional Note
              </label>

              <input
                id="sanctuary-pass-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError("");
                }}
                placeholder="Your full name * (e.g., Dr. Karthik Menon)"
                className="w-full rounded-2xl bg-white border border-[#1F4E3D]/15 focus:border-[#1F4E3D] focus:outline-none px-4 py-3 text-sm text-[#1C2B25]"
              />

              <textarea
                id="sanctuary-pass-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any pain areas or questions for Coach Raju? (Optional)"
                className="w-full rounded-2xl bg-white border border-[#1F4E3D]/15 focus:border-[#1F4E3D] focus:outline-none px-4 py-2.5 text-sm text-[#1C2B25] resize-none"
              />
            </div>

            {error && (
              <p className="rounded-2xl bg-[#EEF3EF] border border-[#C87D32] px-4 py-2.5 text-xs font-semibold text-[#1C2B25]">
                {error}
              </p>
            )}
          </div>

          {/* Right Side (5 Cols) — Live "Dhwajam First-Visit Pass" Preview Card */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-white rounded-3xl border border-[#1F4E3D]/15 p-6 shadow-sm">
            <div className="space-y-4">
              {/* Pass Header */}
              <div className="flex items-center justify-between pb-3.5 border-b border-dashed border-[#1F4E3D]/20">
                <div className="flex items-center gap-2">
                  <Leaf className="w-4 h-4 text-[#1F4E3D]" />
                  <span className="text-[11px] font-extrabold tracking-[0.14em] text-[#1F4E3D] uppercase">
                    DHWAJAM • FIRST VISIT PASS
                  </span>
                </div>
                <Sparkles className="w-4 h-4 text-[#C87D32]" />
              </div>

              {/* Pass Details Updating in Real Time */}
              <div className="space-y-3">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#52635C]">
                    Prepared For
                  </span>
                  <p className="text-base font-extrabold text-[#1C2B25]">
                    {name.trim() || "Guest Visitor"}
                  </p>
                </div>

                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#52635C]">
                    Chosen Focus
                  </span>
                  <span className="mt-1 inline-block rounded-full bg-[#EEF3EF] text-[#1F4E3D] px-3 py-1 text-xs font-bold">
                    {selectedGoal}
                  </span>
                </div>

                <div className="rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/10 p-3.5 space-y-2 text-xs text-[#1C2B25]">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#1F4E3D] shrink-0 mt-0.5" />
                    <span className="font-semibold leading-snug">
                      {activeLocationObj.full}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#C87D32] shrink-0" />
                    <span className="font-semibold">{timeWindow}</span>
                  </div>
                </div>

                <div className="pt-1">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#C87D32]">
                    60-Min Checkup With Coach Lomada Raju
                  </span>
                  <p className="mt-1 text-xs text-[#52635C] leading-relaxed">
                    {activeGoalObj.expectation}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#1F4E3D]/10 space-y-2">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#2D6A54] text-white px-5 py-3.5 text-sm font-bold transition-all shadow-sm hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Send Pass on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <p className="text-center text-[11px] text-[#52635C]">
                Direct to Coach Raju • {DHWAJAM_INFO.whatsappDisplay}
              </p>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
