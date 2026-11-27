import React, { useEffect, useRef } from 'react';
import { useThreeScroll } from '../context/ScrollContext';

export const ScrollProgressIndicator: React.FC = () => {
  const thumbRef = useRef<HTMLDivElement>(null);
  const { scrollStateRef } = useThreeScroll();

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      if (thumbRef.current) {
        const p = scrollStateRef.current.progress;
        thumbRef.current.style.transform = `scaleY(${Math.max(0.03, p)})`;
      }
      rafId = window.requestAnimationFrame(update);
    };
    rafId = window.requestAnimationFrame(update);
    return () => window.cancelAnimationFrame(rafId);
  }, [scrollStateRef]);

  return (
    <div className="scroll-progress-track" aria-hidden="true">
      <div ref={thumbRef} className="scroll-progress-bar" />
    </div>
  );
};
