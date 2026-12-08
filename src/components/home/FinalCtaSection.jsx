import { ArrowUpRight, MessageCircle } from "lucide-react";
import { DHWAJAM_BRAND } from "../../data/dhwajamData";

export default function FinalCtaSection({ onOpenEnquiry }) {
  return (
    <section className="bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        <div className="bg-[#1F4E3D] text-white p-8 sm:p-14 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
              START AT DHWAJAM
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              Your Next Step Starts Here.
            </h2>
            <p className="text-base text-[#EEF3EF]/85 leading-relaxed max-w-2xl">
              Message us on WhatsApp to book an assessment or ask about any program. Our team
              replies personally from Inside Botanical Garden, Kondapur, Gachibowli, Hyderabad.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
            <a
              href={`https://wa.me/${DHWAJAM_BRAND.mobileRaw}?text=${encodeURIComponent(
                "Namaste Dhwajam Team, I would like to enquire about starting at Dhwajam."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full lg:w-auto inline-flex items-center justify-center gap-2 bg-[#C88A4A] hover:bg-[#b5793b] text-[#173A2E] px-7 py-4 text-sm sm:text-base font-bold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Talk to Our Team</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => onOpenEnquiry()}
              className="w-full lg:w-auto inline-flex items-center justify-center border border-white/25 hover:border-white text-white px-7 py-3.5 text-sm font-semibold transition-colors cursor-pointer"
            >
              Use Enquiry Form
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
