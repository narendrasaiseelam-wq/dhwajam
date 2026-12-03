import { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  Bot,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Droplets,
  FileText,
  Send,
  ShieldCheck,
  Sliders,
  Sparkles,
  Upload,
  UserCheck,
  Users,
} from "lucide-react";
import {
  AI_QUICK_PROMPTS,
  INITIAL_ADMIN_ROSTER,
  INITIAL_DIET_REMINDERS,
  INITIAL_MEMBER_REPORT,
  INITIAL_TODAY_DRILLS,
  PROGRESS_MILESTONES,
  SANCTUARY_EVENTS,
  STUDIO_BRAND,
  STUDIO_TRACKS,
} from "../data/studioData";

function generateMentorReply(question, report, readiness) {
  const q = question.toLowerCase();
  if (q.includes("back") || q.includes("stiff") || q.includes("pain") || q.includes("sore")) {
    return `Based on Coach Lomada Raju's report (${report.findings[0]}), avoid forward-bending stretches tonight. Instead:\n1. Spend 8 minutes in Supine 90/90 Diaphragmatic Breathing (4s nasal inhale, 6s exhale) to decompress L4–L5.\n2. Follow with 2 gentle sets of Open-Book Thoracic Rotations.\n3. Your current Pain Score is ${readiness.pain}/10 — if it rises above 7/10 tomorrow morning, log it in your check-in so Coach Raju gets an automatic flag before your session.`;
  }
  if (q.includes("eat") || q.includes("diet") || q.includes("7 am") || q.includes("food") || q.includes("hydrat")) {
    return `For a 7:00 AM Botanical Garden session on your "${report.assignedTrack}" track:\n• 6:15 AM: 400ml warm water with a pinch of pink salt + 4–5 soaked almonds or half a banana (light fuel, zero heaviness during breathwork).\n• Post-session (8:30 AM): Protein-rich Indian breakfast—moong dal chilla, 3 eggs, or paneer bhurji with turmeric & black pepper to calm joint inflammation.`;
  }
  if (q.includes("progress") || q.includes("2-week") || q.includes("goal") || q.includes("week")) {
    return `You are right on track for your Week 2 milestone! Since your Botanical Garden baseline (Pain 7/10, Sleep 5/10), your latest check-in shows Pain ${readiness.pain}/10, Energy ${readiness.energy}/10, and Sleep ${readiness.sleep}/10. Keep completing your daily 10-minute breathwork and thoracic mobility—at Week 4, Coach Raju will progress you to loaded unilateral strength ahead of your ${report.nextReTest}.`;
  }
  return `Looking at your active track (${report.assignedTrack}) and Coach Raju's notes ("${report.coachNotes.slice(0, 95)}..."), focus on nasal breath control and neutral spine alignment today. Your latest readiness is Energy ${readiness.energy}/10, Sleep ${readiness.sleep}/10, Pain ${readiness.pain}/10. Would you like a 5-minute evening decompression routine or hydration checklist?`;
}

export default function MemberPortalPrototype({ initialRole = "member", onBackToPublic }) {
  const [role, setRole] = useState(initialRole);

  // Shared live state between Coach Admin and Member Dashboard
  const [memberReport, setMemberReport] = useState(INITIAL_MEMBER_REPORT);
  const [drills, setDrills] = useState(INITIAL_TODAY_DRILLS);
  const [dietItems, setDietItems] = useState(INITIAL_DIET_REMINDERS);
  const [readiness, setReadiness] = useState({ energy: 8, sleep: 7, pain: 3 });
  const [checkInSaved, setCheckInSaved] = useState(false);

  // AI Mentor Chat State
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([
    {
      id: "m0",
      sender: "ai",
      text: `Namaste ${INITIAL_MEMBER_REPORT.memberName}! I'm your 24/7 Dhwajam AI Mentor—synced with Coach Lomada Raju's Botanical Garden report (${INITIAL_MEMBER_REPORT.assignedTrack}). Tap a quick question below or ask me about soreness, breathwork, or meals.`,
    },
  ]);

  // Coach Admin State
  const [roster, setRoster] = useState(INITIAL_ADMIN_ROSTER);
  const [adminFilter, setAdminFilter] = useState("attention");
  const [selectedMemberId, setSelectedMemberId] = useState("m-karthik");
  const [formTrack, setFormTrack] = useState(INITIAL_MEMBER_REPORT.assignedTrack);
  const [formFindings, setFormFindings] = useState(INITIAL_MEMBER_REPORT.findings.join("\n"));
  const [formNotes, setFormNotes] = useState(INITIAL_MEMBER_REPORT.coachNotes);
  const [publishBanner, setPublishBanner] = useState("");

  const completedDrills = drills.filter((d) => d.completed).length;

  const toggleDrill = (id) => {
    setDrills((prev) => prev.map((d) => (d.id === id ? { ...d, completed: !d.completed } : d)));
  };

  const toggleDiet = (id) => {
    setDietItems((prev) => prev.map((n) => (n.id === id ? { ...n, done: !n.done } : n)));
  };

  const handleSaveReadiness = () => {
    setCheckInSaved(true);
    // Live-sync with Coach Admin exception queue if pain >= 7
    setRoster((prev) =>
      prev.map((m) => {
        if (m.id !== "m-karthik") return m;
        const flagged = readiness.pain >= 7;
        return {
          ...m,
          painScore: readiness.pain,
          status: flagged ? "attention" : "ontrack",
          lastCheckIn: "Just now",
          reason: flagged
            ? `Logged High Pain ${readiness.pain}/10 in 30-sec check-in`
            : `Energy ${readiness.energy}/10 • Sleep ${readiness.sleep}/10 • Pain ${readiness.pain}/10`,
        };
      })
    );
    setTimeout(() => setCheckInSaved(false), 3500);
  };

  const sendChatMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = generateMentorReply(trimmed, memberReport, readiness);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", text: trimmed },
      { id: `a-${Date.now() + 1}`, sender: "ai", text: reply },
    ]);
    setChatInput("");
  };

  const handlePublishReport = (e) => {
    e.preventDefault();
    const targetMember = roster.find((m) => m.id === selectedMemberId);
    const cleanedFindings = formFindings
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    if (selectedMemberId === "m-karthik") {
      setMemberReport((prev) => ({
        ...prev,
        checkupDate: "Updated Live Today • Botanical Garden Lab",
        assignedTrack: formTrack,
        findings: cleanedFindings.length > 0 ? cleanedFindings : prev.findings,
        coachNotes: formNotes.trim() || prev.coachNotes,
      }));
    }

    setRoster((prev) =>
      prev.map((m) =>
        m.id === selectedMemberId
          ? {
              ...m,
              track: formTrack,
              status: "ontrack",
              reason: `New report published today (${formTrack})`,
            }
          : m
      )
    );

    setPublishBanner(
      `Published updated report & "${formTrack}" track to ${targetMember?.name || "Member"}'s Portal.`
    );
  };

  const markMemberReviewed = (id) => {
    setRoster((prev) =>
      prev.map((m) =>
        m.id === id
          ? { ...m, status: "ontrack", reason: "Reviewed & adjusted by Coach Lomada Raju" }
          : m
      )
    );
  };

  const attentionList = roster.filter((m) => m.status === "attention");
  const onTrackList = roster.filter((m) => m.status === "ontrack");
  const totalActiveCount = 52;
  const onTrackCount = totalActiveCount - attentionList.length;

  return (
    <div className="min-h-screen bg-[#121417] text-white pb-20">
      {/* Top Prototype Control Ribbon */}
      <div className="bg-[#1A1D23] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToPublic}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#121417] border border-white/15 hover:border-[#10B981] px-3.5 py-2 text-xs font-bold text-white/85 hover:text-[#10B981] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Public Sanctuary</span>
            </button>
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#10B981]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                INTERACTIVE SYSTEM PROTOTYPE
              </span>
              <h1 className="font-display text-base sm:text-lg font-bold text-white leading-tight">
                Dhwajam Performance Portal &amp; Coach Control Center
              </h1>
            </div>
          </div>

          {/* Instant 1-Click Role Switcher */}
          <div
            role="tablist"
            aria-label="Switch Prototype Role"
            className="inline-flex rounded-full bg-[#121417] border border-white/15 p-1 self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={role === "member"}
              onClick={() => setRole("member")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                role === "member"
                  ? "bg-[#10B981] text-[#121417] shadow-sm"
                  : "text-white/70 hover:text-white"
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>View as Member (Dr. Karthik)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={role === "coach"}
              onClick={() => setRole("coach")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                role === "coach"
                  ? "bg-[#F59E0B] text-[#121417] shadow-sm"
                  : "text-white/70 hover:text-white"
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>View as Coach (Lomada Raju)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* ================= TAB A: MEMBER DASHBOARD ================= */}
        {role === "member" && (
          <motion.div
            key="member-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="space-y-6"
          >
            {/* Member Welcome Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-[#1A1D23] border border-white/10 p-5 sm:p-6">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#10B981]">
                  INSTALLABLE MEMBER WEB APP • SYNCED WITH BOTANICAL GARDEN LAB
                </span>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
                  Welcome back, {memberReport.memberName}
                </h2>
                <p className="text-xs sm:text-sm text-white/65 mt-0.5">
                  {memberReport.roleLabel} • Assigned Track:{" "}
                  <strong className="text-[#F59E0B]">{memberReport.assignedTrack}</strong>
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#121417] border border-white/10 px-4 py-2.5 text-center">
                  <span className="block font-display text-lg font-bold text-[#10B981]">
                    {completedDrills}/{drills.length}
                  </span>
                  <span className="block text-[10px] uppercase tracking-wider text-white/60">
                    Today&apos;s Drills
                  </span>
                </div>
                <div className="rounded-xl bg-[#121417] border border-white/10 px-4 py-2.5 text-center">
                  <span className="block font-display text-lg font-bold text-[#F59E0B]">
                    {readiness.pain}/10
                  </span>
                  <span className="block text-[10px] uppercase tracking-wider text-white/60">
                    Pain Score
                  </span>
                </div>
              </div>
            </div>

            {/* Row 1: Coach Uploaded Report + Today's Protocol & Diet */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* 1. Coach Lomada Raju's Uploaded Initial Assessment Report Card */}
              <div className="lg:col-span-5 rounded-2xl bg-[#1A1D23] border border-white/10 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
                    <div className="flex items-center gap-2 text-[#F59E0B]">
                      <FileText className="w-4 h-4" />
                      <span className="text-xs font-bold uppercase tracking-wider">
                        Coach&apos;s Uploaded Report
                      </span>
                    </div>
                    <span className="rounded-full bg-[#10B981]/15 text-[#10B981] px-2.5 py-0.5 text-[10px] font-bold">
                      VERIFIED OFFLINE
                    </span>
                  </div>

                  <p className="mt-3 text-xs text-white/60">
                    Checkup: <strong className="text-white/90">{memberReport.checkupDate}</strong>
                  </p>
                  <p className="mt-1 text-xs text-white/60">
                    Base Track:{" "}
                    <strong className="text-[#F59E0B]">{memberReport.assignedTrack}</strong>
                  </p>

                  <div className="mt-4">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-white/55 mb-2">
                      Key Physical &amp; Breath Findings
                    </span>
                    <ul className="space-y-2">
                      {memberReport.findings.map((finding) => (
                        <li
                          key={finding}
                          className="flex items-start gap-2 text-xs sm:text-sm text-white/85"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] mt-1.5 shrink-0" />
                          <span>{finding}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 rounded-xl bg-[#121417] border border-white/10 p-4">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#F59E0B] mb-1">
                      Coach Lomada Raju&apos;s Personal Notes
                    </span>
                    <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                      {memberReport.coachNotes}
                    </p>
                  </div>
                </div>

                <p className="mt-4 pt-3 border-t border-white/10 text-[11px] text-white/60">
                  Next Offline Milestone:{" "}
                  <strong className="text-[#10B981]">{memberReport.nextReTest}</strong>
                </p>
              </div>

              {/* 2. Today's Prescribed Protocol & Diet/Hydration Reminders */}
              <div className="lg:col-span-7 space-y-6">
                <div className="rounded-2xl bg-[#1A1D23] border border-white/10 p-6">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2 text-[#10B981]">
                      <ClipboardCheck className="w-4 h-4" />
                      <span className="text-xs font-bold uppercase tracking-wider">
                        Today&apos;s Prescribed Protocol
                      </span>
                    </div>
                    <span className="text-xs font-bold text-white/70">
                      {Math.round((completedDrills / drills.length) * 100)}% Complete
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {drills.map((drill) => (
                      <button
                        key={drill.id}
                        type="button"
                        onClick={() => toggleDrill(drill.id)}
                        className={`w-full text-left rounded-xl p-4 border transition-all flex items-start gap-3.5 cursor-pointer ${
                          drill.completed
                            ? "bg-[#10B981]/10 border-[#10B981]/40"
                            : "bg-[#121417] border-white/10 hover:border-white/25"
                        }`}
                      >
                        <CheckCircle2
                          className={`w-5 h-5 shrink-0 mt-0.5 transition-colors ${
                            drill.completed ? "text-[#10B981]" : "text-white/30"
                          }`}
                        />
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className={`text-sm font-bold ${
                                drill.completed ? "line-through text-white/60" : "text-white"
                              }`}
                            >
                              {drill.duration} • {drill.title}
                            </span>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#F59E0B] bg-white/5 px-2 py-0.5 rounded-full">
                              {drill.category}
                            </span>
                          </div>
                          <p className="text-xs text-white/65 mt-1">{drill.cue}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Daily Hydration & Anti-Inflammatory Reminders */}
                <div className="rounded-2xl bg-[#1A1D23] border border-white/10 p-6">
                  <div className="flex items-center gap-2 text-[#F59E0B] mb-4">
                    <Droplets className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Daily Hydration &amp; Anti-Inflammatory Fuel
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {dietItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleDiet(item.id)}
                        className={`text-left rounded-xl p-3.5 border transition-all cursor-pointer ${
                          item.done
                            ? "bg-[#10B981]/10 border-[#10B981]/40"
                            : "bg-[#121417] border-white/10 hover:border-white/25"
                        }`}
                      >
                        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
                          <span className="text-[#10B981]">{item.time}</span>
                          <span className="text-white/55">{item.tag}</span>
                        </div>
                        <p
                          className={`mt-2 text-xs leading-snug ${
                            item.done ? "line-through text-white/55" : "text-white/90"
                          }`}
                        >
                          {item.title}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Row 2: 2-Week Progress & Readiness Tracker + 24/7 Dhwajam AI Mentor */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* 3. 2-Week Progress & 30-Sec Readiness Check-In + Events */}
              <div className="lg:col-span-6 space-y-6">
                <div className="rounded-2xl bg-[#1A1D23] border border-white/10 p-6">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2 text-[#10B981]">
                      <Sliders className="w-4 h-4" />
                      <span className="text-xs font-bold uppercase tracking-wider">
                        30-Second Readiness Check-In
                      </span>
                    </div>
                    <span className="text-[11px] text-white/55">Auto-syncs with Coach Admin</span>
                  </div>

                  <div className="space-y-4">
                    {[
                      { key: "energy", label: "Morning Energy", color: "accent-[#10B981]" },
                      { key: "sleep", label: "Sleep Quality", color: "accent-[#10B981]" },
                      {
                        key: "pain",
                        label: "Pain / Soreness (7+ alerts Coach Raju)",
                        color: "accent-[#F59E0B]",
                      },
                    ].map((slider) => (
                      <div key={slider.key}>
                        <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                          <span className="text-white/85">{slider.label}</span>
                          <span
                            className={`font-display font-bold ${
                              slider.key === "pain" && readiness.pain >= 7
                                ? "text-red-400"
                                : "text-[#F59E0B]"
                            }`}
                          >
                            {readiness[slider.key]} / 10
                          </span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="10"
                          value={readiness[slider.key]}
                          onChange={(e) =>
                            setReadiness((prev) => ({
                              ...prev,
                              [slider.key]: Number(e.target.value),
                            }))
                          }
                          className={`w-full cursor-pointer ${slider.color}`}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={handleSaveReadiness}
                      className="rounded-full bg-[#10B981] hover:bg-[#34d399] text-[#121417] px-5 py-2.5 text-xs font-bold transition-colors cursor-pointer"
                    >
                      Save Today&apos;s Check-In
                    </button>
                    {checkInSaved && (
                      <span className="text-xs font-semibold text-[#10B981]">
                        ✓ Saved! {readiness.pain >= 7 ? "Flagged in Coach Admin." : "Status: On Track."}
                      </span>
                    )}
                  </div>

                  {/* Visual 2-Week Progress Milestones */}
                  <div className="mt-6 pt-5 border-t border-white/10">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-white/55 mb-3">
                      2-Week &amp; 2-Month Milestone Track
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {PROGRESS_MILESTONES.map((ms) => (
                        <div
                          key={ms.id}
                          className={`rounded-xl p-3 border ${
                            ms.status === "current"
                              ? "bg-[#F59E0B]/10 border-[#F59E0B]/40"
                              : ms.status === "completed"
                                ? "bg-[#10B981]/10 border-[#10B981]/30"
                                : "bg-[#121417] border-white/10"
                          }`}
                        >
                          <span className="block text-xs font-bold text-white">{ms.label}</span>
                          <span className="block text-[11px] text-white/70 mt-0.5">
                            {ms.summary}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 4. Dhwajam Events & Announcements Feed */}
                <div className="rounded-2xl bg-[#1A1D23] border border-white/10 p-6">
                  <div className="flex items-center gap-2 text-[#F59E0B] mb-4">
                    <Calendar className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Dhwajam Events &amp; Announcements
                    </span>
                  </div>
                  <div className="space-y-3">
                    {SANCTUARY_EVENTS.map((ev) => (
                      <div
                        key={ev.id}
                        className="rounded-xl bg-[#121417] border border-white/10 p-3.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider">
                          <span className="text-[#10B981]">{ev.date}</span>
                          <span className="text-[#F59E0B]">{ev.tag}</span>
                        </div>
                        <p className="mt-1 text-sm font-bold text-white">{ev.title}</p>
                        <p className="text-xs text-white/60 mt-0.5">{ev.location}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 5. Interactive 24/7 Dhwajam AI Mentor Chat */}
              <div className="lg:col-span-6 rounded-2xl bg-[#1A1D23] border border-[#10B981]/35 p-6 flex flex-col h-[640px]">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10 shrink-0">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#10B981] text-[#121417] flex items-center justify-center">
                      <Bot className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-white">
                        24/7 Dhwajam AI Mentor
                      </h3>
                      <p className="text-[11px] text-[#10B981]">
                        Grounded in Coach Raju&apos;s uploaded report &amp; Sports Yoga principles
                      </p>
                    </div>
                  </div>
                  <Sparkles className="w-4 h-4 text-[#F59E0B]" />
                </div>

                {/* Chat Feed */}
                <div className="flex-1 overflow-y-auto py-4 space-y-3 pr-1">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[88%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                          msg.sender === "user"
                            ? "bg-[#F59E0B] text-[#121417] font-semibold"
                            : "bg-[#121417] border border-white/10 text-white/90"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick-Tap Prompts */}
                <div className="pt-3 border-t border-white/10 space-y-2 shrink-0">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-white/50">
                    Quick-Tap Questions
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {AI_QUICK_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => sendChatMessage(prompt)}
                        className="text-left rounded-xl bg-[#121417] hover:bg-[#10B981]/15 border border-white/10 hover:border-[#10B981]/50 px-3 py-1.5 text-[11px] text-white/85 transition-colors cursor-pointer"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>

                  {/* Input Form */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      sendChatMessage(chatInput);
                    }}
                    className="flex items-center gap-2 pt-2"
                  >
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Ask about soreness, breathwork, or pre-session meals..."
                      className="flex-1 rounded-xl bg-[#121417] border border-white/15 focus:border-[#10B981] focus:outline-none px-4 py-2.5 text-xs sm:text-sm text-white"
                    />
                    <button
                      type="submit"
                      aria-label="Send message"
                      className="p-2.5 rounded-xl bg-[#10B981] hover:bg-[#34d399] text-[#121417] transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ================= TAB B: COACH ADMIN CONTROL CENTER ================= */}
        {role === "coach" && (
          <motion.div
            key="coach-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="space-y-6"
          >
            {/* Coach Overview KPI Banner */}
            <div className="rounded-2xl bg-[#1A1D23] border border-white/10 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F59E0B]">
                  COACH ADMIN CONTROL CENTER • ZERO MANUAL CHASING
                </span>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
                  Manage 50+ Members in 2 Minutes a Day.
                </h2>
                <p className="text-xs sm:text-sm text-white/70 mt-1">
                  Only members logging high soreness (7+/10) or missing 3 sessions surface in your
                  exception queue. Everyone else glides on automated tracking.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 shrink-0">
                <div className="rounded-xl bg-[#121417] border border-white/10 px-4 py-3 text-center">
                  <span className="block font-display text-2xl font-bold text-white">
                    {totalActiveCount}
                  </span>
                  <span className="block text-[10px] uppercase tracking-wider text-white/60">
                    Active Members
                  </span>
                </div>
                <div className="rounded-xl bg-[#F59E0B]/15 border border-[#F59E0B]/40 px-4 py-3 text-center">
                  <span className="block font-display text-2xl font-bold text-[#F59E0B]">
                    {attentionList.length}
                  </span>
                  <span className="block text-[10px] uppercase tracking-wider text-[#F59E0B]">
                    Needs Attention
                  </span>
                </div>
                <div className="rounded-xl bg-[#10B981]/15 border border-[#10B981]/40 px-4 py-3 text-center">
                  <span className="block font-display text-2xl font-bold text-[#10B981]">
                    {onTrackCount}
                  </span>
                  <span className="block text-[10px] uppercase tracking-wider text-[#10B981]">
                    On Track
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left 7 Cols: Smart Exception Filter */}
              <div className="lg:col-span-7 rounded-2xl bg-[#1A1D23] border border-white/10 p-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#10B981]" />
                    <h3 className="font-display text-lg font-bold text-white">
                      Smart Exception Filter ({totalActiveCount} Total Active)
                    </h3>
                  </div>

                  <div className="inline-flex rounded-full bg-[#121417] border border-white/10 p-1">
                    <button
                      type="button"
                      onClick={() => setAdminFilter("attention")}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                        adminFilter === "attention"
                          ? "bg-[#F59E0B] text-[#121417]"
                          : "text-white/70 hover:text-white"
                      }`}
                    >
                      Needs Attention ({attentionList.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setAdminFilter("ontrack")}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                        adminFilter === "ontrack"
                          ? "bg-[#10B981] text-[#121417]"
                          : "text-white/70 hover:text-white"
                      }`}
                    >
                      On Track ({onTrackCount})
                    </button>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  {(adminFilter === "attention" ? attentionList : onTrackList).length === 0 && (
                    <div className="rounded-xl bg-[#10B981]/10 border border-[#10B981]/30 p-6 text-center">
                      <CheckCircle2 className="w-7 h-7 text-[#10B981] mx-auto mb-2" />
                      <p className="text-sm font-bold text-white">
                        All 52 members are On Track today!
                      </p>
                      <p className="text-xs text-white/65 mt-1">
                        Zero high-soreness or missed-session flags pending.
                      </p>
                    </div>
                  )}

                  {(adminFilter === "attention" ? attentionList : onTrackList).map((member) => (
                    <div
                      key={member.id}
                      className={`rounded-xl p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                        member.status === "attention"
                          ? "bg-[#F59E0B]/10 border-[#F59E0B]/35"
                          : "bg-[#121417] border-white/10"
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          {member.status === "attention" ? (
                            <AlertTriangle className="w-4 h-4 text-[#F59E0B]" />
                          ) : (
                            <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                          )}
                          <span className="font-display text-sm sm:text-base font-bold text-white">
                            {member.name}
                          </span>
                          <span className="text-[11px] text-white/55">• {member.profile}</span>
                        </div>
                        <p className="text-xs text-white/80 mt-1">{member.reason}</p>
                        <p className="text-[11px] text-white/50 mt-1">
                          Track: {member.track} • Last check-in: {member.lastCheckIn}
                        </p>
                      </div>

                      {member.status === "attention" && (
                        <div className="flex items-center gap-2 shrink-0">
                          <a
                            href={`https://wa.me/${STUDIO_BRAND.whatsappNumber}?text=${encodeURIComponent(
                              `Hi ${member.name}, Coach Lomada Raju here from Dhwajam. I saw your portal update (${member.reason}). Let's adjust today's recovery drills.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full bg-[#121417] border border-white/15 hover:border-[#10B981] px-3 py-1.5 text-[11px] font-bold text-white transition-colors"
                          >
                            WhatsApp Nudge
                          </a>
                          <button
                            type="button"
                            onClick={() => markMemberReviewed(member.id)}
                            className="rounded-full bg-[#10B981] hover:bg-[#34d399] text-[#121417] px-3 py-1.5 text-[11px] font-bold transition-colors cursor-pointer"
                          >
                            Mark Reviewed
                          </button>
                        </div>
                      )}
                    </div>
                  ))}

                  {adminFilter === "ontrack" && (
                    <p className="text-xs text-white/55 pt-2">
                      Showing top active sample out of {onTrackCount} On-Track members running on
                      automated 2-week milestones &amp; 24/7 AI Mentor guidance.
                    </p>
                  )}
                </div>
              </div>

              {/* Right 5 Cols: Quick "Upload Initial Report & Assign Track" Simulator */}
              <div className="lg:col-span-5 rounded-2xl bg-[#1A1D23] border border-white/10 p-6">
                <div className="flex items-center gap-2 text-[#F59E0B] mb-1">
                  <Upload className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Quick Report Publisher
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  Upload Initial Report &amp; Assign Track
                </h3>
                <p className="text-xs text-white/65 mt-1">
                  Publish right after an offline Botanical Garden checkup. Updates to Dr. Karthik
                  reflect live in the Member Dashboard!
                </p>

                <form onSubmit={handlePublishReport} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="admin-member-select"
                      className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1.5"
                    >
                      Select Member
                    </label>
                    <select
                      id="admin-member-select"
                      value={selectedMemberId}
                      onChange={(e) => setSelectedMemberId(e.target.value)}
                      className="w-full rounded-xl bg-[#121417] border border-white/15 focus:border-[#10B981] focus:outline-none px-3.5 py-2.5 text-sm text-white"
                    >
                      {roster.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name} ({m.profile})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="admin-track-select"
                      className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1.5"
                    >
                      Assign Base Track Template
                    </label>
                    <select
                      id="admin-track-select"
                      value={formTrack}
                      onChange={(e) => setFormTrack(e.target.value)}
                      className="w-full rounded-xl bg-[#121417] border border-white/15 focus:border-[#10B981] focus:outline-none px-3.5 py-2.5 text-sm text-white"
                    >
                      {STUDIO_TRACKS.map((t) => (
                        <option key={t.id} value={t.title}>
                          {t.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="admin-findings"
                      className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1.5"
                    >
                      Offline Checkup Findings (One per line)
                    </label>
                    <textarea
                      id="admin-findings"
                      rows={3}
                      value={formFindings}
                      onChange={(e) => setFormFindings(e.target.value)}
                      className="w-full rounded-xl bg-[#121417] border border-white/15 focus:border-[#10B981] focus:outline-none px-3.5 py-2.5 text-xs sm:text-sm text-white resize-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="admin-notes"
                      className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1.5"
                    >
                      Coach Lomada Raju&apos;s Personal Notes
                    </label>
                    <textarea
                      id="admin-notes"
                      rows={3}
                      value={formNotes}
                      onChange={(e) => setFormNotes(e.target.value)}
                      className="w-full rounded-xl bg-[#121417] border border-white/15 focus:border-[#10B981] focus:outline-none px-3.5 py-2.5 text-xs sm:text-sm text-white resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#F59E0B] hover:bg-[#fbbf24] text-[#121417] px-5 py-3.5 text-sm font-bold transition-colors cursor-pointer"
                  >
                    Publish Report to Member Portal
                  </button>

                  {publishBanner && (
                    <div className="rounded-xl bg-[#10B981]/15 border border-[#10B981]/40 p-3.5 text-xs text-white space-y-2">
                      <p className="font-semibold text-[#10B981]">✓ {publishBanner}</p>
                      {selectedMemberId === "m-karthik" && (
                        <button
                          type="button"
                          onClick={() => setRole("member")}
                          className="underline font-bold text-white hover:text-[#F59E0B] cursor-pointer"
                        >
                          Switch to Dr. Karthik&apos;s Member Dashboard to see it live →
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
