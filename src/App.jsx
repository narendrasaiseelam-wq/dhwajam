import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Navigation from "./components/Navigation";
import SanctuaryHero from "./components/SanctuaryHero";
import DiagnosticStudio from "./components/DiagnosticStudio";
import KineticMethod from "./components/KineticMethod";
import SanctuaryExperience from "./components/SanctuaryExperience";
import SanctuaryGallery from "./components/SanctuaryGallery";
import BookingDrawer from "./components/BookingDrawer";

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerPreset, setDrawerPreset] = useState(null);
  const [drawerKey, setDrawerKey] = useState(0);

  const openBookingDrawer = (preset = null) => {
    setDrawerPreset(preset);
    setDrawerKey((k) => k + 1);
    setDrawerOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F4F7F5] text-[#0D3B2E]">
      <Navigation onOpenDrawer={openBookingDrawer} />

      <main>
        <SanctuaryHero onOpenDrawer={openBookingDrawer} />
        <DiagnosticStudio onSendPrescription={openBookingDrawer} />
        <KineticMethod />
        <SanctuaryExperience onOpenDrawer={openBookingDrawer} />
        <SanctuaryGallery onOpenDrawer={openBookingDrawer} />
      </main>

      <AnimatePresence>
        {drawerOpen && (
          <BookingDrawer
            key={drawerKey}
            onClose={() => setDrawerOpen(false)}
            preset={drawerPreset}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
