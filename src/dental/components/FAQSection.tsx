import React, { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { CLINIC_INFO } from '../dentalData';
import { ScrollReveal } from './ScrollReveal';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export const FAQSection: React.FC<{ onOpenBooking: (treatment?: string) => void }> = ({ onOpenBooking: _onOpenBooking }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      category: 'Comfort & Anesthesia',
      question: 'Is root canal treatment really painless at Mikael Dental?',
      answer: 'Yes. The fear of root canals comes from outdated techniques. Dr. Afreen uses high-precision topical numbing gels followed by micro-computerized rotary endodontics. This means the nerve is calmed instantly before treatment begins, ensuring you feel zero sharp pain throughout the single-sitting procedure.',
    },
    {
      category: 'Fee Transparency',
      question: 'Are there hidden clinic charges or extra sterilization fees?',
      answer: 'Never. We uphold full fee transparency. Routine consultation and digital examination is ₹300. Every treatment plan is itemized in writing with no surprise invoice additions. For higher-value treatments like dental implants and invisible aligners, we also offer 0% EMI financing plans.',
    },
    {
      category: 'Sterilization Protocols',
      question: 'How do you guarantee patient safety and sterilization?',
      answer: 'We utilize a hospital-grade Class-B vacuum medical autoclave, exceeding basic clinic standards. Every instrument pouch is vacuum-sealed, dated, and opened directly in front of you. All examination disposables (gloves, suction tips, bibs) are 100% single-use.',
    },
    {
      category: 'Emergency Relief',
      question: 'What if I wake up with severe toothache or swelling?',
      answer: 'We reserve emergency relief appointments every single day in our Paharganj clinic. You can call our direct emergency helpline (+91 99109 44124) or send an SOS message on WhatsApp for immediate triage guidance while you travel to the clinic.',
    },
    {
      category: 'Location & Transit',
      question: 'How easy is it to reach the clinic from Central and West Delhi?',
      answer: 'Centrally situated on Babu Ram Solanki Marg, Aram Nagar, Paharganj, we are just 5 minutes from RK Ashram Marg Metro Station (Blue Line) and 7 minutes from New Delhi Railway Station Metro (Yellow Line/Airport Express). Quick patient drop-off is available right at our entrance.',
    },
    {
      category: 'Aligners & Cosmetics',
      question: 'How do invisible aligners compare to conventional braces?',
      answer: 'Our clear aligners are custom 3D-scanned, virtually invisible, and completely removable for meals and brushing. Unlike traditional metal braces, there are no painful wire tightenings, mouth sores, or dietary restrictions, with treatment usually complete within 6 to 12 months.',
    },
    {
      category: 'Payments & International Patients',
      question: 'What payment modes do you accept, and do you welcome travelers?',
      answer: 'We accept all major payment modes: UPI (Google Pay, PhonePe, Paytm), Debit & Credit Cards (Visa, Mastercard, RuPay), Net Banking, 0% EMI financing on eligible treatments, and Cash. Dr. Afreen and our staff communicate fluently in English and Hindi, regularly treating international travelers and tourists staying near Central Delhi and New Delhi Railway Station.',
    },
  ];

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faqs" className="scroll-mt-24 py-12 sm:py-16 lg:py-28 bg-white border-b border-mikael-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <ScrollReveal direction="up" className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <p className="text-xs font-semibold tracking-wide uppercase text-mikael-teal">
            Patient questions
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-mikael-slate-dark tracking-tight">
            Everything you need to know before visiting.
          </h2>
          <p className="text-sm sm:text-base text-mikael-slate leading-relaxed">
            Have questions about comfort, fees, or recovery? Here are clear, truthful answers from Dr. Afreen Fatima.
          </p>
        </ScrollReveal>

        {/* FAQ Accordion List */}
        <div className="space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <ScrollReveal key={idx} direction="up" delay={idx * 60}>
                <div
                  className={`bg-white rounded-xl border transition-colors duration-200 overflow-hidden ${
                    isOpen ? 'border-mikael-teal/60 shadow-sm' : 'border-mikael-border hover:border-mikael-teal/30'
                  }`}
                >
                  <button
                    onClick={() => toggle(idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-mikael-teal"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                  >
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-mikael-teal">
                        {faq.category}
                      </span>
                      <h3 className="font-serif text-base sm:text-lg text-mikael-slate-dark font-normal">
                        {faq.question}
                      </h3>
                    </div>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-transform duration-300 ${
                        isOpen ? 'bg-mikael-teal text-white rotate-180' : 'bg-stone-100 text-stone-500'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div id={`faq-panel-${idx}`} className="overflow-hidden" role="region" aria-label={faq.question}>
                      <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-xs sm:text-sm text-mikael-slate leading-relaxed border-t border-stone-100 pt-4 space-y-3">
                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Bottom Help Strip */}
        <ScrollReveal direction="up" delay={200} className="mt-10 bg-white rounded-xl p-5 sm:p-8 border border-mikael-border shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-serif text-lg text-mikael-slate-dark font-normal">
              Have a specific clinical question not answered here?
            </h4>
            <p className="text-xs text-mikael-slate">
              Dr. Afreen Fatima personally answers queries on WhatsApp throughout the clinic day.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent('Hi Dr. Afreen, I have a specific question about dental treatment at Mikael Dental.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] px-5 py-2.5 bg-[#25D366] hover:bg-[#20BD5A] active:scale-98 text-white font-bold text-xs rounded-lg flex items-center gap-2 transition-all shadow-xs"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Ask Dr. Afreen on WhatsApp</span>
            </a>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};
