import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Trophy, Users } from "lucide-react";
import { ATHLETIC_SHOWCASE_ITEMS, SUCCESS_STORIES } from "../data/sanctuaryData";

export default function SuccessStories() {
  const [activeTab, setActiveTab] = useState("stories");
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);

  const scrollToStory = (index) => {
    const safeIdx = (index + SUCCESS_STORIES.length) % SUCCESS_STORIES.length;
    setActiveIndex(safeIdx);
    if (trackRef.current) {
      const cards = trackRef.current.children;
      if (cards[safeIdx]) {
        cards[safeIdx].scrollIntoView({
          behavior: "smooth",
          inline: "start",
          block: "nearest",
        });
      }
    }
  };

  const progressWidth = ((activeIndex + 1) / SUCCESS_STORIES.length) * 100;

  return (
    <section
      id="stories"
      className="py-20 sm:py-28 bg-[#F4F7F5] border-b border-[#0D3B2E]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Tab Switcher (Everyday Stories vs Dedicated Athletic Showcase) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <span className="font-telemetry text-[11px] font-bold tracking-[0.2em] uppercase text-[#1B6B50]">
              TRANSFORMATIONS &amp; PROOF
            </span>
            <h2 className="mt-2 font-editorial text-4xl sm:text-5xl font-semibold text-[#0D3B2E] leading-[1.08]">
              Real Outcomes Across Every Walk of Life.
            </h2>
          </div>

          {/* Dedicated Tab Switcher */}
          <div
            role="tablist"
            aria-label="Switch between Client Transformations and Athletic Performance Showcase"
            className="inline-flex rounded-full bg-[#E6EFEA] border border-[#0D3B2E]/12 p-1.5 self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "stories"}
              onClick={() => setActiveTab("stories")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "stories"
                  ? "bg-[#0D3B2E] text-[#F4F7F5] shadow-sm"
                  : "text-[#0D3B2E]/70 hover:text-[#0D3B2E]"
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Transformations &amp; Stories</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "athletic"}
              onClick={() => setActiveTab("athletic")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "athletic"
                  ? "bg-[#0D3B2E] text-[#F4F7F5] shadow-sm"
                  : "text-[#0D3B2E]/70 hover:text-[#0D3B2E]"
              }`}
            >
              <Trophy className="w-4 h-4 text-[#C59B27]" />
              <span>Athletic &amp; Para-Sports Performance</span>
            </button>
          </div>
        </motion.div>

        {/* Tab 1: Sliding Transformations & Stories Carousel */}
        {activeTab === "stories" && (
          <div className="mt-10">
            {/* Horizontal Sliding Carousel */}
            <div
              ref={trackRef}
              className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4"
            >
              {SUCCESS_STORIES.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <article
                    key={item.id}
                    onClick={() => setActiveIndex(idx)}
                    className={`snap-start shrink-0 w-[86vw] sm:w-[440px] lg:w-[470px] rounded-3xl bg-white p-7 sm:p-8 border transition-all duration-300 cursor-pointer flex flex-col justify-between hover:-translate-y-1.5 hover:border-[#C59B27] hover:shadow-[0_20px_48px_-14px_rgba(197,155,39,0.28)] ${
                      isSelected
                        ? "border-[#C59B27] shadow-[0_16px_40px_-14px_rgba(197,155,39,0.22)]"
                        : "border-[#0D3B2E]/12 shadow-xs"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-telemetry text-[10px] font-bold uppercase tracking-[0.15em] text-[#1B6B50] bg-[#E6EFEA] px-3 py-1 rounded-full">
                          {item.track}
                        </span>
                        <Quote className="w-5 h-5 text-[#C59B27] shrink-0" />
                      </div>

                      <h3 className="mt-5 font-editorial text-2xl sm:text-[1.7rem] font-semibold text-[#0D3B2E] leading-snug">
                        “{item.headline}”
                      </h3>

                      <p className="mt-3.5 text-sm text-[#0D3B2E]/78 leading-relaxed">
                        {item.story}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#0D3B2E]/10">
                      <p className="text-sm font-bold text-[#0D3B2E]">{item.role}</p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.metrics.map((metric) => (
                          <span
                            key={metric}
                            className="rounded-full bg-[#F4F7F5] border border-[#0D3B2E]/10 px-2.5 py-1 font-telemetry text-[10px] text-[#0D3B2E]/80"
                          >
                            {metric}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Interactive Gold Progress Bar Indicator + Prev/Next Arrows */}
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex-1 max-w-md flex items-center gap-4">
                <span className="font-telemetry text-xs font-bold text-[#0D3B2E] shrink-0">
                  0{activeIndex + 1} / 0{SUCCESS_STORIES.length}
                </span>
                <div className="flex-1 h-1.5 rounded-full bg-[#0D3B2E]/12 overflow-hidden">
                  <motion.div
                    className="h-full bg-[#C59B27] rounded-full"
                    animate={{ width: `${progressWidth}%` }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                {SUCCESS_STORIES.map((story, idx) => (
                  <button
                    key={story.id}
                    type="button"
                    onClick={() => scrollToStory(idx)}
                    aria-label={`View story ${idx + 1}: ${story.role}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex
                        ? "w-7 bg-[#C59B27]"
                        : "w-2 bg-[#0D3B2E]/25 hover:bg-[#1B6B50]"
                    }`}
                  />
                ))}

                <div className="ml-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollToStory(activeIndex - 1)}
                    aria-label="Previous story"
                    className="p-2.5 rounded-full bg-white border border-[#0D3B2E]/15 text-[#0D3B2E] hover:bg-[#0D3B2E] hover:text-[#F4F7F5] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToStory(activeIndex + 1)}
                    aria-label="Next story"
                    className="p-2.5 rounded-full bg-white border border-[#0D3B2E]/15 text-[#0D3B2E] hover:bg-[#0D3B2E] hover:text-[#F4F7F5] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Dedicated Athletic & Para-Sports Performance Showcase */}
        {activeTab === "athletic" && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mt-10"
          >
            <p className="text-sm text-[#0D3B2E]/75 max-w-2xl mb-6">
              The same biomechanical precision and M.Sc. Sports Yoga discipline that powered
              India&apos;s Olympic &amp; Paralympic podium campaigns—housed here in its dedicated
              high-performance archive.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {ATHLETIC_SHOWCASE_ITEMS.map((item) => (
                <article
                  key={item.id}
                  className="group rounded-3xl bg-white border border-[#0D3B2E]/12 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C59B27] hover:shadow-[0_18px_40px_-14px_rgba(197,155,39,0.25)]"
                >
                  <div className="h-60 w-full bg-[#144D3D] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className={`w-full h-full object-cover ${item.objectPosition} group-hover:scale-103 transition-transform duration-500`}
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-editorial text-xl font-semibold text-[#0D3B2E]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#0D3B2E]/70 mt-1">{item.meta}</p>
                  </div>
                </article>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
