import { CheckCircle2, XCircle } from "lucide-react";
import { IDEOLOGY_COMPARISON, TRIPLE_THREAT_PILLARS } from "../data/dhwajamData";

export default function IdeologySection() {
  return (
    <section id="ideology" className="py-16 sm:py-24 bg-[#F6F3EC] border-b border-[#E5DEC9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <span className="inline-block text-xs font-bold tracking-[0.18em] uppercase text-[#B45309] mb-2">
            THE DHWAJAM IDEOLOGY
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1C241E] tracking-tight leading-tight">
            Why Ordinary Gyms Break Bodies — And What Coach Lomada Raju Built Instead.
          </h2>
          <p className="mt-3 text-base text-[#5A635C] leading-relaxed">
            True conditioning isn&apos;t loud music and random exhaustion. It is precise alignment,
            intelligent strength, and nervous-system mastery inside a calm natural sanctuary.
          </p>
        </div>

        {/* Side-by-Side Comparison */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Conventional Gym Training */}
          <div className="rounded-3xl bg-white border border-[#E5DEC9] p-6 sm:p-8 shadow-xs">
            <div className="flex items-center justify-between border-b border-[#E5DEC9] pb-4 mb-6">
              <div>
                <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#5A635C]">
                  THE OLD MODEL
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1C241E] mt-1">
                  Conventional Gym Training
                </h3>
              </div>
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-red-50 text-red-700 border border-red-200/70">
                <XCircle className="w-5 h-5" />
              </span>
            </div>

            <ul className="space-y-4">
              {IDEOLOGY_COMPARISON.conventional.map((item) => (
                <li key={item.title} className="flex items-start gap-3.5">
                  <XCircle className="w-5 h-5 text-red-600/80 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display text-sm sm:text-base font-bold text-[#1C241E]">
                      {item.title}
                    </h4>
                    <p className="text-sm text-[#5A635C] mt-0.5 leading-snug">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* The Dhwajam Way */}
          <div className="rounded-3xl bg-[#1C241E] text-[#F6F3EC] border border-[#1C241E] p-6 sm:p-8 shadow-xl relative overflow-hidden">
            <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#D97706]/15 blur-3xl" />

            <div className="relative flex items-center justify-between border-b border-white/15 pb-4 mb-6">
              <div>
                <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#D97706]">
                  SANCTUARY + SPORTS SCIENCE
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
                  The Dhwajam Way
                </h3>
              </div>
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#B45309]/25 text-[#FBBF24] border border-[#D97706]/40">
                <CheckCircle2 className="w-5 h-5" />
              </span>
            </div>

            <ul className="relative space-y-4">
              {IDEOLOGY_COMPARISON.dhwajam.map((item) => (
                <li key={item.title} className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display text-sm sm:text-base font-bold text-white">
                      {item.title}
                    </h4>
                    <p className="text-sm text-[#E5DEC9]/80 mt-0.5 leading-snug">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Triple-Threat Pillar Cards */}
        <div className="mt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-block text-xs font-bold tracking-[0.18em] uppercase text-[#B45309] mb-1.5">
                RARE TRIPLE CREDENTIAL
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1C241E]">
                Why Only Lomada Raju Can Deliver This
              </h3>
            </div>
            <p className="text-sm font-medium text-[#5A635C] max-w-md">
              National record-holder, Olympic &amp; Paralympic S&amp;C coach, and M.Sc. Sports
              Yoga scientist — unified under one roof.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TRIPLE_THREAT_PILLARS.map((pillar) => (
              <article
                key={pillar.number}
                className="group rounded-3xl bg-white border border-[#E5DEC9] overflow-hidden shadow-xs hover:shadow-lg hover:border-[#B45309]/40 transition-all flex flex-col"
              >
                <div className="relative h-60 bg-[#1C241E] overflow-hidden">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className={`w-full h-full object-cover ${pillar.objectPosition} group-hover:scale-103 transition-transform duration-500`}
                  />
                  <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-full bg-[#1C241E]/90 backdrop-blur-xs text-white px-3 py-1 text-xs font-bold border border-white/15">
                    <span className="text-[#D97706]">{pillar.number}</span>
                    <span>•</span>
                    <span>{pillar.era}</span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h4 className="font-display text-xl font-extrabold text-[#1C241E]">
                    {pillar.number}. {pillar.title}
                  </h4>
                  <p className="mt-1.5 text-xs font-bold uppercase tracking-wider text-[#B45309]">
                    {pillar.highlight}
                  </p>
                  <p className="mt-3 text-sm text-[#434D45] leading-relaxed flex-1">
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
