import { ArrowUpRight, Award, CheckCircle2, Users } from "lucide-react";
import { BRAND } from "../data/dhwajamData";

const COACH_CREDENTIALS = [
  {
    title: "SAI & NIS Patiala",
    subtitle: "Certified Strength & Conditioning Coach",
  },
  {
    title: "Since 2010",
    subtitle: "Coaching National & International Athletes",
  },
  {
    title: "Founded 2024",
    subtitle: "Open-Air S&C Centre at Botanical Garden",
  },
];

const COACHING_STANDARDS = [
  "SAI & NIS Patiala strength & conditioning methodology",
  "Movement quality & joint safety before heavy loading",
  "Integrated sports yoga, breathwork & recovery guidance",
  "Individualized plans with scheduled 1-on-1 progress reviews",
];

export default function FounderAndTrainers() {
  return (
    <section
      id="founder"
      className="bg-[#F7F4EF] border-b border-[#D8D1C7] py-16 sm:py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#1A1918]">
            Meet the founder &amp; coaching team
          </h2>
          <p className="mt-2.5 text-base text-[#595550] leading-relaxed">
            Led by certified sports science expertise and individualized coaching care.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Founder & Head Coach Spotlight */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-[#D8D1C7] overflow-hidden grid grid-cols-1 sm:grid-cols-12">
            <div className="sm:col-span-5 bg-[#F1ECE4] min-h-[260px]">
              <img
                src="/images/founder-portrait.jpg"
                alt="Founder and Head Coach Lomada Raju"
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F6E9EB] border border-[#D8D1C7] text-[#701B25] px-3 py-1 text-xs font-semibold">
                  <Award className="w-3.5 h-3.5 text-[#8E2430]" />
                  <span>Founder &amp; Head Coach</span>
                </span>

                <h3 className="font-heading text-2xl font-bold text-[#1A1918]">
                  Lomada Raju
                </h3>

                <p className="text-sm text-[#595550] leading-relaxed">
                  SAI &amp; NIS Patiala certified Strength &amp; Conditioning Coach with
                  qualifications in physical education and sports yoga. Founded Dhwajam in 2024
                  inside Hyderabad&rsquo;s Botanical Garden to bring structured, injury-safe S&amp;C
                  training to both competitive athletes and everyday individuals.
                </p>

                {/* 3-Column Visual Credential Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#D8D1C7] rounded-xl bg-[#F7F4EF] border border-[#D8D1C7]">
                  {COACH_CREDENTIALS.map((cred) => (
                    <div key={cred.title} className="p-3 sm:p-3.5 space-y-0.5">
                      <span className="block font-heading text-xs sm:text-sm font-bold text-[#1A1918]">
                        {cred.title}
                      </span>
                      <span className="block text-[11px] text-[#595550] leading-snug">
                        {cred.subtitle}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href={BRAND.founderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center sm:justify-start gap-2 rounded-full bg-[#8E2430] hover:bg-[#701B25] text-[#F7F4EF] px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors w-full sm:w-fit"
              >
                <span>View Full Coaching Career at lomadaraju.com</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>

          {/* Coaching Team & Trainers Card */}
          <div className="lg:col-span-5 rounded-2xl bg-[#23201E] text-[#F7F4EF] border border-[#23201E] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-xl bg-[#8E2430]/20 border border-[#8E2430]/40 text-[#8E2430] flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>

              <div>
                <h3 className="font-heading text-xl font-bold text-[#F7F4EF]">
                  Coaching Team &amp; Standards
                </h3>
                <p className="mt-2 text-sm text-[#F7F4EF]/80 leading-relaxed">
                  Every trainer who coaches at Dhwajam follows Coach Lomada Raju&rsquo;s 5-step
                  system—ensuring personal attention, clean movement technique, and calm,
                  encouraging sessions.
                </p>
              </div>

              <ul className="space-y-2.5 pt-1">
                {COACHING_STANDARDS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F7F4EF]/90"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#8E2430] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-white/[0.06] border border-white/12 px-4 py-3 text-xs text-[#F7F4EF]/85">
              All 1-on-1 assessments and program plans are personally reviewed by Head Coach Lomada
              Raju.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
