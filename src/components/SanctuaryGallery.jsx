import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import {
  GALLERY_FILTERS,
  SANCTUARY_BRAND,
  SANCTUARY_GALLERY,
} from "../data/sanctuaryData";

export default function SanctuaryGallery({ onOpenDrawer }) {
  const [activeFilter, setActiveFilter] = useState("All Moments");
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const items =
    activeFilter === "All Moments"
      ? SANCTUARY_GALLERY
      : SANCTUARY_GALLERY.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") setLightboxIdx((prev) => (prev + 1) % items.length);
      if (e.key === "ArrowLeft")
        setLightboxIdx((prev) => (prev - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, items.length]);

  const activePhoto = lightboxIdx !== null ? items[lightboxIdx] : null;

  return (
    <>
      <section id="gallery" className="py-20 sm:py-28 bg-[#E6EFEA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header + Filter Pills */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
          >
            <div className="max-w-2xl">
              <span className="font-telemetry text-[11px] font-bold tracking-[0.2em] uppercase text-[#1B6B50]">
                CHAPTER 05 • SANCTUARY VISUAL ARCHIVE
              </span>
              <h2 className="mt-2 font-editorial text-4xl sm:text-5xl font-semibold text-[#0D3B2E] leading-[1.08]">
                Authentic Moments of Strength &amp; Stillness.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {GALLERY_FILTERS.map((filter) => {
                const active = filter === activeFilter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => {
                      setActiveFilter(filter);
                      setLightboxIdx(null);
                    }}
                    className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                      active
                        ? "bg-[#0D3B2E] text-[#F4F7F5] border-[#0D3B2E] shadow-xs"
                        : "bg-white/85 text-[#0D3B2E]/75 border-[#0D3B2E]/12 hover:border-[#1B6B50] hover:text-[#0D3B2E]"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Editorial Masonry Gallery */}
          <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {items.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45 }}
                onClick={() => setLightboxIdx(idx)}
                className="break-inside-avoid w-full text-left group rounded-3xl overflow-hidden bg-white border border-[#0D3B2E]/12 shadow-xs hover:shadow-xl hover:border-[#C59B27]/60 transition-all cursor-pointer block"
              >
                <div className={`relative w-full ${item.aspect} bg-[#144D3D] overflow-hidden`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className={`w-full h-full object-cover ${item.objectPosition} group-hover:scale-103 transition-transform duration-700`}
                  />
                  <div className="absolute top-3.5 left-3.5 rounded-full bg-[#0D3B2E]/85 backdrop-blur-sm border border-[#C59B27]/30 px-3 py-1">
                    <span className="font-telemetry text-[9px] font-bold uppercase tracking-wider text-[#F4F7F5]">
                      {item.category}
                    </span>
                  </div>
                  <div className="absolute bottom-3.5 right-3.5 w-9 h-9 rounded-full bg-[#F4F7F5]/95 text-[#0D3B2E] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  <h3 className="font-editorial text-xl font-semibold text-[#0D3B2E] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#0D3B2E]/65 mt-1">{item.meta}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Serene Botanical Emerald Footer (padded for Floating Bottom Dock) */}
      <footer className="bg-[#0D3B2E] text-[#E6EFEA] border-t border-[#C59B27]/20 pt-14 pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#F4F7F5] border border-[#C59B27]/40 p-1 flex items-center justify-center">
              <img src={SANCTUARY_BRAND.logo} alt="Dhwajam" className="w-full h-full object-contain" />
            </div>
            <div>
              <span className="block font-editorial text-xl font-semibold tracking-[0.14em] text-white">
                {SANCTUARY_BRAND.name}
              </span>
              <span className="block font-telemetry text-[10px] tracking-[0.16em] text-[#C59B27] uppercase">
                {SANCTUARY_BRAND.locationTag}
              </span>
            </div>
          </div>

          <p className="text-xs text-[#E6EFEA]/75 text-center md:text-left max-w-md">
            {SANCTUARY_BRAND.addressFull}
          </p>

          <div className="flex items-center gap-5 text-xs font-semibold">
            <a
              href={SANCTUARY_BRAND.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#C59B27] transition-colors"
            >
              <span>Coach Archive</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => onOpenDrawer()}
              className="rounded-full bg-[#1B6B50] hover:bg-[#C59B27] hover:text-[#0D3B2E] text-[#F4F7F5] px-4 py-2 transition-colors cursor-pointer"
            >
              Book Private Session
            </button>
          </div>
        </div>
      </footer>

      {/* Deep Botanical Emerald Lightbox (Zero Black Backgrounds) */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-[#0D3B2E]/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          <div
            className="relative max-w-5xl w-full rounded-3xl bg-[#144D3D] border border-[#C59B27]/30 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <div>
                <span className="font-telemetry text-[10px] font-bold uppercase tracking-[0.16em] text-[#C59B27]">
                  {activePhoto.category}
                </span>
                <h4 className="font-editorial text-xl sm:text-2xl font-semibold text-white">
                  {activePhoto.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="p-2 rounded-full bg-[#0D3B2E]/80 hover:bg-[#1B6B50] text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative h-[58vh] sm:h-[68vh] bg-[#0D3B2E] flex items-center justify-center p-3">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="max-h-full max-w-full object-contain rounded-xl"
              />

              <button
                type="button"
                onClick={() => setLightboxIdx((prev) => (prev - 1 + items.length) % items.length)}
                aria-label="Previous moment"
                className="absolute left-3 sm:left-5 p-2.5 rounded-full bg-[#144D3D]/90 hover:bg-[#C59B27] hover:text-[#0D3B2E] text-white border border-white/15 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setLightboxIdx((prev) => (prev + 1) % items.length)}
                aria-label="Next moment"
                className="absolute right-3 sm:right-5 p-2.5 rounded-full bg-[#144D3D]/90 hover:bg-[#C59B27] hover:text-[#0D3B2E] text-white border border-white/15 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 py-3.5 flex items-center justify-between text-xs text-[#E6EFEA]/85 border-t border-white/10">
              <span>{activePhoto.meta}</span>
              <span className="font-telemetry text-[#C59B27]">
                {lightboxIdx + 1} / {items.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
