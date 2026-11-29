import React, { useState } from 'react';
import { TREATMENTS, getTreatmentWhatsAppUrl } from '../dentalData';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

interface ServicesGridProps {
  onOpenBooking: (treatment?: string) => void;
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({ onOpenBooking }) => {
  const [filter, setFilter] = useState<string>('All');

  // Split into flagship vs catalog
  const flagshipRCT = TREATMENTS.find((t) => t.id === 'rct')!;
  const flagshipImplants = TREATMENTS.find((t) => t.id === 'implants')!;
  const catalogTreatments = TREATMENTS.filter((t) => t.id !== 'rct' && t.id !== 'implants');

  const filteredCatalog = filter === 'All' 
    ? catalogTreatments 
    : catalogTreatments.filter((t) => {
        if (filter === 'Cosmetic') return t.id === 'whitening' || t.id === 'aligners';
        if (filter === 'Surgical & Dentures') return t.id === 'extraction' || t.id === 'dentures';
        return true;
      });

  return (
    <section id="treatments" className="scroll-mt-24 py-12 sm:py-16 lg:py-28 bg-white border-b border-mikael-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <ScrollReveal direction="up" className="text-center max-w-3xl mx-auto mb-14 sm:mb-16 space-y-3">
          <p className="text-xs font-semibold tracking-wide uppercase text-mikael-teal">
            Treatments
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-mikael-slate-dark tracking-tight">
            Restorative, microscopic, and aesthetic dental care.
          </h2>
          <p className="text-sm sm:text-base text-mikael-slate leading-relaxed max-w-2xl mx-auto">
            Every procedure is planned using computerized diagnostics for microscopic precision, minimal chair time, and zero unnecessary pain.
          </p>
        </ScrollReveal>

        {/* Part 1: Flagship Asymmetric Showcases (The Two Hero Procedures) */}
        <div className="mb-12 sm:mb-16 space-y-6 sm:space-y-8">
          <div className="text-sm font-semibold text-stone-600 border-b border-mikael-border pb-2 flex items-center justify-between">
            <span>Primary Restorative Specialities</span>
            <span className="hidden sm:inline text-xs text-mikael-teal font-semibold">Comfort-focused care</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            
            {/* Flagship 1: Single-Sitting RCT */}
            <ScrollReveal direction="up" delay={50} className="h-full">
            <div className="bg-white rounded-xl p-5 sm:p-8 lg:p-10 border border-mikael-border shadow-xs flex flex-col justify-between hover:border-mikael-teal/50 transition-colors h-full">
              <div className="space-y-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-mikael-teal uppercase tracking-wider text-[11px] bg-mikael-teal-soft px-2.5 py-1 rounded">
                    Flagship Endodontics · 1 Visit
                  </span>
                  <span className="font-mono text-stone-600 bg-stone-100 px-2.5 py-1 rounded text-xs">
                    From {flagshipRCT.startingPrice}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl sm:text-3xl font-serif text-mikael-slate-dark font-normal">
                    {flagshipRCT.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-mikael-slate leading-relaxed">
                    {flagshipRCT.shortDesc}
                  </p>
                </div>

                {/* Clinical Specs */}
                <div className="grid grid-cols-2 gap-3 py-3 border-y border-stone-100 text-xs">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-stone-400 block">Session Time</span>
                    <span className="font-semibold text-mikael-slate-dark">{flagshipRCT.duration}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-stone-400 block">Comfort Protocol</span>
                    <span className="font-semibold text-mikael-teal">{flagshipRCT.painLevel}</span>
                  </div>
                </div>

                {/* Key Benefits */}
                <div className="space-y-2 pt-1">
                  {flagshipRCT.benefits.map((b, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-stone-600">
                      <span className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 font-bold text-[10px]">
                        ✓
                      </span>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 mt-6 border-t border-stone-100 flex items-center gap-3">
                <button
                  onClick={() => onOpenBooking(flagshipRCT.title)}
                  className="flex-1 min-h-[46px] py-2.5 px-4 bg-mikael-slate-dark hover:bg-black text-white font-bold text-xs rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href={getTreatmentWhatsAppUrl(flagshipRCT.title, flagshipRCT.startingPrice)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] px-3.5 flex items-center justify-center bg-stone-100 hover:bg-emerald-50 text-stone-700 hover:text-emerald-700 rounded-lg border border-stone-200 transition-colors shrink-0 text-xs font-semibold gap-1.5"
                  title="WhatsApp Doctor"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <span className="hidden sm:inline">Ask Dr. Afreen</span>
                </a>
              </div>
            </div>
            </ScrollReveal>

            {/* Flagship 2: Computer-Guided Dental Implants */}
            <ScrollReveal direction="up" delay={150} className="h-full">
            <div className="bg-white rounded-xl p-5 sm:p-8 lg:p-10 border border-mikael-border shadow-xs flex flex-col justify-between hover:border-mikael-teal/50 transition-colors h-full">
              <div className="space-y-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-mikael-teak-dark uppercase tracking-wider text-[11px] bg-mikael-teak-soft px-2.5 py-1 rounded">
                    Osseointegrated Restoration · Lifetime
                  </span>
                  <span className="font-mono text-stone-600 bg-stone-100 px-2.5 py-1 rounded text-xs">
                    From {flagshipImplants.startingPrice}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl sm:text-3xl font-serif text-mikael-slate-dark font-normal">
                    {flagshipImplants.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-mikael-slate leading-relaxed">
                    {flagshipImplants.shortDesc}
                  </p>
                </div>

                {/* Clinical Specs */}
                <div className="grid grid-cols-2 gap-3 py-3 border-y border-stone-100 text-xs">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-stone-400 block">Procedure Duration</span>
                    <span className="font-semibold text-mikael-slate-dark">{flagshipImplants.duration}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-stone-400 block">Comfort Protocol</span>
                    <span className="font-semibold text-mikael-teal">{flagshipImplants.painLevel}</span>
                  </div>
                </div>

                {/* Key Benefits */}
                <div className="space-y-2 pt-1">
                  {flagshipImplants.benefits.map((b, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-stone-600">
                      <span className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 font-bold text-[10px]">
                        ✓
                      </span>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 mt-6 border-t border-stone-100 flex items-center gap-3">
                <button
                  onClick={() => onOpenBooking(flagshipImplants.title)}
                  className="flex-1 min-h-[46px] py-2.5 px-4 bg-mikael-slate-dark hover:bg-black text-white font-bold text-xs rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href={getTreatmentWhatsAppUrl(flagshipImplants.title, flagshipImplants.startingPrice)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] px-3.5 flex items-center justify-center bg-stone-100 hover:bg-emerald-50 text-stone-700 hover:text-emerald-700 rounded-lg border border-stone-200 transition-colors shrink-0 text-xs font-semibold gap-1.5"
                  title="WhatsApp Doctor"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <span className="hidden sm:inline">Ask Dr. Afreen</span>
                </a>
              </div>
            </div>
            </ScrollReveal>

          </div>
        </div>

        {/* Part 2: Specialized Clinical Catalog (Directory Layout) */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-mikael-border pb-3">
            <div>
              <h3 className="text-xl font-serif text-mikael-slate-dark">Specialized Clinical Services</h3>
              <p className="text-xs text-mikael-slate mt-0.5">Aesthetic orthodontics, surgical extractions, and prosthetics.</p>
            </div>
            
            <div className="sm:hidden">
              <label htmlFor="service-filter" className="sr-only">Filter specialised services</label>
              <select
                id="service-filter"
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
                className="w-full min-h-[48px] rounded-lg border border-mikael-border bg-white px-3 text-base text-mikael-slate-dark focus:border-mikael-teal focus:ring-2 focus:ring-mikael-teal/20 outline-hidden"
              >
                {['All', 'Cosmetic', 'Surgical & Dentures'].map((category) => <option key={category} value={category}>{category}</option>)}
              </select>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              {['All', 'Cosmetic', 'Surgical & Dentures'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer min-h-[44px] ${
                    filter === cat
                      ? 'bg-mikael-slate-dark text-white'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {filteredCatalog.map((t) => (
              <div
                key={t.id}
                className="bg-white p-5 sm:p-6 rounded-lg border border-mikael-border hover:border-mikael-teal/50 transition-colors flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-lg font-medium text-mikael-slate-dark">
                      {t.title}
                    </span>
                    <span className="font-mono text-xs font-semibold text-mikael-slate-dark bg-stone-100 px-2 py-0.5 rounded">
                      From {t.startingPrice}
                    </span>
                  </div>

                  <p className="text-xs text-mikael-slate leading-relaxed">
                    {t.shortDesc}
                  </p>

                  <div className="flex items-center gap-4 pt-1 text-[11px] text-stone-500">
                    <span>Est. Time: <strong className="text-stone-700">{t.duration}</strong></span>
                    <span>•</span>
                    <span>Comfort: <strong className="text-mikael-teal">{t.painLevel}</strong></span>
                  </div>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-3">
                  <button
                    onClick={() => onOpenBooking(t.title)}
                    className="min-h-[44px] px-2 text-xs font-bold text-mikael-slate-dark hover:text-mikael-teal flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <span>Book Procedure</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>

                  <a
                    href={getTreatmentWhatsAppUrl(t.title, t.startingPrice)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-3 py-1.5 rounded-lg text-xs font-medium text-emerald-700 hover:text-emerald-800 hover:bg-emerald-50 transition-colors flex items-center gap-1"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp Inquiry</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

