import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { BRAND } from "../data/dhwajamData";

const FAQ_CATEGORIES = [
  "All Questions",
  "First Visit",
  "Training & Health",
  "Online & Timings",
];

const FIRST_VISIT_FAQS = [
  {
    id: "q1",
    category: "First Visit",
    q: "What happens during my very first 60-minute session?",
    a: "Coach Lomada Raju spends an unhurried hour checking how your back, neck, shoulders, hips, and knees move, along with your breathing and energy levels. Based on how your body feels today, he builds your personal training plan, simple Indian home-food guidelines, and Member Portal login.",
  },
  {
    id: "q2",
    category: "Training & Health",
    q: "I am a complete beginner or have back, neck, or knee stiffness—can I join?",
    a: "Yes. Many people come to Dhwajam with zero gym background or daily stiffness from long desk and standing hours. We never force heavy weights—every session starts at your current comfort level using gentle sports yoga, mobility drills, and safe bodyweight strength.",
  },
  {
    id: "q3",
    category: "Training & Health",
    q: "Is training 1-on-1 or in a crowded group batch?",
    a: "Every session is personal 1-on-1 coaching tailored to your body and goals—whether you are training for a competitive sport, building everyday stamina, or recovering from stiffness.",
  },
  {
    id: "q4",
    category: "Training & Health",
    q: "How many days a week do I need to train to see real results?",
    a: "Most members train 3 to 4 days a week inside Botanical Garden, paired with 10 minutes of simple morning mobility drills in their Member Portal. Consistency matters far more than exhausting yourself in a single session.",
  },
  {
    id: "q5",
    category: "First Visit",
    q: "What should I wear and bring to Botanical Garden?",
    a: "Wear comfortable, breathable workout clothes and supportive walking or training shoes. Bring a bottle of water and a small hand towel—all mats, mobility props, and training equipment are arranged for you.",
  },
  {
    id: "q6",
    category: "Online & Timings",
    q: "How do online 1-on-1 sessions work if I travel or live outside Hyderabad?",
    a: "You get live 1-on-1 video coaching with Coach Raju along with the same personal movement check, simple Indian meal guide, and daily exercise checklist inside your Member Portal so you never lose momentum.",
  },
];

export default function LocationSection() {
  const [faqCategory, setFaqCategory] = useState("All Questions");
  const [openFaqId, setOpenFaqId] = useState("q1");

  const visibleFaqs =
    faqCategory === "All Questions"
      ? FIRST_VISIT_FAQS
      : FIRST_VISIT_FAQS.filter((item) => item.category === faqCategory);

  const handleCategoryChange = (cat) => {
    setFaqCategory(cat);
    const firstMatch =
      cat === "All Questions"
        ? FIRST_VISIT_FAQS[0]
        : FIRST_VISIT_FAQS.find((item) => item.category === cat);
    setOpenFaqId(firstMatch ? firstMatch.id : "");
  };

  const askCoachUrl = `https://wa.me/${BRAND.mobileRaw}?text=${encodeURIComponent(
    "Namaste Coach Lomada Raju, I have a quick question about starting 1-on-1 sessions at Dhwajam."
  )}`;

  return (
    <section
      id="location"
      className="bg-[#EEF3EF] border-b border-[#1F4E3D]/10 py-16 sm:py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
        {/* Location & Full-Bleed Map Card */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl overflow-hidden border border-[#1F4E3D]/12 bg-white shadow-sm grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Column: Visit Dhwajam */}
          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#173A2E] leading-tight">
                  Train inside nature at Botanical Garden.
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#252A27]/75">
                  Founded in 2024 • Personal 1-on-1 sessions in Kondapur, Hyderabad.
                </p>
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
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-7 py-3.5 text-sm font-semibold transition-all hover:-translate-y-0.5 shadow-sm"
              >
                <span>Open Directions in Google Maps</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Full-Bleed Edge-to-Edge Interactive Google Map */}
          <div className="lg:col-span-7 relative w-full h-[280px] sm:h-[340px] lg:h-auto lg:min-h-[440px] bg-[#EEF3EF] overflow-hidden border-t lg:border-t-0 lg:border-l border-[#1F4E3D]/12">
            <iframe
              title="Sri Kotla Vijayabhaskara Reddy Botanical Garden, Kondapur, Hyderabad"
              src={BRAND.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="!w-full !h-full block border-0 saturate-[0.85] contrast-[0.95]"
              style={{ width: "100%", height: "100%", minHeight: "280px", display: "block" }}
              allowFullScreen
            />
          </div>
        </motion.div>

        {/* Interactive Categorized FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl bg-[#FAF8F5] border border-[#1F4E3D]/15 shadow-sm p-6 sm:p-8 lg:p-10 space-y-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-xl">
              <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#173A2E]">
                Quick answers before your first visit
              </h3>
              <p className="mt-1.5 text-sm sm:text-base text-[#252A27]/75">
                Clear, honest answers about starting 1-on-1 coaching at Dhwajam.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="-mx-2 px-2 lg:mx-0 lg:px-0 flex overflow-x-auto no-scrollbar gap-1.5 pb-1">
              {FAQ_CATEGORIES.map((cat) => {
                const isActive = faqCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`min-h-[40px] rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                      isActive
                        ? "bg-[#1F4E3D] text-white border-[#1F4E3D]"
                        : "bg-white text-[#252A27]/80 border-[#1F4E3D]/12 hover:border-[#1F4E3D]/35"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Accordion List */}
          <div className="divide-y divide-[#1F4E3D]/12">
            {visibleFaqs.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-3.5 first:pt-0 last:pb-0">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.99 }}
                    onClick={() => setOpenFaqId(isOpen ? "" : item.id)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left py-1.5 cursor-pointer group"
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-heading text-sm sm:text-base font-bold text-[#173A2E] group-hover:text-[#1F4E3D] transition-colors">
                        {item.q}
                      </span>
                    </div>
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
                        <p className="pt-2 pb-1 text-sm text-[#252A27]/80 leading-relaxed max-w-4xl">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* "Still have a question?" WhatsApp Footer Card */}
          <div className="rounded-2xl bg-white border border-[#1F4E3D]/12 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-heading text-base font-bold text-[#173A2E]">
                Still have a question?
              </p>
              <p className="text-xs sm:text-sm text-[#52635C] mt-0.5">
                Message Coach Lomada Raju directly and get a clear answer about your goals or timings.
              </p>
            </div>
            <motion.a
              href={askCoachUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors shrink-0 shadow-xs"
            >
              <MessageCircle className="w-4 h-4 text-[#C88A4A]" />
              <span>Ask Coach Raju on WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
