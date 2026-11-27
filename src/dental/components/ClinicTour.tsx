import React, { useState } from 'react';
import { CLINIC_PHOTOS } from '../dentalData';
import { Eye, CheckCircle2 } from 'lucide-react';

export const ClinicTour: React.FC = () => {
  const [activePhoto, setActivePhoto] = useState<'treatment' | 'waiting' | 'storefront'>('treatment');

  const photos = [
    {
      id: 'treatment' as const,
      name: 'Operatory & Treatment Suite',
      badge: 'Advanced Care',
      photo: CLINIC_PHOTOS.treatmentRoom,
      highlights: [
        'Natural fluted teakwood wall creating a warm, non-sterile atmosphere',
        'Computerized rotary endodontics for single-sitting painless RCT',
        'Class-B medical autoclave hospital-grade instrument sterilization',
        'Ergonomic contour dental chairs designed for patient spine support',
      ],
    },
    {
      id: 'waiting' as const,
      name: 'Low-Anxiety Patient Lounge',
      badge: 'Calm Environment',
      photo: CLINIC_PHOTOS.waitingRoom,
      highlights: [
        'Deep slate-blue feature wall engineered to reduce waiting anxiety',
        'Comfortable seating with air-conditioned comfort and filtered air',
        'Transparent display of verified clinical standards and treatment guides',
        'Zero crowded clinic chaos — scheduled appointments with minimal wait',
      ],
    },
    {
      id: 'storefront' as const,
      name: 'Storefront & Paharganj Practice',
      badge: 'Serving Since 2018',
      photo: CLINIC_PHOTOS.storefront,
      highlights: [
        'Central Delhi practice located on Babu Ram Solanki Marg, Aram Nagar',
        'Immediate access from RK Ashram Marg & New Delhi Railway Metro stations',
        '24/7 emergency contact visible on storefront for acute toothache care',
        'Open Monday through Saturday till 9:00 PM and Sundays till 5:00 PM',
      ],
    },
  ];

  const current = photos.find((p) => p.id === activePhoto) || photos[0];

  return (
    <section id="clinic-tour" className="py-20 bg-mikael-linen border-t border-mikael-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-mikael-teal-soft border border-mikael-teal/20 text-xs font-bold text-mikael-teal uppercase tracking-wider">
            <Eye className="w-3.5 h-3.5" />
            <span>Step Inside Our Real Clinic</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-mikael-slate-dark tracking-tight">
            Designed for calm. Equipped for clinical excellence.
          </h2>
          <p className="text-base sm:text-lg text-mikael-slate font-normal leading-relaxed">
            No stock photos or generic medical renders. See the actual space in Aram Nagar, Paharganj where Dr. Afreen Fatima and our team take care of your smile.
          </p>
        </div>

        {/* Tab navigation for spaces (horizontal swipeable on mobile) */}
        <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap sm:justify-center gap-2 sm:gap-4 mb-8 pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
          {photos.map((p) => (
            <button
              key={p.id}
              onClick={() => setActivePhoto(p.id)}
              className={`px-4 sm:px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer flex items-center gap-2 shrink-0 whitespace-nowrap min-h-[44px] ${
                activePhoto === p.id
                  ? 'bg-mikael-slate-dark text-white shadow-md'
                  : 'bg-white text-mikael-slate hover:bg-mikael-slate-soft border border-mikael-border'
              }`}
            >
              <span>{p.name}</span>
              <span className={`text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full ${
                activePhoto === p.id ? 'bg-mikael-teal text-white' : 'bg-mikael-slate-soft text-mikael-slate'
              }`}>
                {p.badge}
              </span>
            </button>
          ))}
        </div>

        {/* Interactive Tour Display Card */}
        <div className="bg-white rounded-3xl p-4 sm:p-8 lg:p-10 shadow-xl border border-mikael-border grid lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          
          {/* Left: Authentic High-Res Clinic Photograph */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl overflow-hidden shadow-lg border border-mikael-border group aspect-[4/3] bg-mikael-slate-soft">
              <img
                src={current.photo.src}
                alt={current.photo.alt}
                className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-mikael-charcoal/80 via-transparent to-transparent opacity-90 flex items-end p-6">
                <div className="text-white space-y-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-mikael-amber">
                    Authentic Paharganj Practice • Since 2018
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {current.photo.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200 line-clamp-2">
                    {current.photo.description}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Key Features of this physical space */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="text-xs uppercase font-extrabold tracking-wider text-mikael-teal">
                Verified Physical Space
              </div>
              <h3 className="text-2xl font-extrabold text-mikael-slate-dark mt-1">
                {current.name}
              </h3>
              <p className="text-sm text-mikael-slate mt-2 leading-relaxed">
                {current.photo.details}
              </p>
            </div>

            {/* Feature checklist */}
            <div className="space-y-3 pt-2">
              {current.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-mikael-teal-soft text-mikael-teal flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-mikael-teal" />
                  </div>
                  <span className="text-sm text-mikael-slate-dark font-medium leading-snug">
                    {h}
                  </span>
                </div>
              ))}
            </div>

            {/* Quick trust metrics */}
            <div className="pt-4 grid grid-cols-2 gap-3 border-t border-mikael-border">
              <div className="p-3 bg-mikael-linen rounded-xl">
                <div className="text-lg font-black text-mikael-slate-dark">Central Delhi</div>
                <div className="text-xs text-mikael-slate font-medium">Babu Ram Solanki Marg</div>
              </div>
              <div className="p-3 bg-mikael-teal-soft rounded-xl">
                <div className="text-lg font-black text-mikael-teal-800">Mon - Sat till 9PM</div>
                <div className="text-xs text-mikael-teal-700 font-medium">Sunday 10AM - 5PM</div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
