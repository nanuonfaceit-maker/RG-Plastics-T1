import React from 'react';
import { ShieldCheck, Star, Clock, Calendar, MessageCircle, ArrowRight, HeartHandshake, CheckCircle2 } from 'lucide-react';
import { CLINIC_INFO } from '../dentalData';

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
    <section className="relative overflow-hidden bg-gradient-to-b from-mikael-linen via-white to-mikael-sand/30 pt-8 pb-16 lg:pt-16 lg:pb-24">
      {/* Decorative calm background elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-mikael-teal-soft/60 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-mikael-teak-soft/60 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Reassuring Clinical Copy */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Pill: Rating & Location */}
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-full bg-white border border-mikael-border shadow-xs text-[11px] sm:text-xs font-semibold text-mikael-slate-dark flex-wrap">
              <div className="flex text-mikael-amber shrink-0">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-mikael-amber text-mikael-amber" />
                ))}
              </div>
              <span className="font-bold">4.9 / 5</span>
              <span className="text-slate-300 hidden xs:inline">•</span>
              <span className="text-mikael-slate">150+ Google Reviews • Paharganj</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-mikael-slate-dark tracking-tight leading-[1.18] sm:leading-[1.12]">
                Gentle, <span className="text-mikael-teal underline decoration-mikael-teal/30 underline-offset-4 sm:underline-offset-8">anxiety-free</span> dental care in Paharganj.
              </h1>
              <p className="text-base sm:text-xl text-mikael-slate font-normal leading-relaxed max-w-2xl">
                Led by <strong className="font-semibold text-mikael-slate-dark">Dr. Afreen Fatima</strong> ({CLINIC_INFO.experience}). We specialize in single-sitting painless root canals, permanent implants, and natural smile transformations with zero judgment and zero rush.
              </p>
            </div>

            {/* Key Clinical Guarantees */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-1">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-mikael-slate-dark font-medium">
                <CheckCircle2 className="w-4 h-4 text-mikael-teal shrink-0" />
                <span>Painless local anesthesia protocol</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-mikael-slate-dark font-medium">
                <CheckCircle2 className="w-4 h-4 text-mikael-teal shrink-0" />
                <span>100% upfront, transparent pricing</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-mikael-slate-dark font-medium">
                <CheckCircle2 className="w-4 h-4 text-mikael-teal shrink-0" />
                <span>Hospital-grade Class B autoclave sterilization</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-mikael-slate-dark font-medium">
                <CheckCircle2 className="w-4 h-4 text-mikael-teal shrink-0" />
                <span>Open 7 days a week till 9:00 PM</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-3 sm:pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                onClick={() => onOpenBooking()}
                className="w-full sm:w-auto min-h-[50px] px-6 sm:px-7 py-3.5 sm:py-4 bg-mikael-teal hover:bg-mikael-teal-hover text-white font-bold text-sm sm:text-base rounded-2xl shadow-lg shadow-mikael-teal/25 hover:shadow-xl active:scale-98 transition-all flex items-center justify-center gap-2.5 cursor-pointer group"
              >
                <Calendar className="w-5 h-5" />
                <span>Schedule Consultation</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent('Hi Dr. Afreen, I have a quick dental question / want to book an appointment.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[50px] px-6 py-3.5 sm:py-4 bg-white hover:bg-mikael-teal-soft text-mikael-teal-800 font-bold text-sm sm:text-base rounded-2xl border-2 border-mikael-teal/40 shadow-xs hover:border-mikael-teal active:scale-98 transition-all flex items-center justify-center gap-2.5"
              >
                <MessageCircle className="w-5 h-5 text-mikael-teal fill-mikael-teal/20" />
                <span>WhatsApp Doctor</span>
              </a>
            </div>

            {/* Micro quiz & emergency prompt */}
            <div className="pt-1 sm:pt-2 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 text-xs text-mikael-slate font-medium">
              <button
                onClick={onOpenQuiz}
                className="text-mikael-teal hover:text-mikael-teal-hover underline font-semibold flex items-center gap-1 cursor-pointer"
              >
                Not sure what you need? Take the 60-Sec Smile Quiz →
              </button>
              <span className="hidden sm:inline">•</span>
              <button
                onClick={onOpenEmergency}
                className="text-mikael-crimson hover:text-red-700 font-bold cursor-pointer"
              >
                Severe pain right now? Emergency Help
              </button>
            </div>
          </div>

          {/* Right Column: Visual Trust & Authentic Clinic Operatory Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Doctor / Operatory Hero Card */}
              <div className="relative bg-white rounded-3xl p-4 sm:p-6 shadow-xl border border-mikael-border overflow-hidden">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-mikael-slate-soft relative mb-5 group">
                  <img
                    src="/clinic/treatment_room.png"
                    alt="Mikael Dental Clinic modern treatment operatory with fluted teakwood wall in Paharganj"
                    className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-mikael-charcoal/80 via-mikael-charcoal/20 to-transparent flex items-end p-4">
                    <div className="text-white">
                      <div className="text-xs uppercase tracking-wider font-bold text-mikael-amber">
                        Authentic Operatory • Paharganj
                      </div>
                      <h3 className="text-lg font-bold">{CLINIC_INFO.name}</h3>
                      <p className="text-xs text-slate-200">Fluted Teak Interior & Modern Rotary Equipment</p>
                    </div>
                  </div>
                </div>

                {/* Floating Stat Badges */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-mikael-teal-soft rounded-xl p-3 border border-mikael-teal/20">
                    <div className="text-2xl font-black text-mikael-teal-800">10+ Yrs</div>
                    <div className="text-xs text-mikael-teal-700 font-medium">Clinical Practice</div>
                  </div>
                  <div className="bg-mikael-teak-soft rounded-xl p-3 border border-mikael-teak/20">
                    <div className="text-2xl font-black text-mikael-teak-dark">Since 2018</div>
                    <div className="text-xs text-mikael-teak-dark font-medium">Serving Central Delhi</div>
                  </div>
                </div>

                {/* Micro quote from real review */}
                <div className="bg-mikael-linen rounded-xl p-3.5 border border-mikael-border flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-mikael-teal text-white font-bold text-xs flex items-center justify-center shrink-0">
                    JP
                  </div>
                  <div>
                    <p className="text-xs text-mikael-slate italic leading-relaxed">
                      "Terrified of getting an extraction, but Dr. Afreen made it completely painless and anxiety-free. Did not feel a thing!"
                    </p>
                    <span className="text-[11px] font-semibold text-mikael-slate-dark block mt-1">— Joe Payne (Google Verified Review)</span>
                  </div>
                </div>
              </div>

              {/* Decorative side badge */}
              <div className="absolute -bottom-5 -left-5 bg-mikael-slate-dark text-white text-xs font-semibold py-2.5 px-4 rounded-2xl shadow-lg border border-mikael-slate hidden sm:flex items-center gap-2">
                <HeartHandshake className="w-4 h-4 text-mikael-teal" />
                <span>Zero Judgment • Gentle Dental Philosophy</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
