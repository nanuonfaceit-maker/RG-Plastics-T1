import { Treatment, CostItem, Testimonial, QuizQuestion, BeforeAfterCase } from './types';

export const CLINIC_INFO = {
  name: 'Mikael Dental Clinic',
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
  address: '7317-7318, Babu Ram Solanki Marg, near Mezban Restaurant, Opposite Fauji Dhaba, Aram Nagar, Paharganj, New Delhi, Delhi 110055',
  shortAddress: 'Aram Nagar, Paharganj, Central Delhi',
  landmark: 'Near Mezban Restaurant & Fauji Dhaba | 5 mins from RK Ashram & New Delhi Metro',
  googleMapsUrl: 'https://maps.google.com/?q=Mikael+Dental+Clinic+Paharganj+Delhi',
  hours: {
    weekdays: 'Mon – Sat: 10:00 AM – 9:00 PM',
    sunday: 'Sunday: 10:00 AM – 5:00 PM',
    emergency: '24/7 On-Call for Acute Toothache & Emergencies',
  },
  rating: 4.9,
  reviewsCount: 154,
};

export const CLINIC_PHOTOS = {
  storefront: {
    src: '/clinic/storefront.png',
    alt: 'Mikael Dental Clinic storefront in Aram Nagar, Paharganj, New Delhi',
    title: 'Storefront & Facade',
    description: 'Babu Ram Solanki Marg, Aram Nagar, Paharganj. Proudly serving Central Delhi patients since 2018.',
    details: 'Prominent glass facade with emergency helpline numbers (+91 99109 44124 & +91 70118 83131).'
  },
  waitingRoom: {
    src: '/clinic/waiting_room.png',
    alt: 'Mikael Dental Clinic low-anxiety patient lounge with slate-blue feature wall',
    title: 'Low-Anxiety Patient Lounge',
    description: 'Deep blue-gray feature wall, comfortable seating, air-conditioned hospitality, and framed clinical standards.',
    details: 'Travertine floors and calm lighting designed to lower cortisol and soothe anxious patients before treatment.'
  },
  treatmentRoom: {
    src: '/clinic/treatment_room.png',
    alt: 'Mikael Dental Clinic modern treatment operatory with fluted teakwood wall and advanced equipment',
    title: 'Modern Treatment Suite & Operatory',
    description: 'Equipped with computer-controlled rotary endodontics, Class-B autoclave sterilization, and warm teakwood interior.',
    details: 'Ergonomic treatment chairs and signature patina-mint mirror creating a welcoming, non-sterile atmosphere.'
  }
};

export const TREATMENTS: Treatment[] = [
  {
    id: 'rct',
    title: 'Single-Sitting Root Canal (RCT)',
    shortDesc: 'Relieve throbbing nerve pain and save your natural tooth in one comfortable appointment with advanced rotary technology.',
    fullDesc: 'Using computerized apex locators and painless motorized rotary instruments, our single-sitting RCT cleans infection deep within the tooth canal with zero discomfort.',
    iconName: 'ShieldAlert',
    duration: '45 - 60 mins',
    idealFor: 'Severe toothaches, sensitivity to hot/cold, deep cavities reaching the nerve',
    startingPrice: '₹3,500',
    painLevel: 'Local Anesthesia (No Pain)',
    benefits: ['Save your natural tooth', 'Immediate pain relief', 'Completed in 1 visit in most cases', 'Natural tooth restoration with zirconia crown'],
  },
  {
    id: 'implants',
    title: 'Permanent Dental Implants',
    shortDesc: 'Titanium root replacements that look, bite, and feel 100% like your original teeth with lifetime durability.',
    fullDesc: 'Replace single or multiple missing teeth without touching adjacent healthy teeth. High-grade biocompatible titanium fused to jawbone with custom ceramic crowns.',
    iconName: 'Sparkles',
    duration: '2 - 3 sittings',
    idealFor: 'Missing teeth, loose dentures, difficulty chewing food',
    startingPrice: '₹22,000',
    painLevel: 'Local Anesthesia (No Pain)',
    benefits: ['Permanent tooth replacement', 'Zero bone loss in jaw', 'Eat whatever you want with confidence', '0% interest EMI available'],
  },
  {
    id: 'aligners',
    title: 'Invisible Clear Aligners',
    shortDesc: 'Straighten crooked, crowded, or spaced teeth discreetly without bulky metal wires and painful brackets.',
    fullDesc: 'Custom 3D-scanned transparent medical polyurethane trays that gently guide your teeth into proper alignment. Removable for eating and brushing.',
    iconName: 'Smile',
    duration: '6 - 14 months',
    idealFor: 'Crooked teeth, gaps between teeth, overbite / underbite',
    startingPrice: '₹38,000',
    painLevel: 'Painless / Mild',
    benefits: ['Virtually 100% invisible', 'Remove while dining & brushing', 'Digital 3D simulation of your future smile', 'Monthly checkups or remote tracking'],
  },
  {
    id: 'extraction',
    title: 'Painless Wisdom Tooth Removal',
    shortDesc: 'Gentle, minimally-invasive extraction of impacted or painful wisdom teeth with rapid recovery protocols.',
    fullDesc: 'Our specialized atraumatic surgical protocol minimizes tissue pressure, preventing facial swelling and ensuring smooth same-day healing.',
    iconName: 'Activity',
    duration: '30 - 45 mins',
    idealFor: 'Jaw stiffness, recurrent gum swelling at the back, impacted teeth pressing nerves',
    startingPrice: '₹2,500',
    painLevel: 'Local Anesthesia (No Pain)',
    benefits: ['Relieves headache & jaw pressure', 'Prevents damage to adjacent molars', 'Same-day resumption of normal routine', 'Post-procedure cold pack & meds kit'],
  },
  {
    id: 'whitening',
    title: 'Laser Teeth Whitening & Polishing',
    shortDesc: 'Brighten your smile up to 5-8 shades in just 45 minutes using enamel-safe cold laser light technology.',
    fullDesc: 'Removes years of deep stains from tea, coffee, smoking, and aging safely without harming tooth enamel or causing post-treatment sensitivity.',
    iconName: 'Zap',
    duration: '45 mins',
    idealFor: 'Yellowed teeth, tea/coffee stains, weddings & special events',
    startingPrice: '₹3,000',
    painLevel: 'Painless / Mild',
    benefits: ['Immediate visible results in 1 sitting', 'Safe on dental enamel', 'Long-lasting natural shade', 'Includes ultrasonic stain scaling'],
  },
  {
    id: 'dentures',
    title: 'Custom Precision Dentures & Crowns',
    shortDesc: 'Precision-fitted complete or partial dentures designed for maximum suction grip, natural aesthetics, and chewing power.',
    fullDesc: 'Engineered with premium flexible or acrylic materials that hug your gum contours comfortably without slippage or painful friction points.',
    iconName: 'Layers',
    duration: '3 - 5 days',
    idealFor: 'Multiple missing teeth, senior patients, difficulty speaking or chewing',
    startingPrice: '₹12,000',
    painLevel: 'Painless / Mild',
    benefits: ['Custom contour for snug grip', 'Restores facial structure & youthful smile', 'Lightweight & unbreakable materials available', 'Easy maintenance'],
  },
];

export const COST_ITEMS: CostItem[] = [
  {
    id: 'c-consult',
    name: 'Comprehensive Consultation & Digital X-Ray (RVG)',
    category: 'General',
    startingPrice: 300,
    priceDisplay: '₹300 - ₹500',
    sessionTime: '20 mins',
    emiAvailable: false,
    description: 'Detailed oral camera exam, low-radiation digital X-ray, and transparent treatment plan with no hidden fees.',
  },
  {
    id: 'c-cleaning',
    name: 'Ultrasonic Scaling & Deep Teeth Polishing',
    category: 'General',
    startingPrice: 1200,
    priceDisplay: '₹1,200 - ₹2,000',
    sessionTime: '30 mins',
    emiAvailable: false,
    description: 'Painless tartar & plaque removal with ultrasonic water jet, followed by diamond paste polishing.',
  },
  {
    id: 'c-rct',
    name: 'Single-Sitting Rotary Root Canal Therapy',
    category: 'Restorative',
    startingPrice: 3500,
    priceDisplay: '₹3,500 - ₹5,500',
    sessionTime: '45-60 mins',
    emiAvailable: true,
    emiPerMonth: '₹1,200/mo (3 mos)',
    description: 'Complete pain relief, digital apex measurement, and canal bio-sealing under painless local numbing.',
  },
  {
    id: 'c-zirconia',
    name: 'Metal-Free High-Translucency Zirconia Crown',
    category: 'Restorative',
    startingPrice: 5000,
    priceDisplay: '₹5,000 - ₹9,000',
    sessionTime: '2 visits',
    emiAvailable: true,
    emiPerMonth: '₹1,700/mo (3 mos)',
    description: '10 to 15-year warranty CAD/CAM designed crown matching the exact shade and luster of your teeth.',
  },
  {
    id: 'c-implant',
    name: 'Titanium Dental Implant (Tooth + Abutment)',
    category: 'Surgical',
    startingPrice: 22000,
    priceDisplay: '₹22,000 - ₹35,000',
    sessionTime: '2 phases',
    emiAvailable: true,
    emiPerMonth: '₹2,500/mo (0% EMI)',
    description: 'Grade-5 medical titanium fixture with lifetime structural warranty. Restores 100% chewing force.',
  },
  {
    id: 'c-aligners',
    name: 'Clear Invisible Aligners (Complete Package)',
    category: 'Cosmetic',
    startingPrice: 38000,
    priceDisplay: '₹38,000 - ₹75,000',
    sessionTime: '6-12 mos',
    emiAvailable: true,
    emiPerMonth: '₹3,200/mo (0% EMI)',
    description: 'Full 3D scan, custom aligner series, and retention trays with periodic clinical checkups.',
  },
  {
    id: 'c-whitening',
    name: 'In-Clinic Laser Smile Brightening',
    category: 'Cosmetic',
    startingPrice: 3000,
    priceDisplay: '₹3,000 - ₹5,500',
    sessionTime: '45 mins',
    emiAvailable: false,
    description: 'Enamel-safe medical brightening gel activated by cold LED light. Up to 8 shades lighter.',
  },
  {
    id: 'c-extraction',
    name: 'Surgical / Impacted Wisdom Tooth Extraction',
    category: 'Surgical',
    startingPrice: 2500,
    priceDisplay: '₹2,500 - ₹4,500',
    sessionTime: '30-45 mins',
    emiAvailable: false,
    description: 'Painless atraumatic tooth removal with dissolvable sutures and post-procedure care kit.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    patientName: 'Joe Payne',
    procedure: 'Molar Tooth Extraction',
    rating: 5,
    reviewText: 'I was genuinely terrified of getting a molar extracted, but Dr. Afreen and the staff made it a completely painless and anxiety-free experience. I did not feel a thing during the entire procedure. Outstanding care in Central Delhi!',
    date: '3 weeks ago',
    source: 'Google Review',
    initials: 'JP',
  },
  {
    id: 't-2',
    patientName: 'Owais Ahmad',
    procedure: 'Root Canal & Zirconia Bridge',
    rating: 5,
    reviewText: 'I arrived at Mikael Dental in severe throbbing pain on a Saturday evening. Dr. Afreen handled the tooth with immense gentleness and explained each step. The single-sitting RCT was completed smoothly. Thanks to the whole team!',
    date: '1 month ago',
    source: 'Google Review',
    initials: 'OA',
  },
  {
    id: 't-3',
    patientName: 'Kanishka Bidlan',
    procedure: 'Aesthetic Front Tooth Buildup',
    rating: 5,
    reviewText: 'Got front tooth cosmetic restoration done here. The shade matching and finishing are so natural that my family could not even tell which tooth had the repair. Very reasonable charges and very clean clinic.',
    date: '2 months ago',
    source: 'Google Review',
    initials: 'KB',
  },
  {
    id: 't-4',
    patientName: 'Shilpi Nagar',
    procedure: 'Child Gentle Dental Care',
    rating: 5,
    reviewText: 'My child had a painful tooth issue and was crying continuously. Dr. Afreen has a magical way with kids—she calmed him down within 5 minutes and finished the treatment without a single tear. Truly grateful.',
    date: '2 months ago',
    source: 'Google Review',
    initials: 'SN',
  },
  {
    id: 't-5',
    patientName: 'Meraj Ahamad',
    procedure: 'Teeth Scaling & Cavity Fillings',
    rating: 5,
    reviewText: 'Super hygienic clinic right near Aram Nagar. The ultrasonic cleaning was completely painless, no bleeding, and the doctor gave practical advice instead of upselling unnecessary treatments. Highly recommended!',
    date: '4 months ago',
    source: 'Google Review',
    initials: 'MA',
  },
];

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'ba-1',
    title: 'Discreet Smile Alignment',
    treatment: 'Invisible Aligners (9 Months)',
    duration: '9 Months',
    description: 'Patient had severe upper crowding and overlapping incisors. Corrected with 18 sets of custom clear aligners with zero wire brackets.',
    beforeImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=600&q=80',
    afterImage: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=600&q=80',
    patientQuote: '"I can smile freely in photos now without feeling self-conscious about my crooked teeth."',
  },
  {
    id: 'ba-2',
    title: 'Single-Sitting Front Tooth Restoration',
    treatment: 'Composite Veneer Bonding',
    duration: '1 Visit (45 mins)',
    description: 'Chipped front incisor from a domestic fall restored seamlessly using multi-layered nano-hybrid composite resin.',
    beforeImage: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=600&q=80',
    afterImage: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80',
    patientQuote: '"Restored in under an hour right before my brother\'s wedding. Completely seamless match."',
  },
  {
    id: 'ba-3',
    title: 'Full Molar Bite Restoration',
    treatment: 'Titanium Dental Implant + Zirconia Crown',
    duration: '12 Weeks Total',
    description: 'Replaced a missing lower first molar that had been making chewing painful for over two years.',
    beforeImage: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=600&q=80',
    afterImage: 'https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=600&q=80',
    patientQuote: '"I can finally chew tough foods and nuts on both sides of my jaw without thinking twice."',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'What is your primary dental concern today?',
    subtitle: 'Select the option that best matches what you want solved.',
    options: [
      {
        label: 'Relieve Pain or Sensitivity',
        description: 'Throbbing ache, sensitive to hot/cold, or gum swelling',
        icon: 'Flame',
        recommendedTreatment: 'Emergency Dental Care / Single-Visit RCT',
      },
      {
        label: 'Straighten Crooked Teeth',
        description: 'Close gaps, align overlapping teeth without wires',
        icon: 'Smile',
        recommendedTreatment: 'Invisible Clear Aligners Assessment',
      },
      {
        label: 'Replace Missing Teeth',
        description: 'Fill empty spaces for permanent chewing comfort',
        icon: 'Sparkles',
        recommendedTreatment: 'Permanent Dental Implants Consultation',
      },
      {
        label: 'Whiten & Clean My Smile',
        description: 'Remove yellow stains, tartar, or freshen breath',
        icon: 'Zap',
        recommendedTreatment: 'Laser Teeth Whitening & Ultrasonic Scaling',
      },
    ],
  },
  {
    id: 2,
    question: 'How quickly do you need to be seen by the doctor?',
    subtitle: 'We offer same-day priority slots for acute discomfort.',
    options: [
      {
        label: 'Today / Immediate Urgent Need',
        description: 'I have persistent pain, swelling, or a broken tooth',
        icon: 'AlertCircle',
        recommendedTreatment: 'Priority Same-Day Doctor Slot',
      },
      {
        label: 'Within the next 2-3 Days',
        description: 'I want to schedule around my work or weekend hours',
        icon: 'Calendar',
        recommendedTreatment: 'Flexible Weekday / Weekend Appointment',
      },
      {
        label: 'Just researching & planning',
        description: 'I want transparent costs and expert guidance first',
        icon: 'HelpCircle',
        recommendedTreatment: 'Digital Consultation & WhatsApp Estimate',
      },
    ],
  },
  {
    id: 3,
    question: 'Do you experience dental anxiety or fear of dentists?',
    subtitle: 'Our clinic specializes in low-anxiety, pain-managed visits.',
    options: [
      {
        label: 'Yes, I am nervous about dental pain',
        description: 'Please explain every step and use gentle numbing',
        icon: 'HeartHandshake',
        recommendedTreatment: 'Gentle Low-Anxiety Protocol (Dr. Afreen)',
      },
      {
        label: 'A little, but I can manage',
        description: 'I prefer quick and efficient treatment with no waiting',
        icon: 'Clock',
        recommendedTreatment: 'Fast-Track Minimal Wait Slot',
      },
      {
        label: 'Not anxious at all',
        description: 'Just looking for the best technical outcome and honest doctor',
        icon: 'ThumbsUp',
        recommendedTreatment: 'Standard Clinical Appointment',
      },
    ],
  },
];

export const EMERGENCY_STEPS = [
  {
    step: '01',
    title: 'Severe Toothache or Throbbing Nerve',
    instruction: 'Rinse with warm salt water. Gently floss to dislodge food. Take paracetamol if needed (never place aspirin directly on the gums). Call our emergency line immediately.',
  },
  {
    step: '02',
    title: 'Knocked-Out or Dislodged Tooth',
    instruction: 'Hold the tooth by the white crown only (do NOT touch the root). Place in cold milk or saliva and reach our clinic within 60 minutes for potential re-implantation.',
  },
  {
    step: '03',
    title: 'Facial Swelling or Broken Crown',
    instruction: 'Apply an external ice pack wrapped in a clean towel for 15 minutes at a time. Do not apply heat. Contact our on-call dental surgeon immediately.',
  },
];

export const createWhatsAppBookingUrl = (data: {
  name?: string;
  treatment?: string;
  date?: string;
  timeSlot?: string;
  notes?: string;
}) => {
  let message = `*Mikael Dental Consultation Booking Request*\n`;
  message += `━━━━━━━━━━━━━━━━━━━━\n`;
  if (data.name) message += `👤 *Patient Name:* ${data.name}\n`;
  if (data.treatment) message += `🦷 *Treatment/Concern:* ${data.treatment}\n`;
  if (data.date) message += `📅 *Preferred Date:* ${data.date}\n`;
  if (data.timeSlot) message += `⏰ *Time Window:* ${data.timeSlot}\n`;
  if (data.notes) message += `📝 *Symptoms/Notes:* ${data.notes}\n`;
  message += `━━━━━━━━━━━━━━━━━━━━\n`;
  message += `_Sent via Mikael Dental Instant Booking_`;

  return `https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent(message)}`;
};

/**
 * Template 1: General Patient Enquiry
 */
export const getGeneralEnquiryWhatsAppUrl = (customNote?: string) => {
  const text = customNote || 'Hi Dr. Afreen, I have a general dental question and would like to know more about treatment options at Mikael Dental Clinic in Paharganj.';
  return `https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent(text)}`;
};

/**
 * Template 2: Treatment-Specific Inquiry
 */
export const getTreatmentWhatsAppUrl = (treatmentTitle: string, startingPrice?: string) => {
  let text = `Hi Dr. Afreen, I would like to consult with you regarding *${treatmentTitle}*`;
  if (startingPrice) {
    text += ` (indicative estimate ${startingPrice})`;
  }
  text += `. Could you please let me know when a consultation slot is available at your Paharganj clinic?`;
  return `https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent(text)}`;
};

/**
 * Template 3: Urgent / Emergency Toothache Triage
 */
export const getEmergencyWhatsAppUrl = (symptom?: string) => {
  let text = `🚨 *DENTAL EMERGENCY ALERT*\n`;
  text += `Hi Dr. Afreen, I am experiencing severe dental discomfort / emergency toothache in Paharganj.`;
  if (symptom) {
    text += `\n*Symptom:* ${symptom}`;
  }
  text += `\nPlease let me know if I can come in right away for emergency care.`;
  return `https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent(text)}`;
};

/**
 * Template 5: Transparent Cost Estimate Export
 */
export const getCostEstimateWhatsAppUrl = (
  items: { name: string; priceDisplay: string }[],
  totalStartingPrice: number
) => {
  const itemNames = items.map((i) => `• ${i.name} (from ${i.priceDisplay})`).join('\n');
  const msg = `*Estimated Cost Request for Mikael Dental*\n━━━━━━━━━━━━━━━━━━━━\nI am interested in:\n${itemNames}\n\n*Estimated Starting Total:* ₹${totalStartingPrice.toLocaleString('en-IN')}\n\nCould you please let me know when Dr. Afreen is available for a clinical exam?`;
  return `https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent(msg)}`;
};

/**
 * Template 6: 60-Second Smile Assessment Quiz Export
 */
export const getSmileQuizWhatsAppUrl = (answers: Record<number, string>) => {
  let msg = `*Mikael Dental Smile Assessment Results*\n━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `1️⃣ *Primary Concern:* ${answers[0] || 'N/A'}\n`;
  msg += `2️⃣ *Urgency:* ${answers[1] || 'N/A'}\n`;
  msg += `3️⃣ *Anxiety / Comfort Preference:* ${answers[2] || 'N/A'}\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `_Hi Dr. Afreen, based on these quiz results, I would like to know the best time to visit your Paharganj clinic._`;
  return `https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent(msg)}`;
};


