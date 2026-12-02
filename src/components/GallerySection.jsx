import { useState, useEffect } from "react";
import { ArrowUpRight, Award, ChevronLeft, ChevronRight, Newspaper, X, ZoomIn } from "lucide-react";
import { BRAND, GALLERY_CATEGORIES, GALLERY_ITEMS } from "../data/dhwajamData";

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems =
    selectedCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeLightbox = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[#FFFFFF] border-b border-[#E5DEC9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold tracking-[0.18em] uppercase text-[#B45309] mb-2">
              REAL TRAINING • ZERO STOCK PHOTOS
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1C241E] tracking-tight leading-tight">
              Inside the Conditioning Floor &amp; National Camps
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#1C241E] text-white border-[#1C241E]"
                      : "bg-[#F6F3EC] text-[#434D45] border-[#E5DEC9] hover:border-[#B45309] hover:text-[#1C241E]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Grid */}
        <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group text-left rounded-2xl overflow-hidden bg-[#F6F3EC] border border-[#E5DEC9] hover:border-[#B45309]/60 shadow-2xs hover:shadow-lg transition-all cursor-pointer flex flex-col"
            >
              <div className="relative h-60 w-full bg-[#1C241E] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className={`w-full h-full object-cover ${item.objectPosition} group-hover:scale-104 transition-transform duration-500`}
                />
                <div className="absolute top-3 left-3 rounded-full bg-[#1C241E]/85 backdrop-blur-xs text-[#F6F3EC] px-3 py-1 text-[10px] font-bold uppercase tracking-wider border border-white/15">
                  {item.category}
                </div>
                <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#1C241E] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <ZoomIn className="w-4 h-4" />
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-display text-base font-bold text-[#1C241E] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-[#5A635C] mt-1">{item.location}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Verified Media & Recognition Strip */}
        <div className="mt-14 rounded-3xl bg-[#F6F3EC] border border-[#E5DEC9] p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-5">
            <Award className="w-4 h-4 text-[#B45309]" />
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#B45309]">
              VERIFIED MEDIA &amp; STATE RECOGNITION
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Press Proof 1: Sportstar (The Hindu) */}
            <div className="rounded-2xl bg-white border border-[#E5DEC9] p-5 flex flex-col sm:flex-row gap-5 items-center">
              <div className="w-full sm:w-36 h-36 rounded-xl overflow-hidden bg-[#1C241E] shrink-0">
                <img
                  src="/images/thulasimathi-medal-reunion.jpg"
                  alt="Thulasimathi Murugesan reuniting with Coach Lomada Raju after Paris 2024 Paralympic Silver"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="flex-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#B45309]">
                  <Newspaper className="w-3.5 h-3.5" />
                  <span>SPORTSTAR • THE HINDU</span>
                </div>
                <h3 className="font-display text-lg font-extrabold text-[#1C241E] mt-1 leading-snug">
                  Paris 2024 Paralympic Silver Medallist Reunion Feature
                </h3>
                <p className="text-xs sm:text-sm text-[#5A635C] mt-1.5 leading-relaxed">
                  Thulasimathi Murugesan celebrates her historic Paris 2024 Paralympic Silver
                  medal with trainer Lomada Raju at Gopichand Academy.
                </p>
                <a
                  href={BRAND.sportstarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1C241E] hover:text-[#B45309] transition-colors"
                >
                  <span>Read Verified Sportstar Article</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Press Proof 2: Raj Bhavan Felicitation */}
            <div className="rounded-2xl bg-white border border-[#E5DEC9] p-5 flex flex-col sm:flex-row gap-5 items-center">
              <div className="w-full sm:w-36 h-36 rounded-xl overflow-hidden bg-[#1C241E] shrink-0">
                <img
                  src="/images/governor-raj-bhavan.jpg"
                  alt="Raj Bhavan Felicitation by Hon'ble Governor of Telangana"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="flex-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#B45309]">
                  <Award className="w-3.5 h-3.5" />
                  <span>RAJ BHAVAN • TELANGANA</span>
                </div>
                <h3 className="font-display text-lg font-extrabold text-[#1C241E] mt-1 leading-snug">
                  Felicitation by Hon&apos;ble Governor of Telangana
                </h3>
                <p className="text-xs sm:text-sm text-[#5A635C] mt-1.5 leading-relaxed">
                  Honoured at Raj Bhavan, Hyderabad for national contributions to Indian
                  badminton, Paralympic excellence, and athlete conditioning.
                </p>
                <span className="mt-3 inline-block text-xs font-bold text-[#B45309]">
                  Official State Honour • Hyderabad
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Crisp Lightbox Modal */}
      {activeLightbox && (
        <div
          className="fixed inset-0 z-50 bg-[#1C241E]/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.title}
        >
          <div
            className="relative max-w-5xl w-full bg-[#121814] border border-white/15 rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#D97706]">
                  {activeLightbox.category}
                </span>
                <h4 className="font-display text-base sm:text-lg font-bold text-white">
                  {activeLightbox.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative h-[58vh] sm:h-[68vh] bg-black flex items-center justify-center p-3">
              <img
                src={activeLightbox.image}
                alt={activeLightbox.title}
                className="max-h-full max-w-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length)
                }
                className="absolute left-3 sm:left-5 p-2.5 rounded-full bg-[#1C241E]/85 hover:bg-[#B45309] text-white border border-white/15 transition-colors cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setLightboxIndex((prev) => (prev + 1) % filteredItems.length)}
                className="absolute right-3 sm:right-5 p-2.5 rounded-full bg-[#1C241E]/85 hover:bg-[#B45309] text-white border border-white/15 transition-colors cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 py-3.5 flex items-center justify-between text-xs sm:text-sm text-[#E5DEC9]/80 border-t border-white/10">
              <span>{activeLightbox.location}</span>
              <span className="font-semibold text-white">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
