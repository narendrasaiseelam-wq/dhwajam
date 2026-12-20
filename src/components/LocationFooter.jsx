import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { BRAND } from "../data/dhwajamData";

export default function LocationFooter() {
  return (
    <footer className="bg-[#23201E] text-[#F7F4EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-14 pb-24 md:pb-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        {/* Identity & Address */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#F7F4EF] p-1 flex items-center justify-center">
              <img src={BRAND.logo} alt="Dhwajam" className="w-full h-full object-contain" />
            </div>
            <div>
              <span className="block font-heading text-base font-bold tracking-[0.12em] text-[#F7F4EF]">
                {BRAND.name}
              </span>
              <span className="block text-[11px] text-[#F7F4EF]/65">{BRAND.subtitle}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#F7F4EF]/80">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#8E2430]" />
              <span>{BRAND.address}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="w-4 h-4 text-[#8E2430]" />
              <span>
                Mobile: {BRAND.mobileDisplay} | Landline: {BRAND.landlineDisplay}
              </span>
            </span>
          </div>
        </div>

        {/* Founder Link */}
        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold">
          <a
            href={BRAND.founderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] hover:bg-[#8E2430] text-[#F7F4EF] border border-white/15 px-4 py-2 transition-colors"
          >
            <span>Coach Lomada Raju (lomadaraju.com)</span>
            <ArrowUpRight className="w-4 h-4 text-[#F6E9EB]" />
          </a>
        </div>
      </div>
    </footer>
  );
}
