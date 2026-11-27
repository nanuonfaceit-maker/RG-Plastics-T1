import React, { useState } from 'react';
import { BEFORE_AFTER_CASES } from '../dentalData';
import { Sparkles, Clock, CheckCircle2, ArrowRight } from 'lucide-react';

interface BeforeAfterGalleryProps {
  onOpenBooking: (treatment?: string) => void;
}

export const BeforeAfterGallery: React.FC<BeforeAfterGalleryProps> = ({ onOpenBooking }) => {
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const activeCase = BEFORE_AFTER_CASES[activeCaseIndex];

  return (
    <section id="results" className="scroll-mt-24 py-16 lg:py-24 bg-mikael-linen border-t border-mikael-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-mikael-teal-soft text-xs font-bold text-mikael-teal uppercase tracking-wider border border-mikael-teal/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Real Clinical Outcomes</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-mikael-slate-dark tracking-tight">
            See actual smile transformations from our Paharganj clinic.
          </h2>
          <p className="text-sm sm:text-lg text-mikael-slate">
            From subtle cosmetic bonding to full tooth restorations, we preserve natural facial aesthetics without fake-looking veneers.
          </p>
        </div>

        {/* Case selector tabs (horizontal swipeable on mobile) */}
        <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap sm:justify-center gap-2 sm:gap-3 mb-8 pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
          {BEFORE_AFTER_CASES.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setActiveCaseIndex(idx)}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 whitespace-nowrap min-h-[44px] ${
                activeCaseIndex === idx
                  ? 'bg-mikael-slate-dark text-white shadow-md'
                  : 'bg-white text-mikael-slate hover:bg-mikael-slate-soft border border-mikael-border'
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* Active Case Display */}
        <div className="bg-white rounded-3xl p-4 sm:p-8 lg:p-10 border border-mikael-border shadow-xl max-w-5xl mx-auto">
          <div className="grid md:grid-cols-12 gap-6 sm:gap-8 items-center">
            
            {/* Visuals: Before vs After Side-by-Side */}
            <div className="md:col-span-7">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="space-y-1.5">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-mikael-slate-soft border border-mikael-border shadow-inner">
                    <img
                      src={activeCase.beforeImage}
                      alt={`Before ${activeCase.title}`}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-2 left-2 bg-mikael-charcoal/80 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md backdrop-blur-xs">
                      Before
                    </span>
                  </div>
                  <div className="text-[11px] text-mikael-slate text-center font-medium">Initial Presentation</div>
                </div>

                <div className="space-y-1.5">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-mikael-slate-soft border-2 border-mikael-teal shadow-xs">
                    <img
                      src={activeCase.afterImage}
                      alt={`After ${activeCase.title}`}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-2 left-2 bg-mikael-teal text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md backdrop-blur-xs">
                      Final Smile
                    </span>
                  </div>
                  <div className="text-[11px] text-mikael-teal font-bold text-center">Restored Result</div>
                </div>
              </div>
            </div>

            {/* Case Details & Narrative */}
            <div className="md:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-mikael-teal-800 bg-mikael-teal-soft px-3 py-1 rounded-full border border-mikael-teal/20">
                <Clock className="w-3.5 h-3.5 text-mikael-teal" />
                <span>Duration: {activeCase.duration}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-mikael-slate-dark">
                {activeCase.title}
              </h3>

              <div className="text-xs font-semibold text-mikael-teal uppercase tracking-wider">
                Treatment: {activeCase.treatment}
              </div>

              <p className="text-xs sm:text-sm text-mikael-slate leading-relaxed">
                {activeCase.description}
              </p>

              <blockquote className="bg-mikael-linen border-l-3 border-mikael-teal p-3.5 rounded-r-xl text-xs italic text-mikael-slate-dark">
                "{activeCase.patientQuote}"
              </blockquote>

              <div className="pt-2">
                <button
                  onClick={() => onOpenBooking(activeCase.treatment)}
                  className="w-full sm:w-auto min-h-[48px] px-5 py-3 bg-mikael-teal hover:bg-mikael-teal-hover active:scale-98 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                >
                  <span>Book Consultation for this Treatment</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
