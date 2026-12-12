import { useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import DhwajamDifference from "./components/DhwajamDifference";
import AudienceSwitcher from "./components/AudienceSwitcher";
import RoadmapScrubber from "./components/RoadmapScrubber";
import StrengthEcosystem from "./components/StrengthEcosystem";
import FirstVisitPass from "./components/FirstVisitPass";
import LocationSection from "./components/LocationSection";
import LocationFooter from "./components/LocationFooter";
import PortalApp from "./components/PortalApp";

export default function App() {
  const [view, setView] = useState(() =>
    window.location.pathname === "/portal" ? "portal" : "public"
  );
  const [portalKey, setPortalKey] = useState(0);
  const [passGoal, setPassGoal] = useState("Back/Neck Relief");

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

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF8F5] text-[#252A27]">
        {view === "portal" ? (
          <PortalApp
            key={portalKey}
            onBackToWebsite={backToPublic}
          />
        ) : (
          <>
            <Navbar onOpenPortal={openPortal} onBookSession={() => scrollToPass()} />
            <main>
              <Hero onBookGoal={scrollToPass} />
              <DhwajamDifference />
              <RoadmapScrubber />
              <AudienceSwitcher onRequestPass={scrollToPass} />
              <StrengthEcosystem
                onOpenPortal={openPortal}
                onBookSession={() => scrollToPass()}
              />
              <FirstVisitPass goal={passGoal} onChangeGoal={setPassGoal} />
              <LocationSection />
            </main>
            <LocationFooter onOpenPortal={openPortal} />
          </>
        )}
      </div>
    </MotionConfig>
  );
}
