import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import DhwajamDifference from "./components/DhwajamDifference";
import Programs from "./components/Programs";
import RoadmapScrubber from "./components/RoadmapScrubber";
import StrengthEcosystem from "./components/StrengthEcosystem";
import FirstVisitPass from "./components/FirstVisitPass";
import LocationSection from "./components/LocationSection";
import LocationFooter from "./components/LocationFooter";
import PortalApp from "./components/PortalApp";
import RevealSection from "./components/RevealSection";
import { BRAND } from "./data/dhwajamData";

export default function App() {
  const [view, setView] = useState(() =>
    window.location.pathname === "/portal" ? "portal" : "public"
  );
  const [portalKey, setPortalKey] = useState(0);
  const [passGoal, setPassGoal] = useState("Back/Neck Relief");
  const [showMobileBar, setShowMobileBar] = useState(false);
  const [isBookInView, setIsBookInView] = useState(false);
  const [isFooterInView, setIsFooterInView] = useState(false);

  useEffect(() => {
    if (view !== "public") return undefined;

    const handleScroll = () => {
      setShowMobileBar(window.scrollY > 420);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    let bookObserver = null;
    let footerObserver = null;

    if ("IntersectionObserver" in window) {
      const bookEl = document.getElementById("book");
      if (bookEl) {
        bookObserver = new IntersectionObserver(
          (entries) => {
            setIsBookInView(entries[0]?.isIntersecting ?? false);
          },
          { threshold: 0.15 }
        );
        bookObserver.observe(bookEl);
      }

      const footerEl = document.querySelector("footer");
      if (footerEl) {
        footerObserver = new IntersectionObserver(
          (entries) => {
            setIsFooterInView(entries[0]?.isIntersecting ?? false);
          },
          { threshold: 0.1 }
        );
        footerObserver.observe(footerEl);
      }
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (bookObserver) bookObserver.disconnect();
      if (footerObserver) footerObserver.disconnect();
    };
  }, [view]);

  const openPortal = () => {
    setPortalKey((k) => k + 1);
    setView("portal");
    window.history.pushState({}, "", "/portal");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const backToPublic = () => {
    setView("public");
    window.history.pushState({}, "", "/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToPass = (goal = null) => {
    if (goal) setPassGoal(goal);
    if (view !== "public") {
      setView("public");
      window.history.pushState({}, "", "/");
      setTimeout(() => {
        document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    } else {
      document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const quickWhatsAppUrl = `https://wa.me/${BRAND.mobileRaw}?text=${encodeURIComponent(
    "Namaste Coach Lomada Raju, I would like to enquire about a 1-on-1 assessment session at Dhwajam."
  )}`;

  const mobileBarVisible = showMobileBar && !isBookInView && !isFooterInView;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF8F5] text-[#252A27]">
        {view === "portal" ? (
          <PortalApp
            key={portalKey}
            onBackToWebsite={backToPublic}
          />
        ) : (
          <div>
            <Navbar onOpenPortal={openPortal} onBookSession={() => scrollToPass()} />
            <main>
              <Hero />
              <RevealSection>
                <DhwajamDifference />
              </RevealSection>
              <div id="method" className="scroll-mt-20">
                <RevealSection>
                  <RoadmapScrubber />
                </RevealSection>
              </div>
              <RevealSection>
                <Programs onRequestPass={scrollToPass} />
              </RevealSection>
              <RevealSection>
                <StrengthEcosystem
                  onOpenPortal={openPortal}
                  onBookSession={() => scrollToPass()}
                />
              </RevealSection>
              <RevealSection>
                <FirstVisitPass goal={passGoal} onChangeGoal={setPassGoal} />
              </RevealSection>
              <RevealSection>
                <LocationSection />
              </RevealSection>
            </main>
            <LocationFooter onOpenPortal={openPortal} />

            {/* Mobile-Only Sticky Bottom Action Bar (auto-hides at #book and <footer>) */}
            <div
              className={`md:hidden fixed bottom-3 inset-x-3 z-40 rounded-full bg-[#173A2E]/95 backdrop-blur-md border border-[#C88A4A]/40 p-1.5 shadow-2xl flex items-center gap-2 transition-all duration-300 ${
                mobileBarVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4 pointer-events-none"
              }`}
            >
              <button
                type="button"
                onClick={() => scrollToPass()}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1F4E3D] text-white px-4 py-2.5 text-xs font-bold border border-white/15 cursor-pointer"
              >
                <span>Book 1-on-1</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C88A4A]" />
              </button>

              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full bg-[#C88A4A] text-[#173A2E] px-4 py-2.5 text-xs font-extrabold shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
