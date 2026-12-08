import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { ROADMAP_STEPS } from "../../data/dhwajamData";

export default function MethodologySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = ROADMAP_STEPS[activeIdx];

  return (
    <section className="bg-[#EEF3EF] border-b border-[#252A27]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
              THE DHWAJAM ROADMAP
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#173A2E] leading-tight">
              Nine steps from assessment to peak performance.
            </h2>
          </div>
          <Link
            to="/roadmap"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#1F4E3D] hover:text-[#C88A4A] transition-colors shrink-0"
          >
            <span>Explore full roadmap page</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Desktop: Connected Horizontal Progression */}
        <div className="hidden md:block mt-12">
          <div className="relative">
            <div className="absolute top-5 left-4 right-4 h-[2px] bg-[#252A27]/15" />
            <div
              className="absolute top-5 left-4 h-[2px] bg-[#1F4E3D] transition-all duration-300"
              style={{ width: `${(activeIdx / (ROADMAP_STEPS.length - 1)) * 96}%` }}
            />
            <div className="relative grid grid-cols-9 gap-2">
              {ROADMAP_STEPS.map((item, idx) => {
                const isActive = idx === activeIdx;
                const isDone = idx < activeIdx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className="flex flex-col items-center text-center group cursor-pointer focus:outline-none"
                  >
                    <span
                      className={`w-10 h-10 flex items-center justify-center text-xs font-bold border transition-colors ${
                        isActive
                          ? "bg-[#1F4E3D] text-white border-[#1F4E3D]"
                          : isDone
                            ? "bg-[#173A2E] text-[#C88A4A] border-[#173A2E]"
                            : "bg-white text-[#252A27] border-[#252A27]/20 group-hover:border-[#1F4E3D]"
                      }`}
                    >
                      {item.step}
                    </span>
                    <span
                      className={`mt-2.5 text-xs font-bold transition-colors ${
                        isActive ? "text-[#173A2E]" : "text-[#747B76] group-hover:text-[#252A27]"
                      }`}
                    >
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Step Detail Panel */}
          <div className="mt-8 bg-white border border-[#252A27]/12 p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C88A4A]">
                Step {current.step} / 09
              </span>
              <h3 className="mt-2 font-heading text-3xl font-extrabold text-[#173A2E]">
                {current.name}
              </h3>
              <p className="mt-1 text-lg font-semibold text-[#1F4E3D]">{current.heading}</p>
            </div>
            <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-[#252A27]/10 pt-6 lg:pt-0 lg:pl-8">
              <ul className="space-y-3">
                {current.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-base text-[#252A27]/85">
                    <Check className="w-5 h-5 text-[#1F4E3D] shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Mobile: Clean Vertical Progression */}
        <div className="md:hidden mt-8 space-y-3">
          {ROADMAP_STEPS.map((item, idx) => {
            const isOpen = idx === activeIdx;
            return (
              <div
                key={item.step}
                className="bg-white border border-[#252A27]/12 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-expanded={isOpen}
                  className="w-full px-4 py-4 flex items-center justify-between text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-8 h-8 flex items-center justify-center text-xs font-bold ${
                        isOpen ? "bg-[#1F4E3D] text-white" : "bg-[#EEF3EF] text-[#173A2E]"
                      }`}
                    >
                      {item.step}
                    </span>
                    <div>
                      <span className="block font-heading text-base font-bold text-[#173A2E]">
                        {item.name}
                      </span>
                      <span className="block text-xs text-[#747B76]">{item.heading}</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#1F4E3D]">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 pt-2 border-t border-[#252A27]/8 space-y-2">
                    {item.bullets.map((b) => (
                      <p key={b} className="text-sm text-[#252A27]/80 flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#1F4E3D] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </p>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
