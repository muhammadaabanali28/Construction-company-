'use client';

import { useEffect, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export function BeforeAfterSlider() {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-sweep once on load
  useEffect(() => {
    let frame: number;
    const start = performance.now();
    const duration = 1400;

    const animate = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      // Sweep 15 -> 85 -> 50
      if (t < 0.5) {
        setPos(15 + (t * 2) * 70);
      } else {
        setPos(85 - ((t - 0.5) * 2) * 35);
      }
      if (t < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    const timer = setTimeout(() => {
      frame = requestAnimationFrame(animate);
    }, 350);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, []);

  const updatePos = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPos((x / rect.width) * 100);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[360px] sm:h-[440px] lg:h-[500px] rounded-2xl overflow-hidden border border-white/15 shadow-2xl select-none cursor-ew-resize bg-navyLight"
      onPointerDown={(e) => {
        setDragging(true);
        updatePos(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging) updatePos(e.clientX);
      }}
      onPointerUp={() => setDragging(false)}
      onPointerLeave={() => setDragging(false)}
    >
      {/* After Image (Full) */}
      <img
        src="/hero/after.webp"
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).src = '/projects/previous-projects.webp';
        }}
        alt="Finished Home"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />
      <span className="absolute top-4 right-4 z-10 bg-navy/85 text-gold text-xs font-bold px-3 py-1.5 rounded-full border border-gold/30">
        After
      </span>

      {/* Before Image (Clipped) */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <img
          src="/hero/before.webp"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = '/projects/previous-2.webp';
          }}
          alt="Empty Plot"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <span className="absolute top-4 left-4 bg-navy/85 text-warmWhite text-xs font-bold px-3 py-1.5 rounded-full border border-white/20">
          Before
        </span>
      </div>

      {/* Divider Line & Handle */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-gold z-20 pointer-events-none"
        style={{ left: `${pos}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-gold text-navy flex items-center justify-center shadow-lg">
          <MoveHorizontal className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}
