import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import PageTransition from "../components/common/PageTransition";
import { DHWAJAM_BRAND, TRAINING_PILLARS } from "../data/dhwajamData";

export default function AboutPage({ onOpenEnquiry }) {
  useEffect(() => {
    document.title = "About Dhwajam — Coaching Philosophy & Approach";
  }, []);

  return (
    <PageTransition>
      {/* Editorial Header */}
      <section className="bg-[#173A2E] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
              ABOUT DHWAJAM
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.06]">
              Personalised physical development, rooted in sport science and natural focus.
            </h1>
            <p className="text-base sm:text-lg text-[#EEF3EF]/85 leading-relaxed max-w-2xl">
              Located {DHWAJAM_BRAND.address}, Dhwajam was built to give athletes, teams,
              children, students, and working professionals access to structured strength and
              conditioning rather than generic commercial workouts.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] w-full bg-[#1F4E3D] overflow-hidden border border-white/15">
              <img
                src="/images/founder-desk-portrait.jpg"
                alt="Coach Lomada Raju at Dhwajam Strength & Conditioning Centre"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How Dhwajam Differs */}
      <section className="bg-[#FAF8F5] border-b border-[#252A27]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
              COACHING PHILOSOPHY
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold text-[#173A2E] leading-tight">
              Why personalised development matters.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6 text-base text-[#252A27]/85 leading-relaxed">
            <p>
              Ordinary gyms hand every visitor the same machine circuit or high-fatigue routine,
              without checking how their joints move or what their daily life demands.
            </p>
            <p>
              At Dhwajam, every program starts with the individual in front of the coach—their
              sport or profession, movement quality, injury history, and long-term calendar.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="bg-white border border-[#252A27]/12 p-6">
                <h3 className="font-heading text-lg font-bold text-[#747B76]">
                  Generic Gym Experience
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#747B76]">
                  <li>• One-size-fits-all workout templates</li>
                  <li>• Little attention to posture or joint range</li>
                  <li>• Recovery and workload left unmonitored</li>
                </ul>
              </div>
              <div className="bg-[#EEF3EF] border border-[#1F4E3D]/25 p-6">
                <h3 className="font-heading text-lg font-bold text-[#173A2E]">
                  The Dhwajam Standard
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#173A2E]">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#1F4E3D] shrink-0 mt-0.5" />
                    <span>Baseline physical assessment before programming</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#1F4E3D] shrink-0 mt-0.5" />
                    <span>Strength, conditioning, mobility &amp; yoga integration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#1F4E3D] shrink-0 mt-0.5" />
                    <span>Continuous monitoring, adaptation &amp; review</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Training Builds */}
      <section className="bg-[#EEF3EF] border-b border-[#252A27]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
          <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
            CORE OUTCOMES
          </span>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold text-[#173A2E]">
            Five Foundations of Physical Development
          </h2>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {TRAINING_PILLARS.map((pillar) => (
              <div key={pillar.key} className="bg-white border border-[#252A27]/12 p-6">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#C88A4A]">
                  {pillar.key}
                </span>
                <h3 className="mt-2 font-heading text-lg font-bold text-[#173A2E]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-[#747B76] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-6 py-3.5 text-sm font-semibold transition-colors"
            >
              <span>Explore Programs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => onOpenEnquiry()}
              className="inline-flex items-center gap-2 bg-white hover:bg-[#FAF8F5] text-[#173A2E] border border-[#252A27]/20 px-6 py-3.5 text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Book an Assessment</span>
            </button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
