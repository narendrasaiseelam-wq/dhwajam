import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Leaf, MapPin, MessageCircle } from "lucide-react";
import { BRAND, PASS_GOALS, PASS_MODES } from "../data/dhwajamData";
import { trackWhatsAppClick } from "../utils/trackEvent";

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

    trackWhatsAppClick(goal, "/");
    const url = `https://wa.me/${BRAND.mobileRaw}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="book" className="bg-[#F7F4EF] border-b border-[#D8D1C7] py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-10">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#1A1918]">
            Book your first 1-on-1 assessment in 3 taps.
          </h2>
          <p className="mt-2.5 text-base text-[#595550] leading-relaxed">
            Choose your goal, pick Botanical Garden or Online, and send your pass directly to Coach
            Raju on WhatsApp.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-white border border-[#D8D1C7] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          {/* Left: 3-Step Tap Builder */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1918] mb-2.5">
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
                          ? "bg-[#8E2430] text-[#F7F4EF] border-[#8E2430]"
                          : "bg-[#F7F4EF] text-[#1A1918] border-[#D8D1C7] hover:border-[#D8D1C7]"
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
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1918] mb-2.5">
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
                        ? "bg-[#F6E9EB] text-[#701B25] border-[#D8D1C7]"
                        : "bg-[#F7F4EF] text-[#595550] border-[#D8D1C7] hover:border-[#D8D1C7]"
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
                className="block text-xs font-bold uppercase tracking-wider text-[#1A1918] mb-2"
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
                className="w-full rounded-2xl bg-[#F7F4EF] border border-[#D8D1C7] focus:border-[#8E2430] focus:outline-none px-4 py-3.5 text-sm text-[#1A1918] placeholder:text-[#595550]"
              />
            </div>

            {error && (
              <p className="rounded-2xl bg-[#F6E9EB] border border-[#D8D1C7] px-4 py-2.5 text-xs font-semibold text-[#701B25]">
                {error}
              </p>
            )}
          </div>

          {/* Right: Live Personalized Pass Preview */}
          <div className="lg:col-span-5 rounded-3xl bg-[#23201E] text-[#F7F4EF] p-6 sm:p-7 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/12">
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F6E9EB]">
                  <Leaf className="w-4 h-4 text-[#8E2430]" />
                  <span>DHWAJAM 1-ON-1 PASS</span>
                </span>
                <span className="text-[11px] text-[#F7F4EF]/65">STEP 01 ASSESS</span>
              </div>

              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#F7F4EF]/55">
                  Guest
                </span>
                <p className="mt-0.5 font-heading text-xl font-bold text-[#F7F4EF]">
                  {name.trim() || "Your Name Here"}
                </p>
              </div>

              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#F7F4EF]/55">
                  Selected Goal
                </span>
                <motion.span
                  key={goal}
                  initial={{ opacity: 0.4, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className="mt-1 inline-block rounded-full bg-[#8E2430]/20 border border-[#8E2430]/50 px-3.5 py-1 text-xs font-bold text-[#F6E9EB]"
                >
                  {goal}
                </motion.span>
              </div>

              <motion.div
                key={mode}
                initial={{ opacity: 0.4, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl bg-white/[0.06] border border-white/12 p-3.5 text-xs text-[#F7F4EF]/90 flex items-start gap-2"
              >
                <MapPin className="w-4 h-4 text-[#8E2430] shrink-0 mt-0.5" />
                <span>{mode}</span>
              </motion.div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/12 space-y-2">
              <motion.button
                type="submit"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#8E2430] hover:bg-[#701B25] text-[#F7F4EF] px-6 py-3.5 text-sm font-bold transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Pass on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </motion.button>
              <p className="text-center text-[11px] text-[#F7F4EF]/65">
                Opens WhatsApp to Coach Raju ({BRAND.mobileDisplay})
              </p>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
