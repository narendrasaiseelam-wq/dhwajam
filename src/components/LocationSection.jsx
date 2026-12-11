import { motion } from "framer-motion";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { BRAND } from "../data/dhwajamData";

export default function LocationSection() {
  return (
    <section
      id="location"
      className="bg-[#EEF3EF] border-b border-[#1F4E3D]/10 py-16 sm:py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl bg-[#FAF8F5] border border-[#1F4E3D]/15 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Column: Visit Dhwajam */}
          <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div>
                <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
                  LOCATION &amp; CONTACT
                </span>
                <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold text-[#173A2E] leading-tight">
                  Train Inside Nature at Botanical Garden.
                </h2>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#EEF3EF] border border-[#1F4E3D]/12 text-[#1F4E3D] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#747B76]">
                      Address
                    </span>
                    <p className="mt-0.5 text-sm sm:text-base font-semibold text-[#173A2E] leading-snug">
                      Inside Sri Kotla Vijayabhaskara Reddy Botanical Garden, Kondapur, Gachibowli,
                      Hyderabad
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#EEF3EF] border border-[#1F4E3D]/12 text-[#1F4E3D] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#747B76]">
                      Contact Numbers
                    </span>
                    <p className="mt-0.5 text-sm sm:text-base font-semibold text-[#173A2E]">
                      <a href={`tel:${BRAND.mobileDisplay}`} className="hover:text-[#C88A4A] transition-colors">
                        Mobile: {BRAND.mobileDisplay}
                      </a>
                      <span className="mx-2 text-[#747B76]">|</span>
                      <a href={`tel:${BRAND.landlineDisplay}`} className="hover:text-[#C88A4A] transition-colors">
                        Landline: {BRAND.landlineDisplay}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#EEF3EF] border border-[#1F4E3D]/12 text-[#C88A4A] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#747B76]">
                      Session Timings
                    </span>
                    <p className="mt-0.5 text-sm text-[#252A27]/80">
                      Session timings are shared personally on 1-on-1 enquiry.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={BRAND.mapsDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-7 py-4 text-sm font-semibold transition-all hover:-translate-y-0.5 shadow-sm"
              >
                <span>Open Directions in Google Maps</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Theme-Matched Interactive Google Map */}
          <div className="lg:col-span-7 p-4 sm:p-6 bg-[#FAF8F5] border-t lg:border-t-0 lg:border-l border-[#1F4E3D]/12 flex flex-col">
            <div className="flex-1 min-h-[340px] sm:min-h-[400px] rounded-3xl border-2 border-[#1F4E3D]/20 bg-[#EEF3EF] overflow-hidden shadow-inner">
              <iframe
                title="Sri Kotla Vijayabhaskara Reddy Botanical Garden, Kondapur, Hyderabad"
                src={BRAND.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] sm:min-h-[400px] border-0 saturate-[0.85] contrast-[0.95]"
                allowFullScreen
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
