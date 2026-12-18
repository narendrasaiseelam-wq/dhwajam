const STORAGE_KEY = "dhwajam_portal_workspace_v1";

export const NINE_PORTAL_STEPS = [
  { num: 1, code: "01", name: "Assess" },
  { num: 2, code: "02", name: "Analyse" },
  { num: 3, code: "03", name: "Plan" },
  { num: 4, code: "04", name: "Train" },
  { num: 5, code: "05", name: "Monitor" },
  { num: 6, code: "06", name: "Recover" },
  { num: 7, code: "07", name: "Adapt" },
  { num: 8, code: "08", name: "Perform" },
  { num: 9, code: "09", name: "Sustain" },
];

export const COACH_CREDENTIALS = {
  userId: "COACH-RAJU",
  password: "dhwajam2026",
  name: "Coach Lomada Raju",
  role: "coach",
};

const SEED_STATE = {
  broadcasts: [
    {
      id: "ev-sunday-walk",
      title: "Upcoming Sunday Group Mobility & Breathwork Walk",
      message:
        "Join Coach Lomada Raju this Sunday at 6:30 AM inside Botanical Garden Lawn for a 45-minute open-air mobility & nasal breathwork session.",
      createdAt: "Today • Botanical Garden",
      scope: "all",
    },
  ],
  trainees: [
    {
      userId: "DHW-104",
      password: "focus2026",
      name: "Dr. Karthik Menon",
      phone: "919848012345",
      goal: "Back/Neck Relief & Executive Stamina",
      currentStep: 4,
      nextSession: "Thu, 17 Dec • 6:45 AM (Botanical Garden)",
      waterMl: 1500,
      waterGoalMl: 2500,
      assessment: {
        date: "18 Nov 2026",
        postureMobilityScore: 78,
        staminaBaseline: 74,
        observations: [
          "Mild cervical forward-head tension from long surgical shifts",
          "L4–L5 stiffness with restricted right hip-flexor extension",
          "Strong motivation; responds quickly to supine 90/90 nasal breathwork",
        ],
        coachNote:
          "Keep evening decompression consistent before sleep. Next week we add light unilateral split-squat progression.",
      },
      dietPlan: [
        {
          id: "d1",
          slot: "Morning Wake-Up (6:00 AM)",
          item: "500ml warm water with a pinch of pink salt & lemon + 5 soaked almonds",
          done: true,
        },
        {
          id: "d2",
          slot: "Pre / Post-Session (8:00 AM)",
          item: "Moong dal chilla or 3 boiled eggs with turmeric-pepper greens",
          done: true,
        },
        {
          id: "d3",
          slot: "Lunch (1:30 PM)",
          item: "Balanced dal / paneer or grilled fish, leafy sabzi, curd & small portion rice/roti",
          done: false,
        },
        {
          id: "d4",
          slot: "Evening (5:00 PM)",
          item: "Roasted makhana or fruit bowl + herbal ginger tea (skip heavy caffeine)",
          done: false,
        },
        {
          id: "d5",
          slot: "Dinner (8:15 PM)",
          item: "Light vegetable soup + sautéed tofu/paneer at least 2 hours before sleep",
          done: false,
        },
      ],
      exercises: [
        {
          id: "e1",
          title: "Supine 90/90 Diaphragmatic Breathwork",
          prescription: "10 mins • 4s inhale / 6s slow exhale",
          cue: "Keep ribs soft and let lower back settle naturally into the mat.",
          done: true,
        },
        {
          id: "e2",
          title: "Side-Lying Thoracic Open-Book Rotations",
          prescription: "2 sets × 8 reps / side",
          cue: "Follow your moving hand with your eyes; keep knees stacked.",
          done: true,
        },
        {
          id: "e3",
          title: "Half-Kneeling Hip-Flexor Release",
          prescription: "2 sets × 45s / side",
          cue: "Gently tuck pelvis before shifting forward—zero lower-back arch.",
          done: true,
        },
        {
          id: "e4",
          title: "Controlled Glute Bridge & Dead-Bug Hold",
          prescription: "3 sets × 10 slow reps",
          cue: "Exhale cleanly as you extend opposite arm and leg.",
          done: false,
        },
        {
          id: "e5",
          title: "Wall Scapular Slides",
          prescription: "2 sets × 12 reps",
          cue: "Slide forearms upward smoothly without shrugging shoulders.",
          done: false,
        },
      ],
      notifications: [
        {
          id: "n-karthik-1",
          title: "Coach Raju updated your evening recovery stretches",
          message:
            "Added 2 sets of Wall Scapular Slides to relieve upper-back tension after long OT days.",
          createdAt: "2 hours ago",
          read: false,
        },
      ],
    },
    {
      userId: "DHW-105",
      password: "stride2026",
      name: "Rohan Deshmukh",
      phone: "919949054321",
      goal: "Athletic Performance (Badminton)",
      currentStep: 5,
      nextSession: "Fri, 18 Dec • 5:30 PM (Botanical Garden)",
      waterMl: 2000,
      waterGoalMl: 3000,
      assessment: {
        date: "24 Nov 2026",
        postureMobilityScore: 86,
        staminaBaseline: 84,
        observations: [
          "High first-step speed; mild right rotator-cuff fatigue after back-to-back tournaments",
          "Excellent ankle dorsiflexion; focus on eccentric deceleration symmetry",
        ],
        coachNote:
          "Maintain band external rotations before every court session and log recovery sleep.",
      },
      dietPlan: [
        {
          id: "rd1",
          slot: "Morning Wake-Up",
          item: "Electrolyte hydration + banana & peanut butter toast",
          done: true,
        },
        {
          id: "rd2",
          slot: "Pre / Post-Session",
          item: "Whey / sattu recovery shake + 3 egg whites within 30 mins",
          done: true,
        },
        {
          id: "rd3",
          slot: "Lunch",
          item: "High-protein rice bowl with dal, grilled chicken/paneer & cucumber salad",
          done: true,
        },
        {
          id: "rd4",
          slot: "Evening",
          item: "Coconut water + handful of dates & walnuts",
          done: false,
        },
        {
          id: "rd5",
          slot: "Dinner",
          item: "2 phulkas, mixed sabzi, paneer/fish curry + warm turmeric milk",
          done: false,
        },
      ],
      exercises: [
        {
          id: "re1",
          title: "Band Rotator-Cuff External Rotations",
          prescription: "3 sets × 15 reps / arm",
          cue: "Keep elbow pinned gently to ribs; slow 3-second return.",
          done: true,
        },
        {
          id: "re2",
          title: "Rear-Foot Elevated Split Squats",
          prescription: "3 sets × 8 reps / leg",
          cue: "Track knee cleanly over second toe; drive vertically.",
          done: true,
        },
        {
          id: "re3",
          title: "Multi-Directional Split-Step Landing Drills",
          prescription: "4 sets × 20s",
          cue: "Absorb quietly through hips and mid-foot.",
          done: true,
        },
        {
          id: "re4",
          title: "Post-Court Hamstring & Hip Decompression",
          prescription: "10 mins",
          cue: "Pair every hold with slow nasal exhalations.",
          done: false,
        },
      ],
      notifications: [],
    },
    {
      userId: "DHW-106",
      password: "calm2026",
      name: "Vikramaditya Rao",
      phone: "919849067890",
      goal: "Executive & Leadership Resilience",
      currentStep: 3,
      nextSession: "Sat, 19 Dec • 6:15 AM (Botanical Garden)",
      waterMl: 1250,
      waterGoalMl: 2500,
      assessment: {
        date: "02 Dec 2026",
        postureMobilityScore: 72,
        staminaBaseline: 70,
        observations: [
          "High workday stress load with elevated resting breath rate",
          "Stiff thoracic spine & hamstrings from long travel hours",
        ],
        coachNote:
          "Prioritise 6:15 AM outdoor breathwork + brisk conditioning 3x/week.",
      },
      dietPlan: [
        {
          id: "vd1",
          slot: "Morning Wake-Up",
          item: "Warm jeera-lemon water + soaked walnuts",
          done: true,
        },
        {
          id: "vd2",
          slot: "Pre / Post-Session",
          item: "Oats upma with sprouts & green chutney",
          done: false,
        },
        {
          id: "vd3",
          slot: "Lunch",
          item: "Millet roti, dal tadka, steamed greens & buttermilk",
          done: false,
        },
        {
          id: "vd4",
          slot: "Evening",
          item: "Green tea + roasted chana",
          done: false,
        },
        {
          id: "vd5",
          slot: "Dinner",
          item: "Light khichdi with ghee & sautéed vegetables",
          done: false,
        },
      ],
      exercises: [
        {
          id: "ve1",
          title: "Nadi Shodhana & Box Breathing",
          prescription: "8 mins • 4-4-4-4 cadence",
          cue: "Sit tall with relaxed jaw and shoulders.",
          done: true,
        },
        {
          id: "ve2",
          title: "Cat-Cow & Thoracic Thread-the-Needle",
          prescription: "2 sets × 10 reps",
          cue: "Move segment by segment with the breath.",
          done: false,
        },
        {
          id: "ve3",
          title: "Kettlebell Goblet Squat & Farmer Carry",
          prescription: "3 sets × 10 reps + 30m carry",
          cue: "Brace softly through midsection; walk tall.",
          done: false,
        },
      ],
      notifications: [],
    },
  ],
};

export function loadPortalState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_STATE));
      return SEED_STATE;
    }
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.trainees)) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_STATE));
      return SEED_STATE;
    }
    return parsed;
  } catch {
    return SEED_STATE;
  }
}

export function savePortalState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

export function computeCompletionStats(trainee) {
  const totalEx = trainee.exercises.length || 1;
  const doneEx = trainee.exercises.filter((e) => e.done).length;
  const totalDiet = trainee.dietPlan.length || 1;
  const doneDiet = trainee.dietPlan.filter((d) => d.done).length;

  const exercisePct = Math.round((doneEx / totalEx) * 100);
  const dietPct = Math.round((doneDiet / totalDiet) * 100);
  const combinedPct = Math.round(((doneEx + doneDiet) / (totalEx + totalDiet)) * 100);

  return {
    doneEx,
    totalEx,
    doneDiet,
    totalDiet,
    exercisePct,
    dietPct,
    combinedPct,
  };
}

/**
 * Smart deterministic analyzer that converts Coach Raju's raw 1-on-1 assessment notes
 * into a structured Assessment Summary, tailored Diet Plan, Exercise Routine, and User ID/Password.
 */
export function analyzeAssessmentAndCreateTrainee({
  name,
  phone,
  goal,
  rawNotes,
  existingTrainees,
}) {
  const text = `${goal} ${rawNotes}`.toLowerCase();

  // Generate next sequential DHW-1XX User ID
  const existingNums = existingTrainees
    .map((t) => Number.parseInt(t.userId.replace(/[^0-9]/g, ""), 10))
    .filter((n) => Number.isFinite(n));
  const nextNum = existingNums.length > 0 ? Math.max(...existingNums) + 1 : 107;
  const userId = `DHW-${nextNum}`;

  const firstWord = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z]/g, "")
    .slice(0, 5) || "dhw";
  const password = `${firstWord}${nextNum}`;

  const isSpinePain = /back|neck|spine|cervical|desk|lumbar|posture|stiff|doctor|surgeon/.test(
    text
  );
  const isAthletic = /badminton|cricket|tennis|run|track|athlete|sport|match|tournament|agility|speed/.test(
    text
  );
  const isYouth = /kid|child|student|youth|school|college|teen/.test(text);
  const isStress = /stress|sleep|ias|ips|executive|officer|fatigue|breath/.test(text);

  const observations = [];
  if (isSpinePain) {
    observations.push("Postural tightness along upper back, neck, and lumbar stabilizers");
    observations.push("Priority on spinal decompression and hip-flexor mobility before heavy loading");
  }
  if (isAthletic) {
    observations.push("Strong athletic drive; focus on joint durability, speed mechanics, and deceleration");
    observations.push("Structured workload progression synced to match/training calendar");
  }
  if (isYouth) {
    observations.push("Developing coordination, landing mechanics, and growth-safe foundational strength");
  }
  if (isStress) {
    observations.push("Elevated daily stress load; integrates guided nasal pranayama for deeper sleep");
  }

  // Include concise snippet from raw notes if provided
  const noteLines = rawNotes
    .split(/\r?\n|[.;]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 10)
    .slice(0, 2);
  for (const line of noteLines) {
    if (observations.length < 4) {
      observations.push(line.charAt(0).toUpperCase() + line.slice(1));
    }
  }
  if (observations.length === 0) {
    observations.push("Baseline movement, posture, and breathing screen completed at Dhwajam");
    observations.push("Ready to build foundational mobility, core control, and steady stamina");
  }

  const postureMobilityScore = isAthletic ? 82 : isSpinePain ? 68 : 74;
  const staminaBaseline = isAthletic ? 80 : isStress ? 69 : 73;

  const dietPlan = isAthletic
    ? [
        { id: "ad1", slot: "Morning Wake-Up", item: "500ml water + electrolytes + banana & soaked almonds", done: false },
        { id: "ad2", slot: "Pre / Post-Session", item: "Light fruit pre-session; protein recovery meal (eggs/paneer/dal) within 45 mins", done: false },
        { id: "ad3", slot: "Lunch", item: "Balanced carbs (rice/roti) + lean protein + seasonal greens & curd", done: false },
        { id: "ad4", slot: "Evening", item: "Coconut water + roasted chana or dates & walnuts", done: false },
        { id: "ad5", slot: "Dinner", item: "Wholesome home-cooked protein & vegetables + warm turmeric milk", done: false },
      ]
    : [
        { id: "gd1", slot: "Morning Wake-Up", item: "500ml warm water with lemon & pinch of pink salt + 5 soaked almonds", done: false },
        { id: "gd2", slot: "Pre / Post-Session", item: "Protein-rich Indian breakfast (moong dal chilla, sprouts, paneer, or eggs)", done: false },
        { id: "gd3", slot: "Lunch", item: "Dal/paneer/fish, leafy sabzi, fresh salad & curd with moderate rice/roti", done: false },
        { id: "gd4", slot: "Evening", item: "Roasted makhana or seasonal fruit + ginger/herbal tea", done: false },
        { id: "gd5", slot: "Dinner", item: "Light, early anti-inflammatory dinner at least 2 hours before bedtime", done: false },
      ];

  const exercises = isSpinePain
    ? [
        { id: "se1", title: "Supine 90/90 Diaphragmatic Breathwork", prescription: "10 mins • 4s in / 6s out", cue: "Relax shoulders and let the lower back decompress naturally.", done: false },
        { id: "se2", title: "Thoracic Open-Book & Cat-Cow Flow", prescription: "2 sets × 10 reps", cue: "Move slowly with your breath; never force range.", done: false },
        { id: "se3", title: "Half-Kneeling Hip-Flexor & Glute Activation", prescription: "2 sets × 40s / side", cue: "Maintain gentle pelvic tuck without arching lower back.", done: false },
        { id: "se4", title: "Dead-Bug Core Anti-Rotation", prescription: "3 sets × 8 slow reps", cue: "Exhale smoothly as opposite limbs extend.", done: false },
      ]
    : isAthletic
      ? [
          { id: "ae1", title: "Dynamic World's Greatest Stretch & Ankle Mobility", prescription: "8 mins warm-up", cue: "Open hips and thoracic spine cleanly before speed work.", done: false },
          { id: "ae2", title: "Unilateral Split Squat & Tendon Control", prescription: "3 sets × 8 reps / leg", cue: "3-second controlled descent; drive tall.", done: false },
          { id: "ae3", title: "Rotator-Cuff & Core Anti-Rotation Circuit", prescription: "3 sets × 12 reps", cue: "Keep trunk stacked and breathing steady.", done: false },
          { id: "ae4", title: "Post-Session Parasympathetic Cooldown", prescription: "8 mins", cue: "Slow nasal exhales to drop heart rate cleanly.", done: false },
        ]
      : [
          { id: "ge1", title: "Guided Nasal Breathwork & Posture Reset", prescription: "8 mins", cue: "Lengthen the spine and expand ribs laterally.", done: false },
          { id: "ge2", title: "Full-Body Joint Mobility Flow", prescription: "12 mins", cue: "Smooth circles through shoulders, thoracic spine, hips, and ankles.", done: false },
          { id: "ge3", title: "Foundational Squat, Hinge & Core Circuit", prescription: "3 sets × 10 reps", cue: "Prioritise clean alignment and controlled tempo over speed.", done: false },
          { id: "ge4", title: "Evening Mobility & Decompression Stretch", prescription: "8 mins", cue: "Release accumulated daily stiffness before sleep.", done: false },
        ];

  const todayStr = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return {
    userId,
    password,
    name: name.trim(),
    phone: phone.replace(/[^0-9]/g, "") || "919666692021",
    goal: goal.trim() || "Personalised Strength & Mobility",
    currentStep: 1,
    nextSession: "To be scheduled with Coach Raju",
    waterMl: 500,
    waterGoalMl: isAthletic ? 3000 : 2500,
    assessment: {
      date: todayStr,
      postureMobilityScore,
      staminaBaseline,
      observations,
      coachNote:
        rawNotes.trim().slice(0, 220) ||
        "Welcome to Dhwajam! Follow your daily checklist steadily—we will review your progress together at your next 1-on-1 check-in.",
    },
    dietPlan,
    exercises,
    notifications: [
      {
        id: `n-welcome-${Date.now()}`,
        title: "Welcome to Your Dhwajam Sanctuary Portal!",
        message: `Coach Lomada Raju has uploaded your initial 1-on-1 assessment summary, daily diet plan, and movement routine.`,
        createdAt: "Just now",
        read: false,
      },
    ],
  };
}
