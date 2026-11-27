import React, { useState } from 'react';
import { TREATMENTS, CLINIC_INFO, getTreatmentWhatsAppUrl } from '../dentalData';
import { Treatment } from '../types';
import { ShieldCheck, Clock, MessageCircle, ArrowRight, CheckCircle2 } from 'lucide-react';

interface ServicesGridProps {
  onOpenBooking: (treatment?: string) => void;
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({ onOpenBooking }) => {
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', 'Pain Relief & Endodontics', 'Implants & Restorative', 'Cosmetics & Aligners'];

  const filteredTreatments = TREATMENTS.filter((t) => {
    if (filter === 'All') return true;
    if (filter === 'Pain Relief & Endodontics') return t.id === 'rct' || t.id === 'extraction';
    if (filter === 'Implants & Restorative') return t.id === 'implants' || t.id === 'dentures';
    if (filter === 'Cosmetics & Aligners') return t.id === 'aligners' || t.id === 'whitening';
    return true;
  });

  return (
    <section id="treatments" className="scroll-mt-24 py-16 lg:py-24 bg-mikael-sand/30 border-b border-mikael-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
          <p className="text-xs font-bold tracking-widest uppercase text-mikael-teal font-mono">
            03 / SPECIALIZED CLINICAL PROCEDURES
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-mikael-slate-dark tracking-tight">
            Microscopic, restorative, and surgical care tailored to your comfort.
          </h2>
          <p className="text-base sm:text-lg text-mikael-slate leading-relaxed">
            Every procedure is planned digitally using computerized diagnostic imaging to ensure microscopic precision, minimal chair time, and zero unnecessary pain.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap sm:justify-center gap-2 mb-10 pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap min-h-[42px] ${
                filter === cat
                  ? 'bg-mikael-teal text-white shadow-xs'
                  : 'bg-white text-mikael-slate hover:bg-mikael-slate-soft border border-mikael-border'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Treatment Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredTreatments.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-xl p-6 sm:p-7 shadow-xs hover:shadow-md border border-slate-200/90 hover:border-mikael-teal/50 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Top badges */}
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-mikael-teal-800 bg-mikael-teal-soft px-2.5 py-1 rounded-md border border-mikael-teal/20 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-mikael-teal" />
                    {t.duration}
                  </span>
                  <span className="font-bold text-mikael-slate-dark bg-mikael-linen px-2.5 py-1 rounded-md border border-mikael-border">
                    From {t.startingPrice}
                  </span>
                </div>

                {/* Title & Desc */}
                <div className="space-y-2">
                  <h3 className="text-lg sm:text-xl font-bold text-mikael-slate-dark group-hover:text-mikael-teal transition-colors">
                    {t.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-mikael-slate leading-relaxed">
                    {t.shortDesc}
                  </p>
                </div>

                {/* Pain Level reassurance */}
                <div className="py-2.5 border-y border-mikael-border/70 flex items-center gap-2 text-xs font-medium text-mikael-slate-dark">
                  <ShieldCheck className="w-4 h-4 text-mikael-teal shrink-0" />
                  <span>Comfort Level: <strong className="text-mikael-teal-800 font-semibold">{t.painLevel}</strong></span>
                </div>

                {/* Benefits */}
                <div className="space-y-2 pt-1">
                  {t.benefits.map((b, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-mikael-slate">
                      <CheckCircle2 className="w-3.5 h-3.5 text-mikael-teal shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-5 mt-6 border-t border-mikael-border/70 flex items-center gap-2.5">
                <button
                  onClick={() => onOpenBooking(t.title)}
                  className="flex-1 min-h-[44px] py-2.5 px-3 bg-mikael-teal hover:bg-mikael-teal-hover active:scale-98 text-white font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 shadow-xs transition-all cursor-pointer"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href={getTreatmentWhatsAppUrl(t.title, t.startingPrice)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center bg-mikael-linen hover:bg-mikael-teal-soft text-mikael-slate-dark hover:text-mikael-teal rounded-lg border border-mikael-border transition-colors shrink-0"
                  title="Ask Doctor on WhatsApp"
                  aria-label={`Ask Dr. Afreen about ${t.title} on WhatsApp`}
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
