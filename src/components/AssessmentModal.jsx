import { useState, useEffect } from "react";
import { ArrowUpRight, CheckCircle2, MessageCircle, Shield, X } from "lucide-react";
import { BOOKING_PROFILES, BRAND } from "../data/dhwajamData";

export default function AssessmentModal({ onClose, preset }) {
  const initialProfile =
    preset?.profile && BOOKING_PROFILES.includes(preset.profile)
      ? preset.profile
      : BOOKING_PROFILES[0];

  const [selectedProfile, setSelectedProfile] = useState(initialProfile);
  const [trainingMode, setTrainingMode] = useState("In-Person (Botanical Garden, Hyderabad)");
  const [visitorName, setVisitorName] = useState("");
  const [primaryGoal, setPrimaryGoal] = useState(preset?.goal || "");
  const [error, setError] = useState("");

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const buildMessage = () => {
    const lines = [
      "Namaste Coach Lomada Raju,",
      "I would like to book an Assessment at Dhwajam Strength, Conditioning & Sports Yoga Sanctuary.",
      "",
      `• Name: ${visitorName.trim() || "[Your Name]"}`,
      `• Profile: ${selectedProfile}`,
      preset?.programName ? `• Pathway: ${preset.programName}` : null,
      `• Preferred Mode: ${
        selectedProfile === "Online Coaching" ? "Online Coaching" : trainingMode
      }`,
      `• Primary Goal / Notes: ${primaryGoal.trim() || "Movement assessment & custom S&C + Sports Yoga plan"}`,
    ].filter((line) => line !== null);

    return lines.join("\n");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!visitorName.trim()) {
      setError("Please enter your name so Coach Lomada Raju can address you personally.");
      return;
    }
    setError("");
    const encoded = encodeURIComponent(buildMessage());
    const url = `https://wa.me/${BRAND.whatsappNumber}?text=${encoded}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1C241E]/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Book Dhwajam Assessment via WhatsApp"
    >
      <div
        className="relative w-full max-w-2xl rounded-3xl bg-[#F6F3EC] border border-[#E5DEC9] shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Authority Header */}
        <div className="bg-[#1C241E] text-white px-6 py-5 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shrink-0">
              <img src={BRAND.logo} alt="Dhwajam" className="w-full h-full object-contain" />
            </div>
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#D97706]">
                DIRECT TO COACH LOMADA RAJU
              </span>
              <h3 className="font-display text-lg sm:text-xl font-extrabold text-white">
                Book Your Dhwajam Assessment
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-5 max-h-[82vh] overflow-y-auto">
          {/* Profile Selector */}
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-[#1C241E] mb-2.5">
              1. Choose Your Profile
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {BOOKING_PROFILES.map((profile) => {
                const active = selectedProfile === profile;
                return (
                  <button
                    key={profile}
                    type="button"
                    onClick={() => setSelectedProfile(profile)}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                      active
                        ? "bg-[#1C241E] text-white border-[#1C241E] shadow-xs"
                        : "bg-white text-[#1C241E] border-[#E5DEC9] hover:border-[#B45309]"
                    }`}
                  >
                    <span>{profile}</span>
                    {active && <CheckCircle2 className="w-4 h-4 text-[#D97706] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mode Selector (unless Online Coaching already selected) */}
          {selectedProfile !== "Online Coaching" && (
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-[#1C241E] mb-2">
                2. Preferred Coaching Format
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  "In-Person (Botanical Garden, Hyderabad)",
                  "Online / Outstation Coaching",
                ].map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setTrainingMode(mode)}
                    className={`rounded-xl px-3.5 py-2.5 text-xs font-bold border transition-colors cursor-pointer text-left ${
                      trainingMode === mode
                        ? "bg-[#B45309]/10 text-[#B45309] border-[#B45309]"
                        : "bg-white text-[#434D45] border-[#E5DEC9] hover:border-[#B45309]/50"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Name & Goal */}
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label
                htmlFor="dhwajam-name"
                className="block text-xs font-extrabold uppercase tracking-wider text-[#1C241E] mb-1.5"
              >
                Your Full Name *
              </label>
              <input
                id="dhwajam-name"
                type="text"
                value={visitorName}
                onChange={(e) => {
                  setVisitorName(e.target.value);
                  if (error) setError("");
                }}
                placeholder="e.g., Arjun Reddy / Dr. Priya Sharma"
                className="w-full rounded-xl bg-white border border-[#E5DEC9] focus:border-[#B45309] focus:outline-none px-4 py-3 text-sm text-[#1C241E]"
              />
            </div>

            <div>
              <label
                htmlFor="dhwajam-goal"
                className="block text-xs font-extrabold uppercase tracking-wider text-[#1C241E] mb-1.5"
              >
                Primary Goal / Injury History (Optional)
              </label>
              <textarea
                id="dhwajam-goal"
                rows={3}
                value={primaryGoal}
                onChange={(e) => setPrimaryGoal(e.target.value)}
                placeholder="e.g., U-17 badminton tournament peaking, lower-back pain relief, or confidential executive fitness..."
                className="w-full rounded-xl bg-white border border-[#E5DEC9] focus:border-[#B45309] focus:outline-none px-4 py-3 text-sm text-[#1C241E] resize-none"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
              {error}
            </p>
          )}

          {/* Privacy Note + Submit */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[#E5DEC9]">
            <div className="flex items-center gap-2 text-xs text-[#5A635C]">
              <Shield className="w-4 h-4 text-[#B45309] shrink-0" />
              <span>100% confidential. Opens WhatsApp directly to {BRAND.whatsappDisplay}.</span>
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1C241E] hover:bg-[#B45309] text-white px-6 py-3.5 text-sm font-bold transition-colors shadow-md shrink-0 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Open WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
