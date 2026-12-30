import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  ChevronDown,
  HeartPulse,
  Laptop,
  MessageCircle,
  ShieldCheck,
  Target,
  Users,
  Zap,
} from "lucide-react";
import Navbar from "./Navbar";
import LocationFooter from "./LocationFooter";
import EnquiryModal from "./EnquiryModal";
import { BRAND } from "../data/dhwajamData";
import { HOME_SEO, SEGMENT_PAGES } from "../data/segmentPages";
import { trackWhatsAppClick } from "../utils/trackEvent";

const ICON_MAP = {
  zap: Zap,
  shield: ShieldCheck,
  calendar: CalendarCheck,
  heart: HeartPulse,
  activity: Activity,
  target: Target,
  laptop: Laptop,
};

function setMetaTag(name, content) {
  let tag = document.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("name", name);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function setCanonical(href) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

export default function SegmentLandingPage({ page }) {
  const [activeFactNum, setActiveFactNum] = useState("01");
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title = page.title;
    setMetaTag("description", page.description);
    setCanonical(page.canonical);

    return () => {
      document.title = HOME_SEO.title;
      setMetaTag("description", HOME_SEO.description);
      setCanonical(HOME_SEO.canonical);
    };
  }, [page]);

  const whatsappUrl = `https://wa.me/${BRAND.mobileRaw}?text=${encodeURIComponent(
    page.whatsappMessage
  )}`;

  const otherSegments = SEGMENT_PAGES.filter((s) => s.path !== page.path);

  const handleOpenWhatsApp = () => {
    trackWhatsAppClick(page.trackingKey, page.path);
  };

  return (
    <div className="min-h-screen bg-[#F7F4EF] text-[#1A1918] flex flex-col">
      <Navbar onBookSession={() => setEnquiryOpen(true)} />

      <main className="flex-1">
        {/* Tightened Above-the-Fold 50/50 Segment Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[calc(100vh-4.5rem)] lg:max-h-[720px] w-full bg-[#F7F4EF] border-b border-[#D8D1C7] overflow-hidden">
          <div className="flex flex-col justify-between px-6 md:px-10 lg:px-14 py-7 lg:py-9 min-w-0">
            <div className="max-w-[560px] space-y-4">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#595550] hover:text-[#8E2430] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Dhwajam Home</span>
              </Link>

              <div className="block">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D8D1C7] bg-[#F1ECE4]/80 px-3 py-1 text-[10.5px] font-semibold tracking-[0.11em] uppercase text-[#595550]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8E2430]" />
                  <span>{page.eyebrow}</span>
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.4rem] font-bold uppercase leading-[0.98] tracking-[-0.01em] text-[#1A1918]">
                <span className="block">{page.h1Line1}</span>
                <span className="block text-[#8E2430]">{page.h1Line2}</span>
              </h1>

              <p className="text-[14.5px] sm:text-[15.5px] text-[#595550] leading-[1.55] line-clamp-3">
                {page.intro}
              </p>

              {/* Single-Row Aligned Buttons on Desktop */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 pt-1">
                <motion.a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleOpenWhatsApp}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className="h-11 sm:h-12 inline-flex items-center justify-center gap-2 bg-[#8E2430] hover:bg-[#701B25] text-white px-5 rounded-md text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Enquire on WhatsApp</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </motion.a>

                <Link
                  to="/#programs"
                  className="h-11 sm:h-12 inline-flex items-center justify-center gap-2 bg-transparent border border-[#D8D1C7] text-[#1A1918] px-5 rounded-md text-sm font-medium hover:bg-[#F1ECE4] transition-colors whitespace-nowrap"
                >
                  <span>All Programs</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              </div>
            </div>

            {/* Bottom Hairline Strip */}
            <div className="pt-5 mt-6 border-t border-[#D8D1C7] flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[10px] sm:text-[10.5px] font-semibold tracking-[0.1em] uppercase text-[#595550]">
              <span>Botanical Garden, Hyderabad</span>
              <span className="hidden sm:inline text-[#D8D1C7]">|</span>
              <span>SAI &amp; NIS Patiala Certified</span>
              <span className="hidden sm:inline text-[#D8D1C7]">|</span>
              <span>1-on-1 Assessment &bull; Supervised Training</span>
            </div>
          </div>

          {/* Clean Text-Free Right Column Image */}
          <div className="relative w-full h-[340px] sm:h-[440px] lg:h-full overflow-hidden lg:border-l border-t lg:border-t-0 border-[#D8D1C7] bg-[#F1ECE4]">
            <img
              src={page.image}
              alt={page.imageAlt}
              className={`w-full h-full ${page.imageObjectPos}`}
            />
            <span className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 inline-flex items-center rounded-md bg-[#1A1918]/72 backdrop-blur-sm border border-white/20 px-2.5 py-1 text-[10.5px] font-medium text-[#F7F4EF]">
              {page.imageCaption}
            </span>
          </div>
        </section>

        {/* Tailored Interactive Outcome Cards + Who This Is For Strip */}
        <section className="bg-[#F1ECE4] border-b border-[#D8D1C7] py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
            <div className="max-w-2xl space-y-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8E2430]">
                {page.sectionEyebrow}
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#1A1918] leading-snug">
                {page.sectionHeading}
              </h2>
            </div>

            {/* 3 Interactive Expandable Outcome Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
              {page.facts.map((fact) => {
                const Icon = ICON_MAP[fact.icon] || ShieldCheck;
                const isExpanded = activeFactNum === fact.number;
                return (
                  <motion.button
                    key={fact.number}
                    type="button"
                    whileHover={{ y: -2 }}
                    onClick={() => setActiveFactNum(isExpanded ? "" : fact.number)}
                    aria-expanded={isExpanded}
                    className={`text-left rounded-xl border p-6 flex flex-col justify-between gap-4 transition-colors cursor-pointer ${
                      isExpanded
                        ? "bg-[#F7F4EF] border-[#8E2430]"
                        : "bg-[#F7F4EF] border-[#D8D1C7] hover:border-[#8E2430]/70"
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span
                          className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors ${
                            isExpanded
                              ? "bg-[#8E2430] border-[#8E2430] text-white"
                              : "bg-[#F6E9EB] border-[#D8D1C7] text-[#8E2430]"
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8E2430]">
                          <span>{fact.number}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </span>
                      </div>

                      <h3 className="font-heading text-lg font-bold text-[#1A1918] leading-snug">
                        {fact.title}
                      </h3>
                      <p className="text-sm text-[#595550] leading-relaxed">{fact.detail}</p>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden pt-3 border-t border-[#D8D1C7]"
                        >
                          <span className="block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#8E2430] mb-1">
                            What we actually train
                          </span>
                          <p className="text-xs sm:text-[13px] text-[#1A1918]/90 leading-relaxed">
                            {fact.trainingFocus}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })}
            </div>

            {/* Compact "Who This Is For & How It Works" Strip */}
            <div className="rounded-xl bg-[#F7F4EF] border border-[#D8D1C7] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#1A1918] mr-1">
                  <Users className="w-3.5 h-3.5 text-[#8E2430]" />
                  <span>Who this is for:</span>
                </span>
                {page.whoTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#F6E9EB] border border-[#D8D1C7] px-3 py-1 text-xs font-semibold text-[#701B25]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-xs sm:text-sm text-[#595550] lg:text-right max-w-lg leading-relaxed">
                {page.howNote}
              </p>
            </div>
          </div>
        </section>

        {/* Internal Cross-Links to Other Segment Pages */}
        <section className="bg-[#F7F4EF] py-14 sm:py-16">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-6">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#1A1918]">
              Explore other Dhwajam programs
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {otherSegments.map((other) => (
                <Link
                  key={other.path}
                  to={other.path}
                  className="group rounded-xl bg-[#F1ECE4] border border-[#D8D1C7] hover:border-[#8E2430] p-5 flex items-center justify-between gap-4 transition-colors"
                >
                  <div>
                    <span className="block text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#8E2430]">
                      {other.eyebrow}
                    </span>
                    <span className="mt-1 block font-heading text-base font-bold text-[#1A1918]">
                      {other.shortLabel}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#8E2430] shrink-0 group-hover:translate-x-1 transition-transform" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <LocationFooter />

      {/* Conditional Enquiry Modal (Never in Initial Static DOM) */}
      <AnimatePresence>
        {enquiryOpen && (
          <EnquiryModal initialGoal={page.shortLabel} onClose={() => setEnquiryOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
