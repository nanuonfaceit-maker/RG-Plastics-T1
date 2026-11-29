import React from 'react';
import { Star, Calendar, MessageCircle, ArrowRight } from 'lucide-react';
import { CLINIC_INFO } from '../dentalData';
import { ScrollReveal } from './ScrollReveal';

interface HeroSectionProps {
  onOpenBooking: (treatment?: string) => void;
  onOpenQuiz: () => void;
  onOpenEmergency: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenBooking,
  onOpenQuiz,
  onOpenEmergency,
}) => {
  return (
    <section className="relative overflow-hidden bg-mikael-linen/50 border-b border-mikael-border pt-8 pb-12 sm:pt-10 sm:pb-16 lg:pt-16 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Column: Editorial Clinical Authority */}
          <ScrollReveal direction="up" className="lg:col-span-7 space-y-5 sm:space-y-7">
            
            {/* Eyebrow & Credential Strip */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm">
              <span className="font-semibold tracking-wide uppercase text-mikael-teal">
                Aram Nagar, Paharganj • Central Delhi
              </span>
              <span className="text-slate-300">•</span>
              <span className="text-mikael-slate font-medium">
                Dr. Afreen Fatima ({CLINIC_INFO.experience})
              </span>
              <span className="text-slate-300">•</span>
              <div className="inline-flex items-center gap-1 font-semibold text-mikael-slate-dark">
                <Star className="w-3.5 h-3.5 fill-mikael-amber text-mikael-amber" />
                <span>4.9</span>
                <span className="text-slate-400 font-normal">(150+ Reviews)</span>
              </div>
            </div>

            {/* Main Editorial Headline */}
            <div className="space-y-4">
              <h1 className="font-serif text-[2.2rem] sm:text-6xl lg:text-[4.2rem] font-normal text-mikael-slate-dark tracking-tight leading-[1.08]">
                Anxiety-free dentistry, <span className="italic">practiced with gentle precision.</span>
              </h1>
              <p className="text-base sm:text-lg text-mikael-slate font-normal leading-relaxed max-w-xl">
                Founded in 2018, Mikael Dental pairs hospital-grade Class B sterilization and single-sitting microscopic root canals with a quiet, unhurried chairside manner. No judgment, no surprise invoices.
              </p>
            </div>

            {/* Architectural 3-Pillar Ribbon */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 sm:gap-4 border-y border-mikael-border/70">
              <div className="flex items-baseline justify-between gap-3 py-3 sm:block sm:py-5">
                <div className="text-sm font-semibold text-mikael-teal">
                  Gentle numbing
                </div>
                <div className="text-sm sm:text-xs text-right sm:text-left text-mikael-slate-dark font-medium sm:mt-1 leading-snug">
                  Ultra-fine comfort protocol
                </div>
              </div>
              <div className="flex items-baseline justify-between gap-3 border-t sm:border-t-0 sm:border-l border-mikael-border/70 py-3 sm:py-5 sm:pl-4">
                <div className="text-sm font-semibold text-mikael-teal">
                  Sterilization
                </div>
                <div className="text-sm sm:text-xs text-right sm:text-left text-mikael-slate-dark font-medium sm:mt-1 leading-snug">
                  Class B medical autoclave
                </div>
              </div>
              <div className="flex items-baseline justify-between gap-3 border-t sm:border-t-0 sm:border-l border-mikael-border/70 py-3 sm:py-5 sm:pl-4">
                <div className="text-sm font-semibold text-mikael-teal">
                  Clear fees
                </div>
                <div className="text-sm sm:text-xs text-right sm:text-left text-mikael-slate-dark font-medium sm:mt-1 leading-snug">
                  Itemized quotes and EMI
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                onClick={() => onOpenBooking()}
                className="w-full sm:w-auto min-h-[48px] px-7 py-3 bg-mikael-teal hover:bg-mikael-teal-hover text-white font-bold text-xs uppercase tracking-wider rounded-md shadow-xs active:scale-98 transition-all flex items-center justify-center gap-2.5 cursor-pointer group"
              >
                <Calendar className="w-4 h-4" />
                <span>Schedule Consultation</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent('Hi Dr. Afreen, I have a dental question / want to book an appointment.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[48px] px-6 py-3 bg-white hover:bg-mikael-slate-soft text-mikael-slate-dark font-bold text-xs uppercase tracking-wider rounded-md border border-mikael-border shadow-xs active:scale-98 transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-mikael-teal" />
                <span>WhatsApp Doctor</span>
              </a>
            </div>

            {/* Micro guidance footnotes */}
            <div className="hidden sm:flex flex-wrap items-center gap-4 text-xs text-mikael-slate font-medium pt-1">
              <button
                onClick={onOpenQuiz}
                className="text-mikael-teal hover:underline font-semibold flex items-center gap-1 cursor-pointer"
              >
                Unsure what you need? Take the 60-Sec Smile Quiz →
              </button>
              <span className="text-slate-300">•</span>
              <button
                onClick={onOpenEmergency}
                className="text-mikael-crimson hover:underline font-semibold cursor-pointer"
              >
                Acute toothache right now? Emergency Help
              </button>
            </div>
          </ScrollReveal>

          {/* Right Column: Architectural Operatory Showcase */}
          <ScrollReveal direction="left" delay={200} className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Operatory Framing */}
              <div className="bg-white rounded-xl p-3.5 sm:p-4 shadow-sm border border-mikael-border space-y-4">
                <div className="aspect-[4/3] rounded-lg overflow-hidden bg-mikael-slate-soft relative group">
                  <img
                    src="/clinic/treatment_room.png"
                    alt="Mikael Dental Clinic modern treatment operatory with fluted teakwood wall in Paharganj"
                    width={860}
                    height={645}
                    decoding="async"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-mikael-charcoal/85 via-transparent to-transparent flex items-end p-4">
                    <div className="text-white">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-mikael-amber font-semibold">
                        Operatory Suite 1 • Central Delhi
                      </div>
                      <div className="font-serif text-lg font-normal text-white">
                        Fluted Teak Interior & Rotary Endodontics
                      </div>
                    </div>
                  </div>
                </div>

                {/* Patient Reassurance Quote */}
                <div className="bg-mikael-linen/60 rounded-lg p-3.5 border border-mikael-border/70 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-mikael-amber">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-mikael-amber text-mikael-amber" />
                    ))}
                    <span className="text-[11px] font-semibold text-mikael-slate-dark ml-1">Verified Patient</span>
                  </div>
                  <p className="text-xs text-mikael-slate-dark italic leading-relaxed font-serif">
                    "Terrified of dental extractions, but Dr. Afreen made it completely painless and anxiety-free. Did not feel a single thing."
                  </p>
                  <div className="text-[11px] text-mikael-slate font-medium">
                    — Joe Payne, Google Verified Review
                  </div>
                </div>

                {/* Operating hours micro-strip */}
                <div className="flex items-center justify-between text-[11px] text-mikael-slate px-1">
                  <span>Open Mon–Sat till 9:00 PM • Sun till 5:00 PM</span>
                  <span className="text-mikael-teal font-semibold">Paharganj Practice</span>
                </div>
              </div>

            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
};
