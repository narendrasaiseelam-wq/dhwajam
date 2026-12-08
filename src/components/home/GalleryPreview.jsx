import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ZoomIn } from "lucide-react";
import { GALLERY_PHOTOS } from "../../data/dhwajamData";
import LightboxModal from "../common/LightboxModal";

export default function GalleryPreview() {
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const previewItems = GALLERY_PHOTOS.slice(0, 6);

  return (
    <section className="bg-[#FAF8F5] border-b border-[#252A27]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
              ON THE FIELD, AROUND THE WORLD
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold text-[#173A2E] leading-tight">
              Moments from national camps, training floors, and competitions.
            </h2>
          </div>

          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#1F4E3D] hover:text-[#C88A4A] transition-colors shrink-0"
          >
            <span>Open full gallery</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {previewItems.map((item, idx) => (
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
                <div className="absolute bottom-3 right-3 w-8 h-8 bg-white/90 text-[#173A2E] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </div>
              </div>
              <div className="p-4">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#C88A4A]">
                  {item.category}
                </span>
                <h3 className="mt-1 font-heading text-base font-bold text-[#173A2E]">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      <LightboxModal
        items={previewItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </section>
  );
}
