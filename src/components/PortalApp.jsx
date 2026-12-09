import { useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  Check,
  CheckCircle2,
  ClipboardList,
  Droplets,
  Dumbbell,
  FileText,
  Flame,
  MessageCircle,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  Users,
  Wind,
} from "lucide-react";
import {
  DHWAJAM_INFO,
  HELP_CARDS,
  INITIAL_COACH_MEMBERS,
  INITIAL_MEMBER_PLAN,
} from "../data/dhwajamContent";

const LEFT_RAIL_ITEMS = [
  { id: "focus", label: "Today's Focus", icon: Sparkles },
  { id: "mobility", label: "Mobility & Yoga", icon: Wind },
  { id: "strength", label: "Strength Routine", icon: Dumbbell },
  { id: "hydration", label: "Hydration & Fuel", icon: Droplets },
  { id: "progress", label: "Progress Tracking", icon: Activity },
  { id: "notes", label: "Coach Notes", icon: FileText },
];

const INITIAL_MOVEMENT_CHECKLIST = [
  { id: "m1", title: "10m Supine Belly Breathing", tag: "Mobility & Yoga", done: true },
  { id: "m2", title: "12m Thoracic Open-Book Rotations", tag: "Mobility & Yoga", done: true },
  { id: "m3", title: "8m Hip-Flexor & Ankle Release", tag: "Mobility & Yoga", done: true },
  { id: "m4", title: "15m Controlled Glute Bridges & Dead-Bug", tag: "Strength Routine", done: false },
  { id: "m5", title: "5m Evening Spinal Decompression", tag: "Mobility & Yoga", done: false },
];

export default function PortalApp({ initialTab = "member", onBackToWebsite }) {
  const [tab, setTab] = useState(initialTab);
  const [railActive, setRailActive] = useState("focus");

  // Shared live state between Coach View and Member View
  const [memberPlan, setMemberPlan] = useState(INITIAL_MEMBER_PLAN);
  const [checklist, setChecklist] = useState(INITIAL_MOVEMENT_CHECKLIST);
  const [waterMl, setWaterMl] = useState(1500);
  const waterGoalMl = 2500;
  const waterPct = Math.min(100, Math.round((waterMl / waterGoalMl) * 100));

  // Coach View state
  const [members, setMembers] = useState(INITIAL_COACH_MEMBERS);
  const [selectedMemberId, setSelectedMemberId] = useState("dr-karthik");
  const [coachPlanChoice, setCoachPlanChoice] = useState(INITIAL_MEMBER_PLAN.planName);
  const [coachAdviceInput, setCoachAdviceInput] = useState(INITIAL_MEMBER_PLAN.coachAdvice);
  const [sentConfirmation, setSentConfirmation] = useState("");

  const completedCount = checklist.filter((i) => i.done).length;

  const switchTab = (nextTab) => {
    setTab(nextTab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleItem = (id) => {
    setChecklist((prev) => prev.map((i) => (i.id === id ? { ...i, done: !i.done } : i)));
  };

  const filteredChecklist =
    railActive === "mobility"
      ? checklist.filter((i) => i.tag === "Mobility & Yoga")
      : railActive === "strength"
        ? checklist.filter((i) => i.tag === "Strength Routine")
        : checklist;

  const handleCoachSend = (e) => {
    e.preventDefault();
    const target = members.find((m) => m.id === selectedMemberId);
    if (selectedMemberId === "dr-karthik") {
      setMemberPlan((prev) => ({
        ...prev,
        checkupDate: "Updated Live Today by Coach Lomada Raju",
        planName: coachPlanChoice,
        coachAdvice: coachAdviceInput.trim() || prev.coachAdvice,
      }));
    }
    setMembers((prev) =>
      prev.map((m) =>
        m.id === selectedMemberId
          ? {
              ...m,
              plan: coachPlanChoice,
              needsCheckIn: false,
              note: `Updated plan sent today: ${coachPlanChoice}`,
            }
          : m
      )
    );
    setSentConfirmation(
      `Updated report & note sent to ${target?.name || "Dr. Karthik Menon"}!`
    );
  };

  const markMemberGood = (id) => {
    setMembers((prev) =>
      prev.map((m) =>
        m.id === id
          ? { ...m, needsCheckIn: false, note: "Checked in by Coach Raju — all good!" }
          : m
      )
    );
  };

  const membersNeedingCheckIn = members.filter((m) => m.needsCheckIn);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#252A27] pb-20">
      {/* Top Bar: Back + [ Member View | Coach View ] Pill Toggle */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#1F4E3D]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToWebsite}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#1F4E3D] hover:text-[#C88A4A] transition-colors self-start sm:self-auto cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dhwajam</span>
          </button>

          <div
            role="tablist"
            aria-label="Portal View Switcher"
            className="inline-flex rounded-full bg-[#EEF3EF] p-1 border border-[#1F4E3D]/12 self-start sm:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "member"}
              onClick={() => switchTab("member")}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                tab === "member"
                  ? "bg-[#1F4E3D] text-white shadow-xs"
                  : "text-[#747B76] hover:text-[#173A2E]"
              }`}
            >
              Member View
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "coach"}
              onClick={() => switchTab("coach")}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                tab === "coach"
                  ? "bg-[#1F4E3D] text-white shadow-xs"
                  : "text-[#747B76] hover:text-[#173A2E]"
              }`}
            >
              Coach View
            </button>
          </div>
        </div>
      </div>

      {/* ================= MEMBER VIEW ================= */}
      {tab === "member" && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Left Rail */}
            <aside className="lg:col-span-3 rounded-3xl bg-white border border-[#1F4E3D]/10 p-4 shadow-xs">
              <div className="px-3 pb-3 mb-2 border-b border-[#1F4E3D]/10">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#C88A4A]">
                  MEMBER WORKSPACE
                </span>
                <p className="font-heading text-sm font-bold text-[#173A2E] mt-0.5">
                  {memberPlan.fullName}
                </p>
              </div>

              <nav className="flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0">
                {LEFT_RAIL_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = railActive === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setRailActive(item.id)}
                      className={`flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        active
                          ? "bg-[#1F4E3D] text-white"
                          : "text-[#252A27]/80 hover:bg-[#EEF3EF]"
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </aside>

            {/* Main Tactile Dashboard */}
            <div className="lg:col-span-9 space-y-6">
              {/* Greeting Banner + Coach Raju Feedback */}
              <div className="rounded-3xl bg-[#173A2E] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-xl">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#C88A4A]">
                    <Flame className="w-3.5 h-3.5" />
                    <span>{memberPlan.planName}</span>
                  </span>
                  <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
                    Welcome back, {memberPlan.fullName}
                  </h1>
                  <p className="text-xs sm:text-sm text-[#EEF3EF]/85 leading-relaxed">
                    <strong className="text-[#C88A4A]">Coach Raju&apos;s Note: </strong>
                    {memberPlan.coachAdvice}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#1F4E3D] border border-white/15 px-5 py-4 text-center shrink-0">
                  <span className="block font-heading text-2xl font-extrabold text-white">
                    {completedCount} of {checklist.length}
                  </span>
                  <span className="block text-[11px] text-[#EEF3EF]/80">
                    completed today
                  </span>
                </div>
              </div>

              {/* Row 1: Movement Checklist + Animated Water Control Glass */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Interactive Today's Movement Checklist */}
                <div className="md:col-span-7 rounded-3xl bg-white border border-[#1F4E3D]/12 p-6 shadow-xs">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <ClipboardList className="w-4 h-4 text-[#1F4E3D]" />
                      <h2 className="font-heading text-lg font-bold text-[#173A2E]">
                        Today&apos;s Movement Checklist
                      </h2>
                    </div>
                    <span className="rounded-full bg-[#EEF3EF] text-[#1F4E3D] px-3 py-1 text-xs font-bold">
                      {completedCount} of {checklist.length} completed
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {filteredChecklist.map((item) => (
                      <motion.button
                        key={item.id}
                        type="button"
                        layout
                        whileTap={{ scale: 0.985 }}
                        onClick={() => toggleItem(item.id)}
                        className={`w-full text-left rounded-2xl p-3.5 border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                          item.done
                            ? "bg-[#EEF3EF] border-[#1F4E3D]/25"
                            : "bg-[#FAF8F5] border-[#1F4E3D]/10 hover:border-[#1F4E3D]/35"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <motion.span
                            animate={{ scale: item.done ? [1, 1.18, 1] : 1 }}
                            transition={{ duration: 0.25 }}
                            className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                              item.done
                                ? "bg-[#1F4E3D] text-white"
                                : "bg-white border-2 border-[#1F4E3D]/25"
                            }`}
                          >
                            {item.done && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </motion.span>
                          <span
                            className={`text-sm font-semibold ${
                              item.done ? "line-through text-[#747B76]" : "text-[#252A27]"
                            }`}
                          >
                            {item.title}
                          </span>
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#C88A4A] shrink-0">
                          {item.tag}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Animated Water Control Glass */}
                <div className="md:col-span-5 rounded-3xl bg-white border border-[#1F4E3D]/12 p-6 shadow-xs flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#C88A4A]">
                        HYDRATION &amp; FUEL
                      </span>
                      <h2 className="font-heading text-lg font-bold text-[#173A2E]">
                        Water Control
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setWaterMl(0)}
                      aria-label="Reset water intake"
                      className="p-2 rounded-full bg-[#FAF8F5] hover:bg-[#EEF3EF] text-[#747B76] cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Animated Tapered Glass SVG With Liquid Waves & Rising Bubbles */}
                  <div className="my-4 flex items-center justify-center gap-6">
                    <svg
                      viewBox="0 0 120 156"
                      className="w-28 h-36 shrink-0"
                      role="img"
                      aria-label={`Water intake ${waterPct}% of daily goal`}
                    >
                      <defs>
                        <clipPath id="tapered-glass-clip">
                          <path d="M 18 14 L 102 14 L 90 142 Q 89 148 82 148 L 38 148 Q 31 148 30 142 Z" />
                        </clipPath>
                        <linearGradient id="water-grad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#4CA385" />
                          <stop offset="100%" stopColor="#1F4E3D" />
                        </linearGradient>
                      </defs>

                      {/* Glass Interior Background */}
                      <path
                        d="M 18 14 L 102 14 L 90 142 Q 89 148 82 148 L 38 148 Q 31 148 30 142 Z"
                        fill="#FAF8F5"
                      />

                      {/* Clipped Rising Water Level + Animated Wave */}
                      <g clipPath="url(#tapered-glass-clip)">
                        <motion.g
                          animate={{ y: 148 - (waterPct / 100) * 128 }}
                          transition={{ type: "spring", stiffness: 120, damping: 18 }}
                        >
                          {/* Animated Back Wave */}
                          <motion.path
                            d="M -60 4 Q -30 -4 0 4 T 60 4 T 120 4 T 180 4 L 180 160 L -60 160 Z"
                            fill="#2D6A54"
                            fillOpacity="0.45"
                            animate={{ x: [0, -60] }}
                            transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
                          />
                          {/* Animated Front Liquid Wave */}
                          <motion.path
                            d="M -60 6 Q -30 12 0 6 T 60 6 T 120 6 T 180 6 L 180 160 L -60 160 Z"
                            fill="url(#water-grad)"
                            animate={{ x: [-60, 0] }}
                            transition={{ duration: 3.4, repeat: Infinity, ease: "linear" }}
                          />
                        </motion.g>

                        {/* Rising Bubbles */}
                        {waterPct > 8 &&
                          [
                            { cx: 46, r: 2.5, delay: 0 },
                            { cx: 64, r: 3.2, delay: 0.9 },
                            { cx: 76, r: 2, delay: 1.7 },
                          ].map((b, i) => (
                            <motion.circle
                              key={i}
                              cx={b.cx}
                              r={b.r}
                              fill="#FFFFFF"
                              fillOpacity="0.55"
                              initial={{ cy: 142, opacity: 0 }}
                              animate={{ cy: [142, 148 - (waterPct / 100) * 110], opacity: [0, 0.75, 0] }}
                              transition={{
                                duration: 2.6,
                                delay: b.delay,
                                repeat: Infinity,
                                ease: "easeOut",
                              }}
                            />
                          ))}
                      </g>

                      {/* Tapered Glass Outline & Rim Highlight */}
                      <path
                        d="M 18 14 L 102 14 L 90 142 Q 89 148 82 148 L 38 148 Q 31 148 30 142 Z"
                        fill="none"
                        stroke="#1F4E3D"
                        strokeOpacity="0.32"
                        strokeWidth="3"
                        strokeLinejoin="round"
                      />
                      <line
                        x1="28"
                        y1="26"
                        x2="36"
                        y2="132"
                        stroke="#FFFFFF"
                        strokeOpacity="0.45"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      <text
                        x="60"
                        y="92"
                        textAnchor="middle"
                        fontSize="14"
                        fontWeight="800"
                        fill={waterPct > 42 ? "#FFFFFF" : "#173A2E"}
                        fontFamily="Manrope, sans-serif"
                      >
                        {waterPct}%
                      </text>
                    </svg>

                    <div>
                      <span className="block font-heading text-2xl font-extrabold text-[#173A2E]">
                        {waterMl} ml
                      </span>
                      <span className="block text-xs text-[#747B76]">
                        of {waterGoalMl} ml daily goal
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setWaterMl((w) => Math.min(waterGoalMl + 500, w + 250))}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-5 py-3 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add 250ml</span>
                  </button>
                </div>
              </div>

              {/* Row 2: Coach's Tip & Video + SVG Weekly Consistency Curve */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Coach's Tip & Video */}
                <div className="md:col-span-5 rounded-3xl bg-white border border-[#1F4E3D]/12 p-6 shadow-xs flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#C88A4A]">
                      COACH&apos;S TIP &amp; VIDEO
                    </span>
                    <h2 className="mt-1 font-heading text-lg font-bold text-[#173A2E]">
                      Supine 90/90 Spinal Release
                    </h2>
                    <p className="mt-2 text-xs sm:text-sm text-[#747B76] leading-relaxed">
                      Keep your ribs soft on the exhale—never force your lower back flat into the
                      mat.
                    </p>
                  </div>

                  <div className="mt-4 relative rounded-2xl overflow-hidden bg-[#173A2E] aspect-video flex items-center justify-center">
                    <img
                      src="/images/court-recovery-stretch.jpg"
                      alt="Guided mobility and decompression demonstration"
                      className="w-full h-full object-cover opacity-75"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full bg-white/95 text-[#173A2E] flex items-center justify-center shadow-lg">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </span>
                    </div>
                    <span className="absolute bottom-2.5 right-3 rounded-full bg-[#173A2E]/85 text-white px-2.5 py-0.5 text-[10px] font-bold">
                      02:15 Guide
                    </span>
                  </div>
                </div>

                {/* Smooth SVG Weekly Consistency Curve */}
                <div className="md:col-span-7 rounded-3xl bg-white border border-[#1F4E3D]/12 p-6 shadow-xs flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#C88A4A]">
                        PROGRESS TRACKING
                      </span>
                      <h2 className="font-heading text-lg font-bold text-[#173A2E]">
                        Weekly Consistency
                      </h2>
                    </div>
                    <span className="rounded-full bg-[#EEF3EF] text-[#1F4E3D] px-3 py-1 text-xs font-bold">
                      88% This Week
                    </span>
                  </div>

                  <div className="mt-4">
                    <svg viewBox="0 0 420 140" className="w-full h-36" fill="none">
                      <line x1="20" y1="115" x2="400" y2="115" stroke="#1F4E3D" strokeOpacity="0.12" />
                      <line x1="20" y1="70" x2="400" y2="70" stroke="#1F4E3D" strokeOpacity="0.08" strokeDasharray="4 4" />
                      <line x1="20" y1="25" x2="400" y2="25" stroke="#1F4E3D" strokeOpacity="0.08" strokeDasharray="4 4" />
                      <motion.path
                        d="M 30 96 C 85 88, 120 62, 165 68 C 210 74, 245 42, 295 36 C 340 30, 365 24, 395 22"
                        stroke="#1F4E3D"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                      />
                      {[
                        { x: 30, y: 96, day: "Mon" },
                        { x: 95, y: 74, day: "Tue" },
                        { x: 165, y: 68, day: "Wed" },
                        { x: 230, y: 50, day: "Thu" },
                        { x: 295, y: 36, day: "Fri" },
                        { x: 355, y: 26, day: "Sat" },
                        { x: 395, y: 22, day: "Sun" },
                      ].map((pt) => (
                        <g key={pt.day}>
                          <circle cx={pt.x} cy={pt.y} r="5" fill="#C88A4A" stroke="#FFFFFF" strokeWidth="2" />
                          <text
                            x={pt.x}
                            y="132"
                            textAnchor="middle"
                            fill="#747B76"
                            fontSize="10"
                            fontFamily="Inter, sans-serif"
                          >
                            {pt.day}
                          </text>
                        </g>
                      ))}
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= COACH VIEW ================= */}
      {tab === "coach" && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-8 space-y-7">
          <div className="rounded-3xl bg-[#173A2E] text-white p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C88A4A]">
                COACH LOMADA RAJU • 2-MINUTE DAILY OVERVIEW
              </span>
              <h1 className="mt-1 font-heading text-2xl sm:text-3xl font-extrabold text-white">
                Good morning, Coach Raju.
              </h1>
              <p className="mt-1.5 text-sm text-[#EEF3EF]/80 max-w-xl">
                Only members needing a quick personal word appear below—everyone else follows their
                checklist smoothly.
              </p>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="rounded-2xl bg-[#1F4E3D] px-6 py-4 text-center">
                <span className="block font-heading text-2xl font-extrabold text-white">52</span>
                <span className="block text-xs text-[#EEF3EF]/80">Active Members</span>
              </div>
              <div className="rounded-2xl bg-[#C88A4A] text-[#173A2E] px-6 py-4 text-center">
                <span className="block font-heading text-2xl font-extrabold">
                  {membersNeedingCheckIn.length}
                </span>
                <span className="block text-xs font-bold">Need Check-In</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Members Needing Check-In */}
            <div className="lg:col-span-7 rounded-3xl bg-white border border-[#1F4E3D]/12 p-7 shadow-xs">
              <div className="flex items-center gap-2 text-[#1F4E3D] mb-5">
                <Users className="w-5 h-5" />
                <h2 className="font-heading text-xl font-bold text-[#173A2E]">
                  {membersNeedingCheckIn.length} Members Need a Quick Check-In
                </h2>
              </div>

              {membersNeedingCheckIn.length === 0 ? (
                <div className="rounded-2xl bg-[#EEF3EF] p-6 text-center">
                  <CheckCircle2 className="w-7 h-7 text-[#1F4E3D] mx-auto mb-2" />
                  <p className="font-heading text-base font-bold text-[#173A2E]">
                    All 52 members are on track today!
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {membersNeedingCheckIn.map((member) => (
                    <div
                      key={member.id}
                      className="rounded-2xl bg-[#FAF8F5] border border-[#C88A4A]/40 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <p className="font-heading text-base font-bold text-[#173A2E]">
                          {member.name}{" "}
                          <span className="text-xs font-medium text-[#747B76]">
                            • {member.group}
                          </span>
                        </p>
                        <p className="text-sm text-[#747B76] mt-1">{member.note}</p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={`https://wa.me/${DHWAJAM_INFO.whatsappNumber}?text=${encodeURIComponent(
                            `Namaste ${member.name}, Coach Raju checking in from Dhwajam—how are you feeling today?`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#1F4E3D]/20 hover:bg-[#EEF3EF] text-[#1F4E3D] px-3.5 py-2 text-xs font-bold transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => markMemberGood(member.id)}
                          className="rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-4 py-2 text-xs font-bold transition-colors cursor-pointer"
                        >
                          Done
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Report Form */}
            <div className="lg:col-span-5 rounded-3xl bg-white border border-[#1F4E3D]/12 p-7 shadow-xs">
              <h2 className="font-heading text-xl font-bold text-[#173A2E]">
                Quick Report &amp; Advice Form
              </h2>
              <p className="text-xs sm:text-sm text-[#747B76] mt-1">
                Updates to Dr. Karthik Menon reflect live in the Member View.
              </p>

              <form onSubmit={handleCoachSend} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="coach-member"
                    className="block text-xs font-bold uppercase tracking-wider text-[#1F4E3D] mb-1.5"
                  >
                    1. Select Member
                  </label>
                  <select
                    id="coach-member"
                    value={selectedMemberId}
                    onChange={(e) => setSelectedMemberId(e.target.value)}
                    className="w-full rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/15 focus:border-[#1F4E3D] focus:outline-none px-4 py-3 text-sm text-[#252A27]"
                  >
                    {members.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} ({m.group})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="coach-plan"
                    className="block text-xs font-bold uppercase tracking-wider text-[#1F4E3D] mb-1.5"
                  >
                    2. Pick a Plan
                  </label>
                  <select
                    id="coach-plan"
                    value={coachPlanChoice}
                    onChange={(e) => setCoachPlanChoice(e.target.value)}
                    className="w-full rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/15 focus:border-[#1F4E3D] focus:outline-none px-4 py-3 text-sm text-[#252A27]"
                  >
                    {HELP_CARDS.map((c) => (
                      <option key={c.id} value={c.title}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="coach-advice"
                    className="block text-xs font-bold uppercase tracking-wider text-[#1F4E3D] mb-1.5"
                  >
                    3. Write Personal Advice
                  </label>
                  <textarea
                    id="coach-advice"
                    rows={3}
                    value={coachAdviceInput}
                    onChange={(e) => setCoachAdviceInput(e.target.value)}
                    className="w-full rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/15 focus:border-[#1F4E3D] focus:outline-none px-4 py-3 text-sm text-[#252A27] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-6 py-3.5 text-sm font-bold transition-colors cursor-pointer"
                >
                  Send to Member
                </button>

                {sentConfirmation && (
                  <div
                    role="status"
                    className="rounded-2xl bg-[#EEF3EF] border border-[#1F4E3D]/25 p-4 text-sm text-[#173A2E] space-y-1.5"
                  >
                    <p className="font-bold">✓ {sentConfirmation}</p>
                    {selectedMemberId === "dr-karthik" && (
                      <button
                        type="button"
                        onClick={() => switchTab("member")}
                        className="text-xs font-bold text-[#C88A4A] underline cursor-pointer"
                      >
                        Switch to Member View to see it live →
                      </button>
                    )}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
