import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { trackWhatsAppClick } from "../utils/trackEvent";

const WHATSAPP_URL =
  "https://wa.me/919666692021?text=Hi%20Coach%20Lomada%20Raju%2C%20I%20would%20like%20to%20enquire%20about%20Strength%20%26%20Conditioning%20at%20Dhwajam.";

export default function MobileStickyBar({ onBookSession }) {
  const [pastHero, setPastHero] = useState(false);
  const [bookVisible, setBookVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY >= 320);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    let observer = null;
    const bookEl = document.getElementById("book");
    if (bookEl && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          setBookVisible(entries[0]?.isIntersecting ?? false);
        },
        { threshold: 0.15 }
      );
      observer.observe(bookEl);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (observer) observer.disconnect();
    };
  }, []);

  const isVisible = pastHero && !bookVisible;

  return (
    <motion.div
      initial={false}
      animate={{
        y: isVisible ? 0 : 100,
        opacity: isVisible ? 1 : 0,
      }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={`md:hidden fixed bottom-4 inset-x-4 z-40 bg-[#F7F4EF]/94 backdrop-blur-md border border-[#D8D1C7] rounded-full p-1.5 flex items-center gap-2 ${
        isVisible ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      <motion.button
        type="button"
        whileTap={{ scale: 0.98 }}
        onClick={() => onBookSession()}
        className="flex-1 min-h-[44px] bg-[#8E2430] hover:bg-[#701B25] text-[#F7F4EF] rounded-full py-2.5 px-4 text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
      >
        <span>Book a Session</span>
        <ArrowRight className="w-4 h-4" />
      </motion.button>

      <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick("mobile_sticky_bar", window.location.pathname)}
        whileTap={{ scale: 0.98 }}
        className="min-h-[44px] bg-[#F1ECE4] hover:bg-[#F6E9EB] text-[#1A1918] border border-[#D8D1C7] rounded-full py-2.5 px-4 text-sm font-semibold inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors"
      >
        <MessageCircle className="w-4 h-4 text-[#8E2430]" />
        <span>WhatsApp</span>
      </motion.a>
    </motion.div>
  );
}
