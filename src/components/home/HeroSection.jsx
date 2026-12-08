import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { DHWAJAM_BRAND } from "../../data/dhwajamData";

export default function HeroSection({ onOpenEnquiry }) {
  return (
    <section className="bg-[#FAF8F5] border-b border-[#252A27]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#1F4E3D]">
              <MapPin className="w-3.5 h-3.5 text-[#C88A4A]" />
              <span>{DHWAJAM_BRAND.address}</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold text-[#173A2E] leading-[1.05]">
              Strength for Life.{" "}
              <span className="text-[#1F4E3D]">Performance for Every Goal.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#252A27]/80 leading-relaxed max-w-xl">
              Personalised strength, conditioning and movement development, guided by experienced
              coaching—for competitive athletes, teams, children, students, and working
              professionals.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <Link
                to="/programs"
                className="inline-flex items-center justify-center gap-2 bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-7 py-4 text-sm sm:text-base font-semibold transition-colors"
              >
                <span>Explore Programs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={() => onOpenEnquiry()}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#EEF3EF] text-[#173A2E] border border-[#252A27]/20 px-7 py-4 text-sm sm:text-base font-semibold transition-colors cursor-pointer"
              >
                <span>Book an Assessment</span>
              </button>
            </div>

            {/* Verified Coach Credentials Bar */}
            <div className="pt-6 border-t border-[#252A27]/12 grid grid-cols-3 gap-4">
              <div>
                <span className="block font-heading text-xl sm:text-2xl font-extrabold text-[#173A2E]">
                  2010+
                </span>
                <span className="block text-xs text-[#747B76] mt-0.5">
                  S&amp;C Coaching Experience
                </span>
              </div>
              <div>
                <span className="block font-heading text-xl sm:text-2xl font-extrabold text-[#173A2E]">
                  SAI &amp; NIS
                </span>
                <span className="block text-xs text-[#747B76] mt-0.5">
                  Patiala Certified Coach
                </span>
              </div>
              <div>
                <span className="block font-heading text-xl sm:text-2xl font-extrabold text-[#173A2E]">
                  9 Steps
                </span>
                <span className="block text-xs text-[#747B76] mt-0.5">
                  Structured Development
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Art-Directed Photographic Composition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="relative">
              {/* Primary Wide Training Photograph */}
              <div className="relative aspect-[4/3] w-full bg-[#173A2E] overflow-hidden border border-[#252A27]/12">
                <img
                  src="/images/academy-track-conditioning.jpg"
                  alt="Structured track speed and conditioning session led by Coach Lomada Raju"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#173A2E]/65 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-44 text-white">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
                    BOTANICAL GARDEN • IN-PERSON &amp; ONLINE
                  </span>
                  <p className="mt-1 text-sm sm:text-base font-semibold leading-snug">
                    Structured conditioning built around the person, the sport, and the goal.
                  </p>
                </div>
              </div>

              {/* Overlapping Editorial Inset */}
              <div className="hidden sm:block sm:w-44 md:w-48 bg-white p-2 border border-[#252A27]/15 shadow-xl sm:absolute sm:-bottom-6 sm:right-6">
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#EEF3EF]">
                  <img
                    src="/images/sindhu-field-mobility.jpg"
                    alt="Outdoor mobility and movement quality session"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <p className="mt-2 px-1 text-[11px] font-semibold text-[#173A2E] leading-tight">
                  Movement quality, strength &amp; recovery.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
