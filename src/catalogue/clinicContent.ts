export {
  CLINIC_INFO,
  CLINIC_PHOTOS,
  TREATMENTS,
  COST_ITEMS,
  TESTIMONIALS,
  EMERGENCY_STEPS,
  getGeneralEnquiryWhatsAppUrl,
  getTreatmentWhatsAppUrl,
} from '../dental/dentalData';

export interface DoctorProfileContent {
  name: string;
  title: string;
  credential: string;
  portraitSrc: string;
  portraitAlt: string;
  quote: string;
  bio: string;
  experience: string;
  patientsTreated: string;
  pillars: ReadonlyArray<{ title: string; detail: string }>;
}

export const DOCTOR_PROFILE: DoctorProfileContent = {
  name: 'Dr. Afreen Fatima',
  title: 'Lead Dental Surgeon | Founder, Mikael Dental Clinic',
  credential: 'BDS · Fellowship in Face PRP & Micro-Needling',
  portraitSrc: '/clinic/doctor_afreen.webp',
  portraitAlt: 'Dr. Afreen Fatima at Mikael Dental Clinic Paharganj',
  quote: 'Dental care should relieve anxiety, not cause it.',
  bio: 'With over a decade of clinical experience in Central Delhi, Dr. Afreen Fatima founded Mikael Dental with one core mission: to eliminate the fear associated with dental visits. Every treatment—from simple fillings to single-sitting microscopic root canals and implant restorations—is performed with patience, meticulous micro-anesthesia, and complete honesty.',
  experience: '10+ Years Clinical Practice',
  patientsTreated: '5,000+ Happy Patients',
  pillars: [
    {
      title: 'Micro-Anesthesia Protocol',
      detail: 'Ultra-fine computerized micro-needles and pre-numbing topical gels ensure you barely feel the anesthesia.',
    },
    {
      title: 'Class-B Hospital Autoclave',
      detail: 'Hospital-grade vacuum heat sterilization for every single instrument pouch, opened strictly in your presence.',
    },
    {
      title: 'Conservative Preservation',
      detail: 'We always prioritize saving and restoring your natural tooth enamel over unnecessary invasive drilling.',
    },
    {
      title: 'Zero-Wait Appointments',
      detail: 'We respect your schedule. Booked slots receive dedicated operatory preparation on time with minimal lounge wait.',
    },
  ],
};

export const TRANSIT_NOTES: ReadonlyArray<{ line: string; distance: string }> = [
  {
    line: 'RK Ashram Marg (Blue Line)',
    distance: '5 mins',
  },
  {
    line: 'New Delhi Railway Metro (Yellow Line)',
    distance: '7 mins',
  },
];

export const CLINIC_FAQS: ReadonlyArray<{ category: string; question: string; answer: string }> = [
  {
    category: 'Comfort & Anesthesia',
    question: 'Is root canal treatment really painless at Mikael Dental?',
    answer:
      'Yes. The fear of root canals comes from outdated techniques. Dr. Afreen uses high-precision topical numbing gels followed by micro-computerized rotary endodontics. This means the nerve is calmed instantly before treatment begins, ensuring you feel zero sharp pain throughout the single-sitting procedure.',
  },
  {
    category: 'Fee Transparency',
    question: 'Are there hidden clinic charges or extra sterilization fees?',
    answer:
      'Never. We uphold full fee transparency. Routine consultation and digital examination is ₹300. Every treatment plan is itemized in writing with no surprise invoice additions. For higher-value treatments like dental implants and invisible aligners, we also offer 0% EMI financing plans.',
  },
  {
    category: 'Sterilization Protocols',
    question: 'How do you guarantee patient safety and sterilization?',
    answer:
      'We utilize a hospital-grade Class-B vacuum medical autoclave, exceeding basic clinic standards. Every instrument pouch is vacuum-sealed, dated, and opened directly in front of you. All examination disposables (gloves, suction tips, bibs) are 100% single-use.',
  },
  {
    category: 'Emergency Relief',
    question: 'What if I wake up with severe toothache or swelling?',
    answer:
      'We reserve emergency relief appointments every single day in our Paharganj clinic. You can call our direct emergency helpline (+91 99109 44124) or send an SOS message on WhatsApp for immediate triage guidance while you travel to the clinic.',
  },
  {
    category: 'Location & Transit',
    question: 'How easy is it to reach the clinic from Central and West Delhi?',
    answer:
      'Centrally situated on Babu Ram Solanki Marg, Aram Nagar, Paharganj, we are just 5 minutes from RK Ashram Marg Metro Station (Blue Line) and 7 minutes from New Delhi Railway Station Metro (Yellow Line/Airport Express). Quick patient drop-off is available right at our entrance.',
  },
  {
    category: 'Aligners & Cosmetics',
    question: 'How do invisible aligners compare to conventional braces?',
    answer:
      'Our clear aligners are custom 3D-scanned, virtually invisible, and completely removable for meals and brushing. Unlike traditional metal braces, there are no painful wire tightenings, mouth sores, or dietary restrictions, with treatment usually complete within 6 to 12 months.',
  },
  {
    category: 'Payments & International Patients',
    question: 'What payment modes do you accept, and do you welcome travelers?',
    answer:
      'We accept all major payment modes: UPI (Google Pay, PhonePe, Paytm), Debit & Credit Cards (Visa, Mastercard, RuPay), Net Banking, 0% EMI financing on eligible treatments, and Cash. Dr. Afreen and our staff communicate fluently in English and Hindi, regularly treating international travelers and tourists staying near Central Delhi and New Delhi Railway Station.',
  },
];
