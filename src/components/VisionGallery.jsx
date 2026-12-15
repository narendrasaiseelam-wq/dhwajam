import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Compass, X, ZoomIn } from "lucide-react";
import { BRAND } from "../data/dhwajamData";

/* Non-identifiable training-form & facility photos only */
const SANCTUARY_GALLERY = [
  {
    id: "sg1",
    title: "Controlled Strength Technique",
    caption: "Focused strength work built around clean alignment and joint safety.",
    image: "/images/barbell-strength-session.jpg",
  },
  {
    id: "sg2",
    title: "Conditioning Floor",
    caption: "Structured 1-on-1 conditioning environment free from crowded gym rush.",
    image: "/images/academy-gym-conditioning.jpg",
  },
  {
    id: "sg3",
    title: "Outdoor Speed & Endurance",
    caption: "Open-air movement, agility, and stamina sessions.",
    image: "/images/academy-track-conditioning.jpg",
  },
  {
    id: "sg4",
    title: "Guided Recovery & Mobility",
    caption: "Post-session stretching and sports yoga to restore ease of movement.",
    image: "/images/court-recovery-stretch.jpg",
  },
];

export default function VisionGallery() {
  const [lightboxItem, setLightboxItem] = useState(null);

  return (
    <section
      id="vision"
      className="bg-[#EEF3EF]/65 border-b border-[#1F4E3D]/10 py-16 sm:py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        {/* Our Vision Statement */}
        <div className="rounded-2xl bg-white border border-[#1F4E3D]/12 shadow-xs p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#EEF3EF] text-[#1F4E3D] flex items-center justify-center">
              <Compass className="w-5 h-5 text-[#C88A4A]" />
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#173A2E]">
              Our vision
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <p className="text-base sm:text-lg font-medium text-[#173A2E] leading-relaxed">
              To make disciplined, science-backed strength training and sports yoga accessible in a
              calm, natural environment—so athletes perform longer and everyday people live
              stronger without pain.
            </p>
            <p className="text-sm text-[#252A27]/75 leading-relaxed">
              Every session inside Botanical Garden focuses on sustainable habits you can carry for
              life: moving cleanly, breathing deeply, eating simply, and recovering well.
            </p>
          </div>
        </div>

        {/* Sanctuary & Training Atmosphere Gallery Strip */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#173A2E]">
              Inside the training atmosphere
            </h3>
            <a
              href={BRAND.founderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#1F4E3D] hover:text-[#C88A4A] transition-colors"
            >
              <span>View Coach Raju&rsquo;s tournament milestones at lomadaraju.com</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SANCTUARY_GALLERY.map((item) => (
              <motion.button
                key={item.id}
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => setLightboxItem(item)}
                className="group text-left rounded-2xl overflow-hidden bg-white border border-[#1F4E3D]/10 shadow-xs hover:shadow-md transition-shadow cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF3EF]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 text-[#173A2E] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-xs">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </div>
                <div className="p-4 space-y-1">
                  <span className="block font-heading text-sm font-bold text-[#173A2E]">
                    {item.title}
                  </span>
                  <span className="block text-xs text-[#52635C] leading-snug">
                    {item.caption}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-[#173A2E]/80 backdrop-blur-xs p-4 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-2xl overflow-hidden bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image preview"
                className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-white/95 text-[#173A2E] flex items-center justify-center shadow-md cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="w-full max-h-[70vh] object-contain bg-[#FAF8F5]"
              />
              <div className="p-4 sm:p-5 bg-white border-t border-[#1F4E3D]/10">
                <p className="font-heading text-base font-bold text-[#173A2E]">
                  {lightboxItem.title}
                </p>
                <p className="text-xs sm:text-sm text-[#52635C] mt-0.5">
                  {lightboxItem.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
