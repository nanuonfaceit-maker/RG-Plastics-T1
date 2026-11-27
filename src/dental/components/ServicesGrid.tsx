import React, { useState } from 'react';
import { TREATMENTS, CLINIC_INFO, getTreatmentWhatsAppUrl } from '../dentalData';
import { Treatment } from '../types';
import { ShieldCheck, Clock, Sparkles, MessageCircle, ArrowRight, CheckCircle2 } from 'lucide-react';

interface ServicesGridProps {
  onOpenBooking: (treatment?: string) => void;
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({ onOpenBooking }) => {
  return (
    <section id="treatments" className="scroll-mt-24 py-16 lg:py-24 bg-mikael-sand/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-mikael-teal-soft text-xs font-bold text-mikael-teal uppercase tracking-wider border border-mikael-teal/20">
            <Sparkles className="w-3.5 h-3.5" />
            Specialized Clinical Services
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-mikael-slate-dark tracking-tight">
            Restorative, surgical, and cosmetic care tailored to your comfort.
          </h2>
          <p className="text-base sm:text-lg text-mikael-slate">
            Every procedure is planned digitally using computerized diagnostic imaging to ensure microscopic precision, minimal chair time, and zero unnecessary pain.
          </p>
        </div>

        {/* 6-Card Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TREATMENTS.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-3xl p-7 shadow-xs hover:shadow-xl border border-mikael-border hover:border-mikael-teal/40 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Top badges */}
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-mikael-teal-800 bg-mikael-teal-soft px-2.5 py-1 rounded-lg border border-mikael-teal/20 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-mikael-teal" />
                    {t.duration}
                  </span>
                  <span className="font-bold text-mikael-slate-dark bg-mikael-linen px-2.5 py-1 rounded-lg border border-mikael-border">
                    From {t.startingPrice}
                  </span>
                </div>

                {/* Title & Desc */}
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-mikael-slate-dark group-hover:text-mikael-teal transition-colors">
                    {t.title}
                  </h3>
                  <p className="text-sm text-mikael-slate leading-relaxed">
                    {t.shortDesc}
                  </p>
                </div>

                {/* Pain Level reassurance */}
                <div className="py-2 border-y border-mikael-border flex items-center gap-2 text-xs font-medium text-mikael-slate-dark">
                  <ShieldCheck className="w-4 h-4 text-mikael-teal" />
                  <span>Comfort Level: <strong className="text-mikael-teal-800">{t.painLevel}</strong></span>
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
              <div className="pt-6 mt-6 border-t border-mikael-border flex items-center gap-3">
                <button
                  onClick={() => onOpenBooking(t.title)}
                  className="flex-1 py-2.5 px-3 bg-mikael-teal hover:bg-mikael-teal-hover text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-xs transition-all cursor-pointer"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href={getTreatmentWhatsAppUrl(t.title, t.startingPrice)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-mikael-linen hover:bg-mikael-teal-soft text-mikael-slate-dark hover:text-mikael-teal rounded-xl border border-mikael-border transition-colors"
                  title="Ask on WhatsApp"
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
