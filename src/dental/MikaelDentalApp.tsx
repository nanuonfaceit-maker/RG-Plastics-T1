import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EmergencyBanner } from './components/EmergencyBanner';
import { ClinicTour } from './components/ClinicTour';
import { ServicesGrid } from './components/ServicesGrid';
import { CostEstimator } from './components/CostEstimator';
import { SmileQuiz } from './components/SmileQuiz';
import { DoctorProfile } from './components/DoctorProfile';
import { BeforeAfterGallery } from './components/BeforeAfterGallery';
import { TestimonialsSection } from './components/TestimonialsSection';
import { LocationHours } from './components/LocationHours';
import { BookingModal } from './components/BookingModal';
import { MobileStickyBar } from './components/MobileStickyBar';
import { CLINIC_INFO } from './dentalData';
import { Phone, MessageCircle, MapPin, Heart, ShieldCheck, ArrowUp } from 'lucide-react';

interface MikaelDentalAppProps {
  onSwitchToTally?: () => void;
}

export const MikaelDentalApp: React.FC<MikaelDentalAppProps> = ({ onSwitchToTally }) => {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState<string>('');

  const handleOpenBooking = (treatment?: string) => {
    setSelectedTreatment(treatment || 'General Consultation & Digital X-Ray');
    setBookingModalOpen(true);
  };

  const handleOpenEmergency = () => {
    const el = document.getElementById('emergency');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenQuiz = () => {
    const el = document.getElementById('quiz');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-mikael-slate-dark font-sans antialiased selection:bg-mikael-teal selection:text-white pb-28 sm:pb-0">
      
      {/* Optional Top Developer Switcher Banner (allows toggling to Tally Prime) */}
      {onSwitchToTally && (
        <div className="bg-mikael-slate-dark text-slate-300 text-[11px] py-1.5 px-4 flex justify-between items-center border-b border-mikael-slate">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-mikael-teal"></span>
            <span>Mikael Dental Overhaul (Authentic Clinic Color Architecture)</span>
          </div>
          <button
            onClick={onSwitchToTally}
            className="text-mikael-teal hover:text-white underline cursor-pointer font-medium"
          >
            Switch to Tally Accounting Demo →
          </button>
        </div>
      )}

      {/* Main Header */}
      <Navbar
        onOpenBooking={handleOpenBooking}
        onOpenEmergency={handleOpenEmergency}
      />

      {/* Hero Section */}
      <HeroSection
        onOpenBooking={handleOpenBooking}
        onOpenQuiz={handleOpenQuiz}
        onOpenEmergency={handleOpenEmergency}
      />

      {/* 24/7 Emergency Triage Banner */}
      <EmergencyBanner
        onOpenBooking={handleOpenBooking}
      />

      {/* Step Inside Real Clinic Walkthrough */}
      <ClinicTour />

      {/* Core Services Grid */}
      <ServicesGrid
        onOpenBooking={handleOpenBooking}
      />

      {/* Aspen Dental Style Cost Calculator */}
      <CostEstimator
        onOpenBooking={handleOpenBooking}
      />

      {/* Interactive 60-Sec Smile Assessment Quiz */}
      <SmileQuiz
        onOpenBooking={handleOpenBooking}
      />

      {/* Doctor Authority Spotlight */}
      <DoctorProfile
        onOpenBooking={() => handleOpenBooking('Consultation with Dr. Afreen')}
      />

      {/* Real Before & After Smile Transformations */}
      <BeforeAfterGallery
        onOpenBooking={handleOpenBooking}
      />

      {/* Real Patient Google Testimonials */}
      <TestimonialsSection />

      {/* Paharganj Clinic Location, Transit & Timings */}
      <LocationHours
        onOpenBooking={() => handleOpenBooking('In-Person Clinic Visit')}
      />

      {/* Bottom Footer */}
      <footer className="bg-mikael-charcoal text-slate-400 text-xs py-14 border-t border-mikael-slate-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Brand column */}
            <div className="space-y-3 md:col-span-1">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-mikael-teal flex items-center justify-center text-white font-bold text-xs tracking-wider">
                  MD
                </div>
                <div className="text-lg font-serif tracking-tight text-white font-normal">Mikael Dental</div>
              </div>
              <p className="text-xs text-stone-400 leading-relaxed">
                Painless, anxiety-free dental care led by Dr. Afreen Fatima in Central Delhi. Certified Class-B autoclave sterilization and transparent pricing.
              </p>
              <div className="pt-1 flex items-center gap-2 text-mikael-teal font-semibold text-[11px]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Class-B Hospital Autoclave</span>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <div className="text-xs font-bold text-white uppercase tracking-wider mb-3">
                Key Treatments
              </div>
              <ul className="space-y-2">
                <li><a href="#treatments" className="hover:text-mikael-teal transition-colors">Single-Sitting Root Canal</a></li>
                <li><a href="#treatments" className="hover:text-mikael-teal transition-colors">Permanent Dental Implants</a></li>
                <li><a href="#treatments" className="hover:text-mikael-teal transition-colors">Invisible Clear Aligners</a></li>
                <li><a href="#treatments" className="hover:text-mikael-teal transition-colors">Wisdom Tooth Extraction</a></li>
                <li><a href="#treatments" className="hover:text-mikael-teal transition-colors">Laser Teeth Whitening</a></li>
              </ul>
            </div>

            {/* Patient Resources */}
            <div>
              <div className="text-xs font-bold text-white uppercase tracking-wider mb-3">
                Patient Resources
              </div>
              <ul className="space-y-2">
                <li><a href="#clinic-tour" className="hover:text-mikael-teal transition-colors">Step Inside Real Clinic</a></li>
                <li><a href="#pricing" className="hover:text-mikael-teal transition-colors">Treatment Cost Estimator</a></li>
                <li><a href="#emergency" className="text-mikael-crimson hover:underline font-semibold transition-colors">24/7 Emergency Care</a></li>
                <li><a href="#quiz" className="hover:text-mikael-teal transition-colors">60-Second Smile Quiz</a></li>
                <li><a href="#doctor" className="hover:text-mikael-teal transition-colors">Dr. Afreen Fatima Bio</a></li>
                <li><a href="#reviews" className="hover:text-mikael-teal transition-colors">Google Patient Reviews</a></li>
              </ul>
            </div>

            {/* Clinic Address & Hours */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-white uppercase tracking-wider mb-3">
                Paharganj Practice
              </div>
              <p className="text-xs leading-relaxed text-slate-300">
                {CLINIC_INFO.address}
              </p>
              <p className="text-mikael-amber font-semibold pt-1">
                Mon – Sat: 10:00 AM – 9:00 PM<br />
                Sunday: 10:00 AM – 5:00 PM
              </p>
              <div className="pt-2">
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="font-bold text-white hover:text-mikael-teal flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-mikael-teal" />
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
            </div>

          </div>

          {/* Copyright bar with fixed clean text */}
          <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
            <div>
              © 2026 Mikael Dental Clinic. All rights reserved. Paharganj, New Delhi.
            </div>
            <div className="flex items-center gap-4">
              <span>Privacy Policy</span>
              <span>•</span>
              <span>Patient Terms</span>
              <span>•</span>
              <button
                onClick={scrollToTop}
                className="text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
              >
                <span>Back to top</span>
                <ArrowUp className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Booking Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        initialTreatment={selectedTreatment}
        onClose={() => setBookingModalOpen(false)}
      />

      {/* Mobile Sticky Conversion Bar */}
      <MobileStickyBar
        onOpenBooking={() => handleOpenBooking()}
      />

    </div>
  );
};
