import { ArrowUpRight, Check, Clock } from "lucide-react";
import { CLIENT_PATHWAYS, FIRST_60_MINUTES } from "../data/dhwajamData";

export default function ProgramsSection({ onBookAssessment }) {
  return (
    <section id="programs" className="py-16 sm:py-24 bg-[#F6F3EC] border-b border-[#E5DEC9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="inline-block text-xs font-bold tracking-[0.18em] uppercase text-[#B45309] mb-2">
            CLIENT PATHWAYS
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1C241E] tracking-tight leading-tight">
            Three Clear Pathways. Built Around Your Body &amp; Ambition.
          </h2>
          <p className="mt-3 text-base text-[#5A635C] leading-relaxed">
            Whether you&apos;re peaking for international tournaments, leading under relentless
            pressure, or reclaiming a pain-free body—select your track below.
          </p>
        </div>

        {/* 3-Column Pathway Showcase (Zero Duplicate Cards) */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CLIENT_PATHWAYS.map((pathway) => (
            <article
              key={pathway.id}
              className="group rounded-3xl bg-white border border-[#E5DEC9] overflow-hidden shadow-xs hover:shadow-xl hover:border-[#B45309]/50 transition-all flex flex-col"
            >
              {/* Visual Header */}
              <div className="relative h-56 bg-[#1C241E] overflow-hidden">
                <img
                  src={pathway.image}
                  alt={pathway.title}
                  className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C241E]/85 via-[#1C241E]/20 to-transparent" />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="rounded-full bg-[#B45309] text-white px-3 py-1 text-[11px] font-extrabold tracking-wider">
                    {pathway.badge}
                  </span>
                  <span className="rounded-full bg-[#1C241E]/85 backdrop-blur-xs text-[#F6F3EC] border border-white/15 px-3 py-1 text-[11px] font-semibold">
                    {pathway.mode}
                  </span>
                </div>
                <div className="absolute bottom-3.5 left-4 right-4">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FBBF24]">
                    {pathway.accent}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col">
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#1C241E] leading-snug">
                  {pathway.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm font-semibold text-[#B45309] leading-snug">
                  {pathway.subtitle}
                </p>

                <ul className="mt-5 space-y-3 flex-1">
                  {pathway.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#434D45]">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-[#F6F3EC] border border-[#E5DEC9] text-[#B45309] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() =>
                    onBookAssessment({
                      profile: pathway.whatsappProfile,
                      programName: pathway.title,
                      goal: pathway.whatsappGoalHint,
                    })
                  }
                  className="mt-7 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1C241E] hover:bg-[#B45309] text-white px-5 py-3.5 text-sm font-bold transition-colors cursor-pointer"
                >
                  <span>Book This Program</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Compact "Your First 60 Minutes at Dhwajam" 3-Step Visual Strip */}
        <div className="mt-12 rounded-3xl bg-[#1C241E] text-[#F6F3EC] p-6 sm:p-8 lg:p-9 shadow-lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/15">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#B45309]/25 border border-[#D97706]/40 text-[#FBBF24] flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#D97706]">
                  WHAT HAPPENS WHEN YOU WALK IN
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                  Your First 60 Minutes at Dhwajam
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onBookAssessment({
                  goal: "I would like to schedule my First 60-Minute Movement & Biomechanical Assessment at Dhwajam.",
                })
              }
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#D97706] hover:bg-[#B45309] text-white px-5 py-2.5 text-xs sm:text-sm font-bold transition-colors shrink-0 cursor-pointer"
            >
              <span>Schedule 60-Min Screen</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {FIRST_60_MINUTES.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-white/5 border border-white/10 p-5 flex items-start gap-4"
              >
                <span className="font-display text-2xl font-extrabold text-[#D97706] leading-none shrink-0">
                  {item.step}
                </span>
                <div>
                  <h4 className="font-display text-base font-bold text-white leading-snug">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#E5DEC9]/80 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
