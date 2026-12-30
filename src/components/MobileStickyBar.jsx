import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";

export default function MobileStickyBar({ onBookSession }) {
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY >= 260);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.div
      initial={false}
      animate={{
        y: pastHero ? 0 : 96,
        opacity: pastHero ? 1 : 0,
      }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={`md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#F7F4EF]/96 backdrop-blur-md border-t border-[#D8D1C7] px-4 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] grid grid-cols-2 gap-2.5 ${
        pastHero ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      <a
        href="tel:+919666692021"
        className="min-h-[44px] bg-white text-[#1A1918] border border-[#D8D1C7] rounded-lg px-4 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors active:bg-[#F1ECE4]"
      >
        <Phone className="w-4 h-4 text-[#8E2430]" />
        <span>Call</span>
      </a>

      <button
        type="button"
        onClick={() => onBookSession()}
        className="min-h-[44px] bg-[#8E2430] active:bg-[#701B25] text-white rounded-lg px-4 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
      >
        <MessageCircle className="w-4 h-4" />
        <span>Enquire</span>
      </button>
    </motion.div>
  );
}
