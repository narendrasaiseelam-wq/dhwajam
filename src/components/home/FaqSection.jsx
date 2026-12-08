import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "../../data/dhwajamData";

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="bg-[#EEF3EF] border-b border-[#252A27]/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        <div className="text-center max-w-2xl mx-auto">
          <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
            BEFORE YOU MESSAGE US
          </span>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold text-[#173A2E]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.question} className="bg-white border border-[#252A27]/12">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-heading text-base sm:text-lg font-bold text-[#173A2E]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#1F4E3D] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-[#747B76] leading-relaxed border-t border-[#252A27]/8">
                    {item.answer}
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
