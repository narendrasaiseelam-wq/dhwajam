import { ArrowUpRight, Award } from "lucide-react";
import { BRAND } from "../data/dhwajamData";

const STAT_CHIPS = ["SAI & NIS Patiala", "Since 2010", "Botanical Garden"];

export default function FounderAndTrainers() {
  return (
    <section
      id="founder"
      className="bg-[#141312] text-[#F7F4EF] border-b border-white/10 py-14 sm:py-20 scroll-mt-[72px]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        <div className="rounded-2xl bg-[#1A1918] border border-white/10 overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-5 lg:col-span-4 bg-[#141312] min-h-[280px] sm:min-h-[340px]">
            <img
              src="/images/founder-portrait.jpg"
              alt="Coach Lomada Raju, Founder and Head Coach at Dhwajam"
              loading="lazy"
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="md:col-span-7 lg:col-span-8 p-6 sm:p-9 lg:p-12 flex flex-col justify-center gap-5">
            <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-[#8E2430]/25 border border-[#8E2430]/60 text-[#F6E9EB] px-3 py-1 text-[11px] font-semibold">
              <Award className="w-3.5 h-3.5 text-[#F6E9EB]" />
              <span>Founder &amp; Head Coach</span>
            </span>

            <div className="space-y-2.5">
              <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-[-0.01em] text-[#F7F4EF] leading-none">
                Lomada Raju
              </h2>
              <p className="text-sm sm:text-base text-[#F7F4EF]/80 leading-relaxed max-w-xl">
                International Strength &amp; Conditioning Coach combining sports science and sports
                yoga to help athletes perform longer and everyday people move pain-free.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {STAT_CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="rounded-lg bg-white/[0.08] border border-white/15 px-3.5 py-2 text-xs font-semibold text-[#F7F4EF]"
                >
                  {chip}
                </span>
              ))}
            </div>

            <div className="pt-1">
              <a
                href={BRAND.founderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#8E2430] hover:bg-[#701B25] active:scale-[0.98] text-white px-5 py-2.5 text-sm font-semibold transition-all"
              >
                <span>View Career at lomadaraju.com</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
