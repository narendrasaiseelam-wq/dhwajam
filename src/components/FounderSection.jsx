import { ArrowUpRight, ExternalLink, Mail, MapPin, MessageCircle } from "lucide-react";
import { BRAND } from "../data/dhwajamData";

export default function FounderSection({ onBookAssessment }) {
  return (
    <section id="founder" className="bg-[#F6F3EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="rounded-3xl bg-white border border-[#E5DEC9] shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Uncropped object-top Founder Portrait */}
            <div className="lg:col-span-5 bg-[#1C241E] relative min-h-[360px] sm:min-h-[440px]">
              <img
                src="/images/founder-portrait.jpg"
                alt="Coach Lomada Raju — Founder of Dhwajam Strength, Conditioning & Sports Yoga Sanctuary"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#1C241E]/90 backdrop-blur-sm border border-white/15 px-4 py-3 text-white">
                <p className="font-display text-base font-extrabold">Coach {BRAND.founder}</p>
                <p className="text-xs text-[#E5DEC9]/85 mt-0.5">{BRAND.founderTitle}</p>
              </div>
            </div>

            {/* Right: Founder Bio, Sanctuary Location & Portfolio Bridge */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
              <span className="inline-block text-xs font-bold tracking-[0.18em] uppercase text-[#B45309]">
                FOUNDER &amp; HEAD COACH
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#1C241E] leading-tight">
                Built on 25 Years of Track Discipline, Olympic Conditioning &amp; Sports Yoga.
              </h2>

              <p className="mt-4 text-sm sm:text-base text-[#434D45] leading-relaxed">
                After winning 98 national athletics medals and spending over a decade conditioning
                India&apos;s finest Olympic and Paralympic badminton champions, Coach Lomada Raju
                created <strong className="text-[#1C241E]">Dhwajam</strong> to bring that exact
                injury-free sports science to athletes, leaders, kids, and families—both in
                Hyderabad and online worldwide.
              </p>

              {/* Location & Direct Details */}
              <div className="mt-6 space-y-3 rounded-2xl bg-[#F6F3EC] border border-[#E5DEC9] p-5">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#5A635C]">
                      SANCTUARY LOCATION
                    </span>
                    <p className="text-sm font-bold text-[#1C241E] mt-0.5">{BRAND.addressFull}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#E5DEC9]">
                  <a
                    href={`https://wa.me/${BRAND.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1C241E] hover:text-[#B45309] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#B45309]" />
                    <span>WhatsApp: {BRAND.whatsappDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1C241E] hover:text-[#B45309] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#B45309]" />
                    <span>{BRAND.email}</span>
                  </a>
                </div>
              </div>

              {/* Dual CTA Buttons */}
              <div className="mt-7 flex flex-col sm:flex-row gap-3.5">
                <button
                  type="button"
                  onClick={() => onBookAssessment()}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1C241E] hover:bg-[#B45309] text-white px-6 py-3.5 text-sm font-bold transition-colors cursor-pointer"
                >
                  <span>Book Assessment on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <a
                  href={BRAND.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F6F3EC] hover:bg-[#EDE8DC] text-[#1C241E] border border-[#E5DEC9] px-6 py-3.5 text-sm font-bold transition-colors"
                >
                  <span>View Full Athlete &amp; Medal Portfolio (1999–2024)</span>
                  <ExternalLink className="w-4 h-4 text-[#B45309]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#1C241E] text-[#E5DEC9] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center">
              <img src={BRAND.logo} alt="Dhwajam" className="w-full h-full object-contain" />
            </div>
            <div>
              <span className="block font-display text-base font-extrabold tracking-[0.14em] text-white">
                {BRAND.name}
              </span>
              <span className="block text-[10px] font-semibold tracking-[0.14em] text-[#D97706] uppercase">
                {BRAND.tagline}
              </span>
            </div>
          </div>

          <p className="text-xs text-[#E5DEC9]/75 text-center md:text-left">
            {BRAND.addressFull}
          </p>

          <div className="flex items-center gap-5 text-xs font-semibold">
            <a
              href={BRAND.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D97706] transition-colors"
            >
              Coach Portfolio ↗
            </a>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D97706] transition-colors"
            >
              Instagram ↗
            </a>
            <button
              type="button"
              onClick={() => onBookAssessment()}
              className="text-[#D97706] hover:text-white transition-colors cursor-pointer"
            >
              Book Assessment
            </button>
          </div>
        </div>
      </footer>
    </section>
  );
}
