import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Bell,
  CalendarClock,
  Check,
  CheckCircle2,
  Droplets,
  Dumbbell,
  Flame,
  LogOut,
  Megaphone,
  RotateCcw,
  Sparkles,
  Utensils,
  X,
} from "lucide-react";
import { BRAND } from "../../data/dhwajamData";
import { NINE_PORTAL_STEPS, computeCompletionStats } from "../../data/portalStore";

function AnimatedWaterGlass({ waterMl, goalMl }) {
  const pct = Math.min(100, Math.round((waterMl / goalMl) * 100));
  const fillHeight = (pct / 100) * 108;
  const fillY = 122 - fillHeight;

  return (
    <div className="relative flex flex-col items-center justify-center">
      <svg
        viewBox="0 0 110 140"
        className="w-24 h-32 drop-shadow-xs"
        aria-label={`Hydration level ${pct}%`}
      >
        <defs>
          <clipPath id="dhw-glass-clip">
            <path d="M22 14 L88 14 L78 122 C77.5 127 73 130 68 130 L42 130 C37 130 32.5 127 32 122 Z" />
          </clipPath>
          <linearGradient id="dhw-water-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B9E78" />
            <stop offset="100%" stopColor="#1F4E3D" />
          </linearGradient>
        </defs>

        {/* Glass interior background */}
        <path
          d="M22 14 L88 14 L78 122 C77.5 127 73 130 68 130 L42 130 C37 130 32.5 127 32 122 Z"
          fill="#EEF3EF"
        />

        {/* Animated Liquid Fill */}
        <g clipPath="url(#dhw-glass-clip)">
          <motion.rect
            x="16"
            width="78"
            initial={false}
            animate={{ y: fillY, height: fillHeight + 16 }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
            fill="url(#dhw-water-grad)"
          />
          {pct > 5 && (
            <motion.path
              d="M14 0 Q 32 -5 50 0 T 86 0 T 122 0 L 122 14 L 14 14 Z"
              fill="#55B890"
              opacity="0.55"
              initial={false}
              animate={{
                y: fillY - 3,
                x: [-16, 0, -16],
              }}
              transition={{
                y: { type: "spring", stiffness: 120, damping: 20 },
                x: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
              }}
            />
          )}
          {pct >= 20 && (
            <>
              <motion.circle
                cx="42"
                r="2.2"
                fill="#FFFFFF"
                opacity="0.45"
                animate={{ cy: [120, Math.max(fillY + 10, 26)], opacity: [0, 0.55, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut" }}
              />
              <motion.circle
                cx="64"
                r="1.8"
                fill="#FFFFFF"
                opacity="0.4"
                animate={{ cy: [122, Math.max(fillY + 14, 30)], opacity: [0, 0.5, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: "easeOut", delay: 0.9 }}
              />
            </>
          )}
        </g>

        {/* Glass Rim & Outline */}
        <path
          d="M22 14 L88 14 L78 122 C77.5 127 73 130 68 130 L42 130 C37 130 32.5 127 32 122 Z"
          fill="none"
          stroke="#1F4E3D"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <ellipse cx="55" cy="14" rx="33" ry="4" fill="#FAF8F5" stroke="#1F4E3D" strokeWidth="2" />
      </svg>

      <div className="mt-1 text-center">
        <p className="font-heading text-lg font-extrabold text-[#173A2E]">
          {(waterMl / 1000).toFixed(2)} L{" "}
          <span className="text-xs font-semibold text-[#747B76]">
            / {(goalMl / 1000).toFixed(1)} L
          </span>
        </p>
        <p className="text-[11px] font-semibold text-[#1F4E3D]">{pct}% daily hydration</p>
      </div>
    </div>
  );
}

export default function MemberDashboard({
  trainee,
  broadcasts,
  onToggleExercise,
  onToggleDiet,
  onAddWater,
  onResetWater,
  onMarkNotificationsRead,
  onSignOut,
  onBackToWebsite,
}) {
  const [bellOpen, setBellOpen] = useState(false);
  const [dismissedBannerIds, setDismissedBannerIds] = useState([]);

  const stats = computeCompletionStats(trainee);

  // Merge personal notifications and global broadcasts (newest first)
  const allAlerts = [
    ...trainee.notifications.map((n) => ({ ...n, scope: "personal" })),
    ...broadcasts.map((b) => ({ ...b, read: false, scope: "all" })),
  ];

  const unreadPersonalCount = trainee.notifications.filter((n) => !n.read).length;
  const unreadTotal = unreadPersonalCount + broadcasts.length;

  const activeBanner = allAlerts.find((a) => !dismissedBannerIds.includes(a.id));
  const currentStepObj =
    NINE_PORTAL_STEPS.find((s) => s.num === trainee.currentStep) || NINE_PORTAL_STEPS[0];

  const dismissBanner = (id) => {
    setDismissedBannerIds((prev) => [...prev, id]);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#252A27]">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#1F4E3D]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackToWebsite}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#1F4E3D] hover:text-[#C88A4A] transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Dhwajam</span>
            </button>
            <span className="text-[#1F4E3D]/25 hidden sm:inline">|</span>
            <div className="flex items-center gap-2 min-w-0">
              <img src={BRAND.logo} alt="Dhwajam" className="w-7 h-7 object-contain shrink-0" />
              <div className="truncate">
                <span className="font-heading text-sm font-extrabold text-[#173A2E] block truncate">
                  {trainee.name}
                </span>
                <span className="text-[11px] font-semibold text-[#747B76] block">
                  ID: {trainee.userId}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Notification Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setBellOpen((o) => !o)}
                aria-label="Open notifications"
                className="relative w-10 h-10 rounded-full bg-white border border-[#1F4E3D]/15 hover:border-[#1F4E3D]/40 flex items-center justify-center text-[#1F4E3D] transition-colors cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                {unreadTotal > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C88A4A] text-white text-[10px] font-extrabold flex items-center justify-center">
                    {unreadTotal}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {bellOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    className="absolute right-0 mt-2 w-80 sm:w-96 rounded-3xl bg-white border border-[#1F4E3D]/15 shadow-xl p-4 z-50"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-[#1F4E3D]/10">
                      <span className="font-heading text-sm font-extrabold text-[#173A2E]">
                        Coach Updates &amp; Events
                      </span>
                      {unreadPersonalCount > 0 && (
                        <button
                          type="button"
                          onClick={onMarkNotificationsRead}
                          className="text-[11px] font-bold text-[#1F4E3D] hover:text-[#C88A4A] cursor-pointer"
                        >
                          Mark personal read
                        </button>
                      )}
                    </div>

                    <div className="mt-3 max-h-72 overflow-y-auto space-y-2.5 pr-1">
                      {allAlerts.length === 0 ? (
                        <p className="text-xs text-[#747B76] py-4 text-center">
                          No new coach announcements yet.
                        </p>
                      ) : (
                        allAlerts.map((item) => (
                          <div
                            key={item.id}
                            className={`rounded-2xl p-3 border ${
                              item.scope === "all"
                                ? "bg-[#FAF8F5] border-[#C88A4A]/35"
                                : item.read
                                  ? "bg-[#FAF8F5]/60 border-[#1F4E3D]/10"
                                  : "bg-[#EEF3EF] border-[#1F4E3D]/25"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-[#C88A4A]">
                                {item.scope === "all" ? "Sanctuary Event" : "From Coach Raju"}
                              </span>
                              <span className="text-[10px] text-[#747B76]">{item.createdAt}</span>
                            </div>
                            <p className="mt-1 text-xs font-bold text-[#173A2E]">{item.title}</p>
                            <p className="mt-0.5 text-xs text-[#52635C] leading-relaxed">
                              {item.message}
                            </p>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#1F4E3D]/18 hover:border-[#1F4E3D] px-3.5 py-2 text-xs font-bold text-[#173A2E] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-7">
        {/* Dismissible Event / Coach Notification Popup Banner */}
        <AnimatePresence>
          {activeBanner && (
            <motion.div
              key={activeBanner.id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              className="rounded-3xl bg-[#173A2E] text-white px-5 py-4 shadow-md border border-[#C88A4A]/40 flex items-start justify-between gap-4"
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-2xl bg-[#C88A4A]/20 border border-[#C88A4A]/40 flex items-center justify-center shrink-0 mt-0.5">
                  <Megaphone className="w-4 h-4 text-[#C88A4A]" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#C88A4A]">
                    {activeBanner.scope === "all"
                      ? `SANCTUARY EVENT • ${activeBanner.createdAt}`
                      : `COACH UPDATE • ${activeBanner.createdAt}`}
                  </span>
                  <h2 className="font-heading text-sm sm:text-base font-extrabold text-white mt-0.5">
                    {activeBanner.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#EEF3EF]/85 mt-0.5 leading-relaxed">
                    {activeBanner.message}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => dismissBanner(activeBanner.id)}
                aria-label="Dismiss notification"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Welcome Hero & Daily Consistency Score */}
        <section className="rounded-[2rem] bg-white border border-[#1F4E3D]/12 shadow-sm p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF3EF] px-3 py-1 text-[11px] font-bold text-[#1F4E3D]">
              <Sparkles className="w-3.5 h-3.5 text-[#C88A4A]" />
              <span>Goal: {trainee.goal}</span>
            </span>
            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#173A2E]">
              Welcome back, {trainee.name}
            </h1>
            <p className="text-sm text-[#747B76] flex items-center gap-2">
              <CalendarClock className="w-4 h-4 text-[#C88A4A] shrink-0" />
              <span>
                Next 1-on-1 Session:{" "}
                <strong className="text-[#173A2E]">{trainee.nextSession}</strong>
              </span>
            </p>
          </div>

          <div className="rounded-3xl bg-[#EEF3EF]/70 border border-[#1F4E3D]/12 px-5 py-4 min-w-[260px]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1F4E3D] flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-[#C88A4A]" />
                Daily Consistency
              </span>
              <span className="font-heading text-2xl font-extrabold text-[#173A2E]">
                {stats.combinedPct}%
              </span>
            </div>
            <div className="mt-2.5 h-2.5 w-full rounded-full bg-white overflow-hidden border border-[#1F4E3D]/10">
              <motion.div
                initial={false}
                animate={{ width: `${stats.combinedPct}%` }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
                className="h-full rounded-full bg-[#1F4E3D]"
              />
            </div>
            <p className="mt-2 text-[11px] font-semibold text-[#52635C]">
              {stats.doneEx}/{stats.totalEx} exercises • {stats.doneDiet}/{stats.totalDiet} meals
              checked today
            </p>
          </div>
        </section>

        {/* 9-Step Journey & 1-on-1 Assessment Report Card */}
        <section className="rounded-[2rem] bg-white border border-[#1F4E3D]/12 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C88A4A]">
                9-STEP PERFORMANCE JOURNEY
              </span>
              <h2 className="font-heading text-xl font-extrabold text-[#173A2E] mt-0.5">
                Current Stage: {currentStepObj.code} {currentStepObj.name}
              </h2>
            </div>
            <span className="text-xs font-semibold text-[#747B76]">
              Initial 1-on-1 Assessment • {trainee.assessment.date}
            </span>
          </div>

          {/* 9-Step Horizontal Track */}
          <div className="grid grid-cols-3 sm:grid-cols-9 gap-2">
            {NINE_PORTAL_STEPS.map((step) => {
              const isCompleted = step.num < trainee.currentStep;
              const isActive = step.num === trainee.currentStep;
              return (
                <div
                  key={step.num}
                  className={`rounded-2xl px-2.5 py-2.5 text-center border transition-all ${
                    isActive
                      ? "bg-[#1F4E3D] text-white border-[#1F4E3D] shadow-sm"
                      : isCompleted
                        ? "bg-[#EEF3EF] text-[#1F4E3D] border-[#1F4E3D]/20"
                        : "bg-[#FAF8F5] text-[#747B76] border-[#1F4E3D]/10"
                  }`}
                >
                  <span
                    className={`block text-[10px] font-bold ${
                      isActive ? "text-[#C88A4A]" : "opacity-75"
                    }`}
                  >
                    {step.code}
                  </span>
                  <span className="block text-xs font-bold mt-0.5 truncate">{step.name}</span>
                </div>
              );
            })}
          </div>

          {/* Assessment Metrics + Coach Observations */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2">
            <div className="lg:col-span-4 grid grid-cols-2 gap-3">
              <div className="rounded-3xl bg-[#FAF8F5] border border-[#1F4E3D]/12 p-4 flex flex-col justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#747B76]">
                  Posture &amp; Mobility
                </span>
                <p className="mt-3 font-heading text-3xl font-extrabold text-[#173A2E]">
                  {trainee.assessment.postureMobilityScore}
                  <span className="text-sm font-semibold text-[#747B76]">/100</span>
                </p>
              </div>
              <div className="rounded-3xl bg-[#FAF8F5] border border-[#1F4E3D]/12 p-4 flex flex-col justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#747B76]">
                  Stamina Baseline
                </span>
                <p className="mt-3 font-heading text-3xl font-extrabold text-[#173A2E]">
                  {trainee.assessment.staminaBaseline}
                  <span className="text-sm font-semibold text-[#747B76]">/100</span>
                </p>
              </div>
              <div className="col-span-2 rounded-3xl bg-[#EEF3EF]/80 border border-[#1F4E3D]/15 p-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#1F4E3D]">
                  Coach Lomada Raju&apos;s Note
                </span>
                <p className="mt-1.5 text-xs sm:text-sm text-[#252A27] leading-relaxed">
                  &ldquo;{trainee.assessment.coachNote}&rdquo;
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 rounded-3xl bg-[#FAF8F5] border border-[#1F4E3D]/12 p-5">
              <h3 className="font-heading text-sm font-extrabold text-[#173A2E] uppercase tracking-wider">
                Key 1-on-1 Assessment Observations
              </h3>
              <ul className="mt-3 space-y-2.5">
                {trainee.assessment.observations.map((obs, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#252A27]">
                    <CheckCircle2 className="w-4 h-4 text-[#1F4E3D] shrink-0 mt-0.5" />
                    <span>{obs}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Two-Column Daily Action Grid: Exercises + Diet & Hydration */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* Regular Exercises & Mobility Routine */}
          <section className="lg:col-span-7 rounded-[2rem] bg-white border border-[#1F4E3D]/12 shadow-sm p-6 sm:p-7 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-[#EEF3EF] flex items-center justify-center text-[#1F4E3D]">
                  <Dumbbell className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-heading text-lg font-extrabold text-[#173A2E]">
                    Regular Exercises &amp; Mobility
                  </h2>
                  <p className="text-xs text-[#747B76]">
                    Tap each drill as you finish to update your daily consistency.
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-[#EEF3EF] px-3 py-1 text-xs font-bold text-[#1F4E3D]">
                {stats.doneEx} of {stats.totalEx}
              </span>
            </div>

            <div className="space-y-3">
              {trainee.exercises.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => onToggleExercise(ex.id)}
                  className={`w-full text-left rounded-2xl p-4 border transition-all flex items-start gap-3.5 cursor-pointer ${
                    ex.done
                      ? "bg-[#EEF3EF]/75 border-[#1F4E3D]/30"
                      : "bg-[#FAF8F5] border-[#1F4E3D]/12 hover:border-[#1F4E3D]/35"
                  }`}
                >
                  <span
                    className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
                      ex.done
                        ? "bg-[#1F4E3D] border-[#1F4E3D] text-white"
                        : "bg-white border-[#1F4E3D]/30 text-transparent"
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`font-heading text-sm font-bold ${
                          ex.done ? "line-through text-[#747B76]" : "text-[#173A2E]"
                        }`}
                      >
                        {ex.title}
                      </span>
                      <span className="text-[11px] font-bold text-[#C88A4A] bg-white px-2.5 py-0.5 rounded-full border border-[#C88A4A]/25">
                        {ex.prescription}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#52635C]">Coach Cue: {ex.cue}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Daily Diet & Hydration Plan */}
          <section className="lg:col-span-5 space-y-6">
            {/* Water Control Card */}
            <div className="rounded-[2rem] bg-white border border-[#1F4E3D]/12 shadow-sm p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-[#1F4E3D]" />
                  <h2 className="font-heading text-base font-extrabold text-[#173A2E]">
                    Hydration Tracker
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onResetWater}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#747B76] hover:text-[#1F4E3D] cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
              </div>

              <div className="flex items-center justify-around gap-4">
                <AnimatedWaterGlass waterMl={trainee.waterMl} goalMl={trainee.waterGoalMl} />
                <div className="space-y-2.5">
                  <p className="text-xs text-[#52635C] max-w-[160px] leading-relaxed">
                    Sip steadily across the day to support joint lubrication &amp; recovery.
                  </p>
                  <button
                    type="button"
                    onClick={() => onAddWater(250)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-4 py-2.5 text-xs font-bold transition-colors shadow-xs cursor-pointer"
                  >
                    <Droplets className="w-3.5 h-3.5" />
                    <span>+ Add 250ml</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Daily Diet Checklist */}
            <div className="rounded-[2rem] bg-white border border-[#1F4E3D]/12 shadow-sm p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Utensils className="w-4 h-4 text-[#C88A4A]" />
                  <h2 className="font-heading text-base font-extrabold text-[#173A2E]">
                    Daily Diet Plan
                  </h2>
                </div>
                <span className="rounded-full bg-[#EEF3EF] px-2.5 py-0.5 text-xs font-bold text-[#1F4E3D]">
                  {stats.doneDiet}/{stats.totalDiet}
                </span>
              </div>

              <div className="space-y-2.5">
                {trainee.dietPlan.map((meal) => (
                  <button
                    key={meal.id}
                    type="button"
                    onClick={() => onToggleDiet(meal.id)}
                    className={`w-full text-left rounded-2xl p-3.5 border transition-all flex items-start gap-3 cursor-pointer ${
                      meal.done
                        ? "bg-[#EEF3EF]/75 border-[#1F4E3D]/30"
                        : "bg-[#FAF8F5] border-[#1F4E3D]/12 hover:border-[#1F4E3D]/35"
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-4 h-4 rounded-sm flex items-center justify-center shrink-0 border ${
                        meal.done
                          ? "bg-[#1F4E3D] border-[#1F4E3D] text-white"
                          : "bg-white border-[#1F4E3D]/30 text-transparent"
                      }`}
                    >
                      <Check className="w-3 h-3" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-[#C88A4A]">
                        {meal.slot}
                      </span>
                      <span
                        className={`block text-xs mt-0.5 leading-relaxed ${
                          meal.done ? "line-through text-[#747B76]" : "text-[#252A27]"
                        }`}
                      >
                        {meal.item}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
