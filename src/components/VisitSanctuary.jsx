import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Clock, MapPin, MessageCircle } from "lucide-react";
import { FIRST_60_MINUTES, STUDIO_BRAND } from "../data/studioData";

export default function VisitSanctuary({ onOpenDrawer, onOpenPortal }) {
  return (
    <>
      {/* Warm Travertine Stone (#F6F3EC) Contrast Chapter */}
      <section
        id="visit-botanical-garden"
        className="py-20 sm:py-24 bg-[#F6F3EC] text-[#121417]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Part 1: Your First 60-Minute Offline Checkup */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#059669]">
                  YOUR FIRST OFFLINE VISIT
                </span>
                <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-[#121417] leading-tight">
                  60 Minutes That Reset How You Move.
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onOpenDrawer()}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#121417] hover:bg-[#059669] text-white px-6 py-3.5 text-sm font-bold transition-colors self-start lg:self-auto cursor-pointer"
              >
                <span>Book Offline Checkup</span>
                <ArrowRight className="w-4 h-4 text-[#F59E0B]" />
              </button>
            </div>

            <div className="mt-9 grid grid-cols-1 md:grid-cols-3 gap-5">
              {FIRST_60_MINUTES.map((item) => (
                <div
                  key={item.window}
                  className="rounded-2xl bg-white border border-[#121417]/10 p-6 shadow-xs"
                >
                  <span className="inline-block rounded-full bg-[#121417] text-[#F59E0B] px-3 py-1 text-[11px] font-bold tracking-wider">
                    {item.window}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#121417]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#121417]/75 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Part 2: Botanical Garden Location Split + Embedded Google Map */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
          >
            {/* Left 5 Cols: Address, Hours, Founder Link */}
            <div className="lg:col-span-5 rounded-3xl bg-white border border-[#121417]/12 p-7 sm:p-8 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold tracking-[0.18em] uppercase text-[#D97706]">
                  VISIT BOTANICAL GARDEN LAB
                </span>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#121417]">
                  Dhwajam — Hyderabad
                </h3>

                <div className="mt-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                    <p className="text-sm font-medium text-[#121417]/85 leading-relaxed">
                      {STUDIO_BRAND.addressFull}
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                    <p className="text-sm font-semibold text-[#121417]">{STUDIO_BRAND.hours}</p>
                  </div>
                </div>

                {/* Concise Founder Note */}
                <div className="mt-6 rounded-2xl bg-[#F6F3EC] border border-[#121417]/10 p-4 flex items-center gap-3.5">
                  <img
                    src="/images/founder-portrait.jpg"
                    alt="Coach Lomada Raju"
                    className="w-14 h-14 rounded-xl object-cover object-top shrink-0"
                  />
                  <div>
                    <p className="font-display text-sm font-bold text-[#121417]">
                      Founded by Coach Lomada Raju
                    </p>
                    <p className="text-xs text-[#121417]/70 mt-0.5">
                      M.Sc. Yoga (Rank 1) • NIS Patiala • 15+ Yrs Olympic &amp; Para S&amp;C
                    </p>
                    <a
                      href={STUDIO_BRAND.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-[#059669] hover:text-[#121417] transition-colors"
                    >
                      <span>View Full Athlete &amp; Medal Portfolio</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#121417]/10 space-y-2.5">
                <a
                  href={`https://wa.me/${STUDIO_BRAND.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-between rounded-xl bg-[#121417] hover:bg-[#059669] text-white px-4 py-3 text-sm font-bold transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-[#10B981]" />
                    <span>WhatsApp: {STUDIO_BRAND.whatsappDisplay}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => onOpenPortal("member")}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#F6F3EC] hover:bg-[#121417]/10 text-[#121417] border border-[#121417]/15 px-4 py-3 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                >
                  <span>Preview Live Member Portal &amp; Coach Admin →</span>
                </button>
              </div>
            </div>

            {/* Right 7 Cols: Embedded Interactive Google Map */}
            <div className="lg:col-span-7 rounded-3xl border-2 border-[#121417]/15 bg-[#121417] overflow-hidden shadow-xl min-h-[360px] flex flex-col">
              <div className="px-5 py-3 bg-[#121417] text-white flex items-center justify-between">
                <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#10B981]">
                  BOTANICAL GARDEN, GACHIBOWLI • HYDERABAD
                </span>
                <span className="text-[11px] text-white/60">INTERACTIVE MAP</span>
              </div>
              <iframe
                title="Dhwajam Performance Lab — Botanical Garden, Gachibowli, Hyderabad"
                src={STUDIO_BRAND.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full flex-1 min-h-[320px] border-0"
                allowFullScreen
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Clean Dark Obsidian Footer */}
      <footer className="bg-[#121417] text-white/75 border-t border-white/10 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white p-1 flex items-center justify-center">
              <img src={STUDIO_BRAND.logo} alt="Dhwajam" className="w-full h-full object-contain" />
            </div>
            <div>
              <span className="block font-display text-base font-bold tracking-[0.14em] text-white">
                {STUDIO_BRAND.name}
              </span>
              <span className="block text-[10px] font-semibold tracking-[0.14em] text-[#10B981] uppercase">
                {STUDIO_BRAND.tagline}
              </span>
            </div>
          </div>

          <p className="text-xs text-white/60 text-center md:text-left">
            {STUDIO_BRAND.addressShort} • {STUDIO_BRAND.hours}
          </p>

          <div className="flex items-center gap-5 text-xs font-semibold">
            <a
              href={STUDIO_BRAND.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F59E0B] transition-colors"
            >
              Coach Portfolio ↗
            </a>
            <button
              type="button"
              onClick={() => onOpenPortal("member")}
              className="text-[#10B981] hover:text-white transition-colors cursor-pointer"
            >
              Member Portal Demo
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
