export const DHWAJAM_INFO = {
  name: "DHWAJAM",
  tagline: "Strength • Health • Mental Peace",
  address: "Dhwajam — Botanical Garden Road, Kondapur / Gachibowli, Hyderabad, Telangana",
  timings: "Morning: 6:00 AM – 10:30 AM  •  Evening: 4:30 PM – 8:30 PM (Mon–Sat, By Appointment)",
  whatsappNumber: "919866693021",
  whatsappDisplay: "+91 98666 93021",
  portfolioUrl: "https://coach-lomada-raju.vercel.app",
  logo: "/images/dhwajam-logo.png",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Botanical+Garden,+Gachibowli,+Kondapur,+Hyderabad,+Telangana&output=embed",
};

export const HELP_CARDS = [
  {
    id: "pain-relief",
    title: "Relief From Back, Neck & Joint Pain",
    audience: "For doctors, desk workers & working adults",
    description:
      "Gentle movement and Sports Yoga for doctors, desk workers, and adults tired of daily stiffness, lower-back ache, or tight shoulders.",
    highlights: ["Gentle spine & neck care", "Safe for stiff knees & backs", "No harsh gym machines"],
    icon: "heart",
  },
  {
    id: "calm-energy",
    title: "Calm Mind & Daily Energy",
    audience: "For IAS/IPS officers, leaders & busy professionals",
    description:
      "Private, peaceful sessions for IAS/IPS officers, leaders, and busy professionals to beat daily stress, breathe deeper, and sleep better.",
    highlights: ["100% private 1-on-1 slots", "Guided breathing for calm", "Steady all-day energy"],
    icon: "sun",
  },
  {
    id: "family-kids",
    title: "Healthy Kids, Parents & Active Aging",
    audience: "For families, students & beginners",
    description:
      "Safe posture, flexibility, and everyday strength in a supportive, zero-pressure environment where beginners and kids feel right at home.",
    highlights: ["Kids posture & balance", "Beginner & parent friendly", "Zero gym intimidation"],
    icon: "users",
  },
  {
    id: "sports-recovery",
    title: "Sports Strength & Injury Recovery",
    audience: "For badminton, cricket, track & young athletes",
    description:
      "Proven athletic conditioning, joint protection, and faster recovery for badminton, cricket, and track players at any level.",
    highlights: ["Smart speed & stamina", "Shoulder & knee protection", "Guided injury recovery"],
    icon: "award",
  },
];

export const JOURNEY_STEPS = [
  {
    number: "Step 1",
    title: "Meet Coach Raju in Person",
    description:
      "Visit Botanical Garden for a friendly, relaxed checkup of your posture, breathing, and personal goals—no rushing, no pressure.",
  },
  {
    number: "Step 2",
    title: "Get Your Personal Plan & Login",
    description:
      "Receive your simple custom routine, easy home-food tips, and your private Dhwajam member login to keep everything in one place.",
  },
  {
    number: "Step 3",
    title: "Track Progress & Ask Anytime",
    description:
      "Check off daily habits, see your 2-week improvements, and message your friendly 24/7 AI wellness helper whenever you have a question.",
  },
];

/* Friendly Wellness Notebook Portal Data (Live-Synced Between Coach & Member) */
export const INITIAL_MEMBER_PLAN = {
  memberId: "dr-karthik",
  memberName: "Dr. Karthik",
  fullName: "Dr. Karthik Menon",
  role: "Surgeon • Hyderabad",
  checkupDate: "18 November 2026 at Botanical Garden",
  planName: "Relief From Back, Neck & Joint Pain",
  summary:
    "Your posture checkup showed tight shoulders and lower-back stiffness from long standing hours at the hospital, along with shallow breathing at the end of the day.",
  focusGoals: [
    "Ease lower-back and neck stiffness with 10 minutes of gentle evening breathing",
    "Open up tight upper-back and hip muscles three mornings a week",
    "Build steady, pain-free core strength without putting pressure on your spine",
  ],
  coachAdvice:
    "Take it easy this week—focus on slow nasal breathing before sleep and gentle hip stretches on busy hospital days. We will review your comfort together at Week 2.",
};

export const INITIAL_DAILY_HABITS = [
  {
    id: "h1",
    time: "10 mins",
    title: "Calm Evening Belly Breathing",
    note: "Lie on your back with legs resting on a chair. Breathe in softly for 4 counts, out for 6.",
    done: true,
  },
  {
    id: "h2",
    time: "15 mins",
    title: "Gentle Upper-Back & Hip Opening Stretches",
    note: "Slow side-lying open-book rotations and easy hip-flexor stretches—never push into pain.",
    done: false,
  },
  {
    id: "h3",
    time: "15 mins",
    title: "Light Core & Glute Support Exercises",
    note: "Controlled glute bridges and gentle dead-bug holds to support your lower back.",
    done: false,
  },
];

export const INITIAL_MEAL_TIPS = [
  {
    id: "m1",
    when: "Morning",
    tip: "Start your day with a warm glass of water and a pinch of rock salt or lemon.",
    done: true,
  },
  {
    id: "m2",
    when: "Lunch",
    tip: "Include dal, paneer, curd, or grilled fish with green vegetables and a pinch of turmeric.",
    done: false,
  },
  {
    id: "m3",
    when: "Evening",
    tip: "Keep dinner light and finish 2 hours before sleep for deeper overnight recovery.",
    done: false,
  },
];

export const SIMPLE_MILESTONES = [
  { id: "w1", label: "Week 1", state: "done", note: "First Checkup Done" },
  { id: "w2", label: "Week 2", state: "current", note: "Feeling Lighter & Less Stiff" },
  { id: "w4", label: "Week 4", state: "upcoming", note: "Adding Gentle Strength" },
  { id: "m2", label: "2-Month Checkup", state: "upcoming", note: "In-Person Review With Coach" },
];

export const COMMUNITY_UPDATES = [
  {
    id: "u1",
    date: "This Sunday • 7:00 AM",
    title: "Peaceful Group Yoga & Breathing Under the Trees",
    place: "Botanical Garden Lawn • Open to all members & families",
  },
  {
    id: "u2",
    date: "Next Sunday • 8:00 AM",
    title: "Simple Posture & Back-Care Morning Session",
    place: "Dhwajam Sanctuary, Botanical Garden Road",
  },
];

export const INITIAL_COACH_MEMBERS = [
  {
    id: "rohan",
    name: "Rohan Deshmukh",
    group: "Badminton Player",
    plan: "Sports Strength & Injury Recovery",
    needsCheckIn: true,
    note: "Mentioned right shoulder feels stiff (7/10) after yesterday's match.",
  },
  {
    id: "ananya",
    name: "Ananya Reddy",
    group: "Working Parent",
    plan: "Healthy Kids, Parents & Active Aging",
    needsCheckIn: true,
    note: "Hasn't checked in for 3 days—send a friendly message to see how she's feeling.",
  },
  {
    id: "dr-karthik",
    name: "Dr. Karthik Menon",
    group: "Surgeon • Hyderabad",
    plan: "Relief From Back, Neck & Joint Pain",
    needsCheckIn: false,
    note: "Doing wonderfully—stiffness dropped from 7/10 to 3/10 in Week 2.",
  },
  {
    id: "vikram",
    name: "Vikramaditya Rao",
    group: "Senior IPS Officer",
    plan: "Calm Mind & Daily Energy",
    needsCheckIn: false,
    note: "Sleeping deeper and completed all 4 morning sessions this week.",
  },
];

export const HELPER_QUICK_QUESTIONS = [
  "My back feels stiff today",
  "What should I eat after training?",
  "Show my 2-week progress",
];
