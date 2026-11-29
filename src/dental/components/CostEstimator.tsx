import React, { useState } from 'react';
import { Check, MessageCircle, Shield, CreditCard, ArrowRight } from 'lucide-react';
import { COST_ITEMS, getCostEstimateWhatsAppUrl } from '../dentalData';
import { AnimatedCounter } from './AnimatedCounter';
import { ScrollReveal } from './ScrollReveal';

interface CostEstimatorProps {
  onOpenBooking: (treatment?: string) => void;
}

export const CostEstimator: React.FC<CostEstimatorProps> = ({ onOpenBooking }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const categories = ['All', 'General', 'Restorative', 'Cosmetic', 'Surgical'];

  const filteredItems = selectedCategory === 'All'
    ? COST_ITEMS
    : COST_ITEMS.filter((item) => item.category === selectedCategory);

  const toggleItem = (id: string) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const selectedCostObjects = COST_ITEMS.filter((item) => selectedItems.includes(item.id));
  const estimatedTotal = selectedCostObjects.reduce((acc, curr) => acc + curr.startingPrice, 0);

  const handleSendToWhatsApp = () => {
    const url = getCostEstimateWhatsAppUrl(selectedCostObjects, estimatedTotal);
    window.open(url, '_blank');
  };

  return (
    <section id="pricing" className="scroll-mt-24 py-12 sm:py-16 lg:py-28 bg-mikael-sand border-b border-mikael-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <ScrollReveal direction="up" className="text-center max-w-3xl mx-auto mb-14 sm:mb-16 space-y-3">
          <p className="text-xs font-semibold tracking-wide uppercase text-mikael-teal">
            Fee guide
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-mikael-slate-dark tracking-tight">
            Honest, upfront pricing. No surprise dental bills.
          </h2>
          <p className="text-sm sm:text-base text-mikael-slate leading-relaxed max-w-2xl mx-auto">
            We provide realistic Delhi NCR market starting ranges upfront. Final customized quotes are provided following an in-person digital exam with Dr. Afreen Fatima.
          </p>
          <div className="pt-1">
            <span className="inline-block bg-white border border-mikael-border text-stone-600 text-xs px-3.5 py-1.5 rounded-lg font-medium">
              * Indicative market rates for planning guidance. Exact fee determined during clinical examination.
            </span>
          </div>
        </ScrollReveal>

        {/* A native picker prevents clipped filter chips on narrow phones. */}
        <div className="sm:hidden mb-7">
          <label htmlFor="cost-category" className="block text-sm font-semibold text-mikael-slate-dark mb-2">
            Filter procedures
          </label>
          <select
            id="cost-category"
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
            className="w-full min-h-[48px] rounded-lg border border-mikael-border bg-white px-3 text-base text-mikael-slate-dark focus:border-mikael-teal focus:ring-2 focus:ring-mikael-teal/20 outline-hidden"
          >
            {categories.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        {/* Category Filter Tabs */}
        <div className="hidden sm:flex sm:flex-wrap sm:justify-center gap-2 mb-10 pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer shrink-0 whitespace-nowrap min-h-[44px] ${
                selectedCategory === cat
                  ? 'bg-mikael-slate-dark text-white shadow-xs'
                  : 'bg-white text-stone-600 hover:bg-stone-100 border border-mikael-border'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Main Grid: Interactive Items & Calculation Summary */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Procedure List (7 cols) */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between gap-3 text-xs text-stone-500 pb-1 px-1">
              <span className="font-medium">Select procedures to build an estimate</span>
              <span className="text-mikael-teal font-semibold whitespace-nowrap">Starting rates</span>
            </div>
            {filteredItems.map((item) => {
              const isSelected = selectedItems.includes(item.id);
              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  aria-pressed={isSelected}
                  className={`w-full text-left p-4 sm:p-5 rounded-lg border transition-colors cursor-pointer flex items-start justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mikael-teal focus-visible:ring-offset-2 ${
                    isSelected
                      ? 'border-mikael-teal bg-mikael-teal-soft shadow-xs'
                      : 'border-mikael-border bg-white hover:border-mikael-teal/40 hover:bg-stone-50/50'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`w-5 h-5 rounded mt-0.5 flex items-center justify-center shrink-0 transition-colors ${
                        isSelected ? 'bg-mikael-teal text-white' : 'border border-stone-300 bg-white'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                    <div className="space-y-1">
                      <div className="font-semibold text-mikael-slate-dark text-sm sm:text-base">
                        {item.name}
                      </div>
                      <p className="text-xs text-mikael-slate line-clamp-2">
                        {item.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <span className="text-[11px] font-medium text-stone-500 bg-stone-100 px-2 py-0.5 rounded">
                          Est. Time: {item.sessionTime}
                        </span>
                        {item.emiAvailable && (
                          <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded flex items-center gap-1 border border-emerald-200">
                            <CreditCard className="w-3 h-3 text-emerald-600" />
                            0% EMI Available ({item.emiPerMonth})
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-sm sm:text-base font-bold text-mikael-slate-dark font-mono">
                      {item.priceDisplay}
                    </div>
                    <span className="text-[10px] text-stone-400 font-medium block">
                      Starting rate
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Realtime Estimate Summary Card (5 cols) */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="bg-mikael-slate-dark text-white rounded-xl p-6 sm:p-8 shadow-sm border border-slate-700/80 space-y-6">
              
              <div className="border-b border-slate-700 pb-5">
                <div className="flex items-center justify-between text-xs text-mikael-teal font-bold uppercase tracking-wide">
                  <span>Treatment Plan Estimate ({selectedItems.length})</span>
                  {selectedItems.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedItems([])}
                      className="min-h-[32px] px-1 text-stone-300 hover:text-white underline text-xs cursor-pointer"
                    >
                      Clear all
                    </button>
                  )}
                </div>
                <div className="text-3xl sm:text-4xl font-serif text-white mt-3 font-normal">
                  <AnimatedCounter value={estimatedTotal} prefix="₹" />
                  <span className="text-xs text-stone-300 font-sans ml-2">approx. starting</span>
                </div>
                <p className="text-xs text-stone-400 mt-1.5 leading-relaxed">
                  Exact itemized plan confirmed during your clinical consultation with Dr. Afreen.
                </p>
              </div>

              {/* Selected Items summary chips */}
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {selectedCostObjects.length === 0 ? (
                  <div className="text-xs text-stone-400 italic py-4 text-center">
                    Select procedures from the left to calculate your estimate.
                  </div>
                ) : (
                  selectedCostObjects.map((item) => (
                    <div key={item.id} className="flex justify-between items-center text-xs text-stone-200 py-1.5 border-b border-slate-800">
                      <span className="truncate max-w-[200px]">{item.name}</span>
                      <span className="font-mono text-mikael-teal font-semibold">{item.priceDisplay}</span>
                    </div>
                  ))
                )}
              </div>

              {/* Action buttons */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={handleSendToWhatsApp}
                  disabled={selectedItems.length === 0}
                  className="w-full min-h-[48px] py-3.5 px-4 bg-[#25D366] hover:bg-[#20BD5A] active:scale-98 disabled:opacity-50 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Estimate to WhatsApp</span>
                </button>

                <button
                  onClick={() => onOpenBooking(selectedCostObjects[0]?.name || 'General Consultation')}
                  className="w-full min-h-[44px] py-2.5 px-4 bg-white/10 hover:bg-white/15 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer border border-white/10"
                >
                  <span>Book Consultation for this Plan</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="pt-2 text-xs text-stone-400 flex items-center gap-2 border-t border-slate-800">
                <Shield className="w-4 h-4 text-mikael-teal shrink-0" />
                <span>Zero hidden clinic charges. Transparent sterilization guarantee.</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
