import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin, Phone, Clock } from "lucide-react";
import { DHWAJAM_BRAND, NAV_ROUTES, PROGRAMS } from "../../data/dhwajamData";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-[#173A2E] text-[#FAF8F5] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Identity */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white p-1 flex items-center justify-center">
                <img
                  src={DHWAJAM_BRAND.logo}
                  alt="Dhwajam"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="block font-heading text-lg font-extrabold tracking-[0.14em] text-white">
                  {DHWAJAM_BRAND.name}
                </span>
                <span className="block text-xs text-[#EEF3EF]/70">
                  {DHWAJAM_BRAND.subtitle}
                </span>
              </div>
            </div>

            <p className="text-sm text-[#EEF3EF]/80 leading-relaxed max-w-sm">
              Strength and conditioning centre founded and coached by International S&amp;C Coach
              Lomada Raju. Personalised physical development in person and online.
            </p>

            <a
              href={DHWAJAM_BRAND.founderPortfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C88A4A] hover:text-white transition-colors"
            >
              <span>Founder Portfolio — lomadaraju.com</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#C88A4A] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EEF3EF]/80">
              {NAV_ROUTES.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#C88A4A] mb-4">
              Programs
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EEF3EF]/80">
              {PROGRAMS.slice(0, 6).map((prog) => (
                <li key={prog.id}>
                  <Link
                    to="/programs"
                    className="hover:text-white transition-colors"
                  >
                    {prog.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#C88A4A]">
              Visit &amp; Contact
            </h3>
            <div className="space-y-3 text-sm text-[#EEF3EF]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C88A4A] shrink-0 mt-0.5" />
                <span>{DHWAJAM_BRAND.address}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#C88A4A] shrink-0 mt-0.5" />
                <div>
                  <a
                    href={`tel:${DHWAJAM_BRAND.mobileDisplay}`}
                    className="block hover:text-white transition-colors"
                  >
                    Mobile / WhatsApp: {DHWAJAM_BRAND.mobileDisplay}
                  </a>
                  <a
                    href={`tel:${DHWAJAM_BRAND.landlineDisplay}`}
                    className="block hover:text-white transition-colors mt-0.5"
                  >
                    Landline: {DHWAJAM_BRAND.landlineDisplay}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#C88A4A] shrink-0 mt-0.5" />
                <span>Timings: {DHWAJAM_BRAND.timings}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EEF3EF]/65">
          <p>© {CURRENT_YEAR} Dhwajam Strength &amp; Conditioning Centre. Hyderabad, India.</p>
          <p>Coached by Lomada Raju • All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
