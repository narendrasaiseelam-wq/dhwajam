import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Clock, HelpCircle, MapPin, Phone } from "lucide-react";
import { BRAND } from "../data/dhwajamData";

const FIRST_VISIT_FAQS = [
  {
    q: "What happens during my very first 1-on-1 session?",
    a: "Your first 60-minute visit is a calm, zero-pressure personal assessment with Coach Lomada Raju. He evaluates your posture, spine and joint mobility, breathing pattern, and health goals—then creates your tailored training roadmap, Indian diet guidance, and private Member Portal login.",
  },
  {
    q: "I'm a complete beginner or have back/knee stiffness—is Dhwajam right for me?",
    a: "Yes. Most Dhwajam members—including doctors, IAS/IPS officers, parents, and students—start with desk stiffness, lower-back tension, or zero gym background. Every session begins at your current joint comfort level with gentle Sports Yoga and progressive strength.",
  },
  {
    q: "What should I wear and bring to Botanical Garden?",
    a: "Wear comfortable, breathable athletic clothing and supportive walking or training shoes. Bring a personal water bottle and a small hand towel—Coach Raju provides all required mobility and conditioning props.",
  },
  {
    q: "How do online 1-on-1 sessions work if I travel or live outside Hyderabad?",
    a: "Online members receive live 1-on-1 video coaching with Coach Raju plus the exact same Assessment Report, daily Indian diet blueprint, and interactive exercise checklist inside the Dhwajam Member Portal so you never lose momentum while travelling.",
  },
];

export default function LocationSection() {
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  return (
    <section
      id="location"
      className="bg-[#EEF3EF] border-b border-[#1F4E3D]/10 py-16 sm:py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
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
                      <a
                        href={`tel:${BRAND.mobileDisplay}`}
                        className="hover:text-[#C88A4A] transition-colors"
                      >
                        Mobile: {BRAND.mobileDisplay}
                      </a>
                      <span className="mx-2 text-[#747B76]">|</span>
                      <a
                        href={`tel:${BRAND.landlineDisplay}`}
                        className="hover:text-[#C88A4A] transition-colors"
                      >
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

          {/* Right Column: Full-Bleed Edge-to-Edge Interactive Google Map */}
          <div className="lg:col-span-7 min-w-0 w-full block border-t lg:border-t-0 lg:border-l border-[#1F4E3D]/12 bg-[#EEF3EF]">
            <div className="w-full block overflow-hidden rounded-2xl border border-[#1F4E3D]/15 bg-[#EEF3EF]">
              <iframe
                title="Sri Kotla Vijayabhaskara Reddy Botanical Garden, Kondapur, Hyderabad"
                src={BRAND.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-[260px] sm:h-[340px] lg:h-full lg:min-h-[380px] block border-0 saturate-[0.85] contrast-[0.95]"
                style={{ width: "100%", display: "block" }}
                allowFullScreen
              />
            </div>
          </div>
        </motion.div>

        {/* Compact 4-Question First-Visit Clarity FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl bg-[#FAF8F5] border border-[#1F4E3D]/15 shadow-sm p-6 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>FIRST-VISIT CLARITY FAQ</span>
              </span>
              <h3 className="mt-1.5 font-heading text-2xl font-extrabold text-[#173A2E]">
                Quick answers before your first Botanical Garden visit.
              </h3>
            </div>
          </div>

          <div className="divide-y divide-[#1F4E3D]/12">
            {FIRST_VISIT_FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={item.q} className="py-3.5 first:pt-0 last:pb-0">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left py-1.5 cursor-pointer group"
                  >
                    <span className="font-heading text-sm sm:text-base font-bold text-[#173A2E] group-hover:text-[#1F4E3D] transition-colors">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#C88A4A] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </motion.button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24 }}
                        className="overflow-hidden"
                      >
                        <p className="pt-2 pb-1 text-xs sm:text-sm text-[#252A27]/80 leading-relaxed max-w-4xl">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
