import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, KeyRound, ShieldCheck, UserCheck } from "lucide-react";
import { BRAND } from "../../data/dhwajamData";
import { COACH_CREDENTIALS } from "../../data/portalStore";

export default function PortalLogin({ trainees, onLoginSuccess, onBackToWebsite }) {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const attemptLogin = (idInput, passInput) => {
    const cleanId = idInput.trim().toUpperCase();
    const cleanPass = passInput.trim();

    if (
      cleanId === COACH_CREDENTIALS.userId &&
      cleanPass === COACH_CREDENTIALS.password
    ) {
      setError("");
      onLoginSuccess({ role: "coach", userId: COACH_CREDENTIALS.userId });
      return;
    }

    const matchedTrainee = trainees.find(
      (t) => t.userId.toUpperCase() === cleanId && t.password === cleanPass
    );

    if (matchedTrainee) {
      setError("");
      onLoginSuccess({ role: "member", userId: matchedTrainee.userId });
      return;
    }

    setError("Invalid User ID or Password. Try a One-Click Demo Login below or check your credentials.");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!userId.trim() || !password.trim()) {
      setError("Please enter both your User ID and Password.");
      return;
    }
    attemptLogin(userId, password);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#252A27] flex flex-col">
      {/* Minimal Top Return Bar */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-10 py-6 flex items-center justify-between">
        <button
          type="button"
          onClick={onBackToWebsite}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#1F4E3D] hover:text-[#C88A4A] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dhwajam</span>
        </button>

        <span className="text-xs font-semibold text-[#747B76]">
          Botanical Garden • Hyderabad
        </span>
      </div>

      {/* Centered Welcoming Sanctuary Login Card */}
      <div className="flex-1 flex items-center justify-center px-4 pb-16 pt-4">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md rounded-[2rem] bg-white border border-[#1F4E3D]/15 shadow-lg overflow-hidden"
        >
          {/* Card Header */}
          <div className="bg-[#173A2E] text-white px-7 py-7 text-center">
            <div className="w-12 h-12 rounded-2xl bg-white p-1.5 mx-auto flex items-center justify-center shadow-xs">
              <img src={BRAND.logo} alt="Dhwajam" className="w-full h-full object-contain" />
            </div>
            <span className="mt-3 block text-[11px] font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
              DHWAJAM SANCTUARY PORTAL
            </span>
            <h1 className="mt-1 font-heading text-2xl font-extrabold text-white">
              Sign in to your workspace
            </h1>
            <p className="mt-1 text-xs text-[#EEF3EF]/80">
              Access your 1-on-1 assessment, daily routine, and coach updates.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="p-7 space-y-4">
            <div>
              <label
                htmlFor="portal-user-id"
                className="block text-xs font-bold uppercase tracking-wider text-[#1F4E3D] mb-1.5"
              >
                User ID
              </label>
              <input
                id="portal-user-id"
                type="text"
                autoComplete="username"
                value={userId}
                onChange={(e) => {
                  setUserId(e.target.value);
                  if (error) setError("");
                }}
                placeholder="e.g., DHW-104 or COACH-RAJU"
                className="w-full rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/18 focus:border-[#1F4E3D] focus:outline-none px-4 py-3 text-sm text-[#252A27]"
              />
            </div>

            <div>
              <label
                htmlFor="portal-password"
                className="block text-xs font-bold uppercase tracking-wider text-[#1F4E3D] mb-1.5"
              >
                Password
              </label>
              <input
                id="portal-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError("");
                }}
                placeholder="Enter your password"
                className="w-full rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/18 focus:border-[#1F4E3D] focus:outline-none px-4 py-3 text-sm text-[#252A27]"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-2xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-semibold text-red-700"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-6 py-3.5 text-sm font-bold transition-colors shadow-sm cursor-pointer"
            >
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* One-Click Demo Access Pills */}
            <div className="pt-4 mt-2 border-t border-[#1F4E3D]/10 space-y-2.5">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#747B76]">
                <KeyRound className="w-3.5 h-3.5 text-[#C88A4A]" />
                <span>One-Click Demo Access</span>
              </div>

              <div className="grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => attemptLogin("DHW-104", "focus2026")}
                  className="w-full rounded-2xl bg-[#EEF3EF] hover:bg-[#1F4E3D]/15 border border-[#1F4E3D]/20 px-4 py-2.5 text-left transition-colors flex items-center justify-between gap-2 cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <UserCheck className="w-4 h-4 text-[#1F4E3D] shrink-0" />
                    <div>
                      <span className="block text-xs font-bold text-[#173A2E]">
                        Demo Trainee Login
                      </span>
                      <span className="block text-[11px] text-[#747B76]">
                        DHW-104 / focus2026 (Dr. Karthik Menon)
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#1F4E3D]" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    attemptLogin(COACH_CREDENTIALS.userId, COACH_CREDENTIALS.password)
                  }
                  className="w-full rounded-2xl bg-[#FAF8F5] hover:bg-[#C88A4A]/15 border border-[#C88A4A]/40 px-4 py-2.5 text-left transition-colors flex items-center justify-between gap-2 cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#C88A4A] shrink-0" />
                    <div>
                      <span className="block text-xs font-bold text-[#173A2E]">
                        Coach Raju &amp; Admin Login
                      </span>
                      <span className="block text-[11px] text-[#747B76]">
                        COACH-RAJU / dhwajam2026
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C88A4A]" />
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
