import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Search,
  X,
} from "lucide-react";
import { BRAND } from "../data/dhwajamData";
import { trackWhatsAppClick } from "../utils/trackEvent";

const FAQ_CATEGORIES = [
  "All Questions",
  "First Visit",
  "Training & Health",
  "Online & Timings",
];

const QUESTION_TOPICS = [
  "General Enquiry",
  "Fees & Sessions",
  "Back / Joint Pain",
  "Kids & Youth",
  "Online Coaching",
];

const FIRST_VISIT_FAQS = [
  {
    id: "q1",
    category: "First Visit",
    q: "What happens during my very first 60-minute session?",
    a: "Coach Lomada Raju spends an unhurried hour checking how your back, neck, shoulders, hips, and knees move, along with your breathing and energy levels. Based on how your body feels today, he builds your personal training plan, simple Indian home-food guidelines, and WhatsApp check-in routine.",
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
    q: "Are daily training sessions 1-on-1?",
    a: "Your journey starts with a personal 1-on-1 assessment and movement check. Regular daily sessions are conducted as guided, supervised training where you follow your own customized plan—and you always have scheduled 1-on-1 progress reviews plus direct access to Coach Raju anytime you have a pain, recovery, or S&C question.",
  },
  {
    id: "q4",
    category: "Training & Health",
    q: "How many days a week do I need to train to see real results?",
    a: "Most members train 3 to 4 days a week inside Botanical Garden, paired with 10 minutes of simple morning mobility drills and regular WhatsApp check-ins with Coach Raju. Consistency matters far more than exhausting yourself in a single session.",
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
    q: "How do online guided sessions work if I travel or live outside Hyderabad?",
    a: "You start with a personal 1-on-1 movement check and receive an individualized plan, simple Indian meal guide, and direct WhatsApp check-ins with scheduled progress reviews so you never lose momentum.",
  },
  {
    id: "q7",
    category: "Training & Health",
    q: "How is Dhwajam different from a regular gym?",
    a: "A regular gym focuses on isolated muscles in crowded AC rooms with one trainer watching 8–12 people. Dhwajam practices true Strength & Conditioning in open air inside Botanical Garden—training your joints, posture, core, speed, balance, and breath as one connected system with individualized plans and direct coach supervision.",
  },
  {
    id: "q8",
    category: "Training & Health",
    q: "I have recurring back or knee pain—can I still train safely here?",
    a: "Yes. Most recurring back and knee pain stems from stiff hips, weak glutes, or daily posture habits rather than the joint alone. Coach Lomada Raju starts with a root-cause movement assessment and rebuilds stability safely—experience trusted by homemakers, IT/desk professionals, and adults 40+.",
  },
];

export default function LocationSection() {
  const [faqCategory, setFaqCategory] = useState("All Questions");
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaqId, setOpenFaqId] = useState("q1");

  // Custom WhatsApp question state
  const [selectedTopic, setSelectedTopic] = useState("General Enquiry");
  const [customQuestion, setCustomQuestion] = useState("");

  const cleanQuery = searchQuery.trim().toLowerCase();

  const visibleFaqs = FIRST_VISIT_FAQS.filter((item) => {
    const matchesCategory =
      faqCategory === "All Questions" || item.category === faqCategory;
    if (!matchesCategory) return false;
    if (!cleanQuery) return true;
    return (
      item.q.toLowerCase().includes(cleanQuery) ||
      item.a.toLowerCase().includes(cleanQuery) ||
      item.category.toLowerCase().includes(cleanQuery)
    );
  });

  const handleCategoryChange = (cat) => {
    setFaqCategory(cat);
    const firstMatch =
      cat === "All Questions"
        ? FIRST_VISIT_FAQS[0]
        : FIRST_VISIT_FAQS.find((item) => item.category === cat);
    setOpenFaqId(firstMatch ? firstMatch.id : "");
  };

  const handleSendCustomQuestion = (e) => {
    e.preventDefault();
    const trimmed = customQuestion.trim();
    const message = trimmed
      ? [
          "Namaste Coach Lomada Raju,",
          `I have a question regarding *${selectedTopic}* at Dhwajam:`,
          "",
          `"${trimmed}"`,
        ].join("\n")
      : `Namaste Coach Lomada Raju, I have a quick question regarding *${selectedTopic}* and Strength & Conditioning at Dhwajam.`;

    trackWhatsAppClick(`faq_${selectedTopic.toLowerCase().replace(/[^a-z0-9]+/g, "_")}`, "/");
    const url = `https://wa.me/${BRAND.mobileRaw}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="location"
      className="bg-[#F1ECE4] border-b border-[#D8D1C7] py-16 sm:py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
        {/* Location & Full-Bleed Map Card */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl overflow-hidden border border-[#D8D1C7] bg-white grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Column: Visit Dhwajam */}
          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#1A1918] leading-tight">
                  Train inside nature at Botanical Garden.
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#595550]">
                  Founded in 2024 • Guided S&amp;C sessions in Kondapur, Hyderabad.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#F6E9EB] border border-[#D8D1C7] text-[#8E2430] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#595550]">
                      Address
                    </span>
                    <p className="mt-0.5 text-sm sm:text-base font-semibold text-[#1A1918] leading-snug">
                      Inside Sri Kotla Vijayabhaskara Reddy Botanical Garden, Kondapur, Gachibowli,
                      Hyderabad
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#F6E9EB] border border-[#D8D1C7] text-[#8E2430] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#595550]">
                      Contact Numbers
                    </span>
                    <p className="mt-0.5 text-sm sm:text-base font-semibold text-[#1A1918]">
                      <a
                        href={`tel:${BRAND.mobileDisplay}`}
                        className="hover:text-[#8E2430] transition-colors"
                      >
                        Mobile: {BRAND.mobileDisplay}
                      </a>
                      <span className="mx-2 text-[#595550]">|</span>
                      <a
                        href={`tel:${BRAND.landlineDisplay}`}
                        className="hover:text-[#8E2430] transition-colors"
                      >
                        Landline: {BRAND.landlineDisplay}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#F6E9EB] border border-[#D8D1C7] text-[#8E2430] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#595550]">
                      Session Timings
                    </span>
                    <p className="mt-0.5 text-sm text-[#595550]">
                      Session timings are shared personally on enquiry.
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
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#8E2430] hover:bg-[#701B25] text-[#F7F4EF] px-7 py-3.5 text-sm font-semibold transition-all hover:-translate-y-0.5"
              >
                <span>Open Directions in Google Maps</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Full-Bleed Edge-to-Edge Interactive Google Map */}
          <div className="lg:col-span-7 relative w-full h-[280px] sm:h-[340px] lg:h-auto lg:min-h-[440px] bg-[#F1ECE4] overflow-hidden border-t lg:border-t-0 lg:border-l border-[#D8D1C7]">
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

        {/* Bold Deep Muscle Crimson Numbered FAQ Accordion (01–08) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl bg-[#8E2430] text-[#F7F4EF] p-6 sm:p-8 lg:p-10 space-y-6"
        >
          <div className="space-y-4">
            <div className="max-w-xl">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.12em] text-[#F6E9EB]/80 mb-1">
                Frequently Asked
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#F7F4EF]">
                Quick answers before your first visit
              </h3>
            </div>

            {/* Instant Search Bar + Category Filter Pills */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="relative w-full lg:max-w-md">
                <Search className="w-4 h-4 text-[#F6E9EB]/75 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search questions (timings, back pain, online)..."
                  aria-label="Search frequently asked questions"
                  className="w-full min-h-[44px] rounded-full bg-white/12 border border-white/25 focus:border-white focus:outline-none pl-10 pr-10 py-2.5 text-sm text-white placeholder:text-[#F6E9EB]/65"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {FAQ_CATEGORIES.map((cat) => {
                  const isActive = faqCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleCategoryChange(cat)}
                      className={`min-h-[38px] rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap border active:scale-[0.98] ${
                        isActive
                          ? "bg-[#F7F4EF] text-[#8E2430] border-[#F7F4EF]"
                          : "bg-white/10 text-[#F7F4EF] border-white/20 hover:bg-white/20"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Crisp Numbered 01–08 Hairline Accordion Rows with + → × Rotation */}
          {visibleFaqs.length > 0 ? (
            <div className="border-t border-white/20 divide-y divide-white/20">
              {visibleFaqs.map((item, idx) => {
                const isOpen = openFaqId === item.id;
                const displayNum = String(idx + 1).padStart(2, "0");
                return (
                  <div key={item.id} className="py-3.5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? "" : item.id)}
                      aria-expanded={isOpen}
                      className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left py-1 cursor-pointer group"
                    >
                      <span className="flex items-start gap-3 sm:gap-4 min-w-0">
                        <span className="text-xs font-bold tracking-wider text-[#F6E9EB]/70 tabular-nums pt-1 shrink-0">
                          {displayNum}
                        </span>
                        <span className="font-heading text-sm sm:text-base font-bold text-[#F7F4EF] leading-snug">
                          {item.q}
                        </span>
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full border border-white/30 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-45 bg-[#F7F4EF] text-[#8E2430]" : "text-[#F7F4EF]"
                        }`}
                      >
                        <Plus className="w-4 h-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pl-7 sm:pl-9 pt-2 pb-1 text-sm text-[#F6E9EB]/90 leading-relaxed max-w-4xl">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl bg-white/10 border border-white/20 p-5 text-center space-y-2">
              <p className="text-sm font-semibold text-[#F7F4EF]">
                No matching FAQ found for &ldquo;{searchQuery}&rdquo;.
              </p>
              <p className="text-xs text-[#F6E9EB]/80">
                Type your question below and send it straight to Coach Raju on WhatsApp.
              </p>
            </div>
          )}

          {/* Direct WhatsApp Custom Question Card */}
          <form
            onSubmit={handleSendCustomQuestion}
            className="rounded-2xl bg-[#F7F4EF] text-[#1A1918] border border-[#D8D1C7] p-5 sm:p-7 space-y-4"
          >
            <div className="space-y-1">
              <h4 className="font-heading text-lg font-bold text-[#1A1918]">
                Ask Coach Raju Directly on WhatsApp
              </h4>
              <p className="text-xs sm:text-sm text-[#595550]">
                Have a specific question not listed above? Pick a topic, type your question, and send
                it directly to Coach Lomada Raju ({BRAND.mobileDisplay}).
              </p>
            </div>

            {/* Quick Topic Pills */}
            <div className="flex flex-wrap gap-2">
              {QUESTION_TOPICS.map((topic) => {
                const active = selectedTopic === topic;
                return (
                  <motion.button
                    key={topic}
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedTopic(topic)}
                    className={`min-h-[38px] rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#8E2430] text-[#F7F4EF] border-[#8E2430]"
                        : "bg-[#F7F4EF] text-[#1A1918] border-[#D8D1C7] hover:border-[#D8D1C7]"
                    }`}
                  >
                    {topic}
                  </motion.button>
                );
              })}
            </div>

            {/* Custom Question Textarea */}
            <div>
              <label htmlFor="custom-whatsapp-question" className="sr-only">
                Type your question for Coach Raju
              </label>
              <textarea
                id="custom-whatsapp-question"
                rows={3}
                value={customQuestion}
                onChange={(e) => setCustomQuestion(e.target.value)}
                placeholder="Type your question about programs, timings, or your fitness goals..."
                className="w-full rounded-2xl bg-[#F7F4EF] border border-[#D8D1C7] focus:border-[#8E2430] focus:outline-none px-4 py-3 text-sm text-[#1A1918] placeholder:text-[#595550]"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs text-[#595550]">
                Selected topic: <strong className="text-[#1A1918]">{selectedTopic}</strong>
              </span>

              <motion.button
                type="submit"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-[#8E2430] hover:bg-[#701B25] text-[#F7F4EF] px-6 py-3 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#F6E9EB]" />
                <span>Send Question on WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
