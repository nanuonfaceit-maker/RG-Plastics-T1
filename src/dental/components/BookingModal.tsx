import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, MessageCircle, Phone, CheckCircle2, ShieldCheck, User } from 'lucide-react';
import { CLINIC_INFO, TREATMENTS, createWhatsAppBookingUrl } from '../dentalData';
import { AppointmentFormData } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  initialTreatment?: string;
  onClose: () => void;
}

const normalizeTreatment = (val: string): string => {
  if (!val) return 'General Consultation & Digital X-Ray';
  const lower = val.toLowerCase();
  if (lower.includes('emergency') || lower.includes('toothache') || lower.includes('acute') || lower.includes('severe pain')) {
    return 'Acute Dental Emergency / Severe Pain';
  }
  return val;
};

const getTodayISTString = () => {
  const now = new Date();
  const utcTime = now.getTime() + now.getTimezoneOffset() * 60000;
  const istDate = new Date(utcTime + 3600000 * 5.5);
  const year = istDate.getFullYear();
  const month = String(istDate.getMonth() + 1).padStart(2, '0');
  const day = String(istDate.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const STANDARD_TREATMENTS = [
  'General Consultation & Digital X-Ray',
  'Single-Sitting Root Canal (RCT)',
  'Permanent Dental Implants',
  'Invisible Clear Aligners Assessment',
  'Wisdom Tooth Pain / Extraction',
  'Teeth Cleaning & Laser Whitening',
  'Precision Dentures & Crown Fitting',
  'Acute Dental Emergency / Severe Pain',
];

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  initialTreatment = '',
  onClose,
}) => {
  const todayIST = getTodayISTString();
  const [formData, setFormData] = useState<AppointmentFormData>({
    name: '',
    phone: '',
    treatment: normalizeTreatment(initialTreatment) || 'General Consultation & Digital X-Ray',
    preferredDate: todayIST,
    preferredTimeWindow: 'Morning (10 AM - 1 PM)',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialTreatment) {
      setFormData((prev) => ({ ...prev, treatment: normalizeTreatment(initialTreatment) }));
    }
  }, [initialTreatment]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = createWhatsAppBookingUrl({
      name: formData.name,
      treatment: formData.treatment,
      date: formData.preferredDate,
      timeSlot: formData.preferredTimeWindow,
      notes: formData.notes,
    });
    window.open(url, '_blank');
    setSubmitted(true);
  };

  const handlePhoneCallback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || formData.phone.trim().length < 10) {
      alert('Please provide your name and a valid 10-digit mobile number so our reception can call you back.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-mikael-charcoal/70 backdrop-blur-xs animate-in fade-in-50">
      
      {/* Modal Dialog Card (Bottom-Sheet on mobile, centered card on desktop) */}
      <div
        className="bg-white rounded-t-2xl sm:rounded-2xl max-w-lg w-full p-5 sm:p-8 shadow-2xl border-t sm:border border-mikael-border relative max-h-[92vh] overflow-y-auto pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] sm:pb-8 animate-in slide-in-from-bottom-6 sm:zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
      >
        {/* Mobile bottom-sheet indicator */}
        <div className="w-12 h-1 bg-slate-300 rounded-full mx-auto mb-3 sm:hidden" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-lg text-mikael-slate hover:text-mikael-slate-dark hover:bg-mikael-slate-soft transition-colors cursor-pointer"
          aria-label="Close booking modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            {/* Header */}
            <div className="mb-5 sm:mb-6 space-y-1">
              <span className="text-[11px] font-bold tracking-widest uppercase text-mikael-teal flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-mikael-teal" />
                PATIENT RESERVATION · CENTRAL DELHI
              </span>
              <h2 id="booking-title" className="text-xl sm:text-2xl font-serif text-mikael-slate-dark">
                Reserve Consultation at Mikael Dental
              </h2>
              <p className="text-xs text-mikael-slate">
                Dr. Afreen Fatima • Aram Nagar, Paharganj • No Advance Deposit Required
              </p>
            </div>

            {/* 3-Step Visual Progress Tracker */}
            <div className="grid grid-cols-3 gap-2 mb-5 pb-3 border-b border-mikael-border text-center text-[10px] font-bold text-mikael-slate">
              <div className="bg-mikael-teal-soft text-mikael-teal py-1.5 px-2 rounded-md border border-mikael-teal/20">
                1. Procedure
              </div>
              <div className="bg-mikael-slate-soft text-mikael-slate-dark py-1.5 px-2 rounded-md border border-mikael-border">
                2. Schedule
              </div>
              <div className="bg-mikael-slate-soft text-mikael-slate-dark py-1.5 px-2 rounded-md border border-mikael-border">
                3. Contact
              </div>
            </div>

            <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
              
              {/* Step 1: Clinical Procedure & Care Tier */}
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold text-mikael-teal uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-mikael-teal text-white flex items-center justify-center text-[10px]">1</span>
                  <span>Select Clinical Procedure</span>
                </div>
                <select
                  value={formData.treatment}
                  onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                  className="w-full min-h-[48px] text-base sm:text-sm p-3 rounded-xl border border-mikael-border focus:border-mikael-teal focus:ring-2 focus:ring-mikael-teal/20 outline-hidden bg-mikael-linen font-medium"
                >
                  <option value="General Consultation & Digital X-Ray">General Consultation & Digital X-Ray (₹300)</option>
                  <option value="Single-Sitting Root Canal (RCT)">Single-Sitting Root Canal (RCT)</option>
                  <option value="Permanent Dental Implants">Permanent Dental Implants</option>
                  <option value="Invisible Clear Aligners Assessment">Invisible Clear Aligners Assessment</option>
                  <option value="Wisdom Tooth Pain / Extraction">Wisdom Tooth Pain / Extraction</option>
                  <option value="Teeth Cleaning & Laser Whitening">Teeth Cleaning & Laser Whitening</option>
                  <option value="Precision Dentures & Crown Fitting">Precision Dentures & Crown Fitting</option>
                  <option value="Acute Dental Emergency / Severe Pain">Acute Dental Emergency / Severe Pain</option>
                  {!STANDARD_TREATMENTS.includes(formData.treatment) && (
                    <option value={formData.treatment}>{formData.treatment}</option>
                  )}
                </select>
              </div>

              {/* Step 2: Preferred Schedule & Time Window */}
              <div className="space-y-1.5 pt-1">
                <div className="text-[11px] font-bold text-mikael-teal uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-mikael-teal text-white flex items-center justify-center text-[10px]">2</span>
                  <span>Preferred Schedule & Time Window</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-mikael-slate mb-1">
                      Date (Today or Future)
                    </label>
                    <input
                      type="date"
                      required
                      min={todayIST}
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full min-h-[48px] text-base sm:text-sm p-3 rounded-xl border border-mikael-border focus:border-mikael-teal focus:ring-2 focus:ring-mikael-teal/20 outline-hidden bg-mikael-linen"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-mikael-slate mb-1">
                      Time Window
                    </label>
                    <select
                      value={formData.preferredTimeWindow}
                      onChange={(e) => setFormData({ ...formData, preferredTimeWindow: e.target.value as any })}
                      className="w-full min-h-[48px] text-base sm:text-sm p-3 rounded-xl border border-mikael-border focus:border-mikael-teal focus:ring-2 focus:ring-mikael-teal/20 outline-hidden bg-mikael-linen font-medium"
                    >
                      <option value="Morning (10 AM - 1 PM)">Morning (10 AM - 1 PM)</option>
                      <option value="Afternoon (2 PM - 5 PM)">Afternoon (2 PM - 5 PM)</option>
                      <option value="Evening (5 PM - 9 PM)">Evening (5 PM - 9 PM)</option>
                      <option value="Urgent / Emergency">Immediate / Urgent</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Step 3: Patient Contact Details */}
              <div className="space-y-1.5 pt-1">
                <div className="text-[11px] font-bold text-mikael-teal uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-mikael-teal text-white flex items-center justify-center text-[10px]">3</span>
                  <span>Patient Contact Details</span>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-mikael-slate mb-1">
                      Patient Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-mikael-slate absolute left-3.5 top-4" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rahul Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full min-h-[48px] text-base sm:text-sm pl-10 pr-4 py-3 rounded-xl border border-mikael-border focus:border-mikael-teal focus:ring-2 focus:ring-mikael-teal/20 outline-hidden bg-mikael-linen"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-mikael-slate mb-1">
                      Mobile Number (WhatsApp Preferred)
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-mikael-slate absolute left-3.5 top-4" />
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full min-h-[48px] text-base sm:text-sm pl-10 pr-4 py-3 rounded-xl border border-mikael-border focus:border-mikael-teal focus:ring-2 focus:ring-mikael-teal/20 outline-hidden bg-mikael-linen"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Optional note */}
              <div>
                <label className="block text-xs font-semibold text-mikael-slate mb-1">
                  Symptoms or Special Requests (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Sensitive to cold water, need gentle numbing..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full text-base sm:text-xs p-3 rounded-xl border border-mikael-border focus:border-mikael-teal focus:ring-2 focus:ring-mikael-teal/20 outline-hidden bg-mikael-linen"
                />
              </div>

              {/* Action Buttons */}
              <div className="pt-2 space-y-2.5">
                <button
                  type="submit"
                  className="w-full min-h-[48px] py-3.5 px-4 bg-[#25D366] hover:bg-[#20BD5A] active:scale-98 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-md shadow-emerald-500/20 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-white/20" />
                  <span>Confirm Slot via WhatsApp (Instant)</span>
                </button>

                <button
                  type="button"
                  onClick={handlePhoneCallback}
                  className="w-full min-h-[44px] py-2.5 px-4 bg-mikael-slate-soft hover:bg-mikael-slate-100 text-mikael-slate-dark font-semibold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer border border-mikael-border"
                >
                  <span>Or request a phone call back</span>
                </button>
              </div>

              <div className="text-[11px] text-mikael-slate text-center flex items-center justify-center gap-1.5 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-mikael-teal" />
                <span>Zero advance deposit needed • Pay at clinic after consultation</span>
              </div>

            </form>
          </div>
        ) : (
          /* Success Screen */
          <div className="py-6 sm:py-8 text-center space-y-4 animate-in zoom-in-95">
            <div className="w-16 h-16 rounded-full bg-mikael-teal-soft text-mikael-teal flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl sm:text-2xl font-bold text-mikael-slate-dark">
                Consultation Request Received!
              </h3>
              <p className="text-xs sm:text-sm text-mikael-slate max-w-sm mx-auto">
                Thank you, <strong className="text-mikael-slate-dark">{formData.name || 'Patient'}</strong>. Our front desk at Mikael Dental (Paharganj) will confirm your slot for <strong className="text-mikael-slate-dark">{formData.treatment}</strong> shortly.
              </p>
            </div>

            <div className="bg-mikael-teal-soft p-4 rounded-2xl border border-mikael-teal/20 text-left text-xs space-y-1.5 max-w-sm mx-auto">
              <div className="flex justify-between">
                <span className="text-mikael-slate">Date:</span>
                <span className="font-bold text-mikael-slate-dark">{formData.preferredDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-mikael-slate">Window:</span>
                <span className="font-bold text-mikael-slate-dark">{formData.preferredTimeWindow}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-mikael-slate">Clinic:</span>
                <span className="font-bold text-mikael-slate-dark">Aram Nagar, Paharganj</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onClose}
                className="min-h-[44px] px-8 py-2.5 bg-mikael-slate-dark hover:bg-mikael-charcoal text-white font-bold text-xs rounded-xl cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
