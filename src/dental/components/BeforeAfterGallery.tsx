import React, { useState } from 'react';
import { BEFORE_AFTER_CASES } from '../dentalData';
import { Clock, ArrowRight } from 'lucide-react';

interface BeforeAfterGalleryProps {
  onOpenBooking: (treatment?: string) => void;
}

export const BeforeAfterGallery: React.FC<BeforeAfterGalleryProps> = ({ onOpenBooking }) => {
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const activeCase = BEFORE_AFTER_CASES[activeCaseIndex];

  return (
    <section id="results" className="scroll-mt-24 py-20 lg:py-28 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <p className="text-[11px] font-bold tracking-widest uppercase text-mikael-teal">
            DOCUMENTED CLINICAL OUTCOMES
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-mikael-slate-dark tracking-tight">
            Documented smile restorations from our clinic.
          </h2>
          <p className="text-sm sm:text-base text-mikael-slate leading-relaxed max-w-2xl mx-auto">
            From single-visit composite bonding to full mouth rehabilitations, we focus on natural tooth anatomy and enduring oral health.
          </p>
        </div>

        {/* Case selector tabs */}
        <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap sm:justify-center gap-2 mb-10 pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
          {BEFORE_AFTER_CASES.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setActiveCaseIndex(idx)}
              className={`px-4 sm:px-5 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer shrink-0 whitespace-nowrap min-h-[42px] ${
                activeCaseIndex === idx
                  ? 'bg-mikael-slate-dark text-white shadow-xs'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* Active Case Display */}
        <div className="bg-[#FAF7F2] rounded-2xl p-6 sm:p-10 border border-stone-200 shadow-xs max-w-5xl mx-auto">
          <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Visuals: Before vs After Side-by-Side */}
            <div className="md:col-span-7">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-stone-200 border border-stone-300">
                    <img
                      src={activeCase.beforeImage}
                      alt={`Before ${activeCase.title}`}
                      className="w-full h-full object-cover"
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
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-2 left-2 bg-mikael-teal text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded backdrop-blur-xs">
                      Restored
                    </span>
                  </div>
                  <div className="text-[11px] text-mikael-teal font-semibold text-center">Post-Treatment Outcome</div>
                </div>
              </div>
            </div>

            {/* Case Details & Narrative */}
            <div className="md:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs text-stone-600 bg-white px-2.5 py-1 rounded-md border border-stone-200">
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
        </div>

      </div>
    </section>
  );
};

