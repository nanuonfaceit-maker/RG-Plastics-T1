import React, { useState } from 'react';
import { BEFORE_AFTER_CASES } from '../dentalData';
import { Clock, ArrowRight, Sliders, Columns } from 'lucide-react';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { ScrollReveal } from './ScrollReveal';

interface BeforeAfterGalleryProps {
  onOpenBooking: (treatment?: string) => void;
}

export const BeforeAfterGallery: React.FC<BeforeAfterGalleryProps> = ({ onOpenBooking }) => {
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'slider' | 'sideBySide'>('slider');
  const activeCase = BEFORE_AFTER_CASES[activeCaseIndex];

  return (
    <section id="results" className="scroll-mt-24 py-12 sm:py-16 lg:py-28 bg-white border-b border-mikael-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <ScrollReveal direction="up" className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <p className="text-xs font-semibold tracking-wide uppercase text-mikael-teal">
            Patient outcomes
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-mikael-slate-dark tracking-tight">
            Documented smile restorations from our clinic.
          </h2>
          <p className="text-sm sm:text-base text-mikael-slate leading-relaxed max-w-2xl mx-auto">
            From single-visit composite bonding to full mouth rehabilitations, we focus on natural tooth anatomy and enduring oral health.
          </p>
        </ScrollReveal>

        {/* Case selector tabs & Interactive mode toggle */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-7 sm:mb-10">
          <div className="md:hidden">
            <label htmlFor="case-study" className="block text-sm font-semibold text-mikael-slate-dark mb-2">
              Choose a case study
            </label>
            <select
              id="case-study"
              value={activeCaseIndex}
              onChange={(event) => setActiveCaseIndex(Number(event.target.value))}
              className="w-full min-h-[48px] rounded-lg border border-mikael-border bg-white px-3 text-base text-mikael-slate-dark focus:border-mikael-teal focus:ring-2 focus:ring-mikael-teal/20 outline-hidden"
            >
              {BEFORE_AFTER_CASES.map((item, index) => (
                <option key={item.id} value={index}>{item.title}</option>
              ))}
            </select>
          </div>

          <div className="hidden md:flex md:flex-wrap gap-2 w-full sm:w-auto">
            {BEFORE_AFTER_CASES.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setActiveCaseIndex(idx)}
                className={`px-4 lg:px-5 py-2.5 rounded-md text-sm font-semibold transition-colors cursor-pointer shrink-0 whitespace-nowrap min-h-[44px] ${
                  activeCaseIndex === idx
                    ? 'bg-mikael-slate-dark text-white shadow-xs'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>

          <div className="inline-flex w-full sm:w-auto p-1 rounded-lg bg-stone-100 border border-mikael-border shrink-0">
            <button
              onClick={() => setViewMode('slider')}
              className={`flex-1 sm:flex-none min-h-[44px] px-3 py-1.5 rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                viewMode === 'slider' ? 'bg-white text-mikael-slate-dark shadow-xs' : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              <Sliders className="w-3.5 h-3.5 text-mikael-teal" />
              <span>Interactive Slider</span>
            </button>
            <button
              onClick={() => setViewMode('sideBySide')}
              className={`flex-1 sm:flex-none min-h-[44px] px-3 py-1.5 rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                viewMode === 'sideBySide' ? 'bg-white text-mikael-slate-dark shadow-xs' : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              <Columns className="w-3.5 h-3.5 text-mikael-teal" />
              <span>Side-by-Side</span>
            </button>
          </div>
        </div>

        {/* Active Case Display */}
        <ScrollReveal direction="up" delay={100} className="bg-mikael-linen rounded-xl p-5 sm:p-10 border border-mikael-border shadow-xs max-w-5xl mx-auto">
          <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Visuals: Interactive Split Slider OR Side-by-Side */}
            <div className="md:col-span-7">
              {viewMode === 'slider' ? (
                <BeforeAfterSlider
                  beforeImage={activeCase.beforeImage}
                  afterImage={activeCase.afterImage}
                  beforeLabel="Initial Condition"
                  afterLabel="Clinical Restoration"
                />
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-stone-200 border border-mikael-border">
                      <img
                        src={activeCase.beforeImage}
                        alt={`Before ${activeCase.title}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/clinic/treatment_room.png';
                        }}
                      />
                      <span className="absolute bottom-2 left-2 bg-black/60 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded backdrop-blur-xs">
                        Before
                      </span>
                    </div>
                    <div className="text-[11px] text-stone-500 text-center font-medium">Initial Condition</div>
                  </div>

                  <div className="space-y-2">
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-stone-200 border-2 border-mikael-teal">
                      <img
                        src={activeCase.afterImage}
                        alt={`After ${activeCase.title}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/clinic/treatment_room.png';
                        }}
                      />
                      <span className="absolute bottom-2 left-2 bg-mikael-teal text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded backdrop-blur-xs">
                        Restored
                      </span>
                    </div>
                    <div className="text-[11px] text-mikael-teal font-semibold text-center">Post-Treatment Outcome</div>
                  </div>
                </div>
              )}
            </div>

            {/* Case Details & Narrative */}
            <div className="md:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs text-stone-600 bg-white px-2.5 py-1 rounded-md border border-mikael-border">
                <Clock className="w-3.5 h-3.5 text-mikael-teal" />
                <span>Treatment Duration: <strong>{activeCase.duration}</strong></span>
              </div>

              <h3 className="text-xl sm:text-2xl font-serif text-mikael-slate-dark font-normal">
                {activeCase.title}
              </h3>

              <div className="text-[11px] font-semibold text-mikael-teal uppercase tracking-wider">
                Procedure: {activeCase.treatment}
              </div>

              <p className="text-xs sm:text-sm text-mikael-slate leading-relaxed">
                {activeCase.description}
              </p>

              <blockquote className="bg-white border-l-2 border-mikael-teal p-3.5 rounded-r-lg text-xs italic font-serif text-stone-700">
                "{activeCase.patientQuote}"
              </blockquote>

              <div className="pt-2">
                <button
                  onClick={() => onOpenBooking(activeCase.treatment)}
                  className="w-full sm:w-auto min-h-[46px] px-5 py-2.5 bg-mikael-slate-dark hover:bg-black text-white font-bold text-xs rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
                >
                  <span>Book Consultation for this Treatment</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};

