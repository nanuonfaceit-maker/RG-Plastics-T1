import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const REPO_ROOT = path.resolve(__dirname, '..', '..', '..');

export const CLINIC_INFO = Object.freeze({
  name: 'Mikael Dental Clinic',
  shortBrand: 'Mikael Dental',
  doctorName: 'Dr. Afreen Fatima',
  doctorTitle: 'Lead Dental Surgeon | Founder, Mikael Dental Clinic',
  experience: '10+ Years Clinical Practice',
  foundedYear: '2018',
  tagline: 'Smile, made easy — Since 2018',
  patientsTreated: '5,000+ Happy Patients',
  phone: '+919910944124',
  phoneDisplay: '+91 99109 44124',
  secondaryPhone: '+917011883131',
  secondaryPhoneDisplay: '+91 70118 83131',
  whatsapp: '919910944124',
  address:
    '7317-7318, Babu Ram Solanki Marg, near Mezban Restaurant, Opposite Fauji Dhaba, Aram Nagar, Paharganj, New Delhi, Delhi 110055',
  shortAddress: 'Aram Nagar, Paharganj, Central Delhi',
  landmark: 'Near Mezban Restaurant & Fauji Dhaba | 5 mins from RK Ashram & New Delhi Metro',
  hours: Object.freeze({
    weekdays: 'Mon – Sat: 10:00 AM – 9:00 PM',
    sunday: 'Sunday: 10:00 AM – 5:00 PM',
    emergency: '24/7 On-Call for Acute Toothache & Emergencies',
  }),
  rating: 4.9,
  reviewsCount: 154,
});

export const DOCTOR_PROFILE = Object.freeze({
  name: 'Dr. Afreen Fatima',
  title: 'Lead Dental Surgeon | Founder, Mikael Dental Clinic',
  credential: 'BDS · Fellowship in Face PRP & Micro-Needling',
  portraitSrc: '/clinic/doctor_afreen.webp',
  quote: '"Dental care should relieve anxiety, not cause it."',
  pillars: Object.freeze([
    'Micro-Anesthesia Protocol',
    'Class-B Hospital Autoclave',
    'Conservative Preservation',
    'Zero-Wait Appointments',
  ]),
});

export const CLINIC_IMAGE_PATHS = Object.freeze([
  '/clinic/storefront.png',
  '/clinic/waiting_room.png',
  '/clinic/treatment_room.png',
  '/clinic/doctor_afreen.webp',
]);

export const TREATMENTS = Object.freeze([
  Object.freeze({ id: 'rct', title: 'Single-Sitting Root Canal (RCT)', startingPrice: '₹3,500', duration: '45 - 60 mins' }),
  Object.freeze({ id: 'implants', title: 'Permanent Dental Implants', startingPrice: '₹22,000', duration: '2 - 3 sittings' }),
  Object.freeze({ id: 'aligners', title: 'Invisible Clear Aligners', startingPrice: '₹38,000', duration: '6 - 14 months' }),
  Object.freeze({ id: 'extraction', title: 'Painless Wisdom Tooth Removal', startingPrice: '₹2,500', duration: '30 - 45 mins' }),
  Object.freeze({ id: 'whitening', title: 'Laser Teeth Whitening & Polishing', startingPrice: '₹3,000', duration: '45 mins' }),
  Object.freeze({ id: 'dentures', title: 'Custom Precision Dentures & Crowns', startingPrice: '₹12,000', duration: '3 - 5 days' }),
]);

export const COST_ITEMS = Object.freeze([
  Object.freeze({ id: 'c-consult', name: 'Comprehensive Consultation & Digital X-Ray (RVG)', category: 'General', startingPrice: 300, priceDisplay: '₹300 - ₹500' }),
  Object.freeze({ id: 'c-cleaning', name: 'Ultrasonic Scaling & Deep Teeth Polishing', category: 'General', startingPrice: 1200, priceDisplay: '₹1,200 - ₹2,000' }),
  Object.freeze({ id: 'c-rct', name: 'Single-Sitting Rotary Root Canal Therapy', category: 'Restorative', startingPrice: 3500, priceDisplay: '₹3,500 - ₹5,500' }),
  Object.freeze({ id: 'c-zirconia', name: 'Metal-Free High-Translucency Zirconia Crown', category: 'Restorative', startingPrice: 5000, priceDisplay: '₹5,000 - ₹9,000' }),
  Object.freeze({ id: 'c-implant', name: 'Titanium Dental Implant (Tooth + Abutment)', category: 'Surgical', startingPrice: 22000, priceDisplay: '₹22,000 - ₹35,000' }),
  Object.freeze({ id: 'c-aligners', name: 'Clear Invisible Aligners (Complete Package)', category: 'Cosmetic', startingPrice: 38000, priceDisplay: '₹38,000 - ₹75,000' }),
  Object.freeze({ id: 'c-whitening', name: 'In-Clinic Laser Smile Brightening', category: 'Cosmetic', startingPrice: 3000, priceDisplay: '₹3,000 - ₹5,500' }),
  Object.freeze({ id: 'c-extraction', name: 'Surgical / Impacted Wisdom Tooth Extraction', category: 'Surgical', startingPrice: 2500, priceDisplay: '₹2,500 - ₹4,500' }),
]);

export const TESTIMONIALS = Object.freeze([
  Object.freeze({ id: 't-1', patientName: 'Joe Payne', initials: 'JP', procedure: 'Molar Tooth Extraction' }),
  Object.freeze({ id: 't-2', patientName: 'Owais Ahmad', initials: 'OA', procedure: 'Root Canal & Zirconia Bridge' }),
  Object.freeze({ id: 't-3', patientName: 'Kanishka Bidlan', initials: 'KB', procedure: 'Aesthetic Front Tooth Buildup' }),
  Object.freeze({ id: 't-4', patientName: 'Shilpi Nagar', initials: 'SN', procedure: 'Child Gentle Dental Care' }),
  Object.freeze({ id: 't-5', patientName: 'Meraj Ahamad', initials: 'MA', procedure: 'Teeth Scaling & Cavity Fillings' }),
]);

export const R2_AESTHETICS = Object.freeze([
  'Swiss International / Swiss Grid',
  'Editorial Minimalism',
  'Modern Corporate',
  'Brutalist / Neo-Brutalist',
  'Scandinavian Minimalism',
  'Luxury / Premium',
  'Japanese Minimalism',
  'Modernist Typography',
  'Contemporary Agency',
  'Soft Minimalism',
  'Industrial / Architectural',
  'High-End SaaS',
]);

export const LEGACY_WRONG_AESTHETIC_NAMES = Object.freeze([
  'Scandinavian Care',
  'Japanese Quiet',
  'Private Practice Luxury',
]);

export const R1_PROBLEM_THEMES = Object.freeze([
  Object.freeze({
    number: 1,
    label: 'Excessive content and UI elements concentrated in small areas',
    keywords: [/excessive|crowded|dense|density|concentrated|clutter|packed/i, /navbar|hero|badge|strip|small area|header/i],
  }),
  Object.freeze({
    number: 2,
    label: 'Poor spacing and inconsistent visual hierarchy',
    keywords: [/spacing|hierarchy|rhythm|scale|padding|inconsistent/i],
  }),
  Object.freeze({
    number: 3,
    label: 'Generic AI-generated layouts and repetitive component patterns',
    keywords: [/generic|repetitive|pattern|template|ai-generated|cookie-cutter|uniform/i],
  }),
  Object.freeze({
    number: 4,
    label: 'Overuse of cards, borders, shadows, gradients, and decorative elements',
    keywords: [/card|border|shadow|gradient|decorative|overuse/i],
  }),
  Object.freeze({
    number: 5,
    label: 'Typography and colour combinations that lack a distinctive identity',
    keywords: [/typography|colour|color|palette|font|identity|distinctive/i],
  }),
  Object.freeze({
    number: 6,
    label: 'Sections that feel unnecessarily complicated or visually overwhelming',
    keywords: [/complicated|overwhelming|fatigue|14|section|cognitive|stack/i],
  }),
]);

export const DENTAL_COMPONENT_REFERENCES = Object.freeze([
  'MikaelDentalApp.tsx',
  'Navbar.tsx',
  'HeroSection.tsx',
  'ServicesGrid.tsx',
  'CostEstimator.tsx',
  'DoctorProfile.tsx',
  'TestimonialsSection.tsx',
  'ClinicTour.tsx',
  'LocationHours.tsx',
]);

export const IMMUTABLE_PRODUCTION_FILES = Object.freeze([
  'index.html',
  'src/App.tsx',
  'src/index.css',
  'src/dental/MikaelDentalApp.tsx',
  'src/dental/dentalData.ts',
  'src/dental/types.ts',
  'src/dental/components/AnimatedCounter.tsx',
  'src/dental/components/BeforeAfterGallery.tsx',
  'src/dental/components/BeforeAfterSlider.tsx',
  'src/dental/components/BookingModal.tsx',
  'src/dental/components/ClinicStatusBadge.tsx',
  'src/dental/components/ClinicTour.tsx',
  'src/dental/components/CostEstimator.tsx',
  'src/dental/components/DoctorProfile.tsx',
  'src/dental/components/EmergencyBanner.tsx',
  'src/dental/components/FAQSection.tsx',
  'src/dental/components/HeroSection.tsx',
  'src/dental/components/LocationHours.tsx',
  'src/dental/components/MobileStickyBar.tsx',
  'src/dental/components/Navbar.tsx',
  'src/dental/components/ScrollProgressBar.tsx',
  'src/dental/components/ScrollReveal.tsx',
  'src/dental/components/ServicesGrid.tsx',
  'src/dental/components/SmileQuiz.tsx',
  'src/dental/components/TestimonialsSection.tsx',
  'public/clinic/doctor_afreen.webp',
  'public/clinic/storefront.png',
  'public/clinic/treatment_room.png',
  'public/clinic/waiting_room.png',
]);

export const R3_SPEC_CATEGORIES = Object.freeze([
  { key: 'typography', pattern: /typography|font/i },
  { key: 'palette', pattern: /colou?r|palette|swatch/i },
  { key: 'layout', pattern: /layout|spacing/i },
  { key: 'navButtons', pattern: /navigation|nav.*button|button/i },
  { key: 'cardsComponents', pattern: /card|component/i },
  { key: 'personality', pattern: /personality|philosophy|character/i },
]);
