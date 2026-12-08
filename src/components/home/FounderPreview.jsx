import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { DHWAJAM_BRAND, FOUNDER_DATA } from "../../data/dhwajamData";

export default function FounderPreview() {
  return (
    <section className="bg-[#173A2E] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Portrait */}
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] w-full bg-[#1F4E3D] overflow-hidden border border-white/15">
              <img
                src={FOUNDER_DATA.portrait}
                alt="Coach Lomada Raju, Founder of Dhwajam Strength & Conditioning Centre"
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Editorial Bio */}
          <div className="lg:col-span-7 space-y-6">
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
              THE FOUNDER
            </span>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              {FOUNDER_DATA.name}
            </h2>
            <p className="text-sm sm:text-base font-semibold text-[#C88A4A]">
              {FOUNDER_DATA.title}
            </p>

            <p className="text-base text-[#EEF3EF]/85 leading-relaxed max-w-2xl">
              {FOUNDER_DATA.intro}
            </p>

            {/* Verified Qualifications Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/15 text-sm text-[#EEF3EF]/90">
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#C88A4A]">
                  Certifications
                </span>
                <p className="mt-1">
                  SAI Certified S&amp;C Coach • NIS S&amp;C Patiala (2022)
                </p>
              </div>
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#C88A4A]">
                  Education
                </span>
                <p className="mt-1">
                  M.Sc. Yoga • M.P.Ed • B.P.Ed • Ph.D. Scholar (in progress)
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-4">
              <Link
                to="/founder"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#EEF3EF] text-[#173A2E] px-6 py-3.5 text-sm font-bold transition-colors"
              >
                <span>Read Full Founder Profile</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={DHWAJAM_BRAND.founderPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-white/25 hover:border-[#C88A4A] text-white px-6 py-3.5 text-sm font-semibold transition-colors"
              >
                <span>Visit lomadaraju.com</span>
                <ArrowUpRight className="w-4 h-4 text-[#C88A4A]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
