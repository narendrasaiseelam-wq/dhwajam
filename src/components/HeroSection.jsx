import { useState, useEffect } from "react";
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Compass,
  MapPin,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { HERO_SLIDES } from "../data/dhwajamData";

export default function HeroSection({ onBookAssessment }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const current = HERO_SLIDES[activeSlide];

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F6F3EC] bg-sanctuary-grid border-b border-[#E5DEC9]"
    >
      {/* Subtle warm radial accents */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#D97706]/8 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[30rem] h-[30rem] rounded-full bg-[#1C241E]/5 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#E5DEC9] px-4 py-1.5 shadow-2xs">
              <MapPin className="w-3.5 h-3.5 text-[#B45309] shrink-0" />
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.14em] text-[#1C241E] uppercase">
                BOTANICAL GARDEN, GACHIBOWLI • HYDERABAD &amp; ONLINE
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-[#1C241E] leading-[1.06]">
              WHERE OLYMPIC SCIENCE MEETS{" "}
              <span className="text-[#B45309]">ANCIENT MOVEMENT.</span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-[#434D45] leading-relaxed max-w-xl">
              Founded by International S&amp;C Coach{" "}
              <strong className="font-semibold text-[#1C241E]">Lomada Raju</strong> — uniting{" "}
              <strong className="font-semibold text-[#1C241E]">
                15+ years of Olympic badminton conditioning
              </strong>
              , M.Sc. Sports Yoga therapy, and 13 years of national track discipline to build
              strong, pain-free bodies.
            </p>

            {/* 3 Visual Proof Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="flex items-center gap-2.5 rounded-xl bg-white border border-[#E5DEC9] px-3.5 py-3 shadow-2xs">
                <Award className="w-5 h-5 text-[#B45309] shrink-0" />
                <span className="text-xs font-bold text-[#1C241E] leading-snug">
                  15+ Years Olympic &amp; Elite S&amp;C
                </span>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl bg-white border border-[#E5DEC9] px-3.5 py-3 shadow-2xs">
                <ShieldCheck className="w-5 h-5 text-[#B45309] shrink-0" />
                <span className="text-xs font-bold text-[#1C241E] leading-snug">
                  M.Sc. Yoga + NIS Patiala Certified
                </span>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl bg-white border border-[#E5DEC9] px-3.5 py-3 shadow-2xs">
                <Sparkles className="w-5 h-5 text-[#B45309] shrink-0" />
                <span className="text-xs font-bold text-[#1C241E] leading-snug">
                  1-on-1 Sanctuary &amp; Online Coaching
                </span>
              </div>
            </div>

            {/* 2 Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onBookAssessment()}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1C241E] hover:bg-[#B45309] text-[#F6F3EC] px-7 py-4 text-sm sm:text-base font-bold transition-all shadow-md hover:shadow-lg cursor-pointer"
              >
                <span>Start Your Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#methodology"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-[#EDE8DC] text-[#1C241E] border border-[#E5DEC9] px-6 py-4 text-sm sm:text-base font-bold transition-colors"
              >
                <Compass className="w-4 h-4 text-[#B45309]" />
                <span>Explore the 9-Step System</span>
              </a>
            </div>
          </div>

          {/* Right Column: 3-Second Auto-Playing Uncropped Visual Showcase */}
          <div
            className="lg:col-span-6"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="rounded-3xl bg-[#1C241E] border border-[#1C241E] p-3 sm:p-4 shadow-2xl">
              {/* Top Bar of Showcase */}
              <div className="flex items-center justify-between px-2 pb-3 text-xs text-[#E5DEC9]/90">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#D97706] animate-pulse" />
                  <span className="font-bold tracking-[0.14em] uppercase text-[#F6F3EC]">
                    {current.stepTag}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setIsPaused((p) => !p)}
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                    aria-label={isPaused ? "Resume slideshow" : "Pause slideshow"}
                  >
                    {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Uncropped Image Stage */}
              <div className="relative h-[300px] sm:h-[380px] w-full rounded-2xl overflow-hidden bg-[#121814] border border-white/10 flex items-center justify-center">
                <img
                  key={current.id}
                  src={current.image}
                  alt={current.title}
                  className="w-full h-full object-contain transition-opacity duration-500"
                />
              </div>

              {/* 3-Second Progress Bar */}
              <div className="mt-3 h-1 w-full bg-white/15 rounded-full overflow-hidden">
                {!isPaused && (
                  <div
                    key={`${current.id}-progress`}
                    className="h-full bg-[#D97706] animate-slide-progress"
                  />
                )}
                {isPaused && (
                  <div
                    className="h-full bg-[#D97706] transition-all"
                    style={{ width: `${((activeSlide + 1) / HERO_SLIDES.length) * 100}%` }}
                  />
                )}
              </div>

              {/* Live Step Caption + Dots */}
              <div className="mt-3 px-2 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <h2 className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                    {current.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#E5DEC9]/80 mt-0.5 leading-snug">
                    {current.caption}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0 pb-1">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`View slide ${idx + 1}: ${slide.title}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === activeSlide
                          ? "w-7 bg-[#D97706]"
                          : "w-2 bg-white/30 hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
