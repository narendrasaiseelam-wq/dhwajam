import { useEffect } from "react";
import PageTransition from "../components/common/PageTransition";
import HeroSection from "../components/home/HeroSection";
import IntroSection from "../components/home/IntroSection";
import ProgramsPreview from "../components/home/ProgramsPreview";
import MethodologySection from "../components/home/MethodologySection";
import WhyDhwajamSection from "../components/home/WhyDhwajamSection";
import FounderPreview from "../components/home/FounderPreview";
import GalleryPreview from "../components/home/GalleryPreview";
import FaqSection from "../components/home/FaqSection";
import FinalCtaSection from "../components/home/FinalCtaSection";

export default function HomePage({ onOpenEnquiry }) {
  useEffect(() => {
    document.title =
      "DHWAJAM — Strength & Conditioning Centre | Coach Lomada Raju";
  }, []);

  return (
    <PageTransition>
      <HeroSection onOpenEnquiry={onOpenEnquiry} />
      <IntroSection />
      <ProgramsPreview onOpenEnquiry={onOpenEnquiry} />
      <MethodologySection />
      <WhyDhwajamSection />
      <FounderPreview />
      <GalleryPreview />
      <FaqSection />
      <FinalCtaSection onOpenEnquiry={onOpenEnquiry} />
    </PageTransition>
  );
}
