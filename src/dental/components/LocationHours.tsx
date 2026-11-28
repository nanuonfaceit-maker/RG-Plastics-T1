import React from 'react';
import { MapPin, Clock, Phone, Navigation, Train, Car, ExternalLink, MessageCircle } from 'lucide-react';
import { CLINIC_INFO } from '../dentalData';
import { ScrollReveal } from './ScrollReveal';

interface LocationHoursProps {
  onOpenBooking: () => void;
}

export const LocationHours: React.FC<LocationHoursProps> = ({ onOpenBooking }) => {
  return (
    <section id="location" className="scroll-mt-24 py-20 lg:py-28 bg-mikael-charcoal text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <ScrollReveal direction="up" className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <p className="text-[11px] font-bold tracking-widest uppercase text-mikael-teal">
            PATIENT ARRIVAL & CLINIC LOCATION
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white tracking-tight">
            Centrally located in Paharganj. 5 minutes from Metro.
          </h2>
          <p className="text-sm sm:text-base text-stone-300 leading-relaxed max-w-2xl mx-auto">
            Conveniently accessible across Central Delhi with evening hours until 9:00 PM for working professionals, and same-day emergency relief.
          </p>
        </ScrollReveal>

        {/* 2-Column Grid */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Address, Hours, Transit */}
          <ScrollReveal direction="right" className="lg:col-span-6 space-y-6">
            
            {/* Address Card */}
            <div className="bg-mikael-slate-dark p-6 rounded-2xl border border-slate-700/80 space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-mikael-teal/15 text-mikael-teal flex items-center justify-center shrink-0 border border-mikael-teal/30">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] uppercase tracking-wider font-bold text-amber-400">Clinic Address</div>
                  <h3 className="text-lg font-serif font-normal text-white">Mikael Dental Clinic</h3>
                  <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                    {CLINIC_INFO.address}
                  </p>
                  <p className="text-xs text-mikael-teal pt-0.5">
                    Landmark: {CLINIC_INFO.landmark}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] px-4 py-2.5 bg-mikael-teal hover:bg-mikael-teal-hover text-white font-bold text-xs rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Driving Directions</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <a
                  href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent('Hi Dr. Afreen, I need assistance finding your clinic on Babu Ram Solanki Marg, Paharganj.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] px-4 py-2.5 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-xs rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Location</span>
                </a>

                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="min-h-[46px] px-4 py-2.5 bg-white/10 hover:bg-white/15 text-white font-semibold text-xs rounded-lg flex items-center justify-center gap-2 border border-white/15 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-mikael-teal" />
                  <span>Call {CLINIC_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Operating Hours Card */}
            <div className="bg-mikael-slate-dark p-6 rounded-2xl border border-slate-700/80 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-mikael-teal/15 text-mikael-teal flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider font-bold text-mikael-teal">Consultation Timings</div>
                  <div className="text-sm font-semibold text-white">Open 7 Days a Week</div>
                </div>
              </div>

              <div className="space-y-2 pt-1 text-xs">
                <div className="flex justify-between items-center py-2 border-b border-slate-700">
                  <span className="text-stone-300">Monday – Saturday:</span>
                  <span className="font-bold text-white bg-white/10 px-2.5 py-1 rounded font-mono">10:00 AM – 9:00 PM</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-700">
                  <span className="text-stone-300">Sunday:</span>
                  <span className="font-bold text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded border border-amber-400/20 font-mono">10:00 AM – 5:00 PM</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-stone-300">Acute Toothache Care:</span>
                  <span className="font-semibold text-emerald-400">Same-Day Priority Slots</span>
                </div>
              </div>
            </div>

            {/* Metro & Transit Guide */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-mikael-slate-dark p-4 rounded-xl border border-slate-700/80 flex items-start gap-3">
                <Train className="w-5 h-5 text-mikael-teal shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-white">Nearby Metro Stations</div>
                  <p className="text-[11px] text-stone-300 mt-0.5">
                    RK Ashram Marg (Blue Line) - 5 mins<br />
                    New Delhi Railway Metro (Yellow Line) - 7 mins
                  </p>
                </div>
              </div>

              <div className="bg-mikael-slate-dark p-4 rounded-xl border border-slate-700/80 flex items-start gap-3">
                <Car className="w-5 h-5 text-mikael-teal shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-white">Parking & Drop-Off</div>
                  <p className="text-[11px] text-stone-300 mt-0.5">
                    Quick patient drop-off directly outside clinic entrance on Babu Ram Solanki Marg.
                  </p>
                </div>
              </div>
            </div>

          </ScrollReveal>

          {/* Right Column: Google Maps Interactive Embed Card */}
          <ScrollReveal direction="left" delay={150} className="lg:col-span-6 space-y-4">
            <div className="bg-mikael-slate-dark p-4 rounded-2xl border border-slate-700/80 overflow-hidden shadow-xl">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-800 relative">
                <iframe
                  title="Mikael Dental Clinic Google Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.782845607311!2d77.2085734!3d28.6362846!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd39578819ab%3A0xe5aa6333dd49b777!2sPaharganj%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1711000000000!5m2!1sen!2sin"
                  className="w-full h-full border-0 filter contrast-105"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-xs text-stone-300 text-center sm:text-left">
                  <span className="font-semibold text-white">Visiting for the first time?</span> Call our desk if you need immediate landmark directions.
                </div>
                <button
                  onClick={onOpenBooking}
                  className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 bg-mikael-teal hover:bg-mikael-teal-hover active:scale-98 text-white font-bold text-xs rounded-lg transition-all cursor-pointer shrink-0"
                >
                  Book In-Person Visit
                </button>
              </div>
            </div>
          </ScrollReveal>

        </div>

      </div>
    </section>
  );
};

