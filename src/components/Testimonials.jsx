import { Star } from "lucide-react";

const REVIEWS = [
  {
    id: "r1",
    quote:
      "My lower-back stiffness from 9-hour laptop shifts dropped noticeably within a month. Calm morning air beats any crowded gym.",
    name: "Member Review",
    role: "IT Professional • Kondapur",
  },
  {
    id: "r2",
    quote:
      "Coach Raju checks joint alignment first instead of rushing heavy weights. My knees feel steadier on stairs and morning walks.",
    name: "Member Review",
    role: "Homemaker • Gachibowli",
  },
  {
    id: "r3",
    quote:
      "Structured lunge strength and footwork speed work without sacrificing recovery. Every review gives clear, practical next steps.",
    name: "Athlete Review",
    role: "Badminton Player • Hyderabad",
  },
];

export default function Testimonials() {
  return (
    <section
      id="reviews"
      className="bg-[#F7F4EF] border-b border-[#D8D1C7] py-14 sm:py-20 scroll-mt-[72px]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8E2430]">
              Community Feedback
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#1A1918]">
              Trusted by athletes &amp; families in Hyderabad.
            </h2>
          </div>
          <span className="text-xs font-medium text-[#595550]">
            Sample layout &bull; Ready for verified Google Reviews
          </span>
        </div>

        {/* 3-Column Grid on Desktop, Swipeable Snap Carousel on Mobile */}
        <div className="-mx-5 px-5 md:mx-0 md:px-0 flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 md:pb-0 md:overflow-visible md:grid md:grid-cols-3 md:gap-5 no-scrollbar">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="w-[84vw] max-w-[330px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink rounded-xl bg-[#F1ECE4] border border-[#D8D1C7] p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-0.5 text-[#8E2430]" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="text-sm text-[#1A1918] leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
              <div className="pt-3 border-t border-[#D8D1C7]">
                <span className="block text-xs font-bold text-[#1A1918]">{review.name}</span>
                <span className="block text-[11.5px] text-[#595550]">{review.role}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
