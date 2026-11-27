import React from 'react';
import { Star, CheckCircle, MessageSquareQuote, ExternalLink } from 'lucide-react';
import { TESTIMONIALS, CLINIC_INFO } from '../dentalData';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="reviews" className="scroll-mt-24 py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-mikael-teal-soft text-xs font-bold text-mikael-teal uppercase tracking-wider border border-mikael-teal/20">
              <Star className="w-3.5 h-3.5 fill-mikael-amber text-mikael-amber" />
              <span>Real Patient Feedback</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-mikael-slate-dark tracking-tight">
              Trusted by 5,000+ patients across Delhi NCR.
            </h2>
            <p className="text-sm sm:text-base text-mikael-slate max-w-2xl">
              Here is what patients say after experiencing Dr. Afreen's gentle, pain-free approach.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-mikael-slate-dark text-white p-4 rounded-2xl border border-mikael-slate shrink-0">
            <div className="text-3xl font-black text-white">4.9</div>
            <div>
              <div className="flex text-mikael-amber">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-mikael-amber text-mikael-amber" />
                ))}
              </div>
              <div className="text-xs text-slate-300 font-medium mt-0.5">
                Based on 150+ Google Reviews
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-3xl p-5 sm:p-6 border border-mikael-border shadow-xs hover:shadow-lg transition-all flex flex-col justify-between space-y-4 relative"
            >
              <div className="space-y-3">
                {/* Top star row */}
                <div className="flex items-center justify-between">
                  <div className="flex text-mikael-amber">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-mikael-amber text-mikael-amber" />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-mikael-teal-800 bg-mikael-teal-soft px-2.5 py-0.5 rounded-md flex items-center gap-1 border border-mikael-teal/20">
                    <CheckCircle className="w-3 h-3 text-mikael-teal" />
                    {review.source}
                  </span>
                </div>

                {/* Review body */}
                <p className="text-xs sm:text-sm text-mikael-slate-dark leading-relaxed italic">
                  "{review.reviewText}"
                </p>
              </div>

              {/* Author footer */}
              <div className="pt-4 border-t border-mikael-border/60 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-mikael-teal to-mikael-slate-dark text-white font-bold text-xs flex items-center justify-center shrink-0">
                    {review.initials}
                  </div>
                  <div>
                    <div className="font-bold text-xs sm:text-sm text-mikael-slate-dark">
                      {review.patientName}
                    </div>
                    <div className="text-[11px] text-mikael-slate">
                      Treated for: {review.procedure}
                    </div>
                  </div>
                </div>
                <span className="text-[10px] text-slate-400 font-medium">
                  {review.date}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* View on Google link */}
        <div className="mt-8 sm:mt-10 text-center">
          <a
            href={CLINIC_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 text-xs font-bold text-mikael-teal-800 hover:text-mikael-teal bg-mikael-teal-soft hover:bg-mikael-teal/15 px-6 py-3 rounded-xl transition-colors border border-mikael-teal/30 min-h-[48px]"
          >
            <span>Read all 150+ reviews on Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
};
