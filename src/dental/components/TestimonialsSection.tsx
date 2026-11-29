import React from 'react';
import { Star, CheckCircle, ExternalLink } from 'lucide-react';
import { TESTIMONIALS, CLINIC_INFO } from '../dentalData';
import { ScrollReveal } from './ScrollReveal';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="reviews" className="scroll-mt-24 py-12 sm:py-16 lg:py-28 bg-mikael-sand border-b border-mikael-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <ScrollReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-wide uppercase text-mikael-teal">
              Patient experiences · Google verified
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-mikael-slate-dark tracking-tight">
              What patients say about Dr. Afreen's gentle care.
            </h2>
            <p className="text-sm sm:text-base text-mikael-slate max-w-2xl leading-relaxed">
              Read authentic, unedited feedback from local Central Delhi residents and travelers who chose Mikael Dental.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-mikael-border shadow-xs shrink-0">
            <div className="text-3xl font-serif font-bold text-mikael-slate-dark">4.9</div>
            <div>
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <div className="text-xs text-stone-500 font-medium mt-0.5">
                Based on 150+ Google Reviews
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-xl p-6 border border-mikael-border shadow-xs hover:border-mikael-teal/40 transition-all flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                {/* Top star row */}
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-500">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded flex items-center gap-1 border border-emerald-200">
                    <CheckCircle className="w-3 h-3 text-emerald-600" />
                    {review.source}
                  </span>
                </div>

                {/* Review body */}
                <p className="text-sm font-serif italic text-stone-700 leading-relaxed">
                  "{review.reviewText}"
                </p>
              </div>

              {/* Author footer */}
              <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-stone-100 text-stone-700 font-bold text-xs flex items-center justify-center shrink-0 border border-mikael-border">
                    {review.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-xs sm:text-sm text-mikael-slate-dark">
                      {review.patientName}
                    </div>
                    <div className="text-[11px] text-stone-500">
                      Treated for: {review.procedure}
                    </div>
                  </div>
                </div>
                <span className="text-[10px] text-stone-400 font-medium">
                  {review.date}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* View on Google link */}
        <div className="mt-10 sm:mt-12 text-center">
          <a
            href={CLINIC_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 text-xs font-bold text-mikael-slate-dark hover:text-black bg-white hover:bg-stone-50 px-6 py-3 rounded-lg transition-colors border border-mikael-border min-h-[46px] shadow-xs"
          >
            <span>Read all 150+ reviews on Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
};

