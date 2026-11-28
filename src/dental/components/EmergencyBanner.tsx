import React, { useState } from 'react';
import { Phone, MessageCircle, ChevronDown, ChevronUp, Clock, AlertTriangle, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO, EMERGENCY_STEPS, getEmergencyWhatsAppUrl } from '../dentalData';
import { ScrollReveal } from './ScrollReveal';

interface EmergencyBannerProps {
  onOpenBooking: (treatment?: string) => void;
}

export const EmergencyBanner: React.FC<EmergencyBannerProps> = ({ onOpenBooking }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="emergency" className="scroll-mt-24 py-8 bg-mikael-crimson-soft border-y border-mikael-crimson/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          
          {/* Clinical Triage Heading */}
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-mikael-crimson-soft text-mikael-crimson border border-mikael-crimson/30 text-[11px] font-bold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-mikael-crimson animate-pulse" />
              <span>Same-Day Acute Pain Triage · Central Delhi</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-serif text-mikael-slate-dark tracking-tight leading-snug">
              Severe toothache, broken tooth, or dental emergency?
            </h2>
            <p className="text-xs sm:text-sm text-mikael-slate leading-relaxed">
              We reserve same-day emergency relief appointments daily in Paharganj for throbbing nerve pain, swelling, and acute trauma. On-call doctor triage is active 24/7 for immediate pain relief guidance.
            </p>
          </div>

          {/* Action Triggers */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 shrink-0">
            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className="min-h-[48px] px-5 py-3 bg-mikael-crimson hover:bg-mikael-crimson-hover active:scale-98 text-white font-bold text-xs sm:text-sm rounded-lg shadow-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              <span>Call Emergency: {CLINIC_INFO.phoneDisplay}</span>
            </a>

            <a
              href={getEmergencyWhatsAppUrl('Acute toothache / severe dental pain')}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] px-5 py-3 bg-mikael-teal hover:bg-mikael-teal-hover active:scale-98 text-white font-bold text-xs sm:text-sm rounded-lg shadow-xs flex items-center justify-center gap-2 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp SOS</span>
            </a>

            <button
              onClick={() => setExpanded(!expanded)}
              className="min-h-[48px] px-4 py-3 bg-white hover:bg-slate-50 text-mikael-slate-dark font-medium text-xs rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer border border-mikael-border hover:border-mikael-crimson/40"
            >
              <span>{expanded ? 'Close First-Aid Steps' : 'First-Aid Guide'}</span>
              {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>

        </ScrollReveal>

        {/* Expandable Clinical First-Aid Accordion */}
        {expanded && (
          <div className="mt-8 pt-6 border-t border-mikael-border animate-in fade-in-50 duration-200">
            <div className="flex items-center gap-2 mb-4 text-xs font-bold uppercase tracking-wider text-mikael-slate-dark">
              <AlertTriangle className="w-4 h-4 text-mikael-crimson" />
              <span>Immediate Clinical First-Aid Protocols (While En Route)</span>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {EMERGENCY_STEPS.map((item) => (
                <div key={item.step} className="bg-white p-4 sm:p-5 rounded-xl border border-mikael-border space-y-2">
                  <div className="flex items-center gap-2 text-mikael-slate-dark font-bold text-sm">
                    <span className="w-6 h-6 rounded-md bg-mikael-crimson-soft text-mikael-crimson flex items-center justify-center text-xs font-bold font-mono">
                      {item.step}
                    </span>
                    <span>{item.title}</span>
                  </div>
                  <p className="text-xs text-mikael-slate leading-relaxed">
                    {item.instruction}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 p-4 rounded-xl bg-white border border-mikael-border flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="text-xs text-mikael-slate">
                <span className="font-bold text-mikael-slate-dark">Clinic Location:</span> {CLINIC_INFO.address} (Near RK Ashram Marg Metro)
              </div>
              <button
                onClick={() => onOpenBooking('Acute Dental Emergency / Severe Pain')}
                className="min-h-[42px] px-5 py-2.5 bg-mikael-slate-dark hover:bg-black text-white text-xs font-bold rounded-lg transition-all cursor-pointer shrink-0"
              >
                Reserve Urgent Relief Slot
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

