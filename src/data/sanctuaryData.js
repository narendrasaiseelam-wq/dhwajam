export const SANCTUARY_BRAND = {
  name: "DHWAJAM",
  locationTag: "BOTANICAL GARDEN • HYDERABAD",
  addressFull:
    "Dhwajam Strength & Conditioning Centre, Botanical Garden Road, Kondapur / Gachibowli, Hyderabad, Telangana",
  portfolioUrl: "https://coach-lomada-raju.vercel.app",
  whatsappNumber: "919866693021",
  whatsappDisplay: "+91 98666 93021",
  email: "lomada.raju1988@gmail.com",
  instagramUrl: "https://www.instagram.com/rajulomada_21/",
  logo: "/images/dhwajam-logo.png",
};

export const DOCK_CHAPTERS = [
  { id: "sanctuary", label: "Sanctuary" },
  { id: "diagnostic-lab", label: "Diagnostic Lab" },
  { id: "nine-stage-flow", label: "9-Stage Flow" },
  { id: "first-60-mins", label: "First 60 Mins" },
  { id: "gallery", label: "Gallery" },
];

export const HERO_WINDOW_SLIDES = [
  {
    id: "biomechanics",
    telemetry: "STAGE 03 • STALL-BAR BIOMECHANICS",
    title: "Deep Core & Anti-Rotation Architecture",
    caption:
      "Suspended stall-bar trunk conditioning with P.V. Sindhu—building spinal integrity without joint compression.",
    image: "/images/sindhu-stall-bar-core.jpg",
  },
  {
    id: "sports-yoga",
    telemetry: "STAGE 02 • SPORTS YOGA & STILLNESS",
    title: "Outdoor Field Mobility & Hip Decompression",
    caption:
      "Authentic M.Sc. Sports Yoga hip-opening mechanics paired with diaphragmatic breathwork in open air.",
    image: "/images/sindhu-field-mobility.jpg",
  },
  {
    id: "court-agility",
    telemetry: "STAGE 08 • MATCH-SPEED PRECISION",
    title: "Elite Court Agility & Load Management",
    caption:
      "Multi-directional deceleration and tournament peaking refined across Olympic & Asian Games squads.",
    image: "/images/satwik-chirag-court.jpg",
  },
  {
    id: "paralympic-proof",
    telemetry: "OUTCOME • PARIS 2024 PARALYMPIC SILVER",
    title: "Resilience Built on Olympic Science",
    caption:
      "Reunion with Paris 2024 Paralympic Silver Medallist Thulasimathi Murugesan after her historic podium run.",
    image: "/images/thulasimathi-medal-reunion.jpg",
  },
];

export const DIAGNOSTIC_PROFILES = [
  {
    id: "athlete",
    label: "Competitive / Para Athlete",
    tag: "U-15 / U-17 / SENIOR / PARA",
  },
  {
    id: "leader",
    label: "IAS / IPS Officer & Public Leader",
    tag: "CONFIDENTIAL 1-ON-1",
  },
  {
    id: "doctor",
    label: "Doctor / Surgeon",
    tag: "POSTURE & STAMINA",
  },
  {
    id: "youth",
    label: "Growing Student & Youth",
    tag: "AGES 8–18 FOUNDATIONS",
  },
  {
    id: "adult",
    label: "Everyday Pain-Free Adult",
    tag: "LONGEVITY & RELIEF",
  },
];

export const DIAGNOSTIC_FOCUSES = [
  {
    id: "relief",
    label: "Spine, Neck & Joint Relief",
    code: "RX-01",
  },
  {
    id: "speed",
    label: "Explosive Speed & Match Stamina",
    code: "RX-02",
  },
  {
    id: "breath",
    label: "Deep Stress & Breath Reset",
    code: "RX-03",
  },
];

const PROFILE_META = {
  athlete: {
    causeBase:
      "High-volume court or field repetition creates unilateral dominance, eccentric knee/shoulder overload, and hidden thoracic stiffness.",
    frequency: "4–5 sessions / week (periodized around tournaments)",
    duration: "75 minutes",
    privacy: "Private Slot at Botanical Garden or 1-on-1 Live Online",
  },
  leader: {
    causeBase:
      "12+ hour command schedules, prolonged sitting, and constant decision load lock the thoracic spine and keep the sympathetic nervous system perpetually elevated.",
    frequency: "3–4 private sessions / week (flexible early-morning or evening slots)",
    duration: "60 minutes",
    privacy: "Strictly Private 1-on-1 Slot at Botanical Garden",
  },
  doctor: {
    causeBase:
      "Long hours standing over operating tables or clinics cause cervical flexion strain, lumbar compression, and deep neuromuscular fatigue.",
    frequency: "3 sessions / week (shift-friendly scheduling)",
    duration: "60 minutes",
    privacy: "Private Slot at Botanical Garden or 1-on-1 Live Online",
  },
  youth: {
    causeBase:
      "Rapid growth spurts combined with heavy schoolbags and screen posture disrupt landing mechanics, hip stability, and natural athletic coordination.",
    frequency: "3 sessions / week (after-school or weekend sanctuary slots)",
    duration: "55 minutes",
    privacy: "Guided Small-Group or 1-on-1 at Botanical Garden",
  },
  adult: {
    causeBase:
      "Years of desk work or unguided commercial gym lifting tighten hip flexors, weaken glute-core synergy, and transfer load directly into the lower back and knees.",
    frequency: "3–4 sessions / week",
    duration: "60 minutes",
    privacy: "Private Slot at Botanical Garden or 1-on-1 Live Online",
  },
};

const FOCUS_MODIFIERS = {
  relief: {
    title: "Structural Decompression & Joint-Safe Strength",
    causeAddon:
      "We eliminate compensatory joint loading first—de-compressing the spine and centering hips/shoulders before layering resilient strength.",
    ratios: {
      athlete: { strength: 40, yoga: 40, breath: 20 },
      leader: { strength: 30, yoga: 45, breath: 25 },
      doctor: { strength: 30, yoga: 45, breath: 25 },
      youth: { strength: 35, yoga: 45, breath: 20 },
      adult: { strength: 35, yoga: 45, breath: 20 },
    },
    protocolHighlights: [
      "Stall-bar spinal decompression & isometric core centering",
      "Targeted M.Sc. Sports Yoga hip, cervical & thoracic mobility",
      "Eccentric tendon strengthening for pain-free knee & back load",
    ],
  },
  speed: {
    title: "Biomechanical Speed, Power & Elastic Stamina",
    causeAddon:
      "We convert clean joint mobility into multi-directional first-step explosiveness, safe deceleration, and aerobic-anaerobic match endurance.",
    ratios: {
      athlete: { strength: 55, yoga: 25, breath: 20 },
      leader: { strength: 45, yoga: 30, breath: 25 },
      doctor: { strength: 45, yoga: 35, breath: 20 },
      youth: { strength: 45, yoga: 35, breath: 20 },
      adult: { strength: 50, yoga: 30, breath: 20 },
    },
    protocolHighlights: [
      "Unilateral lower-body power & sand/track force absorption",
      "NIS/SAI energy-system intervals calibrated to heart-rate recovery",
      "End-range Sports Yoga mobility to protect hamstrings & shoulders",
    ],
  },
  breath: {
    title: "Nervous-System Reset, Pranayama & Restorative Strength",
    causeAddon:
      "We shift your physiology out of chronic fight-or-flight using diaphragmatic mechanics, slow eccentric strength, and restorative yogic stillness.",
    ratios: {
      athlete: { strength: 30, yoga: 35, breath: 35 },
      leader: { strength: 25, yoga: 35, breath: 40 },
      doctor: { strength: 25, yoga: 35, breath: 40 },
      youth: { strength: 30, yoga: 40, breath: 30 },
      adult: { strength: 25, yoga: 40, breath: 35 },
    },
    protocolHighlights: [
      "Guided nasal pranayama & vagal-tone down-regulation",
      "Restorative spinal & rib-cage expansion flows",
      "Low-cortisol functional strength that leaves you energized, not drained",
    ],
  },
};

export function getPrescription(profileId, focusId) {
  const profile = PROFILE_META[profileId] || PROFILE_META.athlete;
  const focus = FOCUS_MODIFIERS[focusId] || FOCUS_MODIFIERS.relief;
  const ratio = focus.ratios[profileId] || { strength: 40, yoga: 35, breath: 25 };

  return {
    prescriptionTitle: focus.title,
    rootCause: `${profile.causeBase} ${focus.causeAddon}`,
    ratio,
    frequency: profile.frequency,
    duration: profile.duration,
    privacy: profile.privacy,
    highlights: focus.protocolHighlights,
  };
}

export const NINE_STAGE_FLOW = [
  {
    num: "01",
    label: "Assess",
    essence: "Darshana • Biomechanical Clarity",
    title: "Root-Cause Movement, Posture & Injury Audit",
    whatHappens:
      "Before prescribing a single repetition, we map your joint ranges, left-right asymmetries, breathing mechanics, and past injury timeline.",
    drills: [
      "Overhead & single-leg movement screen",
      "Cervical, thoracic & pelvic alignment check",
      "Resting breath-rate & rib-cage expansion test",
    ],
    image: "/images/founder-desk-portrait.jpg",
    imageNote: "1-on-1 baseline consultation and blueprint design at Dhwajam.",
  },
  {
    num: "02",
    label: "Breathe",
    essence: "Pranayama • Nervous-System Grounding",
    title: "Diaphragmatic Mechanics & Autonomic Calm",
    whatHappens:
      "Stress and shallow chest breathing lock the neck and lower back. We retrain 360-degree diaphragmatic breathing to anchor core pressure and calm the mind.",
    drills: [
      "360° lateral rib-cage breathing",
      "Extended-exhale vagal down-regulation",
      "Breath-braced spinal neutral holds",
    ],
    image: "/images/sindhu-field-mobility.jpg",
    imageNote: "Breath-led outdoor mobility and hip decompression.",
  },
  {
    num: "03",
    label: "Stabilise",
    essence: "Sthira • Deep Joint Centering",
    title: "Core Anti-Rotation & Scapular-Pelvic Control",
    whatHappens:
      "We awaken deep stabilizing musculature around the spine, hips, and shoulders so larger prime movers can fire cleanly without joint shear.",
    drills: [
      "Stall-bar suspended core anti-rotation",
      "Single-leg balance & ankle-knee tracking",
      "Rotator-cuff & scapular wall control",
    ],
    image: "/images/sindhu-stall-bar-core.jpg",
    imageNote: "Stall-bar core stabilization with Olympic medallist P.V. Sindhu.",
  },
  {
    num: "04",
    label: "Strengthen",
    essence: "Bala • Joint-Safe Force Production",
    title: "Progressive Functional & Eccentric Strength",
    whatHappens:
      "Once alignment and stability are earned, we build resilient tendon and muscular strength using controlled tempo loading tailored to your age and sport.",
    drills: [
      "Tempo split squats & unilateral lunges",
      "Posterior-chain hip-hinge & barbell mechanics",
      "Eccentric knee & shoulder pre-hab circuits",
    ],
    image: "/images/sindhu-gym-lunges.jpg",
    imageNote: "Controlled unilateral lower-body strength architecture.",
  },
  {
    num: "05",
    label: "Move",
    essence: "Gati • Elastic Agility & Speed",
    title: "Multi-Directional Footwork & Track Mechanics",
    whatHappens:
      "Translate gym strength into effortless, fluid real-world movement—sharp acceleration, safe deceleration, and light, coordinated footwork.",
    drills: [
      "Track sprint-posture & acceleration drills",
      "Sand-pit force absorption & soft landings",
      "Multi-directional court & agility transitions",
    ],
    image: "/images/academy-track-conditioning.jpg",
    imageNote: "National academy track speed and elastic conditioning.",
  },
  {
    num: "06",
    label: "Recover",
    essence: "Vishrama • Tissue & Sleep Restoration",
    title: "Active Decompression & Parasympathetic Flush",
    whatHappens:
      "Adaptation happens in recovery, not exhaustion. Every block includes guided Sports Yoga lengthening and parasympathetic cooldowns to eliminate chronic soreness.",
    drills: [
      "Post-session Sports Yoga hip & spine release",
      "Myofascial & joint-capsule decompression",
      "Evening breath protocol for deep sleep",
    ],
    image: "/images/court-recovery-stretch.jpg",
    imageNote: "Guided on-court restorative stretch and tissue recovery.",
  },
  {
    num: "07",
    label: "Fuel",
    essence: "Ahara • Sustainable Daily Rhythm",
    title: "Hydration, Recovery Fuel & Circadian Alignment",
    whatHappens:
      "We pair your training load with practical, Indian-kitchen-friendly hydration, pre/post-session nourishment, and sleep-wake rhythm guidance.",
    drills: [
      "Training-day hydration & electrolyte cadence",
      "Practical protein & recovery-meal timing",
      "Travel & high-stress workday energy habits",
    ],
    image: "/images/manasi-rehab.jpg",
    imageNote: "Holistic conditioning and return-to-performance guidance.",
  },
  {
    num: "08",
    label: "Perform",
    essence: "Shakti • Peak Readiness Under Pressure",
    title: "Tournament Peaking & High-Stakes Stamina",
    whatHappens:
      "Apply NIS Patiala tapering and workload peaking so athletes hit championships sharp—and leaders sustain calm stamina through their heaviest weeks.",
    drills: [
      "Competition taper & nervous-system priming",
      "Match-speed conditioning & repeat-sprint stamina",
      "Pre-event breath focus & composure routine",
    ],
    image: "/images/satwik-chirag-court.jpg",
    imageNote: "Championship readiness with India's premier international athletes.",
  },
  {
    num: "09",
    label: "Review",
    essence: "Pragati • Measurable Evolution",
    title: "Biomechanical Re-Testing & Blueprint Upgrade",
    whatHappens:
      "Every 4 to 6 weeks, we re-screen your movement, review video progress, measure pain reduction or speed gains, and evolve your next block.",
    drills: [
      "Side-by-side movement video comparison",
      "Mobility, strength & recovery benchmark audit",
      "Next-phase prescription calibration",
    ],
    image: "/images/sindhu-recovery-review.jpg",
    imageNote: "Video-led review and next-block workload calibration.",
  },
];

export const COMPARISON_MODES = {
  commercial: {
    badge: "THE CONVENTIONAL APPROACH",
    headline: "Why Ordinary Commercial Gyms Leave You Stiff, Exhausted, or Injured",
    summary:
      "Crowded floors, loud noise, and generic heavy-lifting templates treat every body the same—loading tight joints until pain forces you to stop.",
    points: [
      {
        title: "Zero Root-Cause Biomechanical Screening",
        detail: "Clients jump straight into heavy barbells or treadmills with locked hips and compromised spinal posture.",
      },
      {
        title: "Chasing Exhaustion Instead of Adaptation",
        detail: "High-stress executives and growing youth are pushed into cortisol spikes that worsen sleep and fatigue.",
      },
      {
        title: "Mobility & Breath Treated as an Afterthought",
        detail: "Static 2-minute stretches at the end cannot undo 45 minutes of rigid, breath-held lifting.",
      },
      {
        title: "Noisy, Public, Distracted Environment",
        detail: "Zero privacy for public leaders, doctors, or athletes who need focused 1-on-1 biomechanical attention.",
      },
    ],
  },
  sanctuary: {
    badge: "THE DHWAJAM SANCTUARY",
    headline: "Olympic Sports Science & Authentic Sports Yoga—Healing & Strengthening Simultaneously",
    summary:
      "Set beside the greenery of Botanical Garden, Gachibowli, Dhwajam unites Coach Lomada Raju's M.Sc. Yoga (University Rank 1) with NIS Patiala & SAI conditioning.",
    points: [
      {
        title: "Every Session Starts With Alignment & Breath",
        detail: "We unlock joint space and calm the nervous system first, so strength builds resilience—never strain.",
      },
      {
        title: "NIS Patiala + M.Sc. Sports Yoga Synergy",
        detail: "Rare integration of Olympic athletic periodization with therapeutic yogic spinal decompression.",
      },
      {
        title: "Measurable 9-Stage Progression",
        detail: "Every client—from Para medallists to IAS officers and kids—follows a tracked, individualized blueprint.",
      },
      {
        title: "Calm, Confidential Botanical Sanctuary",
        detail: "Private 1-on-1 slots in Hyderabad or live 1-on-1 online coaching—completely free of gym chaos.",
      },
    ],
  },
};

export const FIRST_60_TIMELINE = [
  {
    id: "audit",
    window: "00–20 MIN",
    title: "Lifestyle & Injury Audit",
    subtitle: "Listening to Your Story & Daily Load",
    description:
      "We sit down 1-on-1 to understand your sport or workday demands, sleep quality, old injuries, surgeries, and exact pain triggers—zero rushed intake forms.",
    deliverable: "Complete physiological & lifestyle load profile",
  },
  {
    id: "screen",
    window: "20–45 MIN",
    title: "Spine, Breath & Joint Screen",
    subtitle: "Hands-On Biomechanical Assessment",
    description:
      "A gentle, systematic movement screen assessing ankle mobility, hip rotation, spinal posture, scapular control, and diaphragmatic breathing under Coach Raju's eye.",
    deliverable: "Root-cause map of stiffness, asymmetry & power leaks",
  },
  {
    id: "blueprint",
    window: "45–60 MIN",
    title: "Custom Training Blueprint",
    subtitle: "Your Personal 9-Stage Sanctuary Roadmap",
    description:
      "You walk out with crystal clarity: your exact Strength-to-Yoga-to-Breath ratio, weekly cadence, immediate relief drills, and next 6-week milestone.",
    deliverable: "Tailored S&C + Sports Yoga prescription",
  },
];

export const GALLERY_FILTERS = [
  "All Moments",
  "Strength & Biomechanics",
  "Sports Yoga & Mobility",
  "Elite Camps",
];

export const SANCTUARY_GALLERY = [
  {
    id: "sg-1",
    category: "Strength & Biomechanics",
    title: "Stall-Bar Core Architecture",
    meta: "P.V. Sindhu • Spinal Stability Block",
    image: "/images/sindhu-stall-bar-core.jpg",
    aspect: "aspect-[4/5]",
    objectPosition: "object-center",
  },
  {
    id: "sg-2",
    category: "Sports Yoga & Mobility",
    title: "Open-Air Field Hip Mobility",
    meta: "M.Sc. Sports Yoga • Dynamic Decompression",
    image: "/images/sindhu-field-mobility.jpg",
    aspect: "aspect-[4/3]",
    objectPosition: "object-center",
  },
  {
    id: "sg-3",
    category: "Elite Camps",
    title: "Paris 2024 Paralympic Silver Reunion",
    meta: "Thulasimathi Murugesan • Gopichand Academy",
    image: "/images/thulasimathi-medal-reunion.jpg",
    aspect: "aspect-[4/4]",
    objectPosition: "object-top",
  },
  {
    id: "sg-4",
    category: "Strength & Biomechanics",
    title: "Unilateral Lower-Body Conditioning",
    meta: "Knee Durability & Force Absorption",
    image: "/images/sindhu-gym-lunges.jpg",
    aspect: "aspect-[4/3]",
    objectPosition: "object-center",
  },
  {
    id: "sg-5",
    category: "Elite Camps",
    title: "National Academy Track Conditioning",
    meta: "Speed & Deceleration Architecture",
    image: "/images/academy-track-conditioning.jpg",
    aspect: "aspect-[4/3]",
    objectPosition: "object-center",
  },
  {
    id: "sg-6",
    category: "Sports Yoga & Mobility",
    title: "Post-Session Recovery & Lengthening",
    meta: "Guided Tissue Restoration",
    image: "/images/court-recovery-stretch.jpg",
    aspect: "aspect-[4/5]",
    objectPosition: "object-center",
  },
  {
    id: "sg-7",
    category: "Elite Camps",
    title: "Men's Doubles Championship Prep",
    meta: "Satwiksairaj Rankireddy & Chirag Shetty",
    image: "/images/satwik-chirag-court.jpg",
    aspect: "aspect-[4/3]",
    objectPosition: "object-top",
  },
  {
    id: "sg-8",
    category: "Strength & Biomechanics",
    title: "Para-World Champion Rehab & Strength",
    meta: "Manasi Joshi • Precision Load Progression",
    image: "/images/manasi-gym-strength.jpg",
    aspect: "aspect-[4/4]",
    objectPosition: "object-top",
  },
  {
    id: "sg-9",
    category: "Elite Camps",
    title: "Raj Bhavan State Felicitation",
    meta: "Honoured by Hon'ble Governor of Telangana",
    image: "/images/governor-raj-bhavan.jpg",
    aspect: "aspect-[4/3]",
    objectPosition: "object-top",
  },
];
