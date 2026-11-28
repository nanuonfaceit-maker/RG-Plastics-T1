import React, { useState } from 'react';
import { CLINIC_PHOTOS } from '../dentalData';
import { Sparkles, ArrowRight, ShieldCheck, Check } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export const ClinicTour: React.FC = () => {
  const [activePhoto, setActivePhoto] = useState<'treatment' | 'waiting' | 'storefront'>('treatment');

  const photos = [
    {
      id: 'treatment' as const,
      name: 'Operatory & Treatment Suite',
      badge: 'Clinical Operatory',
      photo: CLINIC_PHOTOS.treatmentRoom,
      specs: [
        { label: 'Acoustic Wall', value: 'Natural fluted teakwood wall paneling engineered to dampen clinical noise and create a serene, non-hospital ambiance.' },
        { label: 'Endodontics', value: 'Computerized rotary endodontic equipment for single-visit, comfortable root canal therapy.' },
        { label: 'Sterilization', value: 'Hospital-grade Class-B autoclave cycle with vacuum-sealed instrument pouches opened in your presence.' },
        { label: 'Ergonomics', value: 'Contour memory-foam dental chair with lumbar spine support for relaxed, fatigue-free treatment.' },
      ],
    },
    {
      id: 'waiting' as const,
      name: 'Low-Anxiety Patient Lounge',
      badge: 'Patient Lounge',
      photo: CLINIC_PHOTOS.waitingRoom,
      specs: [
        { label: 'Atmosphere', value: 'Deep slate-blue feature wall specifically selected to lower heart rate and reduce pre-treatment anticipation.' },
        { label: 'Climate & Air', value: 'Full climate-controlled lounge with filtered air circulation and comfortable seating.' },
        { label: 'Transparency', value: 'Framed certification, doctor credentials, and treatment guides clearly visible for full patient peace of mind.' },
        { label: 'Scheduling', value: 'Strictly staggered appointment slots ensuring near-zero waiting time in the reception lounge.' },
      ],
    },
    {
      id: 'storefront' as const,
      name: 'Paharganj Practice & Storefront',
      badge: 'Central Delhi Practice',
      photo: CLINIC_PHOTOS.storefront,
      specs: [
        { label: 'Location', value: 'Centrally situated on Babu Ram Solanki Marg, Aram Nagar, Paharganj — serving Central Delhi since 2018.' },
        { label: 'Transit Access', value: '5 minutes from RK Ashram Marg Metro (Blue Line) and 7 minutes from New Delhi Railway Metro.' },
        { label: 'Timings', value: 'Open Monday through Saturday until 9:00 PM and Sundays until 5:00 PM for working professionals.' },
        { label: 'Immediate Relief', value: 'Same-day walk-in priority care accommodated for acute toothache and trauma.' },
      ],
    },
  ];

  const current = photos.find((p) => p.id === activePhoto) || photos[0];

  return (
    <section id="clinic-tour" className="py-20 lg:py-28 bg-white border-b border-mikael-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <ScrollReveal direction="up" className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <p className="text-[11px] font-bold tracking-widest uppercase text-mikael-teal">
            PRACTICE ARCHITECTURE & ENVIRONMENT
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-mikael-slate-dark tracking-tight">
            Designed for calm. Built for clinical precision.
          </h2>
          <p className="text-sm sm:text-base text-mikael-slate font-normal leading-relaxed max-w-2xl mx-auto">
            No stock imagery or generic 3D renders. Step inside our authentic practice in Aram Nagar, Paharganj, where Dr. Afreen Fatima provides attentive, gentle dental care.
          </p>
        </ScrollReveal>

        {/* Space Selector Tabs */}
        <div className="flex justify-center mb-8 sm:mb-10">
          <div className="inline-flex p-1.5 rounded-xl bg-mikael-linen border border-mikael-border overflow-x-auto no-scrollbar max-w-full">
            {photos.map((p) => (
              <button
                key={p.id}
                onClick={() => setActivePhoto(p.id)}
                className={`px-4 sm:px-6 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap min-h-[42px] ${
                  activePhoto === p.id
                    ? 'bg-white text-mikael-slate-dark shadow-xs'
                    : 'text-stone-600 hover:text-mikael-slate-dark'
                }`}
              >
                <span>{p.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Exhibition Frame */}
        <div className="bg-white rounded-2xl border border-mikael-border shadow-xs overflow-hidden grid lg:grid-cols-12">
          
          {/* Photographic Exhibition Panel */}
          <div className="lg:col-span-7 bg-stone-100 relative group aspect-[4/3] lg:aspect-auto lg:min-h-[520px]">
            <img
              src={current.photo.src}
              alt={current.photo.alt}
              className="w-full h-full object-cover object-center group-hover:scale-[1.01] transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-6 sm:p-8">
              <div className="text-white space-y-1">
                <span className="text-[10px] uppercase font-bold tracking-widest text-mikael-amber bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded">
                  {current.badge} · Aram Nagar, Paharganj
                </span>
                <h3 className="text-xl sm:text-2xl font-serif text-white font-normal mt-2">
                  {current.photo.title}
                </h3>
                <p className="text-xs text-stone-300 max-w-md line-clamp-2">
                  {current.photo.description}
                </p>
              </div>
            </div>
          </div>

          {/* Architectural & Clinical Monograph Details */}
          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-widest text-mikael-teal">
                  Architectural Specifications
                </span>
                <h3 className="text-2xl font-serif text-mikael-slate-dark font-normal">
                  {current.name}
                </h3>
                <p className="text-xs sm:text-sm text-mikael-slate leading-relaxed pt-1">
                  {current.photo.details}
                </p>
              </div>

              {/* Specification List */}
              <div className="divide-y divide-mikael-border pt-2">
                {current.specs.map((spec, i) => (
                  <div key={i} className="py-3 text-xs space-y-0.5">
                    <span className="font-bold text-mikael-slate-dark tracking-wide uppercase text-[10px] text-stone-500 block">
                      {spec.label}
                    </span>
                    <p className="text-mikael-slate leading-relaxed text-xs">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Meta Note */}
            <div className="pt-4 border-t border-mikael-border flex items-center justify-between text-xs text-stone-500">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-mikael-teal" />
                <span>Class-B Hospital Autoclave</span>
              </div>
              <span className="text-stone-400 font-mono text-[11px]">Est. 2018</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

