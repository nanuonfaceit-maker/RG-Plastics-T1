import React, { useState, useEffect, useCallback } from 'react';
import { Phone, MessageCircle, Clock, MapPin, Calendar, Menu, X, ShieldCheck, ArrowRight } from 'lucide-react';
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

  // Handle ESC key to dismiss drawer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Treatments', href: '#treatments' },
    { label: 'Cost Estimator', href: '#pricing' },
    { label: 'Clinic Walkthrough', href: '#clinic-tour' },
    { label: 'Emergency Care', href: '#emergency' },
    { label: 'Dr. Afreen', href: '#doctor' },
    { label: 'Patient Reviews', href: '#reviews' },
    { label: 'Location & Transit', href: '#location' },
  ];

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      setMobileMenuOpen(false);
      document.body.style.overflow = 'unset';

      if (href === '#' || href === '') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const targetId = href.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    },
    []
  );

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-mikael-border shadow-xs transition-all">
        {/* Top micro-announcement bar (tablet & desktop) */}
        <div className="bg-mikael-slate-dark text-slate-200 text-xs px-4 py-2 hidden md:block">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-2 font-medium text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                </span>
                Open Today: 10:00 AM – 9:00 PM
              </span>
              <span className="flex items-center gap-1.5 text-slate-300 text-[11px] lg:text-xs">
                <MapPin className="w-3.5 h-3.5 text-mikael-teal shrink-0" />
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
              <span className="flex items-center gap-1 text-slate-300 font-medium text-[11px] lg:text-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-mikael-teal shrink-0" />
                Class B Sterilized Operatory
              </span>
            </div>
          </div>
        </div>

        {/* Main navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            {/* Logo & Clinical Brand */}
            <a
              href="#"
              onClick={(e) => handleNavClick(e, '#')}
              className="flex items-center gap-2.5 sm:gap-3 group shrink-0"
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-mikael-slate-dark flex items-center justify-center text-white border border-mikael-slate group-hover:bg-mikael-teal transition-colors">
                <span className="font-extrabold text-base sm:text-lg tracking-tight font-mono">MD</span>
              </div>
              <div>
                <div className="font-extrabold text-base sm:text-xl tracking-tight text-mikael-slate-dark flex items-center gap-2">
                  <span>Mikael Dental</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-mikael-teal border-l border-slate-300 pl-2">
                    Paharganj
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-mikael-slate font-medium truncate max-w-[190px] xs:max-w-[240px] sm:max-w-none">
                  Painless & Gentle Dental Care • Since 2018
                </p>
              </div>
            </a>

            {/* Desktop Nav Links (Visible on lg: 1024px+) */}
            <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-mikael-slate">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="hover:text-mikael-teal transition-colors py-2 relative hover:after:w-full after:w-0 after:h-0.5 after:bg-mikael-teal after:absolute after:bottom-0 after:left-0 after:transition-all"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Action CTAs (Desktop lg: and Tablet md:) */}
            <div className="hidden sm:flex items-center gap-2.5">
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="flex items-center gap-2 px-3.5 py-2 text-xs lg:text-sm font-semibold text-mikael-slate-dark hover:text-mikael-teal hover:bg-mikael-slate-soft rounded-lg transition-all border border-mikael-border"
                title="Direct Phone Call"
              >
                <Phone className="w-3.5 h-3.5 text-mikael-teal" />
                <span className="hidden xl:inline">{CLINIC_INFO.phoneDisplay}</span>
                <span className="xl:hidden">Call Clinic</span>
              </a>

              <a
                href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent('Hi Dr. Afreen, I would like to consult about dental treatment at Mikael Dental.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3.5 py-2 text-xs lg:text-sm font-semibold text-mikael-teal-800 bg-mikael-teal-soft hover:bg-mikael-teal/15 rounded-lg transition-all border border-mikael-teal/30"
              >
                <MessageCircle className="w-3.5 h-3.5 text-mikael-teal" />
                <span>WhatsApp</span>
              </a>

              <button
                onClick={() => onOpenBooking()}
                className="hidden md:flex items-center gap-2 px-4 py-2.5 text-xs lg:text-sm font-bold text-white bg-mikael-teal hover:bg-mikael-teal-hover active:scale-95 rounded-lg shadow-sm transition-all cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Visit</span>
              </button>
            </div>

            {/* Mobile & Tablet Hamburger Button (Visible on screens < 1024px) */}
            <div className="flex lg:hidden items-center gap-1.5">
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="min-h-[44px] min-w-[44px] flex sm:hidden items-center justify-center rounded-lg bg-mikael-teal-soft text-mikael-teal border border-mikael-teal/20 active:scale-95 transition-transform"
                aria-label="Call clinic directly"
              >
                <Phone className="w-4 h-4" />
              </a>

              <button
                onClick={() => setMobileMenuOpen(true)}
                className="min-h-[44px] min-w-[44px] p-2 flex items-center justify-center rounded-lg text-mikael-slate-dark hover:bg-mikael-slate-soft active:scale-95 transition-all border border-transparent hover:border-mikael-border"
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Dedicated Full-Screen Mobile Drawer (Rendered outside header flow to avoid clipping/stacking issues) */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-white overflow-hidden animate-in fade-in-50 duration-200"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          {/* Drawer Top Header Bar */}
          <div className="flex items-center justify-between px-5 h-16 sm:h-20 border-b border-mikael-border bg-white shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-mikael-slate-dark flex items-center justify-center text-white font-mono font-bold text-sm">
                MD
              </div>
              <div>
                <span className="font-extrabold text-base text-mikael-slate-dark tracking-tight">Mikael Dental</span>
                <span className="block text-[10px] text-mikael-slate font-medium">Paharganj, Central Delhi</span>
              </div>
            </div>

            <button
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[48px] min-w-[48px] flex items-center justify-center rounded-lg text-mikael-slate-dark hover:bg-mikael-slate-soft active:scale-95 transition-all cursor-pointer"
              aria-label="Close navigation menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Drawer Scrollable Content */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
            {/* Quick Emergency banner in mobile menu */}
            <div className="p-3.5 rounded-xl bg-mikael-crimson-soft border border-mikael-crimson/20 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-mikael-crimson block">Severe Toothache / Swelling?</span>
                <span className="text-[11px] text-mikael-slate">Immediate pain relief slots available today</span>
              </div>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEmergency();
                }}
                className="min-h-[40px] px-3 py-1.5 text-xs font-bold text-white bg-mikael-crimson hover:bg-mikael-crimson-hover rounded-lg cursor-pointer shrink-0"
              >
                SOS Care
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="flex flex-col divide-y divide-mikael-border/50 border-y border-mikael-border/60">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="min-h-[52px] flex items-center justify-between text-base font-semibold text-mikael-slate-dark hover:text-mikael-teal active:bg-mikael-slate-soft px-1 transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </a>
              ))}
            </nav>

            {/* Action CTAs */}
            <div className="space-y-2.5 pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full min-h-[50px] py-3 px-4 bg-mikael-teal hover:bg-mikael-teal-hover active:scale-98 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Schedule Consultation</span>
              </button>

              <a
                href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent('Hi Dr. Afreen, I would like to consult about dental treatment at Mikael Dental.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[50px] py-3 px-4 bg-mikael-teal-soft text-mikael-teal-800 font-bold text-sm rounded-xl flex items-center justify-center gap-2 border border-mikael-teal/30 active:scale-98 transition-all"
              >
                <MessageCircle className="w-4 h-4 text-mikael-teal" />
                <span>Direct WhatsApp with Doctor</span>
              </a>

              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="w-full min-h-[48px] py-2.5 px-4 bg-white text-mikael-slate-dark font-semibold text-xs rounded-xl flex items-center justify-center gap-2 border border-mikael-border active:scale-98 transition-all"
              >
                <Phone className="w-3.5 h-3.5 text-mikael-teal" />
                <span>Call Front Desk: {CLINIC_INFO.phoneDisplay}</span>
              </a>
            </div>

            {/* Address micro-details in drawer */}
            <div className="pt-4 border-t border-mikael-border text-center text-xs text-mikael-slate space-y-1">
              <p className="font-semibold text-mikael-slate-dark">{CLINIC_INFO.address}</p>
              <p className="text-[11px] text-mikael-teal font-medium">5 mins from RK Ashram Marg Metro (Blue Line)</p>
              <p className="text-[11px] text-slate-500">Mon–Sat 10:00 AM – 9:00 PM • Sun 10:00 AM – 5:00 PM</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

