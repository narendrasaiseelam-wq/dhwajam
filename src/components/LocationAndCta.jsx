import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Clock, MapPin, MessageCircle } from "lucide-react";
import { SANCTUARY_BRAND } from "../data/sanctuaryData";

export default function LocationAndCta({ onOpenDrawer }) {
  return (
    <section id="visit-us" className="bg-[#E6EFEA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 space-y-16">
        {/* Bold Full-Width Emerald & Gold Closing Sanctuary CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl bg-[#0D3B2E] text-[#F4F7F5] border border-[#C59B27]/40 px-6 sm:px-12 py-12 sm:py-16 overflow-hidden shadow-2xl text-center"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[38rem] h-[20rem] rounded-full bg-[#1B6B50]/35 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-10 w-64 h-64 rounded-full bg-[#C59B27]/15 blur-3xl"
          />

          <div className="relative z-10 max-w-3xl mx-auto">
            <span className="font-telemetry text-[11px] font-bold tracking-[0.2em] uppercase text-[#C59B27]">
              BEGIN YOUR SANCTUARY JOURNEY
            </span>
            <h2 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold text-white leading-[1.06]">
              Ready to Move Without Pain &amp; Live With Strength?
            </h2>
            <p className="mt-4 text-sm sm:text-lg text-[#E6EFEA]/85 leading-relaxed">
              Book a private 60-minute movement, spine &amp; breath assessment at Dhwajam
              (Botanical Garden, Hyderabad) or online.
            </p>

            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => onOpenDrawer()}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C59B27] hover:bg-[#d6ac35] text-[#0D3B2E] px-8 py-4 text-sm sm:text-base font-bold transition-all shadow-[0_14px_34px_-10px_rgba(197,155,39,0.55)] hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Schedule Your 1-on-1 Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Interactive Location & Hours Split Section (Find Dhwajam) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          {/* Left 5 Cols: Address, Hours, Direct WhatsApp & Portfolio Links */}
          <div className="lg:col-span-5 rounded-3xl bg-white border border-[#0D3B2E]/12 p-7 sm:p-9 shadow-sm flex flex-col justify-between">
            <div>
              <span className="font-telemetry text-[11px] font-bold tracking-[0.2em] uppercase text-[#1B6B50]">
                FIND DHWAJAM
              </span>
              <h3 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#0D3B2E] leading-tight">
                Visit the Botanical Garden Sanctuary.
              </h3>

              <div className="mt-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#E6EFEA] text-[#0D3B2E] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#1B6B50]" />
                  </div>
                  <div>
                    <span className="block font-telemetry text-[10px] font-bold uppercase tracking-wider text-[#1B6B50]">
                      SANCTUARY LOCATION
                    </span>
                    <p className="mt-1 text-sm font-semibold text-[#0D3B2E] leading-relaxed">
                      {SANCTUARY_BRAND.addressFull}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#E6EFEA] text-[#0D3B2E] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-[#1B6B50]" />
                  </div>
                  <div>
                    <span className="block font-telemetry text-[10px] font-bold uppercase tracking-wider text-[#1B6B50]">
                      SESSION HOURS
                    </span>
                    <p className="mt-1 text-sm font-semibold text-[#0D3B2E]">
                      {SANCTUARY_BRAND.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#0D3B2E]/10 space-y-3">
              <a
                href={`https://wa.me/${SANCTUARY_BRAND.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-between rounded-2xl bg-[#0D3B2E] hover:bg-[#1B6B50] text-[#F4F7F5] px-5 py-3.5 text-sm font-semibold transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-[#C59B27]" />
                  <span>Direct WhatsApp: {SANCTUARY_BRAND.whatsappDisplay}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#C59B27]" />
              </a>

              <a
                href={SANCTUARY_BRAND.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-between rounded-2xl bg-[#F4F7F5] hover:bg-[#E6EFEA] text-[#0D3B2E] border border-[#0D3B2E]/12 px-5 py-3.5 text-sm font-semibold transition-colors"
              >
                <span>Coach Lomada Raju — Athlete &amp; Medal Portfolio</span>
                <ArrowUpRight className="w-4 h-4 text-[#1B6B50]" />
              </a>
            </div>
          </div>

          {/* Right 7 Cols: Embedded Interactive Google Maps iframe */}
          <div className="lg:col-span-7 rounded-3xl border-2 border-[#0D3B2E]/20 bg-[#144D3D] overflow-hidden shadow-xl min-h-[360px] sm:min-h-[420px] flex flex-col">
            <div className="px-5 py-3 bg-[#0D3B2E] text-[#E6EFEA] flex items-center justify-between border-b border-[#C59B27]/25">
              <span className="font-telemetry text-[10px] font-bold tracking-[0.16em] uppercase text-[#C59B27]">
                BOTANICAL GARDEN, GACHIBOWLI • HYDERABAD
              </span>
              <span className="font-telemetry text-[10px] text-[#E6EFEA]/75">
                INTERACTIVE MAP
              </span>
            </div>
            <iframe
              title="Dhwajam Sanctuary — Botanical Garden, Gachibowli, Hyderabad"
              src={SANCTUARY_BRAND.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full flex-1 min-h-[320px] border-0"
              allowFullScreen
            />
          </div>
        </motion.div>
      </div>

      {/* Clean Sanctuary Footer */}
      <footer className="bg-[#0D3B2E] text-[#E6EFEA] border-t border-[#C59B27]/20 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#F4F7F5] border border-[#C59B27]/40 p-1 flex items-center justify-center">
              <img
                src={SANCTUARY_BRAND.logo}
                alt="Dhwajam"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span className="block font-editorial text-xl font-semibold tracking-[0.14em] text-white">
                {SANCTUARY_BRAND.name}
              </span>
              <span className="block font-telemetry text-[10px] tracking-[0.16em] text-[#C59B27] uppercase">
                {SANCTUARY_BRAND.locationTag}
              </span>
            </div>
          </div>

          <p className="text-xs text-[#E6EFEA]/75 text-center md:text-left">
            Strength, Conditioning &amp; Sports Yoga Sanctuary • {SANCTUARY_BRAND.addressShort}
          </p>

          <div className="flex items-center gap-5 text-xs font-semibold">
            <a
              href={SANCTUARY_BRAND.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C59B27] transition-colors"
            >
              Coach Portfolio ↗
            </a>
            <a
              href={SANCTUARY_BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C59B27] transition-colors"
            >
              Instagram ↗
            </a>
            <button
              type="button"
              onClick={() => onOpenDrawer()}
              className="text-[#C59B27] hover:text-white transition-colors cursor-pointer"
            >
              Start Your Journey
            </button>
          </div>
        </div>
      </footer>
    </section>
  );
}
