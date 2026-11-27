import React from 'react';
import { MapPin, Clock, Phone, Navigation, Train, Car, Calendar, ExternalLink } from 'lucide-react';
import { CLINIC_INFO } from '../dentalData';

interface LocationHoursProps {
  onOpenBooking: () => void;
}

export const LocationHours: React.FC<LocationHoursProps> = ({ onOpenBooking }) => {
  return (
    <section id="location" className="scroll-mt-24 py-16 lg:py-24 bg-mikael-slate-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-mikael-teal-soft/20 text-mikael-teal text-xs font-bold uppercase tracking-wider border border-mikael-teal/30">
            <MapPin className="w-3.5 h-3.5" />
            Central Delhi Clinic Location
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Easy to find in Paharganj. 5 minutes from RK Ashram & New Delhi Metro.
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            Conveniently situated in Central Delhi with accessible transit links, dedicated late evening hours till 9:00 PM for working professionals, and same-day priority slots.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Address, Hours, Transit */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Address Card */}
            <div className="bg-white/5 p-6 rounded-3xl border border-white/10 space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-mikael-teal/20 text-mikael-teal flex items-center justify-center shrink-0 border border-mikael-teal/30">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <div className="text-xs uppercase tracking-wider font-bold text-mikael-amber">Clinic Address (Aram Nagar)</div>
                  <h3 className="text-lg font-bold text-white">Mikael Dental Clinic</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {CLINIC_INFO.address}
                  </p>
                  <p className="text-xs text-mikael-teal pt-1 font-medium">
                    Landmark: {CLINIC_INFO.landmark}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[48px] px-5 py-3 bg-mikael-teal hover:bg-mikael-teal-hover active:scale-98 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Driving Directions</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="w-full sm:w-auto min-h-[48px] px-5 py-3 bg-white/10 hover:bg-white/20 active:scale-98 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 border border-white/15 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-mikael-teal" />
                  <span>Call {CLINIC_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Operating Hours Card */}
            <div className="bg-white/5 p-5 sm:p-6 rounded-3xl border border-white/10 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-mikael-teal/20 text-mikael-teal flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider font-bold text-mikael-teal">Consultation Timings</div>
                  <div className="text-sm font-bold text-white">Open 7 Days a Week</div>
                </div>
              </div>

              <div className="space-y-2 pt-1 text-xs">
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-slate-300 font-medium">Monday – Saturday:</span>
                  <span className="font-bold text-white bg-white/10 px-2.5 py-1 rounded-md">10:00 AM – 9:00 PM</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-slate-300 font-medium">Sunday:</span>
                  <span className="font-bold text-mikael-amber bg-mikael-amber/10 px-2.5 py-1 rounded-md border border-mikael-amber/20">10:00 AM – 5:00 PM</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-slate-300 font-medium">Acute Emergencies:</span>
                  <span className="font-semibold text-emerald-300">24/7 On-Call Assistance</span>
                </div>
              </div>
            </div>

            {/* Metro & Transit Guide */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div className="bg-white/5 p-4 rounded-2xl border border-white/10 flex items-start gap-3">
                <Train className="w-5 h-5 text-mikael-teal shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-white">Nearby Metro Stations</div>
                  <p className="text-[11px] text-slate-300 mt-0.5">
                    RK Ashram Marg (Blue Line) - 5 mins<br />
                    New Delhi Railway Metro (Yellow Line) - 7 mins
                  </p>
                </div>
              </div>

              <div className="bg-white/5 p-4 rounded-2xl border border-white/10 flex items-start gap-3">
                <Car className="w-5 h-5 text-mikael-teal shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-white">Parking & Drop-Off</div>
                  <p className="text-[11px] text-slate-300 mt-0.5">
                    Quick patient drop-off right outside clinic entrance on Babu Ram Solanki Marg.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Google Maps Interactive Embed Card */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-white/5 p-3.5 sm:p-4 rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
              <div className="aspect-[4/3] sm:aspect-video lg:aspect-[4/3] rounded-2xl overflow-hidden bg-slate-800 relative">
                <iframe
                  title="Mikael Dental Clinic Google Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.782845607311!2d77.2085734!3d28.6362846!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd39578819ab%3A0xe5aa6333dd49b777!2sPaharganj%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1711000000000!5m2!1sen!2sin"
                  className="w-full h-full border-0 filter contrast-105"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-xs text-slate-300 text-center sm:text-left">
                  <span className="font-bold text-white">Visiting for the first time?</span> Call our front desk if you need landmark guidance.
                </div>
                <button
                  onClick={onOpenBooking}
                  className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 bg-mikael-teal hover:bg-mikael-teal-hover active:scale-98 text-white font-bold text-xs rounded-xl transition-all cursor-pointer shrink-0"
                >
                  Book In-Person Visit
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
