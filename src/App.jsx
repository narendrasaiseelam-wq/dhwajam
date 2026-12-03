import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhoWeHelp from "./components/WhoWeHelp";
import JourneyFlow from "./components/JourneyFlow";
import LocationSection from "./components/LocationSection";
import PortalApp from "./components/PortalApp";
import BookingDrawer from "./components/BookingDrawer";

export default function App() {
  const [view, setView] = useState("website");
  const [portalTab, setPortalTab] = useState("member");
  const [portalKey, setPortalKey] = useState(0);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPreset, setBookingPreset] = useState(null);
  const [bookingKey, setBookingKey] = useState(0);

  const openPortal = (tab = "member") => {
    setPortalTab(tab);
    setPortalKey((k) => k + 1);
    setView("portal");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openBooking = (preset = null) => {
    setBookingPreset(preset);
    setBookingKey((k) => k + 1);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C2B25]">
      {view === "portal" ? (
        <PortalApp
          key={portalKey}
          initialTab={portalTab}
          onBackToWebsite={() => {
            setView("website");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />
      ) : (
        <>
          <Navbar onOpenPortal={openPortal} onOpenBooking={openBooking} />
          <main>
            <Hero onOpenBooking={openBooking} onOpenPortal={openPortal} />
            <WhoWeHelp onSelectPlan={openBooking} />
            <JourneyFlow onOpenBooking={openBooking} onOpenPortal={openPortal} />
            <LocationSection onOpenBooking={openBooking} onOpenPortal={openPortal} />
          </main>
        </>
      )}

      <AnimatePresence>
        {bookingOpen && (
          <BookingDrawer
            key={bookingKey}
            onClose={() => setBookingOpen(false)}
            preset={bookingPreset}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
