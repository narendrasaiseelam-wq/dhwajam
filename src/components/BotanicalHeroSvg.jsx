import { motion } from "framer-motion";

export default function BotanicalHeroSvg({ activeGoalLabel }) {
  return (
    <div className="relative w-full rounded-[2rem] bg-[#EEF3EF] border border-[#1F4E3D]/12 p-4 sm:p-6 overflow-hidden shadow-sm">
      {/* Floating Status Pills */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 border border-[#1F4E3D]/12 px-3 py-1 text-[11px] font-bold text-[#173A2E] shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-[#1F4E3D]" />
          Coach Lomada Raju • NIS S&amp;C
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 border border-[#C88A4A]/35 px-3 py-1 text-[11px] font-bold text-[#173A2E] shadow-2xs">
          1-on-1 Assessment
        </span>
      </div>

      {/* Multi-Layered Animated Botanical Sanctuary SVG */}
      <div className="relative w-full aspect-[4/3] rounded-2xl bg-[#FAF8F5] border border-[#1F4E3D]/10 overflow-hidden flex items-center justify-center">
        <svg
          viewBox="0 0 640 460"
          className="w-full h-full"
          fill="none"
          role="img"
          aria-label="Botanical Garden movement sanctuary illustration"
        >
          {/* Warm Sunlit Sky & Breathing Aura */}
          <rect width="640" height="460" fill="#FAF8F5" />
          <motion.circle
            cx="320"
            cy="210"
            r="145"
            fill="#EEF3EF"
            animate={{ scale: [0.96, 1.04, 0.96], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "320px 210px" }}
          />
          <motion.circle
            cx="320"
            cy="210"
            r="102"
            stroke="#C88A4A"
            strokeOpacity="0.35"
            strokeWidth="1.5"
            strokeDasharray="6 8"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "320px 210px" }}
          />
          <circle cx="320" cy="145" r="36" fill="#C88A4A" fillOpacity="0.18" />

          {/* Rolling Botanical Garden Hills */}
          <path
            d="M0 345 C 140 295, 290 315, 420 335 C 510 348, 580 325, 640 315 L 640 460 L 0 460 Z"
            fill="#1F4E3D"
            fillOpacity="0.12"
          />
          <path
            d="M0 378 C 180 345, 360 390, 640 355 L 640 460 L 0 460 Z"
            fill="#1F4E3D"
            fillOpacity="0.2"
          />
          <rect y="395" width="640" height="65" fill="#173A2E" fillOpacity="0.12" />

          {/* Gently Swaying Left Botanical Fronds */}
          <motion.g
            animate={{ rotate: [-2.5, 2.5, -2.5] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "60px 410px" }}
          >
            <path d="M55 415 C 62 325, 95 255, 138 195" stroke="#1F4E3D" strokeWidth="3" strokeLinecap="round" />
            <path d="M84 320 C 48 295, 35 260, 50 232 C 74 248, 92 282, 84 320 Z" fill="#1F4E3D" fillOpacity="0.75" />
            <path d="M105 275 C 138 258, 168 232, 162 204 C 134 214, 110 242, 105 275 Z" fill="#2D6A54" fillOpacity="0.8" />
            <path d="M124 232 C 94 210, 82 182, 95 160 C 118 175, 130 202, 124 232 Z" fill="#1F4E3D" fillOpacity="0.6" />
          </motion.g>

          {/* Gently Swaying Right Botanical Fronds */}
          <motion.g
            animate={{ rotate: [2, -2.5, 2] }}
            transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "580px 410px" }}
          >
            <path d="M585 415 C 572 320, 535 245, 492 185" stroke="#1F4E3D" strokeWidth="3" strokeLinecap="round" />
            <path d="M554 315 C 588 292, 604 256, 588 228 C 562 246, 546 280, 554 315 Z" fill="#1F4E3D" fillOpacity="0.75" />
            <path d="M532 268 C 498 252, 472 225, 480 198 C 506 208, 528 236, 532 268 Z" fill="#2D6A54" fillOpacity="0.8" />
          </motion.g>

          {/* Illustrated Figure 1: Tree / Balance & Mobility Pose (Left-Center) */}
          <g>
            {/* Mat */}
            <ellipse cx="220" cy="396" rx="52" ry="9" fill="#1F4E3D" fillOpacity="0.22" />
            {/* Standing leg */}
            <path d="M216 296 L 216 392" stroke="#173A2E" strokeWidth="10" strokeLinecap="round" />
            {/* Bent knee leg */}
            <path d="M222 296 L 246 322 L 220 344" stroke="#173A2E" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
            {/* Torso */}
            <path d="M218 228 L 218 298" stroke="#1F4E3D" strokeWidth="18" strokeLinecap="round" />
            {/* Raised Arms */}
            <motion.path
              d="M212 236 C 194 205, 198 176, 218 164"
              stroke="#C88A4A"
              strokeWidth="7"
              strokeLinecap="round"
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.path
              d="M224 236 C 242 205, 238 176, 218 164"
              stroke="#C88A4A"
              strokeWidth="7"
              strokeLinecap="round"
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* Head */}
            <circle cx="218" cy="204" r="14" fill="#252A27" />
          </g>

          {/* Illustrated Figure 2: Athletic Lunge / Hip Mobility Flow (Right-Center) */}
          <g>
            {/* Mat */}
            <ellipse cx="408" cy="396" rx="68" ry="9" fill="#1F4E3D" fillOpacity="0.22" />
            {/* Back extended leg */}
            <path d="M396 318 L 348 386" stroke="#173A2E" strokeWidth="10" strokeLinecap="round" />
            {/* Front bent lunge leg */}
            <path d="M408 318 L 444 344 L 444 390" stroke="#173A2E" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            {/* Torso */}
            <path d="M402 252 L 402 320" stroke="#1F4E3D" strokeWidth="19" strokeLinecap="round" />
            {/* Overhead Reach */}
            <motion.path
              d="M400 258 C 392 222, 404 192, 420 176"
              stroke="#C88A4A"
              strokeWidth="7"
              strokeLinecap="round"
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* Head */}
            <circle cx="404" cy="228" r="14" fill="#252A27" />
          </g>
        </svg>

        {/* Bottom Floating Pill */}
        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 border border-[#1F4E3D]/15 px-3.5 py-1.5 text-xs font-bold text-[#173A2E] shadow-xs">
            Nature-Rooted Studio • {activeGoalLabel}
          </span>
          <span className="rounded-full bg-[#1F4E3D] text-white px-3 py-1.5 text-[11px] font-semibold">
            Botanical Garden, Hyderabad
          </span>
        </div>
      </div>
    </div>
  );
}
