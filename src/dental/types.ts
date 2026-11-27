export interface Treatment {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  duration: string;
  idealFor: string;
  startingPrice: string;
  painLevel: 'Painless / Mild' | 'Local Anesthesia (No Pain)';
  benefits: string[];
}

export interface CostItem {
  id: string;
  name: string;
  category: 'General' | 'Restorative' | 'Cosmetic' | 'Surgical';
  startingPrice: number;
  priceDisplay: string;
  sessionTime: string;
  emiAvailable: boolean;
  emiPerMonth?: string;
  description: string;
}

export interface Testimonial {
  id: string;
  patientName: string;
  procedure: string;
  rating: number;
  reviewText: string;
  date: string;
  source: 'Google Review' | 'Verified Patient';
  initials: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  subtitle: string;
  options: {
    label: string;
    description: string;
    icon: string;
    recommendedTreatment: string;
  }[];
}

export interface AppointmentFormData {
  name: string;
  phone: string;
  treatment: string;
  preferredDate: string;
  preferredTimeWindow: 'Morning (10 AM - 1 PM)' | 'Afternoon (2 PM - 5 PM)' | 'Evening (5 PM - 9 PM)' | 'Urgent / Emergency';
  notes?: string;
}

export interface BeforeAfterCase {
  id: string;
  title: string;
  treatment: string;
  duration: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  patientQuote: string;
}
