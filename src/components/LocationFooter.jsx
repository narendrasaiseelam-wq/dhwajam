import { ArrowUpRight, LayoutDashboard, MapPin, Phone } from "lucide-react";
import { BRAND } from "../data/dhwajamData";

export default function LocationFooter({ onOpenPortal }) {
  return (
    <footer className="bg-[#173A2E] text-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-14 pb-24 md:pb-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        {/* Identity & Address */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white p-1 flex items-center justify-center">
              <img src={BRAND.logo} alt="Dhwajam" className="w-full h-full object-contain" />
            </div>
            <div>
              <span className="block font-heading text-base font-extrabold tracking-[0.14em] text-white">
                {BRAND.name}
              </span>
              <span className="block text-[11px] text-[#EEF3EF]/70">{BRAND.subtitle}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#EEF3EF]/85">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#C88A4A]" />
              <span>{BRAND.address}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="w-4 h-4 text-[#C88A4A]" />
              <span>
                Mobile: {BRAND.mobileDisplay} | Landline: {BRAND.landlineDisplay}
              </span>
            </span>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold">
          <a
            href={BRAND.founderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#C88A4A] hover:text-white transition-colors"
          >
            <span>Coach Lomada Raju (lomadaraju.com)</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => onOpenPortal("member")}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1F4E3D] hover:bg-white hover:text-[#173A2E] text-white border border-white/15 px-4 py-2 transition-colors cursor-pointer"
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Member &amp; Coach Portal Preview</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
