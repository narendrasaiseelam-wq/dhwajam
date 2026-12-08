import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PROGRAMS } from "../../data/dhwajamData";

export default function ProgramsPreview({ onOpenEnquiry }) {
  const sportPrograms = PROGRAMS.slice(0, 2); // Athlete Performance & Team Conditioning
  const lifePrograms = PROGRAMS.slice(2, 7); // Kids, Students, Doctors, IAS/IPS, Health Development
  const onlineProgram = PROGRAMS[7]; // Online Coaching

  return (
    <section className="bg-[#FAF8F5] border-b border-[#252A27]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24 space-y-14">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C88A4A]">
              COACHING PROGRAMS
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#173A2E] leading-tight">
              Choose a program, or ask for one built around you.
            </h2>
          </div>
          <Link
            to="/programs"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#1F4E3D] hover:text-[#C88A4A] transition-colors shrink-0"
          >
            <span>View all programs in detail</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Treatment 1: Large Editorial Image-Led Split for Sport & Teams */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {sportPrograms.map((program) => (
            <motion.article
              key={program.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45 }}
              className="bg-white border border-[#252A27]/12 flex flex-col sm:flex-row overflow-hidden"
            >
              <div className="sm:w-5/12 aspect-[4/3] sm:aspect-auto bg-[#173A2E] overflow-hidden shrink-0">
                <img
                  src={program.image}
                  alt={program.imageAlt}
                  loading="lazy"
                  className={`w-full h-full object-cover ${program.objectPosition}`}
                />
              </div>
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C88A4A]">
                    {program.tag}
                  </span>
                  <h3 className="mt-1.5 font-heading text-2xl font-bold text-[#173A2E]">
                    {program.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#747B76] leading-relaxed">
                    {program.shortDescription}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#252A27]/10">
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry(program.title)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1F4E3D] hover:text-[#C88A4A] transition-colors cursor-pointer"
                  >
                    <span>Enquire</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Treatment 2: Structured Editorial List for Health Development Coaching */}
        <div className="bg-white border border-[#252A27]/12 p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 border-b border-[#252A27]/10">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C88A4A]">
                HEALTH DEVELOPMENT COACHING
              </span>
              <h3 className="mt-1 font-heading text-2xl font-bold text-[#173A2E]">
                For Children, Students &amp; Demanding Professions
              </h3>
            </div>
            <span className="text-xs font-medium text-[#747B76]">
              Personalised to age, posture &amp; daily schedule
            </span>
          </div>

          <div className="divide-y divide-[#252A27]/10">
            {lifePrograms.map((program) => (
              <div
                key={program.id}
                className="py-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="md:w-1/3">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#1F4E3D]">
                    {program.tag}
                  </span>
                  <h4 className="font-heading text-lg font-bold text-[#252A27] mt-0.5">
                    {program.title}
                  </h4>
                </div>
                <p className="md:w-1/2 text-sm text-[#747B76] leading-relaxed">
                  {program.shortDescription}
                </p>
                <div className="md:w-auto shrink-0">
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry(program.title)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1F4E3D] hover:text-[#C88A4A] transition-colors cursor-pointer"
                  >
                    <span>Enquire</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Treatment 3: Deep Green Online Coaching Feature Band */}
        <div className="bg-[#173A2E] text-white p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C88A4A]">
              REMOTE &amp; HYBRID COACHING
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white">
              {onlineProgram.title} — Structured Guidance Wherever You Are
            </h3>
            <p className="text-sm sm:text-base text-[#EEF3EF]/80 leading-relaxed max-w-2xl">
              {onlineProgram.fullDescription}
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <button
              type="button"
              onClick={() => onOpenEnquiry(onlineProgram.title)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#C88A4A] hover:bg-[#b5793b] text-[#173A2E] px-6 py-3.5 text-sm font-bold transition-colors cursor-pointer"
            >
              <span>Enquire for Online Coaching</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
