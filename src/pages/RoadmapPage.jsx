import { useEffect, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import PageTransition from "../components/common/PageTransition";
import { ROADMAP_STEPS } from "../data/dhwajamData";

export default function RoadmapPage({ onOpenEnquiry }) {
  const [selectedStep, setSelectedStep] = useState(0);

  useEffect(() => {
    document.title = "Our Roadmap — 9-Step Dhwajam Methodology";
  }, []);

  return (
    <PageTransition>
      <section className="bg-[#EEF3EF] border-b border-[#252A27]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
          <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
            DHWAJAM PERFORMANCE DEVELOPMENT STEPS
          </span>
          <h1 className="mt-2 font-heading text-4xl sm:text-5xl font-extrabold text-[#173A2E] leading-tight max-w-3xl">
            A scientific nine-step system for athletic and physical excellence.
          </h1>
          <p className="mt-4 text-base text-[#252A27]/80 max-w-2xl leading-relaxed">
            Every athlete and individual progresses through the same structured nine stages—from
            baseline assessment to peak execution and ongoing review.
          </p>
        </div>
      </section>

      {/* Interactive 9-Step Full Walkthrough */}
      <section className="bg-[#FAF8F5] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          {/* Quick Jump Strip */}
          <div className="flex flex-wrap gap-2 mb-10">
            {ROADMAP_STEPS.map((item, idx) => (
              <button
                key={item.step}
                type="button"
                onClick={() => setSelectedStep(idx)}
                className={`px-3.5 py-2 text-xs font-bold border transition-colors cursor-pointer ${
                  selectedStep === idx
                    ? "bg-[#1F4E3D] text-white border-[#1F4E3D]"
                    : "bg-white text-[#252A27] border-[#252A27]/15 hover:border-[#1F4E3D]"
                }`}
              >
                {item.step}. {item.name}
              </button>
            ))}
          </div>

          {/* Complete Readable Timeline (Accessible Without Animations) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ROADMAP_STEPS.map((item, idx) => {
              const isHighlighted = idx === selectedStep;
              return (
                <article
                  key={item.step}
                  onClick={() => setSelectedStep(idx)}
                  className={`p-7 border transition-colors cursor-pointer ${
                    isHighlighted
                      ? "bg-[#173A2E] text-white border-[#173A2E]"
                      : "bg-white text-[#252A27] border-[#252A27]/12 hover:border-[#1F4E3D]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-heading text-2xl font-extrabold ${
                        isHighlighted ? "text-[#C88A4A]" : "text-[#1F4E3D]"
                      }`}
                    >
                      {item.step}
                    </span>
                    <span
                      className={`text-[11px] font-bold uppercase tracking-widest ${
                        isHighlighted ? "text-[#EEF3EF]/70" : "text-[#747B76]"
                      }`}
                    >
                      Step {item.step} / 09
                    </span>
                  </div>

                  <h2
                    className={`mt-4 font-heading text-2xl font-bold ${
                      isHighlighted ? "text-white" : "text-[#173A2E]"
                    }`}
                  >
                    {item.name}
                  </h2>
                  <p
                    className={`mt-1 text-sm font-semibold ${
                      isHighlighted ? "text-[#C88A4A]" : "text-[#1F4E3D]"
                    }`}
                  >
                    {item.heading}
                  </p>

                  <ul className="mt-5 space-y-2.5 pt-4 border-t border-current/15">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm leading-relaxed">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isHighlighted ? "text-[#C88A4A]" : "text-[#1F4E3D]"
                          }`}
                        />
                        <span className={isHighlighted ? "text-[#EEF3EF]/90" : "text-[#747B76]"}>
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => onOpenEnquiry("General Enquiry")}
              className="inline-flex items-center gap-2 bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-7 py-4 text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Begin With Step 01 — Book an Assessment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
