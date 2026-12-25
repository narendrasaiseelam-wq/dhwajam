import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { BRAND } from "../data/dhwajamData";
import { SEGMENT_PAGES } from "../data/segmentPages";

export default function LocationFooter() {
  return (
    <footer className="bg-[#23201E] text-[#F7F4EF] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-14 pb-24 md:pb-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        {/* Persistent Sitewide NAP Block */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#F7F4EF] p-1 flex items-center justify-center shrink-0">
              <img src={BRAND.logo} alt="Dhwajam" className="w-full h-full object-contain" />
            </div>
            <div>
              <span className="block font-heading text-base font-bold tracking-[0.12em] text-[#F7F4EF]">
                {BRAND.name}
              </span>
              <span className="block text-[11px] text-[#F7F4EF]/65">{BRAND.subtitle}</span>
            </div>
          </div>

          <address className="not-italic flex flex-col gap-2 text-xs sm:text-sm text-[#F7F4EF]/85">
            <span className="inline-flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#8E2430] shrink-0 mt-0.5" />
              <span>
                Inside Kotla Vijayabhaskara Reddy Botanical Garden, Kondapur, Gachibowli, Hyderabad,
                Telangana 500084
              </span>
            </span>

            <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
              <Phone className="w-4 h-4 text-[#8E2430] shrink-0" />
              <a
                href="tel:+919666692021"
                className="hover:text-[#F6E9EB] underline-offset-4 hover:underline transition-colors"
              >
                +91 96666 92021
              </a>
              <span className="text-[#F7F4EF]/40">|</span>
              <a
                href="tel:+914029392021"
                className="hover:text-[#F6E9EB] underline-offset-4 hover:underline transition-colors"
              >
                040-29392021
              </a>
            </span>
          </address>
        </div>

        {/* Verified Google Maps Pin & Founder Links */}
        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-semibold">
          <a
            href={BRAND.mapsDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#8E2430] hover:bg-[#701B25] text-white px-4 py-2 transition-colors"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Open Google Maps Pin</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <a
            href={BRAND.founderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] text-[#F7F4EF] border border-white/15 px-4 py-2 transition-colors"
          >
            <span>Coach Lomada Raju (lomadaraju.com)</span>
            <ArrowUpRight className="w-4 h-4 text-[#F6E9EB]" />
          </a>
        </div>
      </div>

      {/* Subtle Dedicated Program Links (SEO Internal Linking) */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px] text-[#F7F4EF]/65">
          <span className="font-semibold uppercase tracking-[0.1em] text-[#F7F4EF]/45">
            Programs:
          </span>
          {SEGMENT_PAGES.map((seg) => (
            <Link
              key={seg.path}
              to={seg.path}
              className="hover:text-[#F6E9EB] transition-colors whitespace-nowrap"
            >
              {seg.shortLabel}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
