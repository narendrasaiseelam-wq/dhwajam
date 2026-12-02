import { motion } from "framer-motion";

/**
 * Custom animated Botanical Biomechanics & Breathwork visual cards
 * used across non-sports sections so everyday clients (doctors, IAS/IPS,
 * parents, kids, pain-recovery adults) see visuals built for their bodies.
 */
export default function BotanicalVisualCard({ variant = "spine", title, subtitle, metrics = [] }) {
  return (
    <div className="relative w-full h-full min-h-[290px] sm:min-h-[330px] rounded-2xl bg-[#0D3B2E] border border-[#C59B27]/30 overflow-hidden p-5 sm:p-6 flex flex-col justify-between text-[#F4F7F5]">
      {/* Soft Botanical Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[#1B6B50]/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-16 w-52 h-52 rounded-full bg-[#C59B27]/15 blur-3xl"
      />

      {/* Top Telemetry Row */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="font-telemetry text-[10px] tracking-[0.18em] uppercase text-[#C59B27]">
          DHWAJAM BIOMECHANICS LAB
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#144D3D] border border-[#C59B27]/30 px-2.5 py-0.5 font-telemetry text-[9px] text-[#E6EFEA]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C59B27] animate-pulse" />
          LIVE PROTOCOL
        </span>
      </div>

      {/* Central Animated SVG Visual */}
      <div className="relative z-10 my-4 flex items-center justify-center">
        {variant === "spine" && (
          <svg viewBox="0 0 260 150" className="w-full max-w-[260px] h-36" fill="none">
            {/* Vertical alignment axis */}
            <line
              x1="130"
              y1="14"
              x2="130"
              y2="136"
              stroke="#C59B27"
              strokeWidth="1"
              strokeDasharray="3 5"
              strokeOpacity="0.65"
            />
            {/* Vertebral decompression discs */}
            {[26, 44, 62, 80, 98, 116].map((y, idx) => (
              <motion.g
                key={y}
                initial={{ opacity: 0.65, y: 0 }}
                animate={{ opacity: [0.65, 1, 0.65], y: [0, -2, 0] }}
                transition={{ duration: 3.6, delay: idx * 0.22, repeat: Infinity, ease: "easeInOut" }}
              >
                <rect
                  x={130 - (22 + (idx % 2) * 5)}
                  y={y}
                  width={(22 + (idx % 2) * 5) * 2}
                  height="9"
                  rx="4.5"
                  fill="#1B6B50"
                  stroke="#C59B27"
                  strokeWidth="1"
                />
              </motion.g>
            ))}
            {/* Decompression arcs */}
            <path
              d="M65 38 C 45 62, 45 88, 65 112"
              stroke="#E6EFEA"
              strokeWidth="1.2"
              strokeOpacity="0.45"
              strokeLinecap="round"
            />
            <path
              d="M195 38 C 215 62, 215 88, 195 112"
              stroke="#E6EFEA"
              strokeWidth="1.2"
              strokeOpacity="0.45"
              strokeLinecap="round"
            />
          </svg>
        )}

        {variant === "breath" && (
          <svg viewBox="0 0 260 150" className="w-full max-w-[260px] h-36" fill="none">
            {[24, 42, 60].map((r, idx) => (
              <motion.circle
                key={r}
                cx="130"
                cy="75"
                r={r}
                stroke={idx === 1 ? "#C59B27" : "#E6EFEA"}
                strokeWidth={idx === 1 ? "1.5" : "1"}
                strokeOpacity={idx === 2 ? 0.35 : 0.75}
                strokeDasharray={idx === 2 ? "4 6" : undefined}
                animate={{ scale: [0.94, 1.07, 0.94] }}
                transition={{
                  duration: 5.5,
                  delay: idx * 0.35,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{ transformOrigin: "130px 75px" }}
              />
            ))}
            <circle cx="130" cy="75" r="9" fill="#C59B27" />
            <text
              x="130"
              y="144"
              textAnchor="middle"
              fill="#E6EFEA"
              fillOpacity="0.7"
              fontSize="9"
              fontFamily="Space Mono, monospace"
            >
              INHALE 4S • HOLD 2S • EXHALE 6S
            </text>
          </svg>
        )}

        {variant === "mobility" && (
          <svg viewBox="0 0 260 150" className="w-full max-w-[260px] h-36" fill="none">
            <motion.path
              d="M28 112 C 74 34, 186 34, 232 112"
              stroke="#1B6B50"
              strokeWidth="8"
              strokeLinecap="round"
              initial={{ pathLength: 0.25 }}
              animate={{ pathLength: [0.25, 1, 0.25] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <path
              d="M28 112 C 74 34, 186 34, 232 112"
              stroke="#C59B27"
              strokeWidth="1.5"
              strokeDasharray="4 6"
              strokeLinecap="round"
            />
            {[
              { cx: 52, cy: 84, label: "ANKLE" },
              { cx: 130, cy: 52, label: "HIP" },
              { cx: 208, cy: 84, label: "THORACIC" },
            ].map((node) => (
              <g key={node.label}>
                <circle cx={node.cx} cy={node.cy} r="7" fill="#0D3B2E" stroke="#C59B27" strokeWidth="2" />
                <text
                  x={node.cx}
                  y={node.cy + 24}
                  textAnchor="middle"
                  fill="#E6EFEA"
                  fontSize="8.5"
                  fontFamily="Space Mono, monospace"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </svg>
        )}

        {variant === "review" && (
          <svg viewBox="0 0 260 150" className="w-full max-w-[260px] h-36" fill="none">
            {/* Baseline & Progress Curve */}
            <line x1="26" y1="120" x2="234" y2="120" stroke="#E6EFEA" strokeOpacity="0.25" strokeWidth="1" />
            <line x1="26" y1="24" x2="26" y2="120" stroke="#E6EFEA" strokeOpacity="0.25" strokeWidth="1" />
            <motion.path
              d="M34 106 C 82 96, 128 66, 224 34"
              stroke="#C59B27"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0.2 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.2, ease: "easeOut" }}
            />
            {[
              { x: 34, y: 106, tag: "WK 01" },
              { x: 128, y: 68, tag: "WK 04" },
              { x: 224, y: 34, tag: "WK 08" },
            ].map((pt) => (
              <g key={pt.tag}>
                <circle cx={pt.x} cy={pt.y} r="5.5" fill="#1B6B50" stroke="#C59B27" strokeWidth="2" />
                <text
                  x={pt.x}
                  y="135"
                  textAnchor="middle"
                  fill="#E6EFEA"
                  fillOpacity="0.75"
                  fontSize="8.5"
                  fontFamily="Space Mono, monospace"
                >
                  {pt.tag}
                </text>
              </g>
            ))}
          </svg>
        )}
      </div>

      {/* Bottom Caption & Metrics */}
      <div className="relative z-10 border-t border-white/10 pt-3.5">
        {title && (
          <h4 className="font-editorial text-xl font-semibold text-white leading-snug">{title}</h4>
        )}
        {subtitle && <p className="text-xs text-[#E6EFEA]/80 mt-0.5 leading-relaxed">{subtitle}</p>}
        {metrics.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {metrics.map((m) => (
              <span
                key={m}
                className="rounded-full bg-[#144D3D] border border-[#C59B27]/25 px-2.5 py-1 font-telemetry text-[10px] text-[#E6EFEA]"
              >
                {m}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
