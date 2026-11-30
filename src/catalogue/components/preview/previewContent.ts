import type { SyntheticEvent } from 'react';
import {
  CLINIC_INFO,
  CLINIC_PHOTOS,
  COST_ITEMS,
  DOCTOR_PROFILE,
  TESTIMONIALS,
  TRANSIT_NOTES,
  TREATMENTS,
} from '../../clinicContent';
import type { AestheticId } from '../../data/aesthetics';

export type PreviewMode = 'thumbnail' | 'full' | 'compare';

export interface PreviewPhotoSpec {
  src: string;
  alt: string;
  title: string;
  caption: string;
}

export interface PreviewTreatmentItem {
  id: string;
  code: string;
  numeral: string;
  title: string;
  shortDesc: string;
  duration: string;
  startingPrice: string;
  painLevel: string;
  emiNote: string | null;
}

export interface AestheticMediaProfile {
  heroPhoto: PreviewPhotoSpec;
  proofPhoto: PreviewPhotoSpec;
  eyebrow: string;
  heroHeadline: string;
  heroSubline: string;
  primaryCta: string;
  secondaryCta: string;
}

export const FALLBACK_CLINIC_IMAGE = '/clinic/treatment_room.png';

export function handlePreviewImageError(event: SyntheticEvent<HTMLImageElement>): void {
  const img = event.currentTarget;
  if (img.dataset.fallbackApplied === 'true') {
    return;
  }
  img.dataset.fallbackApplied = 'true';
  img.src = FALLBACK_CLINIC_IMAGE;
}

export const NAV_SECTION_LINKS: ReadonlyArray<string> = [
  'Treatments',
  'Fees',
  'Dr. Afreen',
  'Visit',
];

export const HERO_CLINICAL_FACTS: ReadonlyArray<string> = [
  'Single-Sitting Root Canal (₹3,500)',
  'Class-B Hospital Autoclave',
  'Zero Hidden Charges',
];

export const CONSULTATION_BENCHMARK = {
  label: COST_ITEMS[0].name,
  price: COST_ITEMS[0].priceDisplay,
  duration: COST_ITEMS[0].sessionTime,
  description: COST_ITEMS[0].description,
};

const EMI_NOTE_BY_TREATMENT_ID: Record<string, string | null> = {
  rct: COST_ITEMS.find((c) => c.id === 'c-rct')?.emiPerMonth ?? null,
  implants: COST_ITEMS.find((c) => c.id === 'c-implant')?.emiPerMonth ?? null,
  aligners: COST_ITEMS.find((c) => c.id === 'c-aligners')?.emiPerMonth ?? null,
  extraction: null,
  whitening: null,
  dentures: null,
};

export const PREVIEW_TREATMENTS: ReadonlyArray<PreviewTreatmentItem> = TREATMENTS.map(
  (treatment, index) => ({
    id: treatment.id,
    code: `MDC-0${index + 1}`,
    numeral: `0${index + 1}`,
    title: treatment.title,
    shortDesc: treatment.shortDesc,
    duration: treatment.duration,
    startingPrice: treatment.startingPrice,
    painLevel: treatment.painLevel,
    emiNote: EMI_NOTE_BY_TREATMENT_ID[treatment.id] ?? null,
  })
);

const PHOTOS = {
  treatmentRoom: {
    src: CLINIC_PHOTOS.treatmentRoom.src,
    alt: CLINIC_PHOTOS.treatmentRoom.alt,
    title: CLINIC_PHOTOS.treatmentRoom.title,
    caption: 'Fluted teakwood operatory · Rotary endodontics & Class-B autoclave',
  },
  waitingRoom: {
    src: CLINIC_PHOTOS.waitingRoom.src,
    alt: CLINIC_PHOTOS.waitingRoom.alt,
    title: CLINIC_PHOTOS.waitingRoom.title,
    caption: 'Low-anxiety travertine lounge · Aram Nagar, Paharganj',
  },
  storefront: {
    src: CLINIC_PHOTOS.storefront.src,
    alt: CLINIC_PHOTOS.storefront.alt,
    title: CLINIC_PHOTOS.storefront.title,
    caption: 'Babu Ram Solanki Marg facade · 5 mins from RK Ashram Metro',
  },
} as const;

export const AESTHETIC_MEDIA_PROFILES: Record<AestheticId, AestheticMediaProfile> = {
  'swiss-grid': {
    heroPhoto: PHOTOS.treatmentRoom,
    proofPhoto: PHOTOS.storefront,
    eyebrow: 'PAHARGANJ · EST. 2018 · 28.6363° N',
    heroHeadline: 'Anxiety-free dentistry, practiced with gentle precision.',
    heroSubline:
      'Transparent INR treatment tariffs, rotary single-sitting root canals, and hospital-grade sterilization in Central Delhi.',
    primaryCta: 'Book Consultation',
    secondaryCta: 'Explore Fees',
  },
  'editorial-minimalism': {
    heroPhoto: PHOTOS.waitingRoom,
    proofPhoto: PHOTOS.storefront,
    eyebrow: 'Aram Nagar · Paharganj, Central Delhi',
    heroHeadline: 'Unhurried dental care designed around calm precision.',
    heroSubline:
      'Founded in 2018 by Dr. Afreen Fatima to replace clinical rush with gentle micro-anesthesia and honest guidance.',
    primaryCta: 'Book Consultation',
    secondaryCta: 'Read Fee Index',
  },
  'modern-corporate': {
    heroPhoto: PHOTOS.treatmentRoom,
    proofPhoto: PHOTOS.waitingRoom,
    eyebrow: 'ISO-Grade Sterilization · Central Delhi',
    heroHeadline: 'Dependable, pain-managed dental care with upfront pricing.',
    heroSubline:
      'Same-day slots, Class-B vacuum sterilization, and clear itemized estimates for families and professionals.',
    primaryCta: 'Book Consultation',
    secondaryCta: 'WhatsApp Clinic',
  },
  brutalist: {
    heroPhoto: PHOTOS.treatmentRoom,
    proofPhoto: PHOTOS.storefront,
    eyebrow: 'NO HIDDEN FEES · PAHARGANJ 110055',
    heroHeadline: 'PAINLESS DENTAL CARE. ZERO HIDDEN FEES.',
    heroSubline:
      'Consultation ₹300–₹500. Single-sitting RCT ₹3,500. Direct WhatsApp booking with Dr. Afreen Fatima.',
    primaryCta: 'Book Visit',
    secondaryCta: 'View Tariffs',
  },
  'scandinavian-minimalism': {
    heroPhoto: PHOTOS.waitingRoom,
    proofPhoto: PHOTOS.treatmentRoom,
    eyebrow: 'Aram Nagar, Paharganj · Since 2018',
    heroHeadline: 'Calm, daylight-clear dentistry without the anxiety.',
    heroSubline:
      'Gentle micro-anesthesia, quiet travertine waiting space, and unhurried appointments with Dr. Afreen Fatima.',
    primaryCta: 'Book Consultation',
    secondaryCta: 'Explore Fees',
  },
  'luxury-premium': {
    heroPhoto: PHOTOS.treatmentRoom,
    proofPhoto: PHOTOS.waitingRoom,
    eyebrow: 'PRIVATE CLINICAL ATELIER · PAHARGANJ',
    heroHeadline: 'Restorative dentistry in composed, painless stillness.',
    heroSubline:
      'Crafted inside a fluted teakwood operatory with microscopic endodontics, zirconia prosthetics, and unhurried one-on-one care.',
    primaryCta: 'Book Consultation',
    secondaryCta: 'Concierge Fees',
  },
  'japanese-minimalism': {
    heroPhoto: PHOTOS.waitingRoom,
    proofPhoto: PHOTOS.storefront,
    eyebrow: 'Aram Nagar · Central Delhi · Est. 2018',
    heroHeadline: 'Quiet precision that calms every visit.',
    heroSubline:
      'Conservative enamel preservation, attentive listening, and gentle pain-free procedures.',
    primaryCta: 'Book Visit',
    secondaryCta: 'Treatment List',
  },
  'modernist-typography': {
    heroPhoto: PHOTOS.treatmentRoom,
    proofPhoto: PHOTOS.storefront,
    eyebrow: 'MIKAEL DENTAL / CENTRAL DELHI',
    heroHeadline: 'GENTLE PRECISION. CLEAR FEES.',
    heroSubline:
      '10+ years of calm, transparent clinical dentistry by Dr. Afreen Fatima in Aram Nagar, Paharganj.',
    primaryCta: 'Book Consultation',
    secondaryCta: '02 Fees',
  },
  'contemporary-agency': {
    heroPhoto: PHOTOS.treatmentRoom,
    proofPhoto: PHOTOS.waitingRoom,
    eyebrow: 'CENTRAL DELHI DENTAL STUDIO',
    heroHeadline: 'Modern dentistry built for zero fear and total clarity.',
    heroSubline:
      '3D-scanned clear aligners, single-sitting RCTs, and 0% EMI implants in Paharganj.',
    primaryCta: 'Book Consultation',
    secondaryCta: 'WhatsApp Clinic',
  },
  'soft-minimalism': {
    heroPhoto: PHOTOS.waitingRoom,
    proofPhoto: PHOTOS.treatmentRoom,
    eyebrow: 'Gentle Care Sanctuary · Paharganj',
    heroHeadline: 'Dental care designed to feel unhurried and reassuring.',
    heroSubline:
      'Pre-numbing topical gels, warm hospitality, and transparent guidance for anxious and first-time patients.',
    primaryCta: 'Book Visit',
    secondaryCta: 'See Treatments',
  },
  'industrial-architectural': {
    heroPhoto: PHOTOS.treatmentRoom,
    proofPhoto: PHOTOS.storefront,
    eyebrow: 'DOC-MDC-2018 // SECTOR PAHARGANJ',
    heroHeadline: 'ENGINEERED RESTORATIVE & ENDODONTIC CARE.',
    heroSubline:
      'Class-B vacuum autoclave protocol, CAD/CAM zirconia crowns, and documented clinical fee schedules.',
    primaryCta: 'Book Consultation',
    secondaryCta: 'Fee Schedule',
  },
  'high-end-saas': {
    heroPhoto: PHOTOS.treatmentRoom,
    proofPhoto: PHOTOS.waitingRoom,
    eyebrow: '4.9 ★ · 154 Google Reviews · Paharganj',
    heroHeadline: 'Precision clinical dentistry, transparently priced.',
    heroSubline:
      'Single-sitting rotary RCT (₹3,500), 3D clear aligners, and same-day WhatsApp scheduling.',
    primaryCta: 'Book Consultation',
    secondaryCta: 'Explore Fees',
  },
};

export const CLINIC_SNAPSHOT = {
  brandShort: 'Mikael Dental',
  brandFull: CLINIC_INFO.name,
  founded: CLINIC_INFO.foundedYear,
  tagline: CLINIC_INFO.tagline,
  shortAddress: CLINIC_INFO.shortAddress,
  fullAddress: CLINIC_INFO.address,
  landmark: CLINIC_INFO.landmark,
  phoneDisplay: CLINIC_INFO.phoneDisplay,
  secondaryPhoneDisplay: CLINIC_INFO.secondaryPhoneDisplay,
  hoursWeekdays: CLINIC_INFO.hours.weekdays,
  hoursSunday: CLINIC_INFO.hours.sunday,
  hoursEmergency: CLINIC_INFO.hours.emergency,
  rating: CLINIC_INFO.rating,
  reviewsCount: CLINIC_INFO.reviewsCount,
  ratingLabel: `${CLINIC_INFO.rating} ★ · ${CLINIC_INFO.reviewsCount} Google Reviews`,
  doctor: DOCTOR_PROFILE,
  primaryReview: TESTIMONIALS[0],
  secondaryReview: TESTIMONIALS[1],
  transit: TRANSIT_NOTES,
  copyright: '© 2026 Mikael Dental Clinic. All rights reserved.',
} as const;
