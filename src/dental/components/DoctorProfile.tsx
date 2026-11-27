import React from 'react';
import { Award, ShieldCheck, HeartHandshake, CheckCircle2, Calendar, MessageCircle, Star } from 'lucide-react';
import { CLINIC_INFO } from '../dentalData';

interface DoctorProfileProps {
  onOpenBooking: () => void;
}

export const DoctorProfile: React.FC<DoctorProfileProps> = ({ onOpenBooking }) => {
  return (
    <section id="doctor" className="scroll-mt-24 py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-br from-mikael-slate-dark via-mikael-slate-900 to-mikael-charcoal text-white rounded-3xl p-5 sm:p-10 lg:p-16 shadow-2xl overflow-hidden relative">
          
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-mikael-teal/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            
            {/* Left Doctor Image & Credential Card */}
            <div className="lg:col-span-5">
              <div className="bg-white/10 backdrop-blur-md p-3.5 sm:p-4 rounded-3xl border border-white/20 shadow-xl max-w-sm mx-auto">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-mikael-slate-dark relative">
                  <img
                    src="https://mikaeldental.in/wp-content/uploads/2025/02/Website-Mainpage-Image.webp"
                    alt="Dr. Afreen Fatima at Mikael Dental Clinic Paharganj"
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/clinic/treatment_room.png';
                    }}
                  />
                  <div className="absolute bottom-3 left-3 right-3 bg-mikael-charcoal/90 backdrop-blur-md p-3.5 rounded-xl border border-white/15">
                    <div className="text-sm font-bold text-white">{CLINIC_INFO.doctorName}</div>
                    <div className="text-[11px] text-mikael-teal">{CLINIC_INFO.doctorTitle}</div>
                    <div className="text-[10px] text-slate-300 mt-0.5">Established Practice • Aram Nagar, Paharganj</div>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-around text-center text-xs gap-1">
                  <div>
                    <div className="font-extrabold text-base text-mikael-teal">10+</div>
                    <div className="text-[10px] text-slate-300">Years Practice</div>
                  </div>
                  <div className="w-px h-6 bg-white/20" />
                  <div>
                    <div className="font-extrabold text-base text-mikael-amber">Since 2018</div>
                    <div className="text-[10px] text-slate-300">Central Delhi</div>
                  </div>
                  <div className="w-px h-6 bg-white/20" />
                  <div>
                    <div className="font-extrabold text-base text-mikael-amber">4.9 ★</div>
                    <div className="text-[10px] text-slate-300">Google Reviews</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Biography & Principles */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-mikael-teal/20 text-mikael-teal text-xs font-bold uppercase tracking-wider border border-mikael-teal/30">
                <Award className="w-3.5 h-3.5" />
                Meet Your Primary Dental Surgeon
              </div>

              <div className="space-y-3">
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                  "Dental care should relieve anxiety, not cause it."
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  With over a decade of clinical experience in Central Delhi, Dr. Afreen Fatima founded Mikael Dental with one core mission: to eliminate the fear associated with dental chairs. Every treatment—from simple fillings to complex single-sitting root canals and implant restorations—is performed with patience, meticulous anesthesia, and total transparency.
                </p>
              </div>

              {/* 4 Pillars Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10 space-y-1.5">
                  <div className="flex items-center gap-2 text-mikael-teal font-bold text-xs uppercase tracking-wider">
                    <HeartHandshake className="w-4 h-4" />
                    Painless Numbing Protocol
                  </div>
                  <p className="text-xs text-slate-300">
                    We use ultra-fine micro-needles and topical gels so you barely feel the anesthesia.
                  </p>
                </div>

                <div className="bg-white/5 p-4 rounded-2xl border border-white/10 space-y-1.5">
                  <div className="flex items-center gap-2 text-mikael-teal font-bold text-xs uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4" />
                    Class B Autoclave Sterilization
                  </div>
                  <p className="text-xs text-slate-300">
                    Hospital-grade heat and pressure sterilization for every single instrument pouch.
                  </p>
                </div>

                <div className="bg-white/5 p-4 rounded-2xl border border-white/10 space-y-1.5">
                  <div className="flex items-center gap-2 text-mikael-teal font-bold text-xs uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4" />
                    Conservative Dentistry
                  </div>
                  <p className="text-xs text-slate-300">
                    We prioritize saving and protecting your natural teeth over unnecessary aggressive drilling.
                  </p>
                </div>

                <div className="bg-white/5 p-4 rounded-2xl border border-white/10 space-y-1.5">
                  <div className="flex items-center gap-2 text-mikael-teal font-bold text-xs uppercase tracking-wider">
                    <Star className="w-4 h-4" />
                    Zero-Wait Appointments
                  </div>
                  <p className="text-xs text-slate-300">
                    We respect your schedule. Booked slots receive dedicated operatory preparation on time.
                  </p>
                </div>
              </div>

              {/* Action */}
              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                <button
                  onClick={onOpenBooking}
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 bg-mikael-teal hover:bg-mikael-teal-hover active:scale-98 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Consultation with Dr. Afreen</span>
                </button>

                <a
                  href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent('Hi Dr. Afreen, I would like to consult you regarding my teeth at your Paharganj clinic.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 bg-white/10 hover:bg-white/20 active:scale-98 text-white font-semibold text-sm rounded-xl flex items-center justify-center gap-2 border border-white/20 transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-mikael-teal" />
                  <span>Ask Dr. Afreen Directly</span>
                </a>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
