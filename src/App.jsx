import { useEffect, useState } from "react";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import GoalSelector from "./components/GoalSelector";
import PostureGallery from "./components/PostureGallery";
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
import MobileStickyBar from "./components/MobileStickyBar";
import RevealSection from "./components/RevealSection";
import { PASS_GOALS } from "./data/dhwajamData";

export default function App() {
  const [passGoal, setPassGoal] = useState(PASS_GOALS[3]); // Personal Training (1-on-1)

  useEffect(() => {
    if (window.location.pathname !== "/") {
      window.history.replaceState({}, "", "/");
    }
  }, []);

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

  const scrollToPass = (goal = null) => {
    if (goal) setPassGoal(goal);
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F4EF] text-[#1A1918]">
        <Navbar onBookSession={() => scrollToPass()} />
        <main>
          {/* 1. Hero 50/50 Split */}
          <Hero onBookSession={() => scrollToPass()} />

          {/* Interactive Goal Selector */}
          <RevealSection>
            <GoalSelector onSelectGoal={scrollToPass} />
          </RevealSection>

          {/* Posture & Strength in Focus (3-Column Visual Grid) */}
          <RevealSection>
            <PostureGallery />
          </RevealSection>

          {/* 2. About Dhwajam & Our Philosophy */}
          <RevealSection>
            <AboutPhilosophy onBookSession={scrollToPass} />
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

          {/* 6. Our Vision & Sanctuary Atmosphere */}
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
        <MobileStickyBar onBookSession={() => scrollToPass()} />
      </div>
    </MotionConfig>
  );
}
