import { useEffect, useRef, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Lenis from "lenis";
import { AnimatePresence, MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import GoalSelector from "./components/GoalSelector";
import TrainingZones from "./components/TrainingZones";
import AboutPhilosophy from "./components/AboutPhilosophy";
import GymVsDhwajam from "./components/GymVsDhwajam";
import Programs from "./components/Programs";
import FirstSessionTimeline from "./components/FirstSessionTimeline";
import TrainingSystem from "./components/TrainingSystem";
import FounderAndTrainers from "./components/FounderAndTrainers";
import Testimonials from "./components/Testimonials";
import VisionGallery from "./components/VisionGallery";
import LocationSection from "./components/LocationSection";
import LocationFooter from "./components/LocationFooter";
import MobileStickyBar from "./components/MobileStickyBar";
import EnquiryModal from "./components/EnquiryModal";
import RevealSection from "./components/RevealSection";
import SegmentLandingPage from "./components/SegmentLandingPage";
import { HOME_SEO, SEGMENT_PAGES } from "./data/segmentPages";

function HomePage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [enquiryGoal, setEnquiryGoal] = useState("");
  const lenisRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    document.title = HOME_SEO.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", HOME_SEO.description);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", HOME_SEO.canonical);
  }, []);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [location.hash]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = null;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Automatically pause Lenis whenever a modal or mobile drawer is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (enquiryOpen || mobileMenuOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [enquiryOpen, mobileMenuOpen]);

  const openEnquiry = (goal = "") => {
    setEnquiryGoal(typeof goal === "string" ? goal : "");
    setEnquiryOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F7F4EF] text-[#1A1918] overflow-x-hidden">
      <Navbar
        onBookSession={() => openEnquiry()}
        onMobileMenuChange={setMobileMenuOpen}
      />
      <main>
        {/* Hero — Warm Bone (#F7F4EF) */}
        <Hero onBookSession={() => openEnquiry()} />

        {/* Goal Selector — Warm Bone (#F7F4EF) */}
        <RevealSection>
          <GoalSelector onSelectGoal={openEnquiry} />
        </RevealSection>

        {/* Training Zones — Dark Charcoal (#141312) */}
        <RevealSection>
          <TrainingZones />
        </RevealSection>

        {/* About & Who We Help — Warm Bone (#F7F4EF) */}
        <RevealSection>
          <AboutPhilosophy onBookSession={openEnquiry} />
        </RevealSection>

        {/* Regular Gym vs. Dhwajam S&C — Warm Bone (#F7F4EF) */}
        <RevealSection>
          <GymVsDhwajam onBookSession={() => openEnquiry()} />
        </RevealSection>

        {/* Programs — Soft Chalk (#F1ECE4) */}
        <RevealSection>
          <Programs onRequestPass={openEnquiry} />
        </RevealSection>

        {/* Inside Your First 60 Minutes — Warm Bone (#F7F4EF) */}
        <RevealSection>
          <FirstSessionTimeline />
        </RevealSection>

        {/* 5-Step Training Model — Soft Chalk (#F1ECE4) */}
        <RevealSection>
          <TrainingSystem onBookSession={() => openEnquiry()} />
        </RevealSection>

        {/* Founder Spotlight — Dark Charcoal (#141312) */}
        <RevealSection>
          <FounderAndTrainers />
        </RevealSection>

        {/* Member Reviews — Warm Bone (#F7F4EF) */}
        <RevealSection>
          <Testimonials />
        </RevealSection>

        {/* Vision & Sanctuary Atmosphere — Soft Chalk (#F1ECE4) */}
        <RevealSection>
          <VisionGallery />
        </RevealSection>

        {/* Location & 01–08 Crimson FAQ — Warm Bone + #8E2430 */}
        <RevealSection>
          <LocationSection />
        </RevealSection>
      </main>
      <LocationFooter />
      <MobileStickyBar onBookSession={() => openEnquiry()} />

      <AnimatePresence>
        {enquiryOpen && (
          <EnquiryModal initialGoal={enquiryGoal} onClose={() => setEnquiryOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          {SEGMENT_PAGES.map((page) => (
            <Route
              key={page.path}
              path={page.path}
              element={<SegmentLandingPage key={page.path} page={page} />}
            />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
