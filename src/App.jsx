import { useEffect, useState } from "react";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import GoalSelector from "./components/GoalSelector";
import AboutPhilosophy from "./components/AboutPhilosophy";
import GymVsDhwajam from "./components/GymVsDhwajam";
import Programs from "./components/Programs";
import FirstSessionTimeline from "./components/FirstSessionTimeline";
import TrainingSystem from "./components/TrainingSystem";
import FounderAndTrainers from "./components/FounderAndTrainers";
import VisionGallery from "./components/VisionGallery";
import FirstVisitPass from "./components/FirstVisitPass";
import LocationSection from "./components/LocationSection";
import LocationFooter from "./components/LocationFooter";
import RevealSection from "./components/RevealSection";
import { BRAND, PASS_GOALS } from "./data/dhwajamData";

export default function App() {
  const [passGoal, setPassGoal] = useState(PASS_GOALS[3]); // Personal Training (1-on-1)
  const [showMobileBar, setShowMobileBar] = useState(false);
  const [isBookInView, setIsBookInView] = useState(false);
  const [isFooterInView, setIsFooterInView] = useState(false);

  // Redirect any stray /portal visits cleanly back to /
  useEffect(() => {
    if (window.location.pathname !== "/") {
      window.history.replaceState({}, "", "/");
    }
  }, []);

  // Weighted, editorial inertial scrolling via Lenis (respects prefers-reduced-motion)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = null;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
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
  }, []);

  const scrollToPass = (goal = null) => {
    if (goal) setPassGoal(goal);
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
  };

  const quickWhatsAppUrl = `https://wa.me/${BRAND.mobileRaw}?text=${encodeURIComponent(
    "Namaste Coach Lomada Raju, I would like to enquire about a 1-on-1 assessment session at Dhwajam."
  )}`;

  const mobileBarVisible = showMobileBar && !isBookInView && !isFooterInView;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF8F5] text-[#252A27]">
        <Navbar onBookSession={() => scrollToPass()} />
        <main>
          {/* 1. Hero */}
          <Hero onBookSession={() => scrollToPass()} />

          {/* Interactive Goal Selector */}
          <RevealSection>
            <GoalSelector onSelectGoal={scrollToPass} />
          </RevealSection>

          {/* 2. About Dhwajam & Our Philosophy */}
          <RevealSection>
            <AboutPhilosophy />
          </RevealSection>

          {/* Typical Crowded Gym vs. Dhwajam 1-on-1 */}
          <RevealSection>
            <GymVsDhwajam onBookSession={() => scrollToPass()} />
          </RevealSection>

          {/* 3. Our 5 Training Programs */}
          <RevealSection>
            <Programs onRequestPass={scrollToPass} />
          </RevealSection>

          {/* Inside Your First 60 Minutes Time-Bar */}
          <RevealSection>
            <FirstSessionTimeline />
          </RevealSection>

          {/* 4. The 5-Step Training Model */}
          <RevealSection>
            <TrainingSystem />
          </RevealSection>

          {/* 5. Meet the Founder & Trainers */}
          <RevealSection>
            <FounderAndTrainers />
          </RevealSection>

          {/* 6. Our Vision & Sanctuary Gallery */}
          <RevealSection>
            <VisionGallery />
          </RevealSection>

          {/* 7. First-Visit 1-on-1 Pass & Botanical Garden Location */}
          <RevealSection>
            <FirstVisitPass goal={passGoal} onChangeGoal={setPassGoal} />
          </RevealSection>
          <RevealSection>
            <LocationSection />
          </RevealSection>
        </main>
        <LocationFooter />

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
    </MotionConfig>
  );
}
