import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardList,
  Coffee,
  Heart,
  MessageCircle,
  Send,
  Sparkles,
  Sun,
  Users,
} from "lucide-react";
import {
  COMMUNITY_UPDATES,
  DHWAJAM_INFO,
  HELP_CARDS,
  HELPER_QUICK_QUESTIONS,
  INITIAL_COACH_MEMBERS,
  INITIAL_DAILY_HABITS,
  INITIAL_MEAL_TIPS,
  INITIAL_MEMBER_PLAN,
  SIMPLE_MILESTONES,
} from "../data/dhwajamContent";

function getFriendlyReply(question, plan, checkIn) {
  const q = question.toLowerCase();
  if (q.includes("stiff") || q.includes("back") || q.includes("pain")) {
    return `Take it gently tonight! Because Coach Raju noted "${plan.summary}", try 10 minutes of Calm Evening Belly Breathing with your legs resting on a chair, followed by slow side-lying upper-back stretches. Your stiffness today is ${checkIn.stiffness}/10—if it still feels tight tomorrow morning, tap "Save Quick Check-In" so Coach Raju can check in on you.`;
  }
  if (q.includes("eat") || q.includes("food") || q.includes("meal") || q.includes("train")) {
    return `After your session, keep it simple and nourishing: warm water first, followed by a comforting home meal with protein—like moong dal chilla, paneer bhurji, eggs, or dal-rice with curd and a pinch of turmeric. It helps your muscles recover gently without feeling heavy.`;
  }
  if (q.includes("progress") || q.includes("2-week") || q.includes("week")) {
    return `You are making lovely, steady progress! You're now in Week 2 of your "${plan.planName}" journey. Today your energy is ${checkIn.energy}/10, sleep is ${checkIn.sleep}/10, and body stiffness is down to ${checkIn.stiffness}/10. Keep up your short daily habits—Coach Raju will add gentle strength exercises in Week 4!`;
  }
  return `I'm always here to help with your "${plan.planName}" routine! Coach Raju's advice for you right now is: "${plan.coachAdvice}". Would you like a quick evening stretch idea or a simple meal suggestion?`;
}

export default function PortalApp({ initialTab = "member", onBackToWebsite }) {
  const [tab, setTab] = useState(initialTab);

  // Shared live state between Coach View and Member View
  const [memberPlan, setMemberPlan] = useState(INITIAL_MEMBER_PLAN);
  const [habits, setHabits] = useState(INITIAL_DAILY_HABITS);
  const [meals, setMeals] = useState(INITIAL_MEAL_TIPS);
  const [checkIn, setCheckIn] = useState({ energy: 8, sleep: 7, stiffness: 3 });
  const [savedNotice, setSavedNotice] = useState(false);

  // Friendly AI Helper Chat
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState([
    {
      id: "welcome",
      sender: "helper",
      text: `Hello ${INITIAL_MEMBER_PLAN.fullName}! I'm your friendly 24/7 Dhwajam Wellness Helper. I know Coach Raju's notes for you—tap a question below or ask me anything anytime.`,
    },
  ]);

  // Simple Coach Screen State (For Babai)
  const [members, setMembers] = useState(INITIAL_COACH_MEMBERS);
  const [selectedMemberId, setSelectedMemberId] = useState("dr-karthik");
  const [coachPlanChoice, setCoachPlanChoice] = useState(INITIAL_MEMBER_PLAN.planName);
  const [coachAdviceInput, setCoachAdviceInput] = useState(INITIAL_MEMBER_PLAN.coachAdvice);
  const [sentConfirmation, setSentConfirmation] = useState("");

  const completedHabits = habits.filter((h) => h.done).length;
  const habitPercent = Math.round((completedHabits / habits.length) * 100);

  const toggleHabit = (id) => {
    setHabits((prev) => prev.map((h) => (h.id === id ? { ...h, done: !h.done } : h)));
  };

  const toggleMeal = (id) => {
    setMeals((prev) => prev.map((m) => (m.id === id ? { ...m, done: !m.done } : m)));
  };

  const handleSaveCheckIn = () => {
    setSavedNotice(true);
    setMembers((prev) =>
      prev.map((m) => {
        if (m.id !== "dr-karthik") return m;
        const needsHelp = checkIn.stiffness >= 7;
        return {
          ...m,
          needsCheckIn: needsHelp,
          note: needsHelp
            ? `Shared higher body stiffness (${checkIn.stiffness}/10) in today's check-in.`
            : `Feeling good today — energy ${checkIn.energy}/10, sleep ${checkIn.sleep}/10, stiffness ${checkIn.stiffness}/10.`,
        };
      })
    );
    setTimeout(() => setSavedNotice(false), 3500);
  };

  const askHelper = (text) => {
    const clean = text.trim();
    if (!clean) return;
    const reply = getFriendlyReply(clean, memberPlan, checkIn);
    setChatHistory((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", text: clean },
      { id: `h-${Date.now() + 1}`, sender: "helper", text: reply },
    ]);
    setChatInput("");
  };

  const switchTab = (nextTab) => {
    setTab(nextTab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C2B25] pb-20">
      {/* Easy Demo Switcher at Top */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#1F4E3D]/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToWebsite}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#1F4E3D] hover:text-[#C87D32] transition-colors self-start sm:self-auto cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Website</span>
          </button>

          <div
            role="tablist"
            aria-label="Switch between Member View and Coach View"
            className="inline-flex rounded-full bg-[#EEF3EF] p-1 border border-[#1F4E3D]/10 self-start sm:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "member"}
              onClick={() => switchTab("member")}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                tab === "member"
                  ? "bg-[#1F4E3D] text-white shadow-xs"
                  : "text-[#52635C] hover:text-[#1C2B25]"
              }`}
            >
              Member View (Dr. Karthik Menon)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "coach"}
              onClick={() => switchTab("coach")}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                tab === "coach"
                  ? "bg-[#1F4E3D] text-white shadow-xs"
                  : "text-[#52635C] hover:text-[#1C2B25]"
              }`}
            >
              Coach View (Lomada Raju)
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10">
        {/* ================= FRIENDLY MEMBER SCREEN ================= */}
        {tab === "member" && (
          <motion.div
            key="member-notebook"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="space-y-8"
          >
            {/* Warm Greeting Banner */}
            <div className="rounded-[2rem] bg-[#EEF3EF] border border-[#1F4E3D]/10 p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#C87D32] mb-2">
                  <Sun className="w-4 h-4" />
                  <span>Your Dhwajam Wellness Notebook</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1C2B25] leading-snug">
                  Welcome back, {memberPlan.fullName} — You&apos;re doing great!
                </h1>
                <p className="mt-1.5 text-sm sm:text-base text-[#52635C]">
                  Your current plan:{" "}
                  <strong className="text-[#1F4E3D]">{memberPlan.planName}</strong>
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-[#1F4E3D]/10 px-6 py-4 shadow-2xs shrink-0">
                <p className="text-xs font-semibold text-[#52635C]">Today&apos;s Checklist</p>
                <p className="text-2xl font-extrabold text-[#1F4E3D] mt-0.5">
                  {completedHabits} of {habits.length} done
                </p>
              </div>
            </div>

            {/* Row 1: Coach Raju's Checkup Notes + Today's Simple Checklist */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* 1. Coach Raju's Checkup Notes */}
              <div className="lg:col-span-5 rounded-[2rem] bg-white border border-[#1F4E3D]/10 shadow-sm p-7 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-[#1F4E3D] mb-2">
                    <ClipboardList className="w-5 h-5" />
                    <h2 className="text-xl font-bold text-[#1C2B25]">
                      Coach Raju&apos;s Checkup Notes
                    </h2>
                  </div>
                  <p className="text-xs font-semibold text-[#C87D32]">{memberPlan.checkupDate}</p>

                  <p className="mt-4 text-sm sm:text-base text-[#52635C] leading-relaxed">
                    {memberPlan.summary}
                  </p>

                  <div className="mt-5 space-y-2.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
                      Your 3 Simple Focus Goals
                    </p>
                    {memberPlan.focusGoals.map((goal) => (
                      <div key={goal} className="flex items-start gap-2.5 text-sm text-[#1C2B25]">
                        <CheckCircle2 className="w-4 h-4 text-[#2D6A54] shrink-0 mt-0.5" />
                        <span>{goal}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/10 p-4">
                  <p className="text-xs font-bold text-[#C87D32] mb-1">
                    Note from Coach Lomada Raju
                  </p>
                  <p className="text-sm text-[#1C2B25] leading-relaxed">{memberPlan.coachAdvice}</p>
                </div>
              </div>

              {/* 2. Today's Simple Checklist & Diet Reminders */}
              <div className="lg:col-span-7 space-y-6">
                <div className="rounded-[2rem] bg-white border border-[#1F4E3D]/10 shadow-sm p-7">
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <h2 className="text-xl font-bold text-[#1C2B25]">
                      Today&apos;s Simple Checklist
                    </h2>
                    <span className="text-sm font-bold text-[#1F4E3D]">{habitPercent}%</span>
                  </div>

                  {/* Soft Green Progress Bar */}
                  <div className="h-2.5 w-full rounded-full bg-[#EEF3EF] overflow-hidden mb-5">
                    <div
                      className="h-full rounded-full bg-[#2D6A54] transition-all duration-300"
                      style={{ width: `${habitPercent}%` }}
                    />
                  </div>

                  <div className="space-y-3">
                    {habits.map((habit) => (
                      <button
                        key={habit.id}
                        type="button"
                        onClick={() => toggleHabit(habit.id)}
                        className={`w-full text-left rounded-2xl p-4 border transition-all flex items-start gap-4 cursor-pointer ${
                          habit.done
                            ? "bg-[#EEF3EF]/80 border-[#2D6A54]/30"
                            : "bg-[#FAF8F5] border-[#1F4E3D]/10 hover:border-[#1F4E3D]/30"
                        }`}
                      >
                        <span
                          className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                            habit.done
                              ? "bg-[#1F4E3D] text-white"
                              : "bg-white border-2 border-[#1F4E3D]/25"
                          }`}
                        >
                          {habit.done && <Check className="w-4 h-4 stroke-[3]" />}
                        </span>
                        <div>
                          <p
                            className={`text-base font-bold ${
                              habit.done ? "line-through text-[#52635C]" : "text-[#1C2B25]"
                            }`}
                          >
                            {habit.title}{" "}
                            <span className="text-xs font-semibold text-[#C87D32] ml-1">
                              ({habit.time})
                            </span>
                          </p>
                          <p className="text-sm text-[#52635C] mt-1 leading-relaxed">{habit.note}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Gentle Hydration & Meal Reminders */}
                <div className="rounded-[2rem] bg-white border border-[#1F4E3D]/10 shadow-sm p-7">
                  <div className="flex items-center gap-2 text-[#C87D32] mb-4">
                    <Coffee className="w-5 h-5" />
                    <h2 className="text-lg font-bold text-[#1C2B25]">
                      Gentle Hydration &amp; Meal Reminders
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    {meals.map((meal) => (
                      <button
                        key={meal.id}
                        type="button"
                        onClick={() => toggleMeal(meal.id)}
                        className={`text-left rounded-2xl p-4 border transition-colors cursor-pointer ${
                          meal.done
                            ? "bg-[#EEF3EF] border-[#2D6A54]/30"
                            : "bg-[#FAF8F5] border-[#1F4E3D]/10 hover:border-[#1F4E3D]/30"
                        }`}
                      >
                        <span className="block text-xs font-bold text-[#1F4E3D]">{meal.when}</span>
                        <p
                          className={`mt-1.5 text-xs sm:text-sm leading-relaxed ${
                            meal.done ? "line-through text-[#52635C]" : "text-[#1C2B25]"
                          }`}
                        >
                          {meal.tip}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Row 2: 2-Week Progress & Quick Check-In + Events + Friendly 24/7 Wellness Helper */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* 3. Your 2-Week Progress & Quick Check-In + 4. Events */}
              <div className="lg:col-span-6 space-y-6">
                <div className="rounded-[2rem] bg-white border border-[#1F4E3D]/10 shadow-sm p-7">
                  <div className="flex items-center gap-2 text-[#1F4E3D] mb-4">
                    <Heart className="w-5 h-5" />
                    <h2 className="text-xl font-bold text-[#1C2B25]">
                      Your 2-Week Progress &amp; Quick Check-In
                    </h2>
                  </div>

                  {/* Simple Visual Progress Milestones */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-7">
                    {SIMPLE_MILESTONES.map((ms) => (
                      <div
                        key={ms.id}
                        className={`rounded-2xl p-3.5 border ${
                          ms.state === "current"
                            ? "bg-[#1F4E3D] text-white border-[#1F4E3D]"
                            : ms.state === "done"
                              ? "bg-[#EEF3EF] text-[#1C2B25] border-[#2D6A54]/25"
                              : "bg-[#FAF8F5] text-[#52635C] border-[#1F4E3D]/10"
                        }`}
                      >
                        <span className="block text-xs font-bold">{ms.label}</span>
                        <span
                          className={`block text-[11px] mt-1 leading-snug ${
                            ms.state === "current" ? "text-white/85" : "text-[#52635C]"
                          }`}
                        >
                          {ms.note}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* 3 Friendly Mood/Energy Sliders */}
                  <div className="space-y-4">
                    {[
                      { key: "energy", label: "How is your energy today?" },
                      { key: "sleep", label: "How did you sleep?" },
                      { key: "stiffness", label: "Any body stiffness? (1 = None, 10 = High)" },
                    ].map((item) => (
                      <div key={item.key}>
                        <div className="flex items-center justify-between text-sm font-semibold mb-1.5">
                          <span className="text-[#1C2B25]">{item.label}</span>
                          <span className="font-bold text-[#1F4E3D]">{checkIn[item.key]} / 10</span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="10"
                          value={checkIn[item.key]}
                          onChange={(e) =>
                            setCheckIn((prev) => ({
                              ...prev,
                              [item.key]: Number(e.target.value),
                            }))
                          }
                          className="w-full accent-[#1F4E3D] cursor-pointer"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleSaveCheckIn}
                      className="rounded-full bg-[#1F4E3D] hover:bg-[#2D6A54] text-white px-6 py-3 text-sm font-semibold transition-colors cursor-pointer"
                    >
                      Save Quick Check-In
                    </button>
                    {savedNotice && (
                      <span className="text-sm font-semibold text-[#2D6A54]">
                        ✓ Saved! Thank you for checking in.
                      </span>
                    )}
                  </div>
                </div>

                {/* 4. Events & Updates */}
                <div className="rounded-[2rem] bg-white border border-[#1F4E3D]/10 shadow-sm p-7">
                  <div className="flex items-center gap-2 text-[#C87D32] mb-4">
                    <Calendar className="w-5 h-5" />
                    <h2 className="text-lg font-bold text-[#1C2B25]">Events &amp; Updates</h2>
                  </div>
                  <div className="space-y-3">
                    {COMMUNITY_UPDATES.map((ev) => (
                      <div
                        key={ev.id}
                        className="rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/8 p-4"
                      >
                        <p className="text-xs font-bold text-[#1F4E3D]">{ev.date}</p>
                        <p className="text-sm sm:text-base font-bold text-[#1C2B25] mt-1">
                          {ev.title}
                        </p>
                        <p className="text-xs text-[#52635C] mt-0.5">{ev.place}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 5. Friendly 24/7 Wellness Helper (AI Chat) */}
              <div className="lg:col-span-6 rounded-[2rem] bg-white border border-[#1F4E3D]/10 shadow-sm p-7 flex flex-col h-[620px]">
                <div className="flex items-center gap-3 pb-4 border-b border-[#1F4E3D]/10 shrink-0">
                  <div className="w-11 h-11 rounded-2xl bg-[#EEF3EF] text-[#1F4E3D] flex items-center justify-center">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[#1C2B25]">
                      Friendly 24/7 Wellness Helper
                    </h2>
                    <p className="text-xs text-[#52635C]">
                      Ask anytime about stretches, home meals, or your progress
                    </p>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto py-4 space-y-3 pr-1">
                  {chatHistory.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                          msg.sender === "user"
                            ? "bg-[#1F4E3D] text-white"
                            : "bg-[#FAF8F5] border border-[#1F4E3D]/10 text-[#1C2B25]"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>

                {/* One-Tap Questions + Input */}
                <div className="pt-3 border-t border-[#1F4E3D]/10 space-y-3 shrink-0">
                  <div className="flex flex-wrap gap-2">
                    {HELPER_QUICK_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => askHelper(q)}
                        className="rounded-full bg-[#EEF3EF] hover:bg-[#1F4E3D] text-[#1F4E3D] hover:text-white px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        {q}
                      </button>
                    ))}
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      askHelper(chatInput);
                    }}
                    className="flex items-center gap-2"
                  >
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Type a friendly question..."
                      className="flex-1 rounded-full bg-[#FAF8F5] border border-[#1F4E3D]/15 focus:border-[#1F4E3D] focus:outline-none px-4 py-3 text-sm text-[#1C2B25]"
                    />
                    <button
                      type="submit"
                      aria-label="Send message"
                      className="p-3 rounded-full bg-[#1F4E3D] hover:bg-[#2D6A54] text-white transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ================= SIMPLE COACH SCREEN (FOR BABAI) ================= */}
        {tab === "coach" && (
          <motion.div
            key="coach-notebook"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="space-y-8"
          >
            {/* Peaceful Coach Summary */}
            <div className="rounded-[2rem] bg-[#EEF3EF] border border-[#1F4E3D]/10 p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <p className="text-xs font-bold text-[#C87D32] mb-1">
                  Coach Lomada Raju&apos;s Daily View
                </p>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1C2B25]">
                  Good morning, Coach Raju.
                </h1>
                <p className="mt-1.5 text-sm sm:text-base text-[#52635C]">
                  Everyone else is smoothly following their daily checklists—only a couple of people
                  need your personal word today.
                </p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <div className="rounded-2xl bg-white border border-[#1F4E3D]/10 px-6 py-4 text-center shadow-2xs">
                  <span className="block text-2xl font-extrabold text-[#1F4E3D]">52</span>
                  <span className="block text-xs font-semibold text-[#52635C]">Active Members</span>
                </div>
                <div className="rounded-2xl bg-white border border-[#C87D32]/30 px-6 py-4 text-center shadow-2xs">
                  <span className="block text-2xl font-extrabold text-[#C87D32]">
                    {membersNeedingCheckIn.length}
                  </span>
                  <span className="block text-xs font-semibold text-[#52635C]">
                    Need Quick Check-In
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left 7 Cols: Members Who Need a Quick Check-In */}
              <div className="lg:col-span-7 rounded-[2rem] bg-white border border-[#1F4E3D]/10 shadow-sm p-7">
                <div className="flex items-center gap-2 text-[#1F4E3D] mb-5">
                  <Users className="w-5 h-5" />
                  <h2 className="text-xl font-bold text-[#1C2B25]">
                    {membersNeedingCheckIn.length} Members Need a Quick Check-In
                  </h2>
                </div>

                {membersNeedingCheckIn.length === 0 ? (
                  <div className="rounded-2xl bg-[#EEF3EF] p-6 text-center">
                    <CheckCircle2 className="w-7 h-7 text-[#1F4E3D] mx-auto mb-2" />
                    <p className="text-base font-bold text-[#1C2B25]">
                      All 52 members are feeling good and on track today!
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {membersNeedingCheckIn.map((member) => (
                      <div
                        key={member.id}
                        className="rounded-2xl bg-[#FAF8F5] border border-[#C87D32]/30 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div>
                          <p className="text-base font-bold text-[#1C2B25]">
                            {member.name}{" "}
                            <span className="text-xs font-medium text-[#52635C]">
                              • {member.group}
                            </span>
                          </p>
                          <p className="text-sm text-[#52635C] mt-1">{member.note}</p>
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
                            className="rounded-full bg-[#1F4E3D] hover:bg-[#2D6A54] text-white px-4 py-2 text-xs font-bold transition-colors cursor-pointer"
                          >
                            Done
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <p className="mt-6 text-xs text-[#52635C]">
                  The remaining {52 - membersNeedingCheckIn.length} members are happily on track
                  with their daily habits and 2-week check-ins.
                </p>
              </div>

              {/* Right 5 Cols: Simple 3-Field Quick Report Form */}
              <div className="lg:col-span-5 rounded-[2rem] bg-white border border-[#1F4E3D]/10 shadow-sm p-7">
                <h2 className="text-xl font-bold text-[#1C2B25]">Quick Report &amp; Advice Form</h2>
                <p className="text-sm text-[#52635C] mt-1">
                  After meeting someone at Botanical Garden, send their plan in 30 seconds.
                </p>

                <form onSubmit={handleCoachSend} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="coach-member"
                      className="block text-sm font-bold text-[#1C2B25] mb-1.5"
                    >
                      1. Select Member
                    </label>
                    <select
                      id="coach-member"
                      value={selectedMemberId}
                      onChange={(e) => setSelectedMemberId(e.target.value)}
                      className="w-full rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/15 focus:border-[#1F4E3D] focus:outline-none px-4 py-3 text-sm text-[#1C2B25]"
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
                      className="block text-sm font-bold text-[#1C2B25] mb-1.5"
                    >
                      2. Pick a Plan
                    </label>
                    <select
                      id="coach-plan"
                      value={coachPlanChoice}
                      onChange={(e) => setCoachPlanChoice(e.target.value)}
                      className="w-full rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/15 focus:border-[#1F4E3D] focus:outline-none px-4 py-3 text-sm text-[#1C2B25]"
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
                      className="block text-sm font-bold text-[#1C2B25] mb-1.5"
                    >
                      3. Write 2 Lines of Personal Advice
                    </label>
                    <textarea
                      id="coach-advice"
                      rows={3}
                      value={coachAdviceInput}
                      onChange={(e) => setCoachAdviceInput(e.target.value)}
                      className="w-full rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/15 focus:border-[#1F4E3D] focus:outline-none px-4 py-3 text-sm text-[#1C2B25] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#1F4E3D] hover:bg-[#2D6A54] text-white px-6 py-3.5 text-sm font-bold transition-colors shadow-xs cursor-pointer"
                  >
                    Send to Member
                  </button>

                  {sentConfirmation && (
                    <div
                      role="status"
                      className="rounded-2xl bg-[#EEF3EF] border-2 border-[#2D6A54]/40 p-4 text-sm text-[#1C2B25] space-y-1.5"
                    >
                      <p className="font-bold text-[#1F4E3D]">✓ {sentConfirmation}</p>
                      {selectedMemberId === "dr-karthik" && (
                        <button
                          type="button"
                          onClick={() => switchTab("member")}
                          className="text-xs font-bold text-[#C87D32] underline cursor-pointer"
                        >
                          Switch to Member View (Dr. Karthik Menon) to see it live →
                        </button>
                      )}
                    </div>
                  )}
                </form>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
