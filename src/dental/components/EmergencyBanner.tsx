import React, { useState } from 'react';
import { AlertCircle, Phone, MessageCircle, ChevronDown, ChevronUp, Clock, ShieldAlert, HeartPulse } from 'lucide-react';
import { CLINIC_INFO, EMERGENCY_STEPS, getEmergencyWhatsAppUrl } from '../dentalData';

interface EmergencyBannerProps {
  onOpenBooking: (treatment?: string) => void;
}

export const EmergencyBanner: React.FC<EmergencyBannerProps> = ({ onOpenBooking }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="emergency" className="scroll-mt-24 py-8 bg-mikael-crimson-soft/70 border-y border-mikael-crimson/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-4 sm:p-8 shadow-sm border border-mikael-crimson/20">
          
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6">
            <div className="flex items-start gap-3.5 sm:gap-4">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-mikael-crimson-soft text-mikael-crimson flex items-center justify-center shrink-0 border border-mikael-crimson/30">
                <HeartPulse className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse" />
              </div>
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-mikael-crimson bg-mikael-crimson-soft px-2.5 py-0.5 rounded-full border border-mikael-crimson/20">
                  <Clock className="w-3.5 h-3.5" />
                  Same-Day Acute Pain Care
                </div>
                <h2 className="text-lg sm:text-2xl font-extrabold text-mikael-slate-dark leading-snug">
                  Experiencing Severe Tooth Pain or Dental Emergency?
                </h2>
                <p className="text-xs sm:text-sm text-mikael-slate max-w-2xl leading-relaxed">
                  Do not wait in agony. We reserve dedicated emergency relief slots daily for throbbing nerve pain, broken teeth, and acute facial swelling in Central Delhi.
                </p>
              </div>
            </div>

            {/* Emergency Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 shrink-0">
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="w-full sm:w-auto min-h-[48px] px-5 py-3.5 bg-mikael-crimson hover:bg-mikael-crimson-hover active:scale-95 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md shadow-mikael-crimson/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Phone className="w-4 h-4 animate-bounce" />
                <span>Call Emergency: {CLINIC_INFO.phoneDisplay}</span>
              </a>

              <a
                href={getEmergencyWhatsAppUrl('Acute toothache / severe dental pain')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[48px] px-5 py-3.5 bg-mikael-teal hover:bg-mikael-teal-hover active:scale-95 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md shadow-mikael-teal/20 flex items-center justify-center gap-2 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp SOS</span>
              </a>

              <button
                onClick={() => setExpanded(!expanded)}
                className="w-full sm:w-auto min-h-[44px] px-4 py-3 bg-mikael-slate-soft hover:bg-mikael-slate-100 text-mikael-slate-dark font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <span>{expanded ? 'Hide Triage Guide' : 'What to do right now?'}</span>
                {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Expandable Late-Night / Urgent First-Aid Triage Guide */}
          {expanded && (
            <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-mikael-border animate-in fade-in-50 duration-200">
              <div className="text-xs font-bold uppercase tracking-wider text-mikael-slate mb-4">
                Immediate First-Aid Protocols (Until you reach our clinic)
              </div>
              <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
                {EMERGENCY_STEPS.map((item) => (
                  <div key={item.step} className="bg-mikael-amber-soft p-4 sm:p-5 rounded-2xl border border-mikael-amber/30 space-y-2">
                    <div className="flex items-center gap-2 text-amber-900 font-black text-sm">
                      <span className="w-6 h-6 rounded-lg bg-mikael-amber text-slate-900 flex items-center justify-center text-xs font-bold">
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

              <div className="mt-6 flex flex-col sm:flex-row items-center justify-between bg-mikael-slate-dark text-white p-4 rounded-2xl gap-3 sm:gap-4">
                <div className="text-xs text-slate-300">
                  <strong className="text-white">Clinic Address:</strong> {CLINIC_INFO.address}
                </div>
                <button
                  onClick={() => onOpenBooking('Dental Emergency / Severe Toothache')}
                  className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 bg-mikael-amber hover:bg-mikael-amber/90 text-mikael-slate-dark font-bold text-xs rounded-xl transition-colors cursor-pointer shrink-0"
                >
                  Reserve Priority Pain Slot
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
};
