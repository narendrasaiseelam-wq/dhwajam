import { ArrowUpRight, LayoutDashboard, Trees, UserCheck } from "lucide-react";
import { BRAND } from "../data/dhwajamData";

const PILLARS = [
  {
    icon: Trees,
    title: "Open-Air Garden Environment",
    description:
      "Train in fresh morning air inside Botanical Garden instead of noisy, crowded indoor gyms.",
  },
  {
    icon: UserCheck,
    title: "100% Personal 1-on-1 Coaching",
    description:
      "Every session is guided directly by Coach Lomada Raju (SAI & NIS Patiala certified) around your posture, joints, and fitness level.",
  },
  {
    icon: LayoutDashboard,
    title: "Simple Daily Guidance Portal",
    description:
      "After your session, get your movement summary, practical Indian meal tips, and daily mobility drills in one clean member dashboard.",
  },
];

export default function DhwajamDifference() {
  return (
    <section
      id="difference"
      className="bg-[#EEF3EF]/65 border-b border-[#1F4E3D]/10 py-16 sm:py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#173A2E]">
              Why train at Dhwajam
            </h2>
            <p className="mt-2.5 text-base text-[#252A27]/75 leading-relaxed">
              Personal coaching in fresh air, built around how your body actually moves.
            </p>
          </div>

          <a
            href={BRAND.founderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start lg:self-end text-sm font-semibold text-[#1F4E3D] hover:text-[#C88A4A] transition-colors"
          >
            <span>About Coach Lomada Raju</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-white border border-[#1F4E3D]/10 p-6 sm:p-7 shadow-xs hover:shadow-md transition-shadow flex flex-col gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-[#EEF3EF] text-[#1F4E3D] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-heading text-lg font-bold text-[#173A2E]">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#252A27]/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
