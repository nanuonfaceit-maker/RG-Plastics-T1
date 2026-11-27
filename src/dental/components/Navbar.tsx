import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Clock, MapPin, Calendar, Menu, X, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO } from '../dentalData';

interface NavbarProps {
  onOpenBooking: (treatment?: string) => void;
  onOpenEmergency: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking, onOpenEmergency }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Prevent background scrolling when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Treatments', href: '#treatments' },
    { label: 'Cost Estimator', href: '#pricing' },
    { label: 'Step Inside Clinic', href: '#clinic-tour' },
    { label: 'Emergency Care', href: '#emergency' },
    { label: 'Dr. Afreen', href: '#doctor' },
    { label: 'Patient Reviews', href: '#reviews' },
    { label: 'Find Us', href: '#location' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-mikael-border shadow-xs transition-all">
      {/* Top micro-announcement bar (desktop) */}
      <div className="bg-mikael-slate-dark text-slate-100 text-xs px-4 py-1.5 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              Open Today: 10:00 AM – 9:00 PM
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-mikael-teal" />
              Aram Nagar, Paharganj, New Delhi (Near Mezban Restaurant)
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <button
              onClick={onOpenEmergency}
              className="text-mikael-crimson hover:text-red-400 font-bold underline underline-offset-2 flex items-center gap-1 cursor-pointer"
            >
              24/7 Acute Toothache Support
            </button>
            <span className="text-slate-600">|</span>
            <span className="flex items-center gap-1 text-slate-300 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-mikael-teal" />
              Class B Sterilized Operatory
            </span>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo & Clinical Brand */}
          <a href="#" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-gradient-to-br from-mikael-teal to-mikael-slate-dark flex items-center justify-center text-white shadow-md shadow-mikael-slate/20 group-hover:scale-105 transition-transform">
              <span className="font-bold text-base sm:text-xl tracking-tighter">MD</span>
            </div>
            <div>
              <div className="font-extrabold text-base sm:text-xl tracking-tight text-mikael-slate-dark flex items-center gap-1.5 sm:gap-2">
                <span>Mikael Dental</span>
                <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider bg-mikael-teal-soft text-mikael-teal-800 px-1.5 sm:px-2 py-0.5 rounded-full border border-mikael-teal/20">
                  Paharganj
                </span>
              </div>
              <p className="text-[10px] sm:text-xs text-mikael-slate font-medium truncate max-w-[170px] xs:max-w-[220px] sm:max-w-none">
                Painless & Gentle Dental Care • Since 2018
              </p>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-mikael-slate">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-mikael-teal transition-colors py-2 relative hover:after:w-full after:w-0 after:h-0.5 after:bg-mikael-teal after:absolute after:bottom-0 after:left-0 after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className="flex items-center gap-2 px-3.5 py-2 text-sm font-semibold text-mikael-slate-dark hover:text-mikael-teal hover:bg-mikael-slate-soft rounded-xl transition-all border border-mikael-border"
              title="Direct Phone Call"
            >
              <Phone className="w-4 h-4 text-mikael-teal" />
              <span>{CLINIC_INFO.phoneDisplay}</span>
            </a>

            <a
              href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent('Hi Dr. Afreen, I would like to consult about dental treatment at Mikael Dental.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3.5 py-2 text-sm font-semibold text-mikael-teal-800 bg-mikael-teal-soft hover:bg-mikael-teal/15 rounded-xl transition-all border border-mikael-teal/30"
            >
              <MessageCircle className="w-4 h-4 text-mikael-teal" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={() => onOpenBooking()}
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-mikael-teal hover:bg-mikael-teal-hover active:scale-95 rounded-xl shadow-md shadow-mikael-teal/20 transition-all cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Visit</span>
            </button>
          </div>

          {/* Mobile hamburger & quick call triggers */}
          <div className="flex sm:hidden items-center gap-1.5">
            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-mikael-teal-soft text-mikael-teal border border-mikael-teal/20 active:scale-95 transition-transform"
              aria-label="Call clinic directly"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-mikael-slate-dark hover:bg-mikael-slate-soft active:scale-95 transition-all"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay Backdrop & Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 sm:top-20 bottom-0 z-50 bg-mikael-charcoal/60 backdrop-blur-xs flex flex-col justify-start">
          <div className="bg-white border-b border-mikael-border px-5 pt-4 pb-6 shadow-2xl max-h-[calc(100vh-4rem)] overflow-y-auto animate-in slide-in-from-top-2">
            
            {/* Quick Emergency banner in mobile menu */}
            <div className="mb-4 p-3 rounded-xl bg-mikael-crimson-soft border border-mikael-crimson/20 flex items-center justify-between">
              <span className="text-xs font-bold text-mikael-crimson">Acute Toothache?</span>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEmergency();
                }}
                className="text-xs font-bold text-mikael-crimson underline cursor-pointer"
              >
                Emergency Care →
              </button>
            </div>

            <nav className="flex flex-col mb-5">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[48px] flex items-center text-base font-semibold text-mikael-slate-dark border-b border-mikael-border/60 hover:text-mikael-teal active:bg-mikael-slate-soft px-1 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-col gap-3 pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full min-h-[48px] py-3.5 px-4 bg-mikael-teal hover:bg-mikael-teal-hover active:scale-98 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-md shadow-mikael-teal/20 transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                Book Consultation Now
              </button>

              <a
                href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent('Hi Dr. Afreen, I would like to consult about dental treatment at Mikael Dental.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] py-3 px-4 bg-mikael-teal-soft text-mikael-teal-800 font-bold text-sm rounded-xl flex items-center justify-center gap-2 border border-mikael-teal/30 active:scale-98 transition-all"
              >
                <MessageCircle className="w-4 h-4 text-mikael-teal" />
                Chat on WhatsApp Directly
              </a>
            </div>

            {/* Address micro-details in drawer */}
            <div className="mt-5 pt-4 border-t border-mikael-border text-center text-xs text-mikael-slate">
              <p className="font-semibold text-mikael-slate-dark">{CLINIC_INFO.address}</p>
              <p className="mt-0.5">Mon–Sat 10 AM – 9 PM • Sun 10 AM – 5 PM</p>
            </div>
          </div>

          {/* Clickable backdrop dismiss */}
          <div
            className="flex-1"
            onClick={() => setMobileMenuOpen(false)}
          />
        </div>
      )}
    </header>
  );
};

