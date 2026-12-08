import { useEffect, useState } from "react";
import { ZoomIn } from "lucide-react";
import PageTransition from "../components/common/PageTransition";
import LightboxModal from "../components/common/LightboxModal";
import { GALLERY_CATEGORIES, GALLERY_PHOTOS } from "../data/dhwajamData";

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    document.title = "Gallery — Dhwajam Strength & Conditioning Centre";
  }, []);

  const filteredPhotos =
    selectedCategory === "All"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((item) => item.category === selectedCategory);

  return (
    <PageTransition>
      <section className="bg-[#FAF8F5] border-b border-[#252A27]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
          <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
            GALLERY
          </span>
          <h1 className="mt-2 font-heading text-4xl sm:text-5xl font-extrabold text-[#173A2E] leading-tight max-w-3xl">
            Training floors, squad camps, and competition preparation.
          </h1>

          <div className="mt-8 flex flex-wrap gap-2">
            {GALLERY_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIdx(null);
                  }}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#1F4E3D] text-white border-[#1F4E3D]"
                      : "bg-white text-[#252A27] border-[#252A27]/15 hover:border-[#1F4E3D]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#FAF8F5] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPhotos.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group text-left bg-white border border-[#252A27]/12 overflow-hidden cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full bg-[#173A2E] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className={`w-full h-full object-cover ${item.objectPosition} group-hover:scale-103 transition-transform duration-500`}
                  />
                  <div className="absolute bottom-3 right-3 w-9 h-9 bg-white/95 text-[#173A2E] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>
                <div className="p-5">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#C88A4A]">
                    {item.category}
                  </span>
                  <h2 className="mt-1 font-heading text-lg font-bold text-[#173A2E]">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[#747B76] leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal
        items={filteredPhotos}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </PageTransition>
  );
}
