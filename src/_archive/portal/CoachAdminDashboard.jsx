import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarClock,
  Check,
  CheckCircle2,
  Copy,
  Dumbbell,
  FileUp,
  LogOut,
  Megaphone,
  Plus,
  Send,
  Sparkles,
  Trash2,
  UserPlus,
  Users,
  Utensils,
  X,
} from "lucide-react";
import { BRAND } from "../../data/dhwajamData";
import {
  NINE_PORTAL_STEPS,
  analyzeAssessmentAndCreateTrainee,
  computeCompletionStats,
} from "../../data/portalStore";

export default function CoachAdminDashboard({
  trainees,
  broadcasts,
  onAddTrainee,
  onUpdateTrainee,
  onPublishNotification,
  onSignOut,
  onBackToWebsite,
}) {
  const [selectedUserId, setSelectedUserId] = useState(
    () => trainees[0]?.userId || ""
  );
  const [toast, setToast] = useState("");

  // Live Member Editor form states
  const selectedTrainee =
    trainees.find((t) => t.userId === selectedUserId) || trainees[0] || null;

  const [sessionDraft, setSessionDraft] = useState(
    () => selectedTrainee?.nextSession || ""
  );
  const [coachNoteDraft, setCoachNoteDraft] = useState(
    () => selectedTrainee?.assessment.coachNote || ""
  );

  // Add Diet / Exercise forms
  const [newDietSlot, setNewDietSlot] = useState("Evening Recovery");
  const [newDietItem, setNewDietItem] = useState("");
  const [newExTitle, setNewExTitle] = useState("");
  const [newExPrescription, setNewExPrescription] = useState("");
  const [newExCue, setNewExCue] = useState("");

  // Publish Notification / Event Popup form
  const [notifScope, setNotifScope] = useState("member"); // 'member' | 'all'
  const [notifTitle, setNotifTitle] = useState("");
  const [notifMessage, setNotifMessage] = useState("");

  // Onboarding Modal state
  const [onboardOpen, setOnboardOpen] = useState(false);
  const [onboardName, setOnboardName] = useState("");
  const [onboardPhone, setOnboardPhone] = useState("");
  const [onboardGoal, setOnboardGoal] = useState("Back/Neck Relief & Posture");
  const [onboardNotes, setOnboardNotes] = useState("");
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [createdTrainee, setCreatedTrainee] = useState(null);
  const [copiedCreds, setCopiedCreds] = useState(false);

  const showToast = (msg) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 3600);
  };

  const handleSelectTrainee = (trainee) => {
    setSelectedUserId(trainee.userId);
    setSessionDraft(trainee.nextSession);
    setCoachNoteDraft(trainee.assessment.coachNote);
  };

  const handleStepChange = (stepNum) => {
    if (!selectedTrainee) return;
    onUpdateTrainee(selectedTrainee.userId, (t) => ({
      ...t,
      currentStep: stepNum,
    }));
    const stepObj = NINE_PORTAL_STEPS.find((s) => s.num === stepNum);
    showToast(
      `Updated ${selectedTrainee.name} to Step ${stepObj.code} (${stepObj.name}).`
    );
  };

  const handleSaveSessionAndNote = (e) => {
    e.preventDefault();
    if (!selectedTrainee) return;
    onUpdateTrainee(selectedTrainee.userId, (t) => ({
      ...t,
      nextSession: sessionDraft.trim() || t.nextSession,
      assessment: {
        ...t.assessment,
        coachNote: coachNoteDraft.trim() || t.assessment.coachNote,
      },
    }));
    showToast(`Saved session schedule & coach note for ${selectedTrainee.name}.`);
  };

  const handleAddDietItem = (e) => {
    e.preventDefault();
    if (!selectedTrainee || !newDietItem.trim()) return;
    const item = {
      id: `d-${Date.now()}`,
      slot: newDietSlot.trim() || "Daily Meal",
      item: newDietItem.trim(),
      done: false,
    };
    onUpdateTrainee(selectedTrainee.userId, (t) => ({
      ...t,
      dietPlan: [...t.dietPlan, item],
    }));
    setNewDietItem("");
    showToast(`Added diet item to ${selectedTrainee.name}'s plan.`);
  };

  const handleDeleteDietItem = (dietId) => {
    if (!selectedTrainee) return;
    onUpdateTrainee(selectedTrainee.userId, (t) => ({
      ...t,
      dietPlan: t.dietPlan.filter((d) => d.id !== dietId),
    }));
  };

  const handleAddExercise = (e) => {
    e.preventDefault();
    if (!selectedTrainee || !newExTitle.trim()) return;
    const ex = {
      id: `e-${Date.now()}`,
      title: newExTitle.trim(),
      prescription: newExPrescription.trim() || "2 sets × 10 reps",
      cue: newExCue.trim() || "Move with slow control and steady nasal breathing.",
      done: false,
    };
    onUpdateTrainee(selectedTrainee.userId, (t) => ({
      ...t,
      exercises: [...t.exercises, ex],
    }));
    setNewExTitle("");
    setNewExPrescription("");
    setNewExCue("");
    showToast(`Added exercise to ${selectedTrainee.name}'s routine.`);
  };

  const handleDeleteExercise = (exId) => {
    if (!selectedTrainee) return;
    onUpdateTrainee(selectedTrainee.userId, (t) => ({
      ...t,
      exercises: t.exercises.filter((ex) => ex.id !== exId),
    }));
  };

  const handlePublishUpdate = (e) => {
    e.preventDefault();
    if (!notifTitle.trim() || !notifMessage.trim()) return;
    onPublishNotification({
      scope: notifScope,
      targetUserId: notifScope === "member" ? selectedTrainee?.userId : null,
      title: notifTitle.trim(),
      message: notifMessage.trim(),
    });
    setNotifTitle("");
    setNotifMessage("");
    showToast(
      notifScope === "all"
        ? "Broadcast published to all Dhwajam members!"
        : `Notification sent to ${selectedTrainee?.name}!`
    );
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFileName(file.name);
    if (file.name.toLowerCase().endsWith(".txt")) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setOnboardNotes(reader.result);
        }
      };
      reader.readAsText(file);
    } else {
      setOnboardNotes((prev) =>
        prev.trim()
          ? prev
          : `Uploaded 1-on-1 assessment report: ${file.name}. Posture, joint mobility, and breathing baseline evaluated with Coach Lomada Raju.`
      );
    }
  };

  const handleAnalyzeAndCreate = (e) => {
    e.preventDefault();
    if (!onboardName.trim()) return;

    const newTrainee = analyzeAssessmentAndCreateTrainee({
      name: onboardName,
      phone: onboardPhone,
      goal: onboardGoal,
      rawNotes: onboardNotes,
      existingTrainees: trainees,
    });

    onAddTrainee(newTrainee);
    setCreatedTrainee(newTrainee);
    setSelectedUserId(newTrainee.userId);
    setSessionDraft(newTrainee.nextSession);
    setCoachNoteDraft(newTrainee.assessment.coachNote);
    showToast(`Created account ${newTrainee.userId} for ${newTrainee.name}!`);
  };

  const resetOnboardModal = () => {
    setOnboardOpen(false);
    setCreatedTrainee(null);
    setOnboardName("");
    setOnboardPhone("");
    setOnboardGoal("Back/Neck Relief & Posture");
    setOnboardNotes("");
    setUploadedFileName("");
    setCopiedCreds(false);
  };

  const buildWhatsAppShareUrl = (trainee) => {
    const portalLink = `${window.location.origin}/portal`;
    const cleanPhone = trainee.phone.replace(/[^0-9]/g, "");
    const targetPhone =
      cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone || "919666692021";
    const text = `Namaste ${trainee.name}! Welcome to Dhwajam — Strength & Conditioning Sanctuary.\n\nYour 1-on-1 assessment report, daily diet plan, and movement routine are now live.\n\nPortal Link: ${portalLink}\nUser ID: ${trainee.userId}\nPassword: ${trainee.password}\n\n— Coach Lomada Raju (Botanical Garden, Hyderabad)`;
    return `https://wa.me/${targetPhone}?text=${encodeURIComponent(text)}`;
  };

  const handleCopyCredentials = async (trainee) => {
    const text = `Dhwajam Portal Login\nURL: ${window.location.origin}/portal\nUser ID: ${trainee.userId}\nPassword: ${trainee.password}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCreds(true);
      window.setTimeout(() => setCopiedCreds(false), 2500);
    } catch {
      showToast(`User ID: ${trainee.userId} | Password: ${trainee.password}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#252A27]">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 bg-[#173A2E] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackToWebsite}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#EEF3EF] hover:text-[#C88A4A] transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Website</span>
            </button>
            <span className="text-white/25 hidden sm:inline">|</span>
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-white p-1 flex items-center justify-center shrink-0">
                <img src={BRAND.logo} alt="Dhwajam" className="w-full h-full object-contain" />
              </div>
              <div className="truncate">
                <span className="font-heading text-sm font-extrabold block truncate">
                  Coach Lomada Raju • Command Center
                </span>
                <span className="text-[11px] text-[#C88A4A] font-semibold block">
                  {trainees.length} Active Trainees • {broadcasts.length} Live Broadcasts
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                setCreatedTrainee(null);
                setOnboardOpen(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C88A4A] hover:bg-[#b57a3c] text-white px-4 py-2 text-xs font-bold transition-colors shadow-xs cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">New 1-on-1 Assessment &amp; Onboarding</span>
              <span className="sm:hidden">New Trainee</span>
            </button>

            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Live Toast Confirmation */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed top-20 right-4 sm:right-8 z-50 rounded-2xl bg-[#1F4E3D] text-white px-4 py-3 text-xs font-bold shadow-lg flex items-center gap-2 border border-[#C88A4A]/40"
          >
            <CheckCircle2 className="w-4 h-4 text-[#C88A4A] shrink-0" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-8">
        {/* Roster Overview Cards */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C88A4A]">
                ACTIVE TRAINEE ROSTER
              </span>
              <h1 className="font-heading text-2xl font-extrabold text-[#173A2E] flex items-center gap-2">
                <Users className="w-5 h-5 text-[#1F4E3D]" />
                <span>Select a trainee to edit plan or publish updates</span>
              </h1>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {trainees.map((t) => {
              const stats = computeCompletionStats(t);
              const isSelected = selectedTrainee?.userId === t.userId;
              const stepObj =
                NINE_PORTAL_STEPS.find((s) => s.num === t.currentStep) || NINE_PORTAL_STEPS[0];

              return (
                <button
                  key={t.userId}
                  type="button"
                  onClick={() => handleSelectTrainee(t)}
                  className={`text-left rounded-[1.75rem] p-5 border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-white border-[#1F4E3D] ring-2 ring-[#1F4E3D]/15 shadow-md"
                      : "bg-white border-[#1F4E3D]/12 hover:border-[#1F4E3D]/40 shadow-xs"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-heading text-base font-extrabold text-[#173A2E] block">
                        {t.name}
                      </span>
                      <span className="text-xs font-semibold text-[#747B76]">{t.goal}</span>
                    </div>
                    <span className="rounded-full bg-[#EEF3EF] px-2.5 py-1 text-[11px] font-bold text-[#1F4E3D] shrink-0">
                      {t.userId}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-[11px] font-semibold text-[#52635C]">
                    <span>
                      Stage:{" "}
                      <strong className="text-[#173A2E]">
                        {stepObj.code} {stepObj.name}
                      </strong>
                    </span>
                    <span className="text-[#C88A4A] font-bold">Pass: {t.password}</span>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <div className="rounded-xl bg-[#FAF8F5] px-3 py-2 border border-[#1F4E3D]/10">
                      <span className="block text-[10px] font-bold uppercase text-[#747B76]">
                        Exercises
                      </span>
                      <span className="font-heading text-sm font-extrabold text-[#173A2E]">
                        {stats.exercisePct}%
                      </span>
                    </div>
                    <div className="rounded-xl bg-[#FAF8F5] px-3 py-2 border border-[#1F4E3D]/10">
                      <span className="block text-[10px] font-bold uppercase text-[#747B76]">
                        Diet Plan
                      </span>
                      <span className="font-heading text-sm font-extrabold text-[#173A2E]">
                        {stats.dietPct}%
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 text-[11px] text-[#747B76] flex items-center gap-1.5 truncate">
                    <CalendarClock className="w-3.5 h-3.5 text-[#C88A4A] shrink-0" />
                    <span className="truncate">{t.nextSession}</span>
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Live Member Editor */}
        {selectedTrainee && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-7">
            {/* Left Column: Stage, Schedule & Broadcasts */}
            <div className="lg:col-span-5 space-y-6">
              {/* 9-Step Stage & Next Session */}
              <div className="rounded-[2rem] bg-white border border-[#1F4E3D]/12 shadow-sm p-6 space-y-5">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C88A4A]">
                    LIVE MEMBER EDITOR • {selectedTrainee.userId}
                  </span>
                  <h2 className="font-heading text-xl font-extrabold text-[#173A2E] mt-0.5">
                    {selectedTrainee.name}
                  </h2>
                </div>

                {/* 9-Step Selector */}
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#1F4E3D] mb-2">
                    Advance 9-Step Method Stage
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {NINE_PORTAL_STEPS.map((step) => {
                      const active = selectedTrainee.currentStep === step.num;
                      return (
                        <button
                          key={step.num}
                          type="button"
                          onClick={() => handleStepChange(step.num)}
                          className={`rounded-xl px-2.5 py-2 text-xs font-bold border transition-all cursor-pointer ${
                            active
                              ? "bg-[#1F4E3D] text-white border-[#1F4E3D]"
                              : "bg-[#FAF8F5] text-[#252A27] border-[#1F4E3D]/12 hover:border-[#1F4E3D]/40"
                          }`}
                        >
                          {step.code} {step.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Next Session & Coach Note */}
                <form onSubmit={handleSaveSessionAndNote} className="space-y-3 pt-2 border-t border-[#1F4E3D]/10">
                  <div>
                    <label
                      htmlFor="next-session-input"
                      className="block text-xs font-bold uppercase tracking-wider text-[#1F4E3D] mb-1"
                    >
                      Next 1-on-1 Session
                    </label>
                    <input
                      id="next-session-input"
                      type="text"
                      value={sessionDraft}
                      onChange={(e) => setSessionDraft(e.target.value)}
                      className="w-full rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/18 px-3.5 py-2.5 text-sm focus:border-[#1F4E3D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="coach-note-input"
                      className="block text-xs font-bold uppercase tracking-wider text-[#1F4E3D] mb-1"
                    >
                      Coach Lomada Raju&apos;s Note
                    </label>
                    <textarea
                      id="coach-note-input"
                      rows={3}
                      value={coachNoteDraft}
                      onChange={(e) => setCoachNoteDraft(e.target.value)}
                      className="w-full rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/18 px-3.5 py-2.5 text-sm focus:border-[#1F4E3D] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white py-2.5 text-xs font-bold transition-colors cursor-pointer"
                  >
                    Save Schedule &amp; Note
                  </button>
                </form>
              </div>

              {/* Publish Notification / Event Popup */}
              <div className="rounded-[2rem] bg-white border border-[#1F4E3D]/12 shadow-sm p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Megaphone className="w-4 h-4 text-[#C88A4A]" />
                  <h3 className="font-heading text-base font-extrabold text-[#173A2E]">
                    Publish Notification / Event Popup
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setNotifScope("member")}
                    className={`rounded-xl py-2 px-3 text-xs font-bold border transition-colors cursor-pointer ${
                      notifScope === "member"
                        ? "bg-[#1F4E3D] text-white border-[#1F4E3D]"
                        : "bg-[#FAF8F5] text-[#252A27] border-[#1F4E3D]/15"
                    }`}
                  >
                    To {selectedTrainee.name.split(" ")[0]}
                  </button>
                  <button
                    type="button"
                    onClick={() => setNotifScope("all")}
                    className={`rounded-xl py-2 px-3 text-xs font-bold border transition-colors cursor-pointer ${
                      notifScope === "all"
                        ? "bg-[#C88A4A] text-white border-[#C88A4A]"
                        : "bg-[#FAF8F5] text-[#252A27] border-[#1F4E3D]/15"
                    }`}
                  >
                    Broadcast to All
                  </button>
                </div>

                <form onSubmit={handlePublishUpdate} className="space-y-3">
                  <input
                    type="text"
                    placeholder="Headline (e.g., Sunday 6:30 AM Group Breathwork)"
                    value={notifTitle}
                    onChange={(e) => setNotifTitle(e.target.value)}
                    className="w-full rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/18 px-3.5 py-2.5 text-sm focus:border-[#1F4E3D] focus:outline-none"
                  />
                  <textarea
                    rows={2}
                    placeholder="Message shown in the trainee's dashboard banner & bell..."
                    value={notifMessage}
                    onChange={(e) => setNotifMessage(e.target.value)}
                    className="w-full rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/18 px-3.5 py-2.5 text-sm focus:border-[#1F4E3D] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#173A2E] hover:bg-[#1F4E3D] text-white py-2.5 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>
                      {notifScope === "all" ? "Publish Sanctuary Broadcast" : "Send Member Alert"}
                    </span>
                  </button>
                </form>
              </div>
            </div>

            {/* Right Column: Live Diet Plan & Exercises Editor */}
            <div className="lg:col-span-7 space-y-6">
              {/* Exercises Editor */}
              <div className="rounded-[2rem] bg-white border border-[#1F4E3D]/12 shadow-sm p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Dumbbell className="w-4 h-4 text-[#1F4E3D]" />
                    <h3 className="font-heading text-base font-extrabold text-[#173A2E]">
                      Regular Exercises ({selectedTrainee.exercises.length})
                    </h3>
                  </div>
                  <span className="text-[11px] font-semibold text-[#747B76]">
                    Syncs live to member login
                  </span>
                </div>

                <div className="space-y-2">
                  {selectedTrainee.exercises.map((ex) => (
                    <div
                      key={ex.id}
                      className="rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/12 px-4 py-3 flex items-start justify-between gap-3"
                    >
                      <div>
                        <p className="text-sm font-bold text-[#173A2E]">
                          {ex.title}{" "}
                          <span className="text-xs font-semibold text-[#C88A4A]">
                            • {ex.prescription}
                          </span>
                        </p>
                        <p className="text-xs text-[#52635C] mt-0.5">{ex.cue}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteExercise(ex.id)}
                        aria-label={`Remove ${ex.title}`}
                        className="text-[#747B76] hover:text-red-600 p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleAddExercise}
                  className="pt-3 border-t border-[#1F4E3D]/10 grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                >
                  <input
                    type="text"
                    placeholder="Exercise title (e.g., Bird-Dog Hold)"
                    value={newExTitle}
                    onChange={(e) => setNewExTitle(e.target.value)}
                    className="rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/18 px-3.5 py-2 text-xs focus:border-[#1F4E3D] focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Sets & reps (e.g., 3 sets × 10 reps)"
                    value={newExPrescription}
                    onChange={(e) => setNewExPrescription(e.target.value)}
                    className="rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/18 px-3.5 py-2 text-xs focus:border-[#1F4E3D] focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Coach form cue..."
                    value={newExCue}
                    onChange={(e) => setNewExCue(e.target.value)}
                    className="sm:col-span-2 rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/18 px-3.5 py-2 text-xs focus:border-[#1F4E3D] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#EEF3EF] hover:bg-[#1F4E3D] hover:text-white text-[#1F4E3D] py-2 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Exercise Drill</span>
                  </button>
                </form>
              </div>

              {/* Diet Plan Editor */}
              <div className="rounded-[2rem] bg-white border border-[#1F4E3D]/12 shadow-sm p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Utensils className="w-4 h-4 text-[#C88A4A]" />
                    <h3 className="font-heading text-base font-extrabold text-[#173A2E]">
                      Daily Diet Plan ({selectedTrainee.dietPlan.length})
                    </h3>
                  </div>
                </div>

                <div className="space-y-2">
                  {selectedTrainee.dietPlan.map((meal) => (
                    <div
                      key={meal.id}
                      className="rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/12 px-4 py-3 flex items-start justify-between gap-3"
                    >
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#C88A4A] block">
                          {meal.slot}
                        </span>
                        <p className="text-xs text-[#252A27] mt-0.5">{meal.item}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteDietItem(meal.id)}
                        aria-label={`Remove ${meal.slot}`}
                        className="text-[#747B76] hover:text-red-600 p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleAddDietItem}
                  className="pt-3 border-t border-[#1F4E3D]/10 grid grid-cols-1 sm:grid-cols-3 gap-2.5"
                >
                  <input
                    type="text"
                    placeholder="Meal slot (e.g., Post-Workout)"
                    value={newDietSlot}
                    onChange={(e) => setNewDietSlot(e.target.value)}
                    className="rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/18 px-3.5 py-2 text-xs focus:border-[#1F4E3D] focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Meal recommendation..."
                    value={newDietItem}
                    onChange={(e) => setNewDietItem(e.target.value)}
                    className="sm:col-span-2 rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/18 px-3.5 py-2 text-xs focus:border-[#1F4E3D] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="sm:col-span-3 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#EEF3EF] hover:bg-[#1F4E3D] hover:text-white text-[#1F4E3D] py-2 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Diet Slot</span>
                  </button>
                </form>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* New 1-on-1 Assessment & AI Onboarding Modal */}
      <AnimatePresence>
        {onboardOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#173A2E]/45 backdrop-blur-xs overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              className="w-full max-w-2xl rounded-[2rem] bg-[#FAF8F5] border border-[#1F4E3D]/18 shadow-2xl overflow-hidden my-6"
            >
              <div className="bg-[#173A2E] text-white px-6 py-5 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
                    AI ASSESSMENT ONBOARDING
                  </span>
                  <h2 className="font-heading text-lg font-extrabold">
                    New 1-on-1 Assessment &amp; Member Account
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={resetOnboardModal}
                  aria-label="Close modal"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {!createdTrainee ? (
                <form onSubmit={handleAnalyzeAndCreate} className="p-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="ob-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#1F4E3D] mb-1"
                      >
                        Trainee Full Name *
                      </label>
                      <input
                        id="ob-name"
                        type="text"
                        required
                        placeholder="e.g., Ananya Sharma"
                        value={onboardName}
                        onChange={(e) => setOnboardName(e.target.value)}
                        className="w-full rounded-2xl bg-white border border-[#1F4E3D]/18 px-4 py-2.5 text-sm focus:border-[#1F4E3D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="ob-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-[#1F4E3D] mb-1"
                      >
                        WhatsApp Number
                      </label>
                      <input
                        id="ob-phone"
                        type="tel"
                        placeholder="e.g., 9848012345"
                        value={onboardPhone}
                        onChange={(e) => setOnboardPhone(e.target.value)}
                        className="w-full rounded-2xl bg-white border border-[#1F4E3D]/18 px-4 py-2.5 text-sm focus:border-[#1F4E3D] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="ob-goal"
                      className="block text-xs font-bold uppercase tracking-wider text-[#1F4E3D] mb-1"
                    >
                      Primary Goal
                    </label>
                    <input
                      id="ob-goal"
                      type="text"
                      value={onboardGoal}
                      onChange={(e) => setOnboardGoal(e.target.value)}
                      placeholder="e.g., Back/Neck Relief, Badminton Agility, Kids Fitness"
                      className="w-full rounded-2xl bg-white border border-[#1F4E3D]/18 px-4 py-2.5 text-sm focus:border-[#1F4E3D] focus:outline-none"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label
                        htmlFor="ob-notes"
                        className="block text-xs font-bold uppercase tracking-wider text-[#1F4E3D]"
                      >
                        Raw 1-on-1 Session Assessment Notes
                      </label>
                      <label className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#C88A4A] hover:underline cursor-pointer">
                        <FileUp className="w-3.5 h-3.5" />
                        <span>{uploadedFileName || "Upload .txt / .pdf"}</span>
                        <input
                          type="file"
                          accept=".txt,.pdf"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                    <textarea
                      id="ob-notes"
                      rows={4}
                      placeholder="Paste posture screen findings, joint tightness, breathing cadence, or sport targets..."
                      value={onboardNotes}
                      onChange={(e) => setOnboardNotes(e.target.value)}
                      className="w-full rounded-2xl bg-white border border-[#1F4E3D]/18 px-4 py-3 text-sm focus:border-[#1F4E3D] focus:outline-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-end">
                    <button
                      type="button"
                      onClick={resetOnboardModal}
                      className="rounded-full bg-white border border-[#1F4E3D]/20 px-5 py-2.5 text-xs font-bold text-[#252A27] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-6 py-2.5 text-xs font-bold shadow-sm cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-[#C88A4A]" />
                      <span>Analyze Report with AI &amp; Create Credentials</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="p-6 space-y-5">
                  <div className="rounded-3xl bg-[#EEF3EF] border border-[#1F4E3D]/25 p-5">
                    <div className="flex items-center gap-2 text-[#1F4E3D] font-bold text-xs uppercase tracking-wider">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Account Created &amp; Saved to Live Roster</span>
                    </div>
                    <h3 className="font-heading text-xl font-extrabold text-[#173A2E] mt-1">
                      {createdTrainee.name}
                    </h3>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div className="rounded-2xl bg-white p-3.5 border border-[#1F4E3D]/15">
                        <span className="block text-[10px] font-bold uppercase text-[#747B76]">
                          Generated User ID
                        </span>
                        <span className="font-heading text-lg font-extrabold text-[#173A2E]">
                          {createdTrainee.userId}
                        </span>
                      </div>
                      <div className="rounded-2xl bg-white p-3.5 border border-[#1F4E3D]/15">
                        <span className="block text-[10px] font-bold uppercase text-[#747B76]">
                          Generated Password
                        </span>
                        <span className="font-heading text-lg font-extrabold text-[#C88A4A]">
                          {createdTrainee.password}
                        </span>
                      </div>
                    </div>
                    <p className="mt-3 text-xs text-[#52635C]">
                      AI structured{" "}
                      <strong>{createdTrainee.assessment.observations.length} observations</strong>,{" "}
                      <strong>{createdTrainee.dietPlan.length} daily diet slots</strong>, and{" "}
                      <strong>{createdTrainee.exercises.length} mobility/strength drills</strong>.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={() => handleCopyCredentials(createdTrainee)}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-white border border-[#1F4E3D]/25 hover:border-[#1F4E3D] px-5 py-3 text-xs font-bold text-[#173A2E] cursor-pointer"
                    >
                      {copiedCreds ? (
                        <>
                          <Check className="w-4 h-4 text-[#1F4E3D]" />
                          <span>Credentials Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Credentials</span>
                        </>
                      )}
                    </button>

                    <a
                      href={buildWhatsAppShareUrl(createdTrainee)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-5 py-3 text-xs font-bold shadow-sm"
                    >
                      <span>Copy &amp; Share Credentials on WhatsApp</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>

                  <div className="text-center">
                    <button
                      type="button"
                      onClick={resetOnboardModal}
                      className="text-xs font-bold text-[#747B76] hover:text-[#1F4E3D] cursor-pointer"
                    >
                      Done — Open in Live Member Editor
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
