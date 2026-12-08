import { useState } from "react";
import { ArrowUpRight, ZoomIn } from "lucide-react";
import { BRAND, GALLERY_ITEMS } from "../data/dhwajamData";
import LightboxModal from "./common/LightboxModal";

export default function PhotoGallery() {
  const [lightboxIdx, setLightboxIdx] = useState(null);

  return (
    <section id="gallery" className="bg-[#EEF3EF] border-b border-[#1F4E3D]/10 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
            AUTHENTIC SESSIONS
          </span>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold text-[#173A2E]">
            Inside the conditioning floor &amp; national camps.
          </h2>
        </div>

        {/* Clean Bento / Masonry Strip */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group text-left rounded-2xl bg-white border border-[#1F4E3D]/12 overflow-hidden hover:-translate-y-1 hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full bg-[#173A2E] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className={`w-full h-full object-cover ${item.objectPosition} group-hover:scale-103 transition-transform duration-500`}
                />
                <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/95 text-[#173A2E] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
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

        {/* Subtle Portfolio Link Note */}
        <div className="mt-8 pt-6 border-t border-[#1F4E3D]/10 flex justify-center sm:justify-start">
          <a
            href={BRAND.founderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1F4E3D] hover:text-[#C88A4A] transition-colors"
          >
            <span>
              View Coach Raju&apos;s international tournament &amp; athlete milestones at
              lomadaraju.com
            </span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </div>

      <LightboxModal
        items={GALLERY_ITEMS}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </section>
  );
}
