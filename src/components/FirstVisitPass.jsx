import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Leaf, MapPin, MessageCircle } from "lucide-react";
import { BRAND, PASS_GOALS, PASS_MODES } from "../data/dhwajamData";

export default function FirstVisitPass({ goal, onChangeGoal }) {
  const [mode, setMode] = useState(PASS_MODES[0]);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name to generate your 1-on-1 Assessment Pass.");
      return;
    }
    setError("");

    const message = [
      "Namaste Coach Lomada Raju,",
      "Here is my Dhwajam First-Visit 1-on-1 Assessment Pass:",
      "",
      `• Name: ${name.trim()}`,
      `• Goal: ${goal}`,
      `• Mode: ${mode}`,
    ].join("\n");

    const url = `https://wa.me/${BRAND.mobileRaw}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="book" className="bg-[#FAF8F5] border-b border-[#1F4E3D]/10 py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-10">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#173A2E]">
            Book your first 1-on-1 session in 3 taps.
          </h2>
          <p className="mt-2.5 text-base text-[#252A27]/75 leading-relaxed">
            Choose your goal, pick Botanical Garden or Online, and send your pass directly to Coach
            Raju on WhatsApp.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-white border border-[#1F4E3D]/12 shadow-sm p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          {/* Left: 3-Step Tap Builder */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1F4E3D] mb-2.5">
                1. Choose Your Goal
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PASS_GOALS.map((item) => {
                  const active = goal === item;
                  return (
                    <motion.button
                      key={item}
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onChangeGoal(item)}
                      className={`text-left min-h-[44px] rounded-2xl px-4 py-3 text-sm font-semibold border transition-all flex items-center justify-between cursor-pointer ${
                        active
                          ? "bg-[#1F4E3D] text-white border-[#1F4E3D]"
                          : "bg-[#FAF8F5] text-[#252A27] border-[#1F4E3D]/12 hover:border-[#1F4E3D]/40"
                      }`}
                    >
                      <span>{item}</span>
                      {active && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1F4E3D] mb-2.5">
                2. Preferred Mode
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PASS_MODES.map((m) => (
                  <motion.button
                    key={m}
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setMode(m)}
                    className={`text-left min-h-[44px] rounded-2xl px-4 py-3 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                      mode === m
                        ? "bg-[#EEF3EF] text-[#1F4E3D] border-[#1F4E3D]"
                        : "bg-[#FAF8F5] text-[#747B76] border-[#1F4E3D]/12 hover:border-[#1F4E3D]/40"
                    }`}
                  >
                    {m}
                  </motion.button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="pass-visitor-name"
                className="block text-xs font-bold uppercase tracking-wider text-[#1F4E3D] mb-2"
              >
                3. Your Name *
              </label>
              <input
                id="pass-visitor-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError("");
                }}
                placeholder="Enter your name"
                className="w-full rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/15 focus:border-[#1F4E3D] focus:outline-none px-4 py-3.5 text-sm text-[#252A27]"
              />
            </div>

            {error && (
              <p className="rounded-2xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-semibold text-red-700">
                {error}
              </p>
            )}
          </div>

          {/* Right: Live Personalized Pass Preview */}
          <div className="lg:col-span-5 rounded-3xl bg-[#173A2E] text-white p-6 sm:p-7 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/15">
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#C88A4A]">
                  <Leaf className="w-4 h-4" />
                  <span>DHWAJAM 1-ON-1 PASS</span>
                </span>
                <span className="text-[11px] text-[#EEF3EF]/70">STEP 01 ASSESS</span>
              </div>

              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#EEF3EF]/60">
                  Guest
                </span>
                <p className="mt-0.5 font-heading text-xl font-bold text-white">
                  {name.trim() || "Your Name Here"}
                </p>
              </div>

              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#EEF3EF]/60">
                  Selected Goal
                </span>
                <motion.span
                  key={goal}
                  initial={{ opacity: 0.4, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className="mt-1 inline-block rounded-full bg-[#1F4E3D] border border-[#C88A4A]/40 px-3.5 py-1 text-xs font-bold text-[#C88A4A]"
                >
                  {goal}
                </motion.span>
              </div>

              <motion.div
                key={mode}
                initial={{ opacity: 0.4, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl bg-[#1F4E3D]/60 border border-white/10 p-3.5 text-xs text-[#EEF3EF]/90 flex items-start gap-2"
              >
                <MapPin className="w-4 h-4 text-[#C88A4A] shrink-0 mt-0.5" />
                <span>{mode}</span>
              </motion.div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/15 space-y-2">
              <motion.button
                type="submit"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#C88A4A] hover:bg-[#b5793b] text-[#173A2E] px-6 py-3.5 text-sm font-bold transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Pass on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </motion.button>
              <p className="text-center text-[11px] text-[#EEF3EF]/70">
                Opens WhatsApp to Coach Raju ({BRAND.mobileDisplay})
              </p>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
