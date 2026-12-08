import { useEffect } from "react";
import { ArrowUpRight, Award, BookOpen, Check } from "lucide-react";
import PageTransition from "../components/common/PageTransition";
import { DHWAJAM_BRAND, FOUNDER_DATA } from "../data/dhwajamData";

export default function FounderPage() {
  useEffect(() => {
    document.title = "Founder — Coach Lomada Raju | Dhwajam";
  }, []);

  return (
    <PageTransition>
      {/* 1. Introduction */}
      <section className="bg-[#173A2E] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] w-full bg-[#1F4E3D] overflow-hidden border border-white/15">
              <img
                src={FOUNDER_DATA.portrait}
                alt="Coach Lomada Raju"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
              THE FOUNDER
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              {FOUNDER_DATA.name}
            </h1>
            <p className="text-base font-semibold text-[#C88A4A]">{FOUNDER_DATA.title}</p>
            <p className="text-base sm:text-lg text-[#EEF3EF]/85 leading-relaxed max-w-2xl">
              {FOUNDER_DATA.intro}
            </p>
            <div className="pt-3">
              <a
                href={DHWAJAM_BRAND.founderPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#C88A4A] hover:bg-[#b5793b] text-[#173A2E] px-6 py-3.5 text-sm font-bold transition-colors"
              >
                <span>View Full Portfolio at lomadaraju.com</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2 & 3. Coaching Journey & Professional Experience */}
      <section className="bg-[#FAF8F5] border-b border-[#252A27]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
          <div className="max-w-2xl mb-12">
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
              COACHING JOURNEY &amp; PROFESSIONAL EXPERIENCE
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold text-[#173A2E]">
              From the track to national and international squads.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FOUNDER_DATA.careerTimeline.map((item) => (
              <div key={`${item.period}-${item.role}`} className="bg-white border border-[#252A27]/12 p-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#C88A4A]">
                  {item.period}
                </span>
                <h3 className="mt-2 font-heading text-xl font-bold text-[#173A2E]">{item.role}</h3>
                <p className="mt-2.5 text-sm text-[#747B76] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Athletic Background */}
      <section className="bg-[#EEF3EF] border-b border-[#252A27]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] w-full bg-[#173A2E] overflow-hidden border border-[#252A27]/12">
              <img
                src={FOUNDER_DATA.trackPortrait}
                alt="Lomada Raju competing on the athletics track"
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-5">
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
              ATHLETIC BACKGROUND (1999–2013)
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#173A2E]">
              Thirteen years on the track.
            </h2>
            <ul className="space-y-3 pt-2">
              {FOUNDER_DATA.athleticHighlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-[#252A27]/85">
                  <Check className="w-5 h-5 text-[#1F4E3D] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5 & 6. Recognition, Certifications & Education */}
      <section className="bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Recognition & Certifications */}
          <div className="lg:col-span-6 space-y-8">
            <div className="bg-white border border-[#252A27]/12 p-7">
              <div className="flex items-center gap-2 text-[#C88A4A] mb-4">
                <Award className="w-5 h-5" />
                <h2 className="font-heading text-xl font-bold text-[#173A2E]">Recognition</h2>
              </div>
              <ul className="space-y-3">
                {FOUNDER_DATA.recognition.map((rec) => (
                  <li key={rec.title} className="text-sm text-[#252A27]/85">
                    <strong className="text-[#1F4E3D] mr-2">{rec.year}</strong>
                    <span>{rec.title}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#252A27]/12 p-7">
              <h2 className="font-heading text-xl font-bold text-[#173A2E] mb-4">
                Coaching Certifications
              </h2>
              <ul className="space-y-2.5">
                {FOUNDER_DATA.certifications.map((cert) => (
                  <li key={cert} className="flex items-start gap-2.5 text-sm text-[#252A27]/85">
                    <Check className="w-4 h-4 text-[#1F4E3D] shrink-0 mt-0.5" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Education */}
          <div className="lg:col-span-6 bg-white border border-[#252A27]/12 p-7">
            <div className="flex items-center gap-2 text-[#1F4E3D] mb-5">
              <BookOpen className="w-5 h-5" />
              <h2 className="font-heading text-xl font-bold text-[#173A2E]">
                Education in Physical Education &amp; Yoga
              </h2>
            </div>
            <div className="divide-y divide-[#252A27]/10">
              {FOUNDER_DATA.education.map((edu) => (
                <div key={edu.degree} className="py-3.5">
                  <p className="font-heading text-base font-bold text-[#173A2E]">{edu.degree}</p>
                  <p className="text-sm text-[#747B76] mt-0.5">{edu.institution}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
