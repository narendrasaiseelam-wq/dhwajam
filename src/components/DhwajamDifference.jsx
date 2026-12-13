import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ClipboardList,
  Compass,
  HeartPulse,
  Leaf,
  MinusCircle,
  UserCheck,
} from "lucide-react";
import { BRAND } from "../data/dhwajamData";

const DIMENSIONS = [
  {
    id: "environment",
    label: "Environment",
    icon: Leaf,
    gymTitle: "Loud, crowded indoor floor",
    gymText:
      "Artificial lighting, blaring music, waiting for machines, and zero calm space to hear your own breath or focus on posture.",
    dhwajamTitle: "Fresh morning air inside Botanical Garden",
    dhwajamText:
      "Open-air greenery inside Botanical Garden, Kondapur—naturally lowering stress while sharpening focus, stamina, and mental calm.",
    badge: "Botanical Garden • Hyderabad",
  },
  {
    id: "attention",
    label: "Attention",
    icon: UserCheck,
    gymTitle: "Generic workout charts",
    gymText:
      "Copy-paste routines handed out without checking your spine, past injuries, workday fatigue, or breathing mechanics.",
    dhwajamTitle: "100% 1-on-1 coaching with Coach Lomada Raju",
    dhwajamText:
      "Personal biomechanical assessment and hands-on guidance from SAI & NIS Patiala certified S&C coach Lomada Raju—established at Botanical Garden in 2024.",
    badge: "SAI & NIS Patiala Certified",
  },
  {
    id: "approach",
    label: "Approach",
    icon: HeartPulse,
    gymTitle: "Heavy ego-lifting that strains joints",
    gymText:
      "Pushing heavy loads onto stiff hips, tight necks, and weak stabilizers—often leading to burnout or recurring pain.",
    dhwajamTitle: "Pain-free mobility, sports yoga & functional strength",
    dhwajamText:
      "First restore joint range and breath control, then layer progressive strength built for lifelong durability and real-world performance.",
    badge: "M.Sc. Yoga + S&C Science",
  },
  {
    id: "follow-through",
    label: "Follow-Through",
    icon: ClipboardList,
    gymTitle: "Left alone after your hour ends",
    gymText:
      "Once you walk out the door, there is no structured diet guidance, no home-mobility checklist, and no systematic review.",
    dhwajamTitle: "Personal report, Indian diet plan & Member Portal",
    dhwajamText:
      "Receive your written Assessment Report, practical home-cooked diet & hydration blueprint, and daily exercise tracker inside your private Member Portal.",
    badge: "24/7 Portal Tracking",
  },
];

export default function DhwajamDifference() {
  const [activeId, setActiveId] = useState(DIMENSIONS[0].id);
  const current = DIMENSIONS.find((d) => d.id === activeId) || DIMENSIONS[0];

  return (
    <section
      id="difference"
      className="bg-[#EEF3EF]/60 border-b border-[#1F4E3D]/10 py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
              <Compass className="w-3.5 h-3.5" />
              <span>THE DHWAJAM DIFFERENCE</span>
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold text-[#173A2E] leading-tight">
              Why sanctuary coaching beats crowded gyms.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#252A27]/80 leading-relaxed">
              Dhwajam is built for people who want real physical progress—without loud gym
              intimidation, guesswork, or joint strain.
            </p>
          </div>

          <a
            href={BRAND.founderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start lg:self-end text-xs sm:text-sm font-bold text-[#1F4E3D] hover:text-[#C88A4A] transition-colors"
          >
            <span>View Coach Raju&apos;s full bio &amp; podium history on lomadaraju.com</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>
        </div>

        {/* Interactive 4-Dimension Selector Pills (Touch-Scrollable on Mobile) */}
        <div className="mt-7 -mx-4 px-4 sm:mx-0 sm:px-0 flex overflow-x-auto no-scrollbar sm:flex-wrap gap-2 pb-1">
          {DIMENSIONS.map((dim, idx) => {
            const Icon = dim.icon;
            const isActive = dim.id === activeId;
            return (
              <button
                key={dim.id}
                type="button"
                onClick={() => setActiveId(dim.id)}
                className={`relative min-h-[44px] shrink-0 inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "text-white border-[#1F4E3D]"
                    : "bg-white text-[#252A27] border-[#1F4E3D]/15 hover:border-[#1F4E3D]/45"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="difference-tab-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#1F4E3D]"
                  />
                )}
                <Icon className={`relative z-10 w-4 h-4 ${isActive ? "text-[#C88A4A]" : "text-[#1F4E3D]"}`} />
                <span className="relative z-10">
                  0{idx + 1}. {dim.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Featured Side-by-Side Comparison Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24 }}
            className="mt-7 grid grid-cols-1 lg:grid-cols-2 gap-5"
          >
            {/* Typical Crowded Gyms */}
            <div className="rounded-3xl bg-white/80 border border-[#252A27]/12 p-6 sm:p-8 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#252A27]/8 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#747B76]">
                  <MinusCircle className="w-3.5 h-3.5" />
                  <span>Typical Crowded Gyms</span>
                </span>
                <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#252A27]/80">
                  {current.gymTitle}
                </h3>
                <p className="text-sm sm:text-base text-[#747B76] leading-relaxed">
                  {current.gymText}
                </p>
              </div>
              <div className="pt-3 border-t border-[#252A27]/10 text-xs font-semibold text-[#747B76]">
                Short-term sweat, high drop-off &amp; recurring stiffness
              </div>
            </div>

            {/* Dhwajam 1-on-1 Sanctuary */}
            <div className="rounded-3xl bg-[#173A2E] text-white border border-[#C88A4A]/40 p-6 sm:p-8 shadow-md flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1F4E3D] border border-[#C88A4A]/40 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#C88A4A]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Dhwajam 1-on-1 Sanctuary</span>
                  </span>
                  <span className="text-[11px] font-semibold text-[#EEF3EF]/80">
                    {current.badge}
                  </span>
                </div>
                <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-white">
                  {current.dhwajamTitle}
                </h3>
                <p className="text-sm sm:text-base text-[#EEF3EF]/90 leading-relaxed">
                  {current.dhwajamText}
                </p>
              </div>
              <div className="pt-3 border-t border-white/15 text-xs font-semibold text-[#C88A4A]">
                Structured 9-step progression tailored to your body &amp; daily schedule
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Compact 4-Pillar Summary Strip for At-a-Glance Scanning */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {DIMENSIONS.map((dim) => {
            const isSelected = dim.id === activeId;
            return (
              <button
                key={dim.id}
                type="button"
                onClick={() => setActiveId(dim.id)}
                className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-white border-[#1F4E3D] shadow-xs"
                    : "bg-white/60 border-[#1F4E3D]/10 hover:bg-white"
                }`}
              >
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#C88A4A]">
                  {dim.label}
                </span>
                <p className="mt-1 text-xs font-bold text-[#173A2E] leading-snug">
                  {dim.dhwajamTitle}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
