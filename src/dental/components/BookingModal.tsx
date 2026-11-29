import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Calendar, MessageCircle, Phone, CheckCircle2, ShieldCheck, User, ArrowLeft, ArrowRight } from 'lucide-react';
import { CLINIC_INFO, createWhatsAppBookingUrl } from '../dentalData';
import { AppointmentFormData } from '../types';
import { captureBookingLead } from '../leadCapture';
import { trackDentalConversion } from '../analytics';

interface BookingModalProps {
  isOpen: boolean;
  initialTreatment?: string;
  onClose: () => void;
}

type BookingStep = 1 | 2 | 3;

const normalizeTreatment = (value: string): string => {
  if (!value) return 'General Consultation & Digital X-Ray';
  const lower = value.toLowerCase();
  if (lower.includes('emergency') || lower.includes('toothache') || lower.includes('acute') || lower.includes('severe pain')) {
    return 'Acute Dental Emergency / Severe Pain';
  }
  return value;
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

const STEP_LABELS = ['Appointment', 'Your details', 'Review'];
const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), select:not([disabled]), textarea:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  initialTreatment = '',
  onClose,
}) => {
  const todayIST = getTodayISTString();
  const [formData, setFormData] = useState<AppointmentFormData>({
    name: '',
    phone: '',
    treatment: normalizeTreatment(initialTreatment),
    preferredDate: todayIST,
    preferredTimeWindow: 'Morning (10 AM - 1 PM)',
    notes: '',
  });
  const [step, setStep] = useState<BookingStep>(1);
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [contactConsent, setContactConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [submissionMethod, setSubmissionMethod] = useState<'whatsapp' | 'callback' | null>(null);
  const [leadCaptureState, setLeadCaptureState] = useState<'idle' | 'saving' | 'saved' | 'unavailable'>('idle');
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (initialTreatment) {
      setFormData((previous) => ({ ...previous, treatment: normalizeTreatment(initialTreatment) }));
    }
  }, [initialTreatment]);

  useEffect(() => {
    if (!isOpen) return;

    setSubmitted(false);
    setContactConsent(false);
    setWebsite('');
    setSubmissionMethod(null);
    setLeadCaptureState('idle');
    setStep(1);
    setFormError('');

    const appRoot = document.getElementById('root');
    const previousOverflow = document.body.style.overflow;
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    appRoot?.setAttribute('inert', '');
    document.body.style.overflow = 'hidden';

    const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener('keydown', handleKeyDown);
      appRoot?.removeAttribute('inert');
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  const validateAppointment = () => {
    if (!formData.treatment || !formData.preferredDate || !formData.preferredTimeWindow) {
      setFormError('Choose a procedure, date, and preferred time window to continue.');
      return false;
    }
    setFormError('');
    return true;
  };

  const validateContact = () => {
    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (!formData.name.trim() || phoneDigits.length < 10) {
      setFormError('Enter your name and a valid mobile number so the clinic can confirm your visit.');
      return false;
    }
    if (!contactConsent) {
      setFormError('Please confirm that Mikael Dental may use these details to arrange your consultation.');
      return false;
    }
    setFormError('');
    return true;
  };

  const goForward = () => {
    if (step === 1 && validateAppointment()) setStep(2);
    if (step === 2 && validateContact()) setStep(3);
  };

  const goBack = () => {
    setFormError('');
    setStep((current) => Math.max(1, current - 1) as BookingStep);
  };

  const captureLead = async (source: 'whatsapp_booking' | 'phone_callback') => {
    setLeadCaptureState('saving');
    const result = await captureBookingLead({
      name: formData.name,
      phone: formData.phone,
      treatment: formData.treatment,
      preferredDate: formData.preferredDate,
      preferredTimeWindow: formData.preferredTimeWindow,
      source,
      contactConsent: true,
      website,
    });
    setLeadCaptureState(result.accepted ? 'saved' : 'unavailable');
  };

  const handleWhatsAppSubmit = () => {
    if (!validateContact()) {
      setStep(2);
      return;
    }
    const url = createWhatsAppBookingUrl({
      name: formData.name,
      treatment: formData.treatment,
      date: formData.preferredDate,
      timeSlot: formData.preferredTimeWindow,
      notes: formData.notes,
    });
    const whatsappWindow = window.open(url, '_blank');
    if (whatsappWindow) whatsappWindow.opener = null;
    else window.location.assign(url);

    trackDentalConversion('mikael_dental_whatsapp_booking_opened', { treatment: formData.treatment });
    setSubmissionMethod('whatsapp');
    setSubmitted(true);
    void captureLead('whatsapp_booking');
  };

  const handlePhoneCallback = () => {
    if (!validateContact()) {
      setStep(2);
      return;
    }
    trackDentalConversion('mikael_dental_callback_requested', { treatment: formData.treatment });
    setSubmissionMethod('callback');
    setSubmitted(true);
    void captureLead('phone_callback');
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (step < 3) {
      goForward();
      return;
    }
    handleWhatsAppSubmit();
  };

  if (!isOpen) return null;

  const appointmentHasError = step === 1 && Boolean(formError);
  const contactHasError = step === 2 && Boolean(formError);
  const phoneDigits = formData.phone.replace(/\D/g, '');

  const modal = (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-mikael-charcoal/70 backdrop-blur-sm sm:p-4 animate-in fade-in-50">
      <div
        ref={dialogRef}
        className="bg-white rounded-t-xl sm:rounded-xl max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-xl border-t sm:border border-mikael-border relative animate-in slide-in-from-bottom-6 sm:zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        aria-describedby="booking-intro"
      >
        <div className="w-10 h-1 bg-slate-300 rounded-full mx-auto mt-3 sm:hidden" />
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-md text-mikael-slate hover:text-mikael-slate-dark hover:bg-mikael-slate-soft transition-colors cursor-pointer"
          aria-label="Close booking modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-5 sm:p-8">
          {!submitted ? (
            <>
              <header className="mb-5 sm:mb-6 space-y-1 pr-10">
                <span className="text-xs font-semibold tracking-wide uppercase text-mikael-teal flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  Patient reservation · Central Delhi
                </span>
                <h2 id="booking-title" className="text-xl sm:text-2xl font-serif text-mikael-slate-dark">
                  Reserve your consultation
                </h2>
                <p id="booking-intro" className="text-sm text-mikael-slate">
                  Dr. Afreen Fatima · Aram Nagar, Paharganj · No advance deposit
                </p>
              </header>

              <ol aria-label="Booking progress" className="grid grid-cols-3 gap-1.5 mb-5 pb-4 border-b border-mikael-border">
                {STEP_LABELS.map((label, index) => {
                  const currentStep = index + 1;
                  const isActive = step === currentStep;
                  const isComplete = step > currentStep;
                  return (
                    <li
                      key={label}
                      aria-current={isActive ? 'step' : undefined}
                      className={`min-h-[36px] rounded-md border px-1.5 flex items-center justify-center text-center text-[11px] font-semibold ${
                        isActive || isComplete
                          ? 'border-mikael-teal/25 bg-mikael-teal-soft text-mikael-teal'
                          : 'border-mikael-border bg-mikael-slate-soft text-mikael-slate'
                      }`}
                    >
                      <span className="hidden sm:inline">{currentStep}. </span>{label}
                    </li>
                  );
                })}
              </ol>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {formError && (
                  <p id="booking-form-error" role="alert" className="rounded-md border border-mikael-crimson/30 bg-mikael-crimson-soft px-3 py-2 text-sm text-mikael-crimson">
                    {formError}
                  </p>
                )}

                {step === 1 && (
                  <fieldset className="space-y-4">
                    <legend className="text-sm font-semibold text-mikael-slate-dark">Choose an appointment time</legend>
                    <div>
                      <label htmlFor="booking-treatment" className="block text-sm font-semibold text-mikael-slate mb-1.5">Procedure</label>
                      <select
                        id="booking-treatment"
                        value={formData.treatment}
                        onChange={(event) => setFormData({ ...formData, treatment: event.target.value })}
                        className="w-full min-h-[48px] text-base sm:text-sm px-3 rounded-lg border border-mikael-border focus:border-mikael-teal focus:ring-2 focus:ring-mikael-teal/20 outline-hidden bg-mikael-linen font-medium"
                      >
                        <option value="General Consultation & Digital X-Ray">General Consultation & Digital X-Ray (₹300)</option>
                        {STANDARD_TREATMENTS.slice(1).map((treatment) => <option key={treatment} value={treatment}>{treatment}</option>)}
                        {!STANDARD_TREATMENTS.includes(formData.treatment) && <option value={formData.treatment}>{formData.treatment}</option>}
                      </select>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="booking-date" className="block text-sm font-semibold text-mikael-slate mb-1.5">Date</label>
                        <input
                          id="booking-date"
                          type="date"
                          required
                          min={todayIST}
                          value={formData.preferredDate}
                          onChange={(event) => setFormData({ ...formData, preferredDate: event.target.value })}
                          aria-describedby={formError ? 'booking-form-error' : undefined}
                          aria-invalid={appointmentHasError && !formData.preferredDate ? true : undefined}
                          className="w-full min-h-[48px] text-base sm:text-sm px-3 rounded-lg border border-mikael-border focus:border-mikael-teal focus:ring-2 focus:ring-mikael-teal/20 outline-hidden bg-mikael-linen"
                        />
                      </div>
                      <div>
                        <label htmlFor="booking-time" className="block text-sm font-semibold text-mikael-slate mb-1.5">Preferred time</label>
                        <select
                          id="booking-time"
                          value={formData.preferredTimeWindow}
                          onChange={(event) => setFormData({ ...formData, preferredTimeWindow: event.target.value as AppointmentFormData['preferredTimeWindow'] })}
                          className="w-full min-h-[48px] text-base sm:text-sm px-3 rounded-lg border border-mikael-border focus:border-mikael-teal focus:ring-2 focus:ring-mikael-teal/20 outline-hidden bg-mikael-linen font-medium"
                        >
                          <option value="Morning (10 AM - 1 PM)">Morning (10 AM – 1 PM)</option>
                          <option value="Afternoon (2 PM - 5 PM)">Afternoon (2 PM – 5 PM)</option>
                          <option value="Evening (5 PM - 9 PM)">Evening (5 PM – 9 PM)</option>
                          <option value="Urgent / Emergency">Immediate / urgent</option>
                        </select>
                      </div>
                    </div>
                  </fieldset>
                )}

                {step === 2 && (
                  <fieldset className="space-y-4">
                    <legend className="text-sm font-semibold text-mikael-slate-dark">Your contact details</legend>
                    <div>
                      <label htmlFor="booking-name" className="block text-sm font-semibold text-mikael-slate mb-1.5">Patient full name</label>
                      <div className="relative">
                        <User className="w-4 h-4 text-mikael-slate absolute left-3.5 top-4" aria-hidden="true" />
                        <input
                          id="booking-name"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="e.g. Rahul Sharma"
                          value={formData.name}
                          onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                          aria-describedby={formError ? 'booking-form-error' : undefined}
                          aria-invalid={contactHasError && !formData.name.trim() ? true : undefined}
                          className="w-full min-h-[48px] text-base sm:text-sm pl-10 pr-4 py-3 rounded-lg border border-mikael-border focus:border-mikael-teal focus:ring-2 focus:ring-mikael-teal/20 outline-hidden bg-mikael-linen"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="booking-phone" className="block text-sm font-semibold text-mikael-slate mb-1.5">Mobile number (WhatsApp preferred)</label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-mikael-slate absolute left-3.5 top-4" aria-hidden="true" />
                        <input
                          id="booking-phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          inputMode="tel"
                          placeholder="e.g. +91 98765 43210"
                          value={formData.phone}
                          onChange={(event) => setFormData({ ...formData, phone: event.target.value })}
                          aria-describedby={formError ? 'booking-form-error' : undefined}
                          aria-invalid={contactHasError && phoneDigits.length < 10 ? true : undefined}
                          className="w-full min-h-[48px] text-base sm:text-sm pl-10 pr-4 py-3 rounded-lg border border-mikael-border focus:border-mikael-teal focus:ring-2 focus:ring-mikael-teal/20 outline-hidden bg-mikael-linen"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="booking-notes" className="block text-sm font-semibold text-mikael-slate mb-1.5">Symptoms or requests <span className="font-normal">(optional)</span></label>
                      <textarea
                        id="booking-notes"
                        rows={2}
                        placeholder="e.g. Sensitive to cold water. Avoid sharing highly sensitive medical details here."
                        value={formData.notes}
                        onChange={(event) => setFormData({ ...formData, notes: event.target.value })}
                        className="w-full text-base sm:text-sm p-3 rounded-lg border border-mikael-border focus:border-mikael-teal focus:ring-2 focus:ring-mikael-teal/20 outline-hidden bg-mikael-linen"
                      />
                    </div>
                    <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
                      <label htmlFor="booking-website">Website</label>
                      <input id="booking-website" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
                    </div>
                    <label className="flex items-start gap-2.5 rounded-lg border border-mikael-border bg-mikael-linen p-3 cursor-pointer">
                      <input
                        id="booking-consent"
                        type="checkbox"
                        checked={contactConsent}
                        onChange={(event) => setContactConsent(event.target.checked)}
                        aria-describedby="booking-consent-description"
                        aria-invalid={contactHasError && !contactConsent ? true : undefined}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-mikael-teal"
                      />
                      <span id="booking-consent-description" className="text-xs leading-relaxed text-mikael-slate">
                        I agree that Mikael Dental may use my contact and scheduling details to arrange this consultation. Optional notes are sent only in my WhatsApp message. See the{' '}
                        <a href="/privacy.html" target="_blank" rel="noopener noreferrer" className="font-semibold text-mikael-teal underline underline-offset-2">Privacy Policy</a>.
                      </span>
                    </label>
                  </fieldset>
                )}

                {step === 3 && (
                  <section aria-labelledby="booking-review-heading" className="space-y-4">
                    <div>
                      <h3 id="booking-review-heading" className="text-sm font-semibold text-mikael-slate-dark">Review your request</h3>
                      <p className="mt-1 text-sm text-mikael-slate">We will open a pre-filled WhatsApp message. Reception confirms the final slot.</p>
                    </div>
                    <dl className="divide-y divide-mikael-border rounded-lg border border-mikael-border bg-mikael-linen px-4">
                      <div className="flex justify-between gap-4 py-3 text-sm"><dt className="text-mikael-slate">Procedure</dt><dd className="font-semibold text-right text-mikael-slate-dark">{formData.treatment}</dd></div>
                      <div className="flex justify-between gap-4 py-3 text-sm"><dt className="text-mikael-slate">Preferred visit</dt><dd className="font-semibold text-right text-mikael-slate-dark">{formData.preferredDate}<br />{formData.preferredTimeWindow}</dd></div>
                      <div className="flex justify-between gap-4 py-3 text-sm"><dt className="text-mikael-slate">Contact</dt><dd className="font-semibold text-right text-mikael-slate-dark">{formData.name}<br />{formData.phone}</dd></div>
                    </dl>
                  </section>
                )}

                <div className="sticky bottom-0 -mx-5 sm:-mx-8 -mb-5 sm:-mb-8 border-t border-mikael-border bg-white/95 backdrop-blur-sm px-5 sm:px-8 py-3 sm:py-4 space-y-2.5">
                  {step < 3 ? (
                    <div className="flex gap-2">
                      {step > 1 && (
                        <button type="button" onClick={goBack} className="min-h-[48px] px-4 rounded-lg border border-mikael-border text-sm font-semibold text-mikael-slate-dark hover:bg-mikael-slate-soft transition-colors">
                          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                          <span className="sr-only">Back</span>
                        </button>
                      )}
                      <button type="submit" className="flex-1 min-h-[48px] px-4 bg-mikael-teal hover:bg-mikael-teal-hover text-white font-bold text-sm rounded-lg flex items-center justify-center gap-2 shadow-sm transition-colors">
                        Continue
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <button type="submit" className="w-full min-h-[48px] px-4 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-sm rounded-lg flex items-center justify-center gap-2 shadow-sm transition-colors">
                        <MessageCircle className="w-4 h-4 fill-white/20" />
                        Confirm via WhatsApp
                      </button>
                      <div className="flex gap-2">
                        <button type="button" onClick={goBack} className="flex-1 min-h-[44px] rounded-lg border border-mikael-border text-xs font-semibold text-mikael-slate-dark hover:bg-mikael-slate-soft transition-colors">Back</button>
                        <button type="button" onClick={handlePhoneCallback} className="flex-1 min-h-[44px] rounded-lg border border-mikael-border text-xs font-semibold text-mikael-slate-dark hover:bg-mikael-slate-soft transition-colors">Request a call</button>
                      </div>
                    </>
                  )}
                  <p className="text-xs text-mikael-slate text-center flex items-center justify-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-mikael-teal" />
                    No advance deposit · Pay after consultation
                  </p>
                </div>
              </form>
            </>
          ) : (
            <div className="py-6 sm:py-8 text-center space-y-4" aria-live="polite">
              <div className="w-16 h-16 rounded-full bg-mikael-teal-soft text-mikael-teal flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div className="space-y-1">
                <h2 id="booking-title" className="text-xl sm:text-2xl font-bold text-mikael-slate-dark">
                  {submissionMethod === 'whatsapp' ? 'Continue in WhatsApp' : leadCaptureState === 'saved' ? 'Callback request received' : 'Contact reception directly'}
                </h2>
                <p className="text-sm text-mikael-slate max-w-sm mx-auto">
                  {submissionMethod === 'whatsapp'
                    ? <>Your appointment request is ready in WhatsApp. Tap <strong className="text-mikael-slate-dark">Send</strong> so reception can confirm availability.</>
                    : leadCaptureState === 'saved'
                      ? <>Thank you, <strong className="text-mikael-slate-dark">{formData.name || 'Patient'}</strong>. Reception has your request and will call to confirm availability.</>
                      : <>We could not securely deliver this callback request. Please call reception so we can help with <strong className="text-mikael-slate-dark">{formData.treatment}</strong>.</>}
                </p>
              </div>
              <div className="bg-mikael-teal-soft p-4 rounded-lg border border-mikael-teal/20 text-left text-sm space-y-1.5 max-w-sm mx-auto">
                <div className="flex justify-between gap-3"><span className="text-mikael-slate">Date</span><span className="font-bold text-mikael-slate-dark text-right">{formData.preferredDate}</span></div>
                <div className="flex justify-between gap-3"><span className="text-mikael-slate">Window</span><span className="font-bold text-mikael-slate-dark text-right">{formData.preferredTimeWindow}</span></div>
              </div>
              {leadCaptureState === 'saving' && <p className="text-xs text-mikael-slate">Securely sharing scheduling details with reception…</p>}
              {leadCaptureState === 'saved' && submissionMethod === 'whatsapp' && <p className="text-xs text-mikael-teal">Reception also has your basic scheduling details.</p>}
              {leadCaptureState === 'unavailable' && submissionMethod === 'whatsapp' && <p className="text-xs text-mikael-slate">WhatsApp remains the fastest way to send this request.</p>}
              <div className="pt-2">
                {submissionMethod === 'callback' && leadCaptureState === 'unavailable' ? (
                  <a href={`tel:${CLINIC_INFO.phone}`} className="inline-flex min-h-[44px] items-center justify-center px-8 py-2.5 bg-mikael-slate-dark hover:bg-mikael-charcoal text-white font-bold text-xs rounded-lg">Call {CLINIC_INFO.phoneDisplay}</a>
                ) : (
                  <button type="button" onClick={onClose} className="min-h-[44px] px-8 py-2.5 bg-mikael-slate-dark hover:bg-mikael-charcoal text-white font-bold text-xs rounded-lg">Done</button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
};
