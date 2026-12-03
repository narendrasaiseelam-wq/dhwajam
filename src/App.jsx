import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Navigation from "./components/Navigation";
import KineticHero from "./components/KineticHero";
import WorkflowStrip from "./components/WorkflowStrip";
import ProgramsGrid from "./components/ProgramsGrid";
import KineticMethod from "./components/KineticMethod";
import VisitSanctuary from "./components/VisitSanctuary";
import MemberPortalPrototype from "./components/MemberPortalPrototype";
import BookingDrawer from "./components/BookingDrawer";

export default function App() {
  const [activeView, setActiveView] = useState("public");
  const [portalRole, setPortalRole] = useState("member");
  const [portalKey, setPortalKey] = useState(0);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerPreset, setDrawerPreset] = useState(null);
  const [drawerKey, setDrawerKey] = useState(0);

  const openBookingDrawer = (preset = null) => {
    setDrawerPreset(preset);
    setDrawerKey((k) => k + 1);
    setDrawerOpen(true);
  };

  const openPortal = (role = "member") => {
    setPortalRole(role);
    setPortalKey((k) => k + 1);
    setActiveView("portal");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const switchView = (view) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#121417] text-[#F4F6F8]">
      <Navigation
        activeView={activeView}
        onSwitchView={switchView}
        onOpenDrawer={openBookingDrawer}
      />

      {activeView === "portal" ? (
        <MemberPortalPrototype
          key={portalKey}
          initialRole={portalRole}
          onBackToPublic={() => switchView("public")}
        />
      ) : (
        <main>
          <KineticHero onOpenDrawer={openBookingDrawer} onOpenPortal={openPortal} />
          <WorkflowStrip />
          <ProgramsGrid onBookTrack={openBookingDrawer} />
          <KineticMethod />
          <VisitSanctuary onOpenDrawer={openBookingDrawer} onOpenPortal={openPortal} />
        </main>
      )}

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
