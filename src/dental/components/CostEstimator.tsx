import React, { useState } from 'react';
import { Calculator, Check, MessageCircle, Sparkles, Shield, CreditCard, ArrowRight } from 'lucide-react';
import { COST_ITEMS, CLINIC_INFO } from '../dentalData';
import { CostItem } from '../types';

interface CostEstimatorProps {
  onOpenBooking: (treatment?: string) => void;
}

export const CostEstimator: React.FC<CostEstimatorProps> = ({ onOpenBooking }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedItems, setSelectedItems] = useState<string[]>(['c-consult']);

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
    const itemNames = selectedCostObjects.map((i) => `• ${i.name} (from ${i.priceDisplay})`).join('\n');
    const msg = `*Estimated Cost Request for Mikael Dental*\n━━━━━━━━━━━━━━━━━━━━\nI am interested in:\n${itemNames}\n\n*Estimated Starting Total:* ₹${estimatedTotal.toLocaleString('en-IN')}\n\nCould you please let me know when Dr. Afreen is available for a clinical exam?`;
    window.open(`https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <section id="pricing" className="scroll-mt-24 py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-mikael-teal-soft border border-mikael-teal/20 text-xs font-bold text-mikael-teal uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5" />
            Transparent Cost Estimator (Delhi NCR Benchmarks)
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-mikael-slate-dark tracking-tight">
            No surprise bills. Know indicative costs before your visit.
          </h2>
          <p className="text-base sm:text-lg text-mikael-slate">
            Inspired by transparent dental leaders, we provide realistic Delhi NCR market starting ranges. Final pricing is customized following an in-person clinical exam with Dr. Afreen.
          </p>
          <div className="inline-block bg-mikael-amber-soft border border-mikael-amber/30 text-amber-900 text-xs px-3.5 py-1 rounded-full font-semibold">
            * Sample indicative market rates for guidance only. Exact fee determined during clinical examination.
          </div>
        </div>

        {/* Category Filter Tabs (horizontal scrollable on mobile) */}
        <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap sm:justify-center gap-2 mb-8 pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 whitespace-nowrap min-h-[40px] ${
                selectedCategory === cat
                  ? 'bg-mikael-teal text-white shadow-sm'
                  : 'bg-mikael-slate-soft text-mikael-slate hover:bg-mikael-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Main Grid: Interactive Items & Calculation Summary */}
        <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          
          {/* Procedure List (8 cols) */}
          <div className="lg:col-span-7 space-y-3">
            {filteredItems.map((item) => {
              const isSelected = selectedItems.includes(item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  className={`p-3.5 sm:p-5 rounded-2xl border-2 transition-all cursor-pointer flex items-start justify-between gap-3 sm:gap-4 ${
                    isSelected
                      ? 'border-mikael-teal bg-mikael-teal-soft/40 shadow-xs'
                      : 'border-mikael-border bg-white hover:border-mikael-teal/40 hover:bg-mikael-slate-soft/30'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`w-5 h-5 rounded-md mt-0.5 flex items-center justify-center shrink-0 transition-colors ${
                        isSelected ? 'bg-mikael-teal text-white' : 'border border-slate-300 bg-white'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                    <div className="space-y-1">
                      <div className="font-bold text-mikael-slate-dark text-sm sm:text-base">
                        {item.name}
                      </div>
                      <p className="text-xs text-mikael-slate line-clamp-2">
                        {item.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <span className="text-[11px] font-medium text-mikael-slate bg-mikael-slate-soft px-2 py-0.5 rounded-md">
                          Est. Time: {item.sessionTime}
                        </span>
                        {item.emiAvailable && (
                          <span className="text-[11px] font-semibold text-mikael-teal-800 bg-mikael-teal-soft px-2 py-0.5 rounded-md flex items-center gap-1 border border-mikael-teal/20">
                            <CreditCard className="w-3 h-3 text-mikael-teal" />
                            0% EMI Available ({item.emiPerMonth})
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-sm sm:text-base font-extrabold text-mikael-slate-dark">
                      {item.priceDisplay}
                    </div>
                    <span className="text-[10px] text-slate-400 font-medium block">
                      Sample estimate
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Realtime Estimate Summary Card (5 cols) */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="bg-mikael-slate-dark text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-mikael-slate space-y-6">
              
              <div className="border-b border-mikael-slate pb-5">
                <div className="flex items-center justify-between text-xs text-mikael-teal font-bold uppercase tracking-wider">
                  <span>Selected Treatments ({selectedItems.length})</span>
                  <button
                    onClick={() => setSelectedItems([])}
                    className="text-slate-400 hover:text-white underline text-[11px] cursor-pointer"
                  >
                    Clear all
                  </button>
                </div>
                <div className="text-3xl font-black text-white mt-2">
                  ₹{estimatedTotal.toLocaleString('en-IN')}
                  <span className="text-xs text-slate-400 font-normal ml-2">approx. starting</span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Final quote is confirmed following digital examination with Dr. Afreen.
                </p>
              </div>

              {/* Selected Items summary chips */}
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {selectedCostObjects.length === 0 ? (
                  <div className="text-xs text-slate-400 italic py-4 text-center">
                    Select procedures from the left to calculate your estimate.
                  </div>
                ) : (
                  selectedCostObjects.map((item) => (
                    <div key={item.id} className="flex justify-between items-center text-xs text-slate-200 py-1 border-b border-mikael-slate/60">
                      <span className="truncate max-w-[200px]">{item.name}</span>
                      <span className="font-mono text-mikael-teal">{item.priceDisplay}</span>
                    </div>
                  ))
                )}
              </div>

              {/* Action buttons */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={handleSendToWhatsApp}
                  disabled={selectedItems.length === 0}
                  className="w-full py-3.5 px-4 bg-mikael-teal hover:bg-mikael-teal-hover active:scale-98 disabled:opacity-50 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Estimate to WhatsApp</span>
                </button>

                <button
                  onClick={() => onOpenBooking(selectedCostObjects[0]?.name || 'General Consultation')}
                  className="w-full py-3 px-4 bg-mikael-slate-700 hover:bg-mikael-slate-600 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>Book Consultation for this Plan</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="pt-2 text-[11px] text-slate-400 flex items-center gap-2">
                <Shield className="w-4 h-4 text-mikael-teal shrink-0" />
                <span>Zero hidden clinic charges or mandatory package lock-ins.</span>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Mobile Floating Estimate Summary Bar (appears when procedures selected) */}
      {selectedItems.length > 0 && (
        <div className="fixed bottom-16 inset-x-3 z-30 sm:hidden bg-mikael-slate-dark text-white p-3 rounded-2xl shadow-2xl border border-mikael-slate flex items-center justify-between gap-3 animate-in slide-in-from-bottom-4">
          <div className="min-w-0">
            <div className="text-[10px] text-mikael-teal font-bold uppercase tracking-wider truncate">
              Est. Total ({selectedItems.length} selected)
            </div>
            <div className="text-base font-extrabold text-white">
              ₹{estimatedTotal.toLocaleString('en-IN')}
            </div>
          </div>
          <button
            onClick={handleSendToWhatsApp}
            className="min-h-[44px] px-3.5 py-2 bg-mikael-teal hover:bg-mikael-teal-hover text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-sm active:scale-95 transition-all shrink-0 cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp Est.</span>
          </button>
        </div>
      )}
    </section>
  );
};
