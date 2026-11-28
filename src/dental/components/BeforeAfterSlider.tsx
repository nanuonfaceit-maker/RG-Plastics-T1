import React, { useState, useRef, useCallback } from 'react';
import { ChevronsLeftRight, Sparkles } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  aspectRatio?: string;
  className?: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeImage,
  afterImage,
  beforeLabel = 'Before Treatment',
  afterLabel = 'Restored Smile',
  aspectRatio = 'aspect-[16/10]',
  className = '',
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative select-none overflow-hidden rounded-2xl border border-mikael-border shadow-md ${aspectRatio} ${className} cursor-ew-resize group`}
      onMouseDown={() => setIsDragging(true)}
      onMouseUp={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      role="region"
      aria-label="Interactive Before and After Smile Comparison"
    >
      {/* "After" Image (Underneath, Full Width) */}
      <img
        src={afterImage}
        alt={afterLabel}
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        loading="lazy"
        onError={(e) => {
          (e.target as HTMLImageElement).src = '/clinic/treatment_room.png';
        }}
      />
      <div className="absolute top-3 right-3 z-10 bg-mikael-teal/90 backdrop-blur-xs text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded shadow-xs flex items-center gap-1">
        <Sparkles className="w-3 h-3" />
        <span>{afterLabel}</span>
      </div>

      {/* "Before" Image (Clipped by slider position) */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ width: `${sliderPosition}%` }}
      >
        <img
          src={beforeImage}
          alt={beforeLabel}
          className="absolute inset-0 w-full h-full object-cover object-center max-w-none"
          style={{ width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%' }}
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/clinic/treatment_room.png';
          }}
        />
        <div className="absolute top-3 left-3 z-10 bg-stone-900/80 backdrop-blur-xs text-stone-200 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded shadow-xs">
          {beforeLabel}
        </div>
      </div>

      {/* Draggable Divider Line & Tactile Handle */}
      <div
        className="absolute top-0 bottom-0 z-20 w-0.5 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] pointer-events-none"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white text-mikael-slate-dark shadow-xl border-2 border-mikael-teal flex items-center justify-center pointer-events-auto cursor-ew-resize group-hover:scale-105 active:scale-95 transition-transform">
          <ChevronsLeftRight className="w-4 h-4 text-mikael-teal stroke-[2.5]" />
        </div>
      </div>

      {/* Accessible native input for keyboard/touch navigation */}
      <input
        type="range"
        min="0"
        max="100"
        value={sliderPosition}
        onChange={(e) => setSliderPosition(Number(e.target.value))}
        className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full z-30 pointer-events-auto"
        aria-label="Drag before and after smile slider"
      />

      {/* Hint prompt */}
      <div className="absolute bottom-3 inset-x-0 mx-auto text-center pointer-events-none z-10">
        <span className="bg-black/50 backdrop-blur-xs text-white/90 text-[10px] font-medium px-3 py-1 rounded-full uppercase tracking-wider">
          Drag slider or tap to compare
        </span>
      </div>
    </div>
  );
};
