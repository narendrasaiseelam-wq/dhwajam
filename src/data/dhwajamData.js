export const DHWAJAM_BRAND = {
  name: "DHWAJAM",
  subtitle: "Strength & Conditioning Centre",
  tagline: "Strength for Life. Performance for Every Goal.",
  altTagline: "Build Strength. Move Better. Perform at Your Best.",
  address: "Inside Botanical Garden, Kondapur, Gachibowli, Hyderabad",
  mobileRaw: "919666692021",
  mobileDisplay: "9666692021",
  landlineDisplay: "040-29392021",
  timings: "Shared on enquiry",
  founderName: "Coach Lomada Raju",
  founderPortfolioUrl: "https://lomadaraju.com/",
  logo: "/images/dhwajam-logo.png",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Botanical+Garden,+Kondapur,+Gachibowli,+Hyderabad&output=embed",
};

export const NAV_ROUTES = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Programs", path: "/programs" },
  { label: "Our Roadmap", path: "/roadmap" },
  { label: "Founder", path: "/founder" },
  { label: "Gallery", path: "/gallery" },
  { label: "Contact", path: "/contact" },
];

export const TRAINING_PILLARS = [
  {
    key: "Endurance",
    title: "Game endurance",
    description:
      "Improve quickness and the ability to sustain high-speed performance.",
  },
  {
    key: "Foundation",
    title: "Strength",
    description:
      "Build overall body strength for power, stability and sport-specific movements.",
  },
  {
    key: "Coordination",
    title: "Motor movement",
    description:
      "Enhance balance, control and precise movement patterns.",
  },
  {
    key: "Power",
    title: "Explosive power",
    description:
      "Develop rapid force for sprints, jumps and dynamic actions.",
  },
  {
    key: "Longevity",
    title: "Flexibility and mobility",
    description:
      "Increase joint range and movement quality to prevent injuries and aid performance.",
  },
];

export const PROGRAMS = [
  {
    id: "athlete-performance",
    category: "Sport & Competition",
    tag: "Individual Athletes",
    title: "Athlete Performance",
    shortDescription:
      "Sport-specific strength, speed, power and injury prevention for competitive athletes.",
    fullDescription:
      "Every program starts with the athlete: the sport, the calendar, and the body in front of the coach. Built around competition schedules, movement demands, and long-term durability.",
    audience: "Competitive badminton, cricket, tennis, athletics, basketball & kabaddi players",
    objectives: [
      "Sport-specific strength and explosive power",
      "Speed, agility and game endurance",
      "Joint range, movement quality and injury prevention",
    ],
    image: "/images/sindhu-stall-bar-core.jpg",
    imageAlt: "Core and stability strength conditioning on stall bars",
    objectPosition: "object-center",
  },
  {
    id: "team-conditioning",
    category: "Sport & Competition",
    tag: "Squads & Clubs",
    title: "Team Conditioning",
    shortDescription:
      "Season plans and match fitness for clubs, academies and corporate teams.",
    fullDescription:
      "Structured squad preparation covering pre-season foundation, in-season match readiness, workload monitoring, and recovery across tournaments.",
    audience: "Sports academies, state & national squads, clubs and corporate teams",
    objectives: [
      "Season-long physical readiness and match fitness",
      "Coordinated squad speed and conditioning sessions",
      "Workload management and recovery integration",
    ],
    image: "/images/academy-track-conditioning.jpg",
    imageAlt: "Squad track conditioning session",
    objectPosition: "object-center",
  },
  {
    id: "kids-development",
    category: "Health Development Coaching",
    tag: "Ages 6–16 • Growth",
    title: "Kids Development",
    shortDescription:
      "Foundational strength, endurance, coordination, flexibility and healthy movement habits for overall growth and athletic potential.",
    fullDescription:
      "Age-appropriate physical development that teaches children how to move well, balance, land safely, and build lifelong confidence in physical activity.",
    audience: "Children ages 6–16",
    objectives: [
      "Coordination, balance and motor movement",
      "Foundational bodyweight strength and flexibility",
      "Healthy movement habits for overall growth",
    ],
    image: "/images/tulasi-core-training.jpg",
    imageAlt: "Guided foundational core and movement training",
    objectPosition: "object-top",
  },
  {
    id: "student-fitness",
    category: "Health Development Coaching",
    tag: "Focus & Posture",
    title: "Student Development",
    shortDescription:
      "Strength, stamina, focus and injury prevention, with healthy lifestyle habits that support academic performance.",
    fullDescription:
      "Practical routines built around school and college schedules—countering long study hours with better posture, steady energy, and physical resilience.",
    audience: "School and college students",
    objectives: [
      "Posture care and everyday stamina",
      "Healthy lifestyle habits supporting focus",
      "Injury prevention for recreational and college sport",
    ],
    image: "/images/sindhu-field-mobility.jpg",
    imageAlt: "Outdoor mobility and flexibility session",
    objectPosition: "object-center",
  },
  {
    id: "doctors-healthcare",
    category: "Health Development Coaching",
    tag: "Stamina & Posture",
    title: "Doctors & Healthcare Professionals",
    shortDescription:
      "Functional strength, stamina, posture, stress management and injury prevention for high-demand professional lifestyles.",
    fullDescription:
      "Designed for physicians, surgeons, and healthcare specialists spending long hours standing or in clinical practice—focusing on joint support, mobility, and sustainable energy.",
    audience: "Doctors, surgeons and healthcare professionals",
    objectives: [
      "Functional strength for long clinical shifts",
      "Posture alignment and back/neck care",
      "Stress management and movement longevity",
    ],
    image: "/images/barbell-strength-session.jpg",
    imageAlt: "Structured functional strength training",
    objectPosition: "object-center",
  },
  {
    id: "ias-ips-professionals",
    category: "Health Development Coaching",
    tag: "Resilience & Energy",
    title: "IAS / IPS Officers & Professionals",
    shortDescription:
      "Core strength, endurance, agility, mental resilience and stress adaptation for physically and mentally demanding roles.",
    fullDescription:
      "Structured conditioning and yogic breath-led recovery tailored for civil servants, public leaders, and working executives navigating demanding schedules.",
    audience: "IAS & IPS officers, legislators, and working professionals",
    objectives: [
      "Core strength, endurance and agility",
      "Stress adaptation and mental resilience",
      "Consistent routines around demanding responsibilities",
    ],
    image: "/images/founder-desk-portrait.jpg",
    imageAlt: "Personalised planning and assessment at Dhwajam",
    objectPosition: "object-top",
  },
  {
    id: "health-development",
    category: "Health Development Coaching",
    tag: "Personalised Care",
    title: "Health Development Coaching",
    shortDescription:
      "Personalised physical development for individuals seeking lasting strength, mobility, posture and everyday vitality.",
    fullDescription:
      "For anyone who wants structured, coach-led physical development rather than an unguided commercial gym—blending movement quality, strength, and yoga-informed recovery.",
    audience: "Adults, parents, and individuals focused on long-term health",
    objectives: [
      "Individual assessment before programming",
      "Improved joint mobility and movement quality",
      "Progressive, sustainable strength development",
    ],
    image: "/images/court-recovery-stretch.jpg",
    imageAlt: "Guided mobility and recovery stretch",
    objectPosition: "object-center",
  },
  {
    id: "online-coaching",
    category: "Remote & Hybrid",
    tag: "Worldwide",
    title: "Online Coaching",
    shortDescription:
      "Personal programs, video check-ins and progress reviews, wherever you are.",
    fullDescription:
      "Structured training plans delivered remotely with regular form reviews, progress check-ins, and program adjustments so outstation athletes and busy professionals train consistently.",
    audience: "Outstation athletes, students and working professionals anywhere",
    objectives: [
      "Personalised remote training blocks",
      "Video movement check-ins and feedback",
      "Ongoing adaptation and progress reviews",
    ],
    image: "/images/sindhu-recovery-review.jpg",
    imageAlt: "Coach reviewing training and recovery metrics",
    objectPosition: "object-top",
  },
];

export const ROADMAP_STEPS = [
  {
    step: "01",
    name: "Assess",
    heading: "Know your starting point",
    bullets: [
      "Evaluate the athlete's physical, technical, tactical & psychological status.",
      "Collect baseline data.",
    ],
  },
  {
    step: "02",
    name: "Analyse",
    heading: "Understand to improve",
    bullets: [
      "Interpret the data to identify strengths, weaknesses and performance gaps.",
      "Determine key areas to improve.",
    ],
  },
  {
    step: "03",
    name: "Plan",
    heading: "Plan today for tomorrow",
    bullets: [
      "Design a personalised training plan with clear goals, methods and timelines.",
      "Prioritise and structure the process.",
    ],
  },
  {
    step: "04",
    name: "Train",
    heading: "Execute with focus",
    bullets: [
      "Implement the plan with quality training, discipline & consistency.",
      "Focus on proper technique, intensity and progression.",
    ],
  },
  {
    step: "05",
    name: "Monitor",
    heading: "Measure to stay on track",
    bullets: [
      "Track performance, workload and progress through data and feedback.",
      "Use testing and metrics to measure adaptation.",
    ],
  },
  {
    step: "06",
    name: "Recover",
    heading: "Recover right, perform better",
    bullets: [
      "Restore the body and mind.",
      "Focus on sleep, nutrition, mobility and active recovery.",
      "Prevent fatigue and reduce risk of injury.",
    ],
  },
  {
    step: "07",
    name: "Adapt",
    heading: "Adapt & evolve",
    bullets: [
      "Adjust the training based on response and progress.",
      "Refine and improve the plan to maximise adaptation.",
    ],
  },
  {
    step: "08",
    name: "Perform",
    heading: "Perform at your best",
    bullets: [
      "Execute with confidence.",
      "Achieve peak performance at the right time.",
      "Consistent excellence on the field.",
    ],
  },
  {
    step: "09",
    name: "Review",
    heading: "Learn, refine, repeat",
    bullets: [
      "Review results and reassess goals.",
      "Discipline today, champions tomorrow!",
    ],
  },
];

export const FOUNDER_DATA = {
  name: "Lomada Raju",
  title: "Founder & International Strength & Conditioning Coach",
  intro:
    "He raced for more than thirteen years, collecting national and state medals on the track. Since 2010, he has brought that discipline to strength and conditioning—supporting Railways, Hyderabad Cricket Association squads, the Indian National Badminton Team, Premier Badminton League, and Celebrity Cricket League.",
  portrait: "/images/founder-portrait.jpg",
  deskPortrait: "/images/founder-desk-portrait.jpg",
  academyPortrait: "/images/gopichand-academy-portrait.jpg",
  trackPortrait: "/images/track-bib-11.jpg",
  careerTimeline: [
    {
      period: "1999–2013",
      role: "Athlete",
      detail: "Track and 4×400 m relay. National and state medallist.",
    },
    {
      period: "2010–2012",
      role: "Railways team",
      detail: "Strength and conditioning coach.",
    },
    {
      period: "2013–2014",
      role: "Hyderabad Cricket Association",
      detail:
        "Strength and conditioning coach for the Under-23 and Under-16 squads. Athletic development, injury prevention, movement quality and performance progression.",
    },
    {
      period: "2015–2024",
      role: "Indian National Badminton Team",
      detail:
        "Supported athletes at South Asian Games, Nepal (gold medal achievement), All England Open, Swiss Open, Thomas & Uber Cup in Denmark, Sudirman Cup in Finland, Asia Badminton Championships in the Philippines (bronze medal) and BWF Super Series in Singapore and Malaysia.",
    },
    {
      period: "2016",
      role: "Premier Badminton League, Chennai Smashers",
      detail:
        "Team's strength and conditioning coach. Designed and delivered team-based programs.",
    },
    {
      period: "2025",
      role: "Celebrity Cricket League, Telugu Warriors",
      detail:
        "Team-based strength and conditioning programs for physical readiness, strength and match fitness.",
    },
  ],
  athleticHighlights: [
    "National meet record holder in 4×400 m relay: 3:16.43 at the Junior Federation Cup, Chennai (2006)",
    "National medals: 4 Gold • 5 Silver • 5 Bronze",
    "State medals: 17 Gold • 10 Silver • 2 Bronze",
  ],
  recognition: [
    { year: "2024", title: "Telangana ICON Award" },
    { year: "2019", title: "Felicitated by the Hon'ble Governor of Telangana (Raj Bhavan)" },
    { year: "2019", title: "Felicitated by the AP Government (AP Stadium)" },
  ],
  certifications: [
    "Sports Authority of India (SAI) Certified Strength & Conditioning Coach",
    "NIS Strength & Conditioning Certification, National Institute of Sports, Patiala (2022)",
    "Certificate in Health & Fitness (6 weeks), NIS Patiala, Punjab",
  ],
  education: [
    { degree: "Ph.D. (Scholar, in progress)", institution: "Kalinga University, Raipur" },
    { degree: "M.Sc. in Yoga", institution: "Annamalai University, Chidambaram" },
    { degree: "M.P.Ed (2013)", institution: "Nashik Rao Tirpude College, Nagpur" },
    { degree: "B.P.Ed (2010–2011)", institution: "Govt College, Osmania University" },
    { degree: "PG Diploma in Yoga", institution: "Alagappa University" },
    { degree: "B.A. (2006–2009)", institution: "Railway Degree College" },
  ],
};

export const GALLERY_CATEGORIES = [
  "All",
  "Training & Mobility",
  "Team & Squad Camps",
  "Coaching & Competition",
  "Recognition",
];

export const GALLERY_PHOTOS = [
  {
    id: "gal-1",
    category: "Training & Mobility",
    title: "Stall-Bar Core & Stability Session",
    caption: "Strength and trunk control work during national badminton conditioning.",
    image: "/images/sindhu-stall-bar-core.jpg",
    objectPosition: "object-center",
  },
  {
    id: "gal-2",
    category: "Training & Mobility",
    title: "Outdoor Field Mobility",
    caption: "Hip mobility and movement-quality work in open natural surroundings.",
    image: "/images/sindhu-field-mobility.jpg",
    objectPosition: "object-center",
  },
  {
    id: "gal-3",
    category: "Team & Squad Camps",
    title: "Academy Track Conditioning",
    caption: "Structured speed and endurance session with national squad athletes.",
    image: "/images/academy-track-conditioning.jpg",
    objectPosition: "object-center",
  },
  {
    id: "gal-4",
    category: "Training & Mobility",
    title: "Lower-Body Strength Conditioning",
    caption: "Unilateral leg strength and joint stability inside the gym.",
    image: "/images/sindhu-gym-lunges.jpg",
    objectPosition: "object-center",
  },
  {
    id: "gal-5",
    category: "Coaching & Competition",
    title: "On-Court Conditioning & Prep",
    caption: "Supporting Indian badminton doubles contenders during camp preparation.",
    image: "/images/satwik-chirag-court.jpg",
    objectPosition: "object-top",
  },
  {
    id: "gal-6",
    category: "Coaching & Competition",
    title: "Para-Badminton Strength & Rehab",
    caption: "Guided lower-body strength and return-to-court conditioning.",
    image: "/images/manasi-gym-strength.jpg",
    objectPosition: "object-top",
  },
  {
    id: "gal-7",
    category: "Team & Squad Camps",
    title: "National Elite Camp Squad",
    caption: "Group conditioning environment with Indian national camp athletes.",
    image: "/images/national-elite-squad.jpg",
    objectPosition: "object-top",
  },
  {
    id: "gal-8",
    category: "Training & Mobility",
    title: "Barbell Strength Session",
    caption: "Controlled strength progression focused on technique and posture.",
    image: "/images/barbell-strength-session.jpg",
    objectPosition: "object-center",
  },
  {
    id: "gal-9",
    category: "Recognition",
    title: "Raj Bhavan Felicitation (2019)",
    caption: "Felicitated by the Hon'ble Governor of Telangana at Raj Bhavan.",
    image: "/images/governor-raj-bhavan.jpg",
    objectPosition: "object-top",
  },
  {
    id: "gal-10",
    category: "Coaching & Competition",
    title: "Paralympic Medal Reunion",
    caption: "With Paris 2024 Paralympic Silver medallist Thulasimathi Murugesan.",
    image: "/images/thulasimathi-medal-reunion.jpg",
    objectPosition: "object-top",
  },
  {
    id: "gal-11",
    category: "Team & Squad Camps",
    title: "Evening Academy Squad",
    caption: "Team conditioning and camaraderie after evening training.",
    image: "/images/academy-evening-squad.jpg",
    objectPosition: "object-top",
  },
  {
    id: "gal-12",
    category: "Training & Mobility",
    title: "Active Recovery & Stretching",
    caption: "Guided post-session stretching to restore muscle length and mobility.",
    image: "/images/court-recovery-stretch.jpg",
    objectPosition: "object-center",
  },
];

export const FAQ_ITEMS = [
  {
    question: "Who can train at Dhwajam?",
    answer:
      "Dhwajam works with competitive athletes, sports teams, children (ages 6–16), students, doctors and healthcare professionals, IAS and IPS officers, legislators, working professionals, and individuals seeking structured physical development.",
  },
  {
    question: "How can someone get started?",
    answer:
      "You can enquire directly via our Contact page or WhatsApp (+91 9666692021) or call 040-29392021. Our team responds personally to schedule an initial assessment.",
  },
  {
    question: "What happens during an initial assessment?",
    answer:
      "Following Step 01 (Assess) and Step 02 (Analyse) of the Dhwajam roadmap, we evaluate your current physical status, movement quality, and goals to collect baseline data and identify key areas to improve before designing your personalised plan.",
  },
  {
    question: "What programs are available?",
    answer:
      "Programs include Athlete Performance, Team Conditioning, Kids Development (Ages 6–16), Student Development, Doctors & Healthcare Professionals, IAS/IPS Officers & Professionals, Health Development Coaching, and Online Coaching.",
  },
  {
    question: "Is online coaching available?",
    answer:
      "Yes. Dhwajam offers Online Coaching with personalised training programs, video check-ins, and progress reviews wherever you are.",
  },
  {
    question: "Who leads the coaching?",
    answer:
      "Dhwajam is founded and coached by International Strength & Conditioning Coach Lomada Raju, who brings coaching experience since 2010 alongside SAI and NIS Patiala certifications and qualifications in physical education and yoga.",
  },
  {
    question: "Where is Dhwajam located?",
    answer:
      "Dhwajam Strength & Conditioning Centre is located inside Botanical Garden, Kondapur, Gachibowli, Hyderabad. Session timings are shared on enquiry.",
  },
];
