import React from 'react';
import { Phone, MessageCircle, Calendar } from 'lucide-react';
import { CLINIC_INFO } from '../dentalData';

interface MobileStickyBarProps {
  onOpenBooking: () => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ onOpenBooking }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-mikael-border px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))] shadow-2xl sm:hidden animate-in slide-in-from-bottom-2">
      <div className="flex items-center gap-2 max-w-md mx-auto">
        
        {/* Direct Phone Call */}
        <a
          href={`tel:${CLINIC_INFO.phone}`}
          className="flex-1 min-h-[48px] py-2.5 px-2 bg-white hover:bg-mikael-slate-soft active:scale-95 text-mikael-slate-dark font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-xs border border-mikael-border transition-all"
          aria-label="Direct Call Doctor"
        >
          <Phone className="w-3.5 h-3.5 text-mikael-teal" />
          <span>Call Now</span>
        </a>

        {/* WhatsApp Chat */}
        <a
          href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent('Hi Dr. Afreen, I would like to book a dental consultation at Mikael Dental.')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-h-[48px] py-2.5 px-2 bg-mikael-teal active:scale-95 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-md shadow-mikael-teal/20 transition-all"
          aria-label="WhatsApp Doctor"
        >
          <MessageCircle className="w-3.5 h-3.5 fill-white/20" />
          <span>WhatsApp</span>
        </a>

        {/* Instant Booking Modal */}
        <button
          onClick={onOpenBooking}
          className="flex-1 min-h-[48px] py-2.5 px-2 bg-mikael-slate-dark active:scale-95 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-xs cursor-pointer border border-mikael-slate transition-all"
        >
          <Calendar className="w-3.5 h-3.5 text-mikael-amber" />
          <span>Book Slot</span>
        </button>

      </div>
    </div>
  );
};
