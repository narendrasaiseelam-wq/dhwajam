import { useEffect, useState } from "react";
import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import PageTransition from "../components/common/PageTransition";
import { DHWAJAM_BRAND, PROGRAMS } from "../data/dhwajamData";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [program, setProgram] = useState(PROGRAMS[0].title);
  const [enquiry, setEnquiry] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "Contact & Enquire — Dhwajam Strength & Conditioning Centre";
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name so our team can address you personally.");
      return;
    }
    setError("");

    const lines = [
      "Namaste Dhwajam Team,",
      "I would like to enquire about training at Dhwajam Strength & Conditioning Centre.",
      "",
      `Name: ${name.trim()}`,
      `Program of Interest: ${program}`,
      enquiry.trim() ? `Enquiry: ${enquiry.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${DHWAJAM_BRAND.mobileRaw}?text=${encodeURIComponent(lines)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <PageTransition>
      <section className="bg-[#FAF8F5] border-b border-[#252A27]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
          <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
            ENQUIRE
          </span>
          <h1 className="mt-2 font-heading text-4xl sm:text-5xl font-extrabold text-[#173A2E] leading-tight max-w-3xl">
            Start at Dhwajam. Message us on WhatsApp or call directly.
          </h1>
          <p className="mt-4 text-base text-[#747B76] max-w-2xl leading-relaxed">
            We do not automate bookings or display artificial time slots. Our team replies
            personally to understand your goals and coordinate an initial assessment.
          </p>
        </div>
      </section>

      <section className="bg-[#FAF8F5] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: WhatsApp Enquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#252A27]/12 p-6 sm:p-10">
            <h2 className="font-heading text-2xl font-bold text-[#173A2E]">
              Send an Enquiry via WhatsApp
            </h2>
            <p className="mt-2 text-sm text-[#747B76]">
              Submitting opens WhatsApp with your details pre-filled—nothing is stored in an
              unverified database.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-bold uppercase tracking-wider text-[#252A27] mb-1.5"
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Enter your full name"
                  className="w-full bg-[#FAF8F5] border border-[#252A27]/20 focus:border-[#1F4E3D] focus:outline-none px-4 py-3 text-sm text-[#252A27]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-program"
                  className="block text-xs font-bold uppercase tracking-wider text-[#252A27] mb-1.5"
                >
                  Program of Interest
                </label>
                <select
                  id="contact-program"
                  value={program}
                  onChange={(e) => setProgram(e.target.value)}
                  className="w-full bg-[#FAF8F5] border border-[#252A27]/20 focus:border-[#1F4E3D] focus:outline-none px-4 py-3 text-sm text-[#252A27]"
                >
                  {PROGRAMS.map((p) => (
                    <option key={p.id} value={p.title}>
                      {p.title}
                    </option>
                  ))}
                  <option value="General Enquiry">General Enquiry</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-enquiry"
                  className="block text-xs font-bold uppercase tracking-wider text-[#252A27] mb-1.5"
                >
                  General Enquiry (Optional)
                </label>
                <textarea
                  id="contact-enquiry"
                  rows={4}
                  value={enquiry}
                  onChange={(e) => setEnquiry(e.target.value)}
                  placeholder="Share your sport, profession, age group, or what you'd like help with..."
                  className="w-full bg-[#FAF8F5] border border-[#252A27]/20 focus:border-[#1F4E3D] focus:outline-none px-4 py-3 text-sm text-[#252A27] resize-none"
                />
              </div>

              {error && (
                <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 px-4 py-2.5">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-[#1F4E3D] hover:bg-[#173A2E] text-white px-7 py-4 text-sm font-bold transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Right: Direct Contact Details & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#173A2E] text-white p-7 space-y-5">
              <h2 className="font-heading text-xl font-bold text-white">Direct Details</h2>

              <div className="space-y-4 text-sm text-[#EEF3EF]/90">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#C88A4A] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#C88A4A]">
                      Address
                    </span>
                    <p className="mt-0.5">{DHWAJAM_BRAND.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#C88A4A] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#C88A4A]">
                      Call / WhatsApp
                    </span>
                    <a
                      href={`tel:${DHWAJAM_BRAND.mobileDisplay}`}
                      className="block mt-0.5 hover:text-white"
                    >
                      Mobile: {DHWAJAM_BRAND.mobileDisplay}
                    </a>
                    <a
                      href={`tel:${DHWAJAM_BRAND.landlineDisplay}`}
                      className="block mt-0.5 hover:text-white"
                    >
                      Landline: {DHWAJAM_BRAND.landlineDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#C88A4A] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#C88A4A]">
                      Timings
                    </span>
                    <p className="mt-0.5">{DHWAJAM_BRAND.timings}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#252A27]/12 overflow-hidden h-[280px]">
              <iframe
                title="Dhwajam Strength & Conditioning Centre — Inside Botanical Garden, Kondapur, Gachibowli, Hyderabad"
                src={DHWAJAM_BRAND.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
