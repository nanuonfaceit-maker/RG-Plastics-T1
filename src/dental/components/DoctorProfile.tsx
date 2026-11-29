import React from 'react';
import { Calendar, MessageCircle } from 'lucide-react';
import { CLINIC_INFO } from '../dentalData';
import { AnimatedCounter } from './AnimatedCounter';
import { ScrollReveal } from './ScrollReveal';

interface DoctorProfileProps {
  onOpenBooking: () => void;
}

export const DoctorProfile: React.FC<DoctorProfileProps> = ({ onOpenBooking }) => {
  return (
    <section id="doctor" className="scroll-mt-24 py-12 sm:py-16 lg:py-28 bg-mikael-linen border-b border-mikael-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Dignified Portrait & Clinical Credentials */}
          <ScrollReveal direction="right" className="lg:col-span-5">
            <div className="bg-white p-4 sm:p-5 rounded-xl border border-mikael-border shadow-sm max-w-md mx-auto">
              <div className="aspect-[3/4] rounded-xl overflow-hidden bg-stone-100 relative shadow-inner">
                <img
                  src="/clinic/doctor_afreen.webp"
                  alt="Dr. Afreen Fatima at Mikael Dental Clinic Paharganj"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/clinic/treatment_room.png';
                  }}
                />
                <div className="absolute inset-x-3 bottom-3 bg-stone-900/85 backdrop-blur-md p-3.5 rounded-lg border border-white/10 text-white">
                  <div className="text-base font-serif font-normal">{CLINIC_INFO.doctorName}</div>
                  <div className="text-xs text-mikael-teal font-medium">{CLINIC_INFO.doctorTitle}</div>
                  <div className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-mikael-teak/20 text-amber-200 border border-mikael-teak/30">
                    <span>BDS · Fellowship in Face PRP & Micro-Needling</span>
                  </div>
                  <div className="text-[10px] text-stone-300 mt-1">Aram Nagar, Paharganj · Central Delhi</div>
                </div>
              </div>

              {/* Verified Metrics Strip */}
              <div className="pt-5 grid grid-cols-3 divide-x divide-mikael-border text-center text-xs">
                <div className="px-2">
                  <div className="font-serif text-lg font-bold text-mikael-slate-dark">
                    <AnimatedCounter value={10} suffix="+" />
                  </div>
                  <div className="text-[10px] text-stone-500 uppercase tracking-wide">Years Exp.</div>
                </div>
                <div className="px-2">
                  <div className="font-serif text-lg font-bold text-mikael-slate-dark">
                    <AnimatedCounter value={5000} suffix="+" />
                  </div>
                  <div className="text-[10px] text-stone-500 uppercase tracking-wide">Smiles Cared</div>
                </div>
                <div className="px-2">
                  <div className="font-serif text-lg font-bold text-mikael-teal">4.9 ★</div>
                  <div className="text-[10px] text-stone-500 uppercase tracking-wide">150+ Reviews</div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Editorial Narrative & Clinical Commitments */}
          <ScrollReveal direction="left" delay={150} className="lg:col-span-7 space-y-6">
            
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="text-[11px] font-bold tracking-widest uppercase text-mikael-teal">
                CLINICAL LEADERSHIP & GENTLE PRACTICE
              </p>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-mikael-teak-soft text-mikael-teak-dark border border-mikael-teak/30">
                BDS · Fellowship in Face PRP & Micro-Needling
              </span>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-mikael-slate-dark font-normal tracking-tight leading-tight">
                "Dental care should relieve anxiety, not cause it."
              </h2>
              <p className="text-sm sm:text-base text-mikael-slate leading-relaxed">
                With over a decade of clinical experience in Central Delhi, Dr. Afreen Fatima founded Mikael Dental with one core mission: to eliminate the fear associated with dental visits. Every treatment—from simple fillings to single-sitting microscopic root canals and implant restorations—is performed with patience, meticulous micro-anesthesia, and complete honesty.
              </p>
            </div>

            {/* 4 Pillars Grid (Architectural dividing lines) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-3 border-t border-mikael-border">
              <div className="space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-mikael-slate-dark block">
                  Micro-Anesthesia Protocol
                </span>
                <p className="text-xs text-mikael-slate leading-relaxed">
                  Ultra-fine computerized micro-needles and pre-numbing topical gels ensure you barely feel the anesthesia.
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-mikael-slate-dark block">
                  Class-B Hospital Autoclave
                </span>
                <p className="text-xs text-mikael-slate leading-relaxed">
                  Hospital-grade vacuum heat sterilization for every single instrument pouch, opened strictly in your presence.
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-mikael-slate-dark block">
                  Conservative Preservation
                </span>
                <p className="text-xs text-mikael-slate leading-relaxed">
                  We always prioritize saving and restoring your natural tooth enamel over unnecessary invasive drilling.
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-mikael-slate-dark block">
                  Zero-Wait Appointments
                </span>
                <p className="text-xs text-mikael-slate leading-relaxed">
                  We respect your schedule. Booked slots receive dedicated operatory preparation on time with minimal lounge wait.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                onClick={onOpenBooking}
                className="min-h-[48px] px-6 py-3 bg-mikael-slate-dark hover:bg-black text-white font-bold text-xs sm:text-sm rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Consultation with Dr. Afreen</span>
              </button>

              <a
                href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent('Hi Dr. Afreen, I would like to consult you regarding my teeth at your Paharganj clinic.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-6 py-3 bg-white hover:bg-stone-100 text-mikael-slate-dark font-semibold text-xs sm:text-sm rounded-lg flex items-center justify-center gap-2 border border-mikael-border transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>Ask Dr. Afreen on WhatsApp</span>
              </a>
            </div>
          </ScrollReveal>

        </div>

      </div>
    </section>
  );
};

