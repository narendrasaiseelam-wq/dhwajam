import { motion } from "framer-motion";

const POSTURE_ITEMS = [
  {
    id: "core-balance",
    step: "01",
    title: "Core & Hip Balance Control",
    cue: "Single-leg hip stacking teaches the pelvis, glutes, and deep core to stabilize without lower-back drift.",
    image: "/media/posture-core-balance.png",
    objectClass: "object-cover object-[50%_18%]",
  },
  {
    id: "hamstring-hinge",
    step: "02",
    title: "Hamstring & Posterior Chain Release",
    cue: "Controlled hip-hinge lengthening relieves desk tightness while protecting the lumbar spine through full range.",
    image: "/media/posture-hamstring-hinge.png",
    objectClass: "object-cover object-[50%_20%] scale-[1.12]",
  },
  {
    id: "overhead-alignment",
    step: "03",
    title: "Overhead & Shoulder Alignment",
    cue: "Guided lateral reaching opens the thoracic ribcage and resets shoulder mechanics before adding external load.",
    image: "/media/posture-overhead-alignment.png",
    objectClass: "object-cover object-[50%_18%]",
  },
];

export default function PostureGallery() {
  return (
    <section
      id="posture-focus"
      className="bg-[#F1ECE4] border-b border-[#D8D1C7] py-16 sm:py-20 scroll-mt-[72px]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#D8D1C7] pb-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8E2430]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8E2430]" />
              <span>Movement Diagnostics</span>
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-[-0.01em] text-[#1A1918] leading-[0.96]">
              Posture &amp; Strength In Focus.
            </h2>
          </div>
          <p className="text-[14.5px] sm:text-[15px] text-[#595550] max-w-md leading-relaxed">
            Every Dhwajam session begins with clean joint stacking and breath-led control before
            progressing to heavier resistance.
          </p>
        </div>

        {/* Crisp 3-Column Hairline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {POSTURE_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group bg-[#F7F4EF] border border-[#D8D1C7] rounded-xl overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1A1918] border-b border-[#D8D1C7]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className={`w-full h-full ${item.objectClass} transition-transform duration-500 group-hover:scale-[1.04]`}
                />
                <span className="absolute top-3 left-3 inline-flex items-center rounded-md bg-[#1A1918]/80 backdrop-blur-sm border border-white/20 px-2.5 py-1 text-[11px] font-semibold tracking-[0.08em] text-[#F7F4EF]">
                  {item.step}
                </span>
              </div>

              <div className="p-5 sm:p-6 space-y-2 flex-1">
                <h3 className="font-heading text-[17px] sm:text-[18px] font-bold text-[#1A1918] tracking-[-0.02em]">
                  {item.title}
                </h3>
                <p className="text-[13.5px] sm:text-[14px] text-[#595550] leading-relaxed">
                  {item.cue}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
