import React, { useState, useEffect } from 'react';

export const ClinicStatusBadge: React.FC<{ variant?: 'nav' | 'hero' | 'footer' }> = ({ variant = 'nav' }) => {
  const [status, setStatus] = useState<{
    isOpen: boolean;
    isClosingSoon: boolean;
    text: string;
    subtext: string;
  }>({
    isOpen: true,
    isClosingSoon: false,
    text: 'Open Today',
    subtext: '10:00 AM – 9:00 PM',
  });

  useEffect(() => {
    const updateStatus = () => {
      // Get current date/time in IST (UTC + 5.5 hours)
      const now = new Date();
      const utcTime = now.getTime() + now.getTimezoneOffset() * 60000;
      const istDate = new Date(utcTime + 3600000 * 5.5);

      const day = istDate.getDay(); // 0 is Sunday, 1-6 is Mon-Sat
      const hours = istDate.getHours();
      const minutes = istDate.getMinutes();
      const totalMinutes = hours * 60 + minutes;

      const isSunday = day === 0;
      const openTime = 10 * 60; // 10:00 AM
      const closeTime = isSunday ? 17 * 60 : 21 * 60; // 5:00 PM or 9:00 PM

      if (totalMinutes >= openTime && totalMinutes < closeTime) {
        const isClosingSoon = closeTime - totalMinutes <= 45;
        setStatus({
          isOpen: true,
          isClosingSoon,
          text: isClosingSoon ? 'Closing Soon' : 'Open Now',
          subtext: isSunday ? 'Until 5:00 PM Today' : 'Until 9:00 PM Today',
        });
      } else {
        const opensTomorrow = isSunday ? 'Opens Tomorrow: 10:00 AM' : (day === 6 ? 'Opens Sun: 10:00 AM' : 'Opens Tomorrow: 10:00 AM');
        setStatus({
          isOpen: false,
          isClosingSoon: false,
          text: 'Closed Now',
          subtext: `${opensTomorrow} · 24/7 SOS Active`,
        });
      }
    };

    updateStatus();
    const interval = setInterval(updateStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  if (variant === 'nav') {
    return (
      <div className="inline-flex items-center gap-2 text-xs">
        <span className="relative flex h-2 w-2">
          {status.isOpen && (
            <span
              className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                status.isClosingSoon ? 'bg-amber-400' : 'bg-emerald-400'
              }`}
            />
          )}
          <span
            className={`relative inline-flex rounded-full h-2 w-2 ${
              status.isOpen
                ? status.isClosingSoon
                  ? 'bg-amber-500'
                  : 'bg-emerald-500'
                : 'bg-slate-400'
            }`}
          />
        </span>
        <span className="font-semibold text-slate-200 tracking-tight">
          {status.text}:
        </span>
        <span className="text-slate-400 font-mono">
          {status.subtext}
        </span>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-100 border border-stone-200 text-xs">
      <span
        className={`w-2 h-2 rounded-full ${
          status.isOpen
            ? status.isClosingSoon
              ? 'bg-amber-500'
              : 'bg-emerald-500 animate-pulse'
            : 'bg-slate-400'
        }`}
      />
      <span className="font-bold text-stone-800">{status.text}</span>
      <span className="text-stone-500 font-medium">({status.subtext})</span>
    </div>
  );
};
