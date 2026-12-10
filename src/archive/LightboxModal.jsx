import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export default function LightboxModal({ items, activeIndex, onClose, onNavigate }) {
  const touchStartX = useRef(null);
  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((activeIndex + 1) % items.length);
      if (e.key === "ArrowLeft") onNavigate((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, items.length, onClose, onNavigate]);

  if (!activeItem) return null;

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 45) {
      if (diff < 0) {
        onNavigate((activeIndex + 1) % items.length);
      } else {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    }
    touchStartX.current = null;
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#173A2E]/95 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.title}
    >
      <div
        className="relative max-w-5xl w-full bg-[#252A27] border border-white/15 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#C88A4A]">
              {activeItem.category}
            </span>
            <h3 className="font-heading text-lg font-bold text-white">{activeItem.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image viewer"
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative h-[58vh] sm:h-[68vh] bg-[#161917] flex items-center justify-center p-3">
          <img
            src={activeItem.image}
            alt={activeItem.title}
            className="max-h-full max-w-full object-contain"
          />

          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous image"
            className="absolute left-3 sm:left-5 p-2.5 bg-[#173A2E]/85 hover:bg-[#1F4E3D] text-white border border-white/15 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            aria-label="Next image"
            className="absolute right-3 sm:right-5 p-2.5 bg-[#173A2E]/85 hover:bg-[#1F4E3D] text-white border border-white/15 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 py-3.5 flex items-center justify-between gap-4 text-xs sm:text-sm text-[#EEF3EF]/85 border-t border-white/10">
          <span>{activeItem.caption}</span>
          <span className="font-semibold text-[#C88A4A] shrink-0">
            {activeIndex + 1} / {items.length}
          </span>
        </div>
      </div>
    </div>
  );
}
