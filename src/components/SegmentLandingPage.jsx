import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import Navbar from "./Navbar";
import LocationFooter from "./LocationFooter";
import { BRAND } from "../data/dhwajamData";
import { HOME_SEO, SEGMENT_PAGES } from "../data/segmentPages";
import { trackWhatsAppClick } from "../utils/trackEvent";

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
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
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
      <Navbar
        onBookSession={() => {
          trackWhatsAppClick(page.trackingKey, page.path);
          window.open(whatsappUrl, "_blank", "noopener,noreferrer");
        }}
      />

      <main className="flex-1">
        {/* Segment Hero Split */}
        <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[calc(100vh-4.5rem)] lg:max-h-[760px] w-full bg-[#F7F4EF] border-b border-[#D8D1C7] overflow-hidden">
          <div className="flex flex-col justify-between px-6 md:px-12 lg:px-16 py-10 sm:py-12">
            <div className="max-w-[580px] space-y-5">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#595550] hover:text-[#8E2430] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Dhwajam Home</span>
              </Link>

              <div className="inline-flex items-center gap-2 rounded-full border border-[#D8D1C7] bg-[#F1ECE4]/80 px-3.5 py-1.5 text-[10.5px] font-semibold tracking-[0.12em] uppercase text-[#595550]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8E2430]" />
                <span>{page.eyebrow}</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.6rem] font-bold uppercase leading-[0.98] tracking-[-0.01em] text-[#1A1918]">
                <span className="block">{page.h1Line1}</span>
                <span className="block text-[#8E2430]">{page.h1Line2}</span>
              </h1>

              <p className="text-[15px] sm:text-base text-[#595550] leading-[1.65]">
                {page.intro}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <motion.a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleOpenWhatsApp}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2 bg-[#8E2430] hover:bg-[#701B25] text-white px-6 py-3.5 rounded-md text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{page.ctaLabel}</span>
                </motion.a>

                <Link
                  to="/#programs"
                  className="inline-flex items-center justify-center gap-2 bg-transparent border border-[#D8D1C7] text-[#1A1918] px-5 py-3.5 rounded-md text-sm font-medium hover:bg-[#F1ECE4] transition-colors"
                >
                  <span>Explore All Programs</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-[#D8D1C7] flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10.5px] font-semibold tracking-[0.11em] uppercase text-[#595550]">
              <span>Botanical Garden, Hyderabad</span>
              <span className="hidden sm:inline text-[#D8D1C7]">|</span>
              <span>SAI &amp; NIS Patiala Certified</span>
              <span className="hidden sm:inline text-[#D8D1C7]">|</span>
              <span>1-on-1 Assessment &bull; Supervised Training</span>
            </div>
          </div>

          <div className="relative w-full h-[360px] sm:h-[460px] lg:h-full overflow-hidden lg:border-l border-t lg:border-t-0 border-[#D8D1C7] bg-[#1A1918]">
            <img
              src={page.image}
              alt={page.imageAlt}
              className={`w-full h-full ${page.imageObjectPos}`}
            />
          </div>
        </section>

        {/* 3 Concise Real-World Facts / Benefits */}
        <section className="bg-[#F1ECE4] border-b border-[#D8D1C7] py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
            <div className="max-w-2xl space-y-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8E2430]">
                Key Outcomes
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#1A1918]">
                Why athletes and families choose Dhwajam for {page.shortLabel}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {page.facts.map((fact) => (
                <div
                  key={fact.number}
                  className="rounded-xl bg-[#F7F4EF] border border-[#D8D1C7] p-6 sm:p-7 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <CheckCircle2 className="w-5 h-5 text-[#8E2430]" />
                    <span className="text-xs font-bold text-[#8E2430]">{fact.number}</span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#1A1918]">{fact.title}</h3>
                  <p className="text-sm text-[#595550] leading-relaxed">{fact.detail}</p>
                </div>
              ))}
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
    </div>
  );
}
