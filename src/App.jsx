import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig } from "framer-motion";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import EnquiryModal from "./components/common/EnquiryModal";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ProgramsPage from "./pages/ProgramsPage";
import RoadmapPage from "./pages/RoadmapPage";
import FounderPage from "./pages/FounderPage";
import GalleryPage from "./pages/GalleryPage";
import ContactPage from "./pages/ContactPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

export default function App() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [presetProgram, setPresetProgram] = useState(null);
  const [modalKey, setModalKey] = useState(0);

  const openEnquiry = (programName = null) => {
    setPresetProgram(programName);
    setModalKey((k) => k + 1);
    setEnquiryOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#252A27]">
          <Navbar onOpenEnquiry={openEnquiry} />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage onOpenEnquiry={openEnquiry} />} />
              <Route path="/about" element={<AboutPage onOpenEnquiry={openEnquiry} />} />
              <Route path="/programs" element={<ProgramsPage onOpenEnquiry={openEnquiry} />} />
              <Route path="/roadmap" element={<RoadmapPage onOpenEnquiry={openEnquiry} />} />
              <Route path="/founder" element={<FounderPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </main>

          <Footer />

          <AnimatePresence>
            {enquiryOpen && (
              <EnquiryModal
                key={modalKey}
                onClose={() => setEnquiryOpen(false)}
                presetProgram={presetProgram}
              />
            )}
          </AnimatePresence>
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
