import { motion } from "framer-motion";
import { ArrowUpRight, Clock, MapPin, MessageCircle } from "lucide-react";
import { DHWAJAM_INFO } from "../data/dhwajamContent";

export default function LocationSection({ onOpenBooking, onOpenPortal }) {
  return (
    <>
      <section id="visit-us" className="relative overflow-hidden py-20 sm:py-24 bg-[#FAF8F5]">
        {/* Delicate Botanical Ripple Watermark */}
        <svg
          aria-hidden="true"
          viewBox="0 0 420 420"
          className="pointer-events-none absolute -bottom-24 -right-24 w-[380px] h-[380px] text-[#1F4E3D] opacity-[0.06]"
          fill="none"
        >
          <circle cx="210" cy="210" r="95" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="210" cy="210" r="145" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" />
          <circle cx="210" cy="210" r="195" stroke="currentColor" strokeWidth="0.9" />
          <path
            d="M80 340 C 130 250, 215 170, 330 95"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M150 265 C 150 210, 185 175, 240 170 C 235 220, 200 260, 150 265 Z"
            stroke="currentColor"
            strokeWidth="1.3"
          />
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5 }}
            className="rounded-[2rem] bg-white border border-[#1F4E3D]/10 shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(31,78,61,0.12)] transition-all duration-500 overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Column: Address, Timings, WhatsApp & Portfolio Link */}
              <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between space-y-6">
                <div>
                  <span className="text-sm font-bold text-[#C87D32]">Visit Dhwajam</span>
                  <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#1C2B25] leading-tight">
                    Come visit us at Botanical Garden.
                  </h2>
                  <p className="mt-3 text-base text-[#52635C] leading-relaxed">
                    A calm, green corner of Hyderabad where you can slow down, breathe freely, and
                    build strength at your own pace.
                  </p>

                  <div className="mt-7 space-y-4">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-2xl bg-[#EEF3EF] text-[#1F4E3D] flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#52635C]">Address</p>
                        <p className="text-sm sm:text-base font-semibold text-[#1C2B25] mt-0.5 leading-snug">
                          {DHWAJAM_INFO.address}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-2xl bg-[#EEF3EF] text-[#1F4E3D] flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#52635C]">Morning &amp; Evening Timings</p>
                        <p className="text-sm sm:text-base font-semibold text-[#1C2B25] mt-0.5 leading-snug">
                          {DHWAJAM_INFO.timings}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-[#1F4E3D]/10">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={`https://wa.me/${DHWAJAM_INFO.whatsappNumber}?text=${encodeURIComponent(
                        "Namaste Coach Lomada Raju, I would like to visit Dhwajam at Botanical Garden."
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#2D6A54] text-white px-6 py-3.5 text-sm font-semibold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Chat on WhatsApp ({DHWAJAM_INFO.whatsappDisplay})</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onOpenBooking()}
                      className="inline-flex items-center justify-center rounded-full bg-[#EEF3EF] hover:bg-[#1F4E3D]/12 text-[#1F4E3D] px-6 py-3.5 text-sm font-semibold transition-colors cursor-pointer"
                    >
                      Book a Visit
                    </button>
                  </div>

                  {/* Simple Link to Coach Portfolio */}
                  <div className="flex items-center gap-3.5 rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/10 p-3.5">
                    <img
                      src="/images/founder-portrait.jpg"
                      alt="Coach Lomada Raju"
                      className="w-12 h-12 rounded-xl object-cover object-top shrink-0"
                    />
                    <div className="text-xs sm:text-sm">
                      <p className="font-bold text-[#1C2B25]">Founded by Coach Lomada Raju</p>
                      <a
                        href={DHWAJAM_INFO.portfolioUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#1F4E3D] hover:text-[#C87D32] transition-colors mt-0.5"
                      >
                        <span>Coach Lomada Raju&apos;s Career Portfolio</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Embedded Google Map */}
              <div className="lg:col-span-6 min-h-[340px] lg:min-h-[460px] bg-[#EEF3EF] border-t lg:border-t-0 lg:border-l border-[#1F4E3D]/10">
                <iframe
                  title="Dhwajam at Botanical Garden, Kondapur / Gachibowli, Hyderabad"
                  src={DHWAJAM_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[340px] border-0"
                  allowFullScreen
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Peaceful Minimal Footer */}
      <footer className="bg-[#EEF3EF] border-t border-[#1F4E3D]/10 py-10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#52635C]">
          <div className="flex items-center gap-2.5">
            <img
              src={DHWAJAM_INFO.logo}
              alt="Dhwajam"
              className="w-8 h-8 rounded-lg bg-white p-0.5 object-contain border border-[#1F4E3D]/10"
            />
            <span className="font-bold text-[#1C2B25]">{DHWAJAM_INFO.name}</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">{DHWAJAM_INFO.tagline}</span>
          </div>

          <div className="flex items-center gap-5 font-semibold">
            <button
              type="button"
              onClick={() => onOpenPortal("member")}
              className="text-[#1F4E3D] hover:text-[#C87D32] transition-colors cursor-pointer"
            >
              Member Login
            </button>
            <a
              href={DHWAJAM_INFO.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#52635C] hover:text-[#1F4E3D] transition-colors"
            >
              Coach Portfolio ↗
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
