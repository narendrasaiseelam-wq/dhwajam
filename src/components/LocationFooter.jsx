import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { BRAND } from "../data/dhwajamData";
import { SEGMENT_PAGES } from "../data/segmentPages";

const EXPLORE_LINKS = [
  { label: "About & Philosophy", href: "/#about" },
  { label: "5-Step System", href: "/#system" },
  { label: "Coaching Team", href: "/#founder" },
  { label: "FAQ", href: "/#location" },
];

export default function LocationFooter() {
  return (
    <footer className="bg-[#23201E] text-[#F7F4EF] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-14 pb-24 md:pb-12 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
        {/* Column 1: Brand & Location (NAP) */}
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

          <address className="not-italic flex flex-col gap-2.5 text-xs sm:text-sm text-[#F7F4EF]/85">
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

        {/* Column 2: Dedicated Program Pages */}
        <div className="space-y-3.5">
          <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#F7F4EF]/55">
            Programs
          </h3>
          <ul className="space-y-2.5 text-sm">
            {SEGMENT_PAGES.map((seg) => (
              <li key={seg.path}>
                <Link
                  to={seg.path}
                  className="inline-flex items-center gap-1.5 text-[#F7F4EF]/85 hover:text-[#F6E9EB] transition-colors"
                >
                  <span>{seg.shortLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#8E2430]" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Explore & Contact */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#F7F4EF]/55">
            Explore &amp; Contact
          </h3>
          <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-[#F7F4EF]/80">
            {EXPLORE_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-[#F6E9EB] transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row md:flex-col items-start gap-2.5 pt-1 text-xs sm:text-sm font-semibold">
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
      </div>
    </footer>
  );
}
