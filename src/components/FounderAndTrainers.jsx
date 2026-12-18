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
    subtitle: "Open-Air 1-on-1 Centre at Botanical Garden",
  },
];

const COACHING_STANDARDS = [
  "SAI & NIS Patiala strength & conditioning methodology",
  "Movement quality & joint safety before heavy loading",
  "Integrated sports yoga, breathwork & recovery guidance",
  "Dedicated 1-on-1 attention with regular progress check-ins",
];

export default function FounderAndTrainers() {
  return (
    <section
      id="founder"
      className="bg-[#FAF8F5] border-b border-[#1F4E3D]/10 py-16 sm:py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#173A2E]">
            Meet the founder &amp; coaching team
          </h2>
          <p className="mt-2.5 text-base text-[#252A27]/75 leading-relaxed">
            Led by certified sports science expertise and personal 1-on-1 care.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Founder & Head Coach Spotlight */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-[#1F4E3D]/12 shadow-xs overflow-hidden grid grid-cols-1 sm:grid-cols-12">
            <div className="sm:col-span-5 bg-[#EEF3EF] min-h-[260px]">
              <img
                src="/images/founder-portrait.jpg"
                alt="Founder and Head Coach Lomada Raju"
                loading="lazy"
                className="w-full h-full object-cover object-[50%_18%]"
              />
            </div>

            <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF3EF] text-[#1F4E3D] px-3 py-1 text-xs font-semibold">
                  <Award className="w-3.5 h-3.5 text-[#C88A4A]" />
                  <span>Founder &amp; Head Coach</span>
                </span>

                <h3 className="font-heading text-2xl font-bold text-[#173A2E]">
                  Lomada Raju
                </h3>

                <p className="text-sm text-[#252A27]/80 leading-relaxed">
                  SAI &amp; NIS Patiala certified Strength &amp; Conditioning Coach with
                  qualifications in physical education and sports yoga. Founded Dhwajam in 2024
                  inside Hyderabad&rsquo;s Botanical Garden to bring structured, injury-safe 1-on-1
                  training to both competitive athletes and everyday individuals.
                </p>

                {/* 3-Column Visual Credential Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#1F4E3D]/12 rounded-xl bg-[#FAF8F5] border border-[#1F4E3D]/12">
                  {COACH_CREDENTIALS.map((cred) => (
                    <div key={cred.title} className="p-3 sm:p-3.5 space-y-0.5">
                      <span className="block font-heading text-xs sm:text-sm font-bold text-[#173A2E]">
                        {cred.title}
                      </span>
                      <span className="block text-[11px] text-[#52635C] leading-snug">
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
                className="min-h-[44px] inline-flex items-center justify-center sm:justify-start gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors w-full sm:w-fit"
              >
                <span>View Full Coaching Career at lomadaraju.com</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>

          {/* Coaching Team & Trainers Card */}
          <div className="lg:col-span-5 rounded-2xl bg-[#173A2E] text-white border border-[#173A2E] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-xl bg-[#1F4E3D] text-[#C88A4A] flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>

              <div>
                <h3 className="font-heading text-xl font-bold text-white">
                  Coaching Team &amp; Standards
                </h3>
                <p className="mt-2 text-sm text-[#EEF3EF]/80 leading-relaxed">
                  Every trainer who coaches at Dhwajam follows Coach Lomada Raju&rsquo;s 5-step
                  system—ensuring personal attention, clean movement technique, and calm,
                  encouraging sessions.
                </p>
              </div>

              <ul className="space-y-2.5 pt-1">
                {COACHING_STANDARDS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#EEF3EF]/90"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#C88A4A] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-[#1F4E3D]/70 border border-white/10 px-4 py-3 text-xs text-[#EEF3EF]/85">
              All 1-on-1 assessments and program plans are personally reviewed by Head Coach Lomada
              Raju.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
