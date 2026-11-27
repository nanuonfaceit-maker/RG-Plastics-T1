import React, { useEffect, useState } from 'react';

export const ScrollProgressBar: React.FC = () => {
  const [scrollPercentage, setScrollPercentage] = useState(0);

  useEffect(() => {
    // If native animation-timeline is supported, CSS handles it directly
    if (CSS.supports && CSS.supports('animation-timeline', 'scroll()')) {
      return;
    }

    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (scrollHeight > 0) {
        setScrollPercentage(Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[2.5px] z-50 pointer-events-none bg-transparent"
      aria-hidden="true"
    >
      <div
        className="h-full bg-gradient-to-r from-mikael-teal via-mikael-teal-hover to-mikael-amber scroll-progress-bar scroll-progress-bar-native transition-all duration-75 ease-out shadow-xs"
        style={{
          width: CSS.supports && CSS.supports('animation-timeline', 'scroll()') ? '100%' : `${scrollPercentage}%`,
        }}
      />
    </div>
  );
};
