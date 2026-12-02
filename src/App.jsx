import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Navigation from "./components/Navigation";
import SanctuaryHero from "./components/SanctuaryHero";
import SanctuaryExperience from "./components/SanctuaryExperience";
import ProgramsGrid from "./components/ProgramsGrid";
import KineticMethod from "./components/KineticMethod";
import SuccessStories from "./components/SuccessStories";
import LocationAndCta from "./components/LocationAndCta";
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
        <SanctuaryExperience onOpenDrawer={openBookingDrawer} />
        <ProgramsGrid onBookTrack={openBookingDrawer} />
        <KineticMethod />
        <SuccessStories />
        <LocationAndCta onOpenDrawer={openBookingDrawer} />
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
