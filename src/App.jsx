import { useState } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import IdeologySection from "./components/IdeologySection";
import MethodologySection from "./components/MethodologySection";
import ProgramsSection from "./components/ProgramsSection";
import GallerySection from "./components/GallerySection";
import FounderSection from "./components/FounderSection";
import AssessmentModal from "./components/AssessmentModal";

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalPreset, setModalPreset] = useState(null);
  const [modalSessionKey, setModalSessionKey] = useState(0);

  const openAssessmentModal = (preset = null) => {
    setModalPreset(preset);
    setModalSessionKey((k) => k + 1);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F6F3EC] text-[#1C241E]">
      <Navbar onBookAssessment={openAssessmentModal} />

      <main>
        <HeroSection onBookAssessment={openAssessmentModal} />
        <IdeologySection />
        <MethodologySection onBookAssessment={openAssessmentModal} />
        <ProgramsSection onBookAssessment={openAssessmentModal} />
        <GallerySection />
        <FounderSection onBookAssessment={openAssessmentModal} />
      </main>

      {modalOpen && (
        <AssessmentModal
          key={modalSessionKey}
          onClose={() => setModalOpen(false)}
          preset={modalPreset}
        />
      )}
    </div>
  );
}
