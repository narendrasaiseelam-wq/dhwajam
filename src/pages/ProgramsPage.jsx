import { useEffect, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import PageTransition from "../components/common/PageTransition";
import { PROGRAMS } from "../data/dhwajamData";

const FILTER_CATEGORIES = [
  "All Programs",
  "Sport & Competition",
  "Health Development Coaching",
  "Remote & Hybrid",
];

export default function ProgramsPage({ onOpenEnquiry }) {
  const [category, setCategory] = useState("All Programs");

  useEffect(() => {
    document.title = "Programs — Dhwajam Strength & Conditioning Centre";
  }, []);

  const visiblePrograms =
    category === "All Programs"
      ? PROGRAMS
      : PROGRAMS.filter((p) => p.category === category);

  return (
    <PageTransition>
      {/* Header */}
      <section className="bg-[#FAF8F5] border-b border-[#252A27]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
          <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
            PROGRAMS
          </span>
          <h1 className="mt-2 font-heading text-4xl sm:text-5xl font-extrabold text-[#173A2E] leading-tight max-w-3xl">
            Structured coaching tailored to your sport, age, and profession.
          </h1>

          {/* Category Filter */}
          <div className="mt-8 flex flex-wrap gap-2">
            {FILTER_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#1F4E3D] text-white border-[#1F4E3D]"
                      : "bg-white text-[#252A27] border-[#252A27]/15 hover:border-[#1F4E3D]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Alternating Detailed Program Presentations */}
      <section className="bg-[#FAF8F5] pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-10 space-y-10">
          {visiblePrograms.map((program, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <article
                key={program.id}
                className="bg-white border border-[#252A27]/12 grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
              >
                <div
                  className={`lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-[#173A2E] overflow-hidden ${
                    reverse ? "lg:order-2" : ""
                  }`}
                >
                  <img
                    src={program.image}
                    alt={program.imageAlt}
                    loading="lazy"
                    className={`w-full h-full object-cover ${program.objectPosition}`}
                  />
                </div>

                <div
                  className={`lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between ${
                    reverse ? "lg:order-1" : ""
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C88A4A]">
                        {program.category}
                      </span>
                      <span className="text-xs text-[#747B76]">• {program.tag}</span>
                    </div>

                    <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#173A2E]">
                      {program.title}
                    </h2>

                    <p className="text-sm sm:text-base text-[#252A27]/80 leading-relaxed">
                      {program.fullDescription}
                    </p>

                    <div className="pt-2">
                      <span className="block text-xs font-bold uppercase tracking-wider text-[#1F4E3D]">
                        Intended Audience
                      </span>
                      <p className="mt-1 text-sm text-[#747B76]">{program.audience}</p>
                    </div>

                    <div className="pt-2">
                      <span className="block text-xs font-bold uppercase tracking-wider text-[#1F4E3D] mb-2">
                        Main Development Objectives
                      </span>
                      <ul className="space-y-2">
                        {program.objectives.map((obj) => (
                          <li
                            key={obj}
                            className="flex items-start gap-2.5 text-sm text-[#252A27]/85"
                          >
                            <Check className="w-4 h-4 text-[#1F4E3D] shrink-0 mt-0.5" />
                            <span>{obj}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t border-[#252A27]/10">
                    <button
                      type="button"
                      onClick={() => onOpenEnquiry(program.title)}
                      className="inline-flex items-center gap-2 bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-6 py-3 text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <span>Enquire about {program.title}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </PageTransition>
  );
}
