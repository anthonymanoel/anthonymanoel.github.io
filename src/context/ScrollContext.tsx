import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from 'react';
import * as THREE from 'three';

export interface ScrollStateRef {
  currentY: number;
  targetY: number;
  maxScroll: number;
  velocity: number;
  progress: number;
  pointerX: number;
  pointerY: number;
}

interface ScrollContextValue {
  scrollStateRef: React.MutableRefObject<ScrollStateRef>;
  stageRef: React.RefObject<HTMLDivElement>;
  scrollTo: (y: number, immediate?: boolean) => void;
  scrollToElement: (elementId: string) => void;
  recalculateBounds: () => void;
}

const ScrollContext = createContext<ScrollContextValue | null>(null);

export const ThreeScrollProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const scrollStateRef = useRef<ScrollStateRef>({
    currentY: 0,
    targetY: 0,
    maxScroll: 0,
    velocity: 0,
    progress: 0,
    pointerX: 0,
    pointerY: 0,
  });

  const recalculateBounds = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const contentHeight = stage.scrollHeight;
    const viewportHeight = window.innerHeight;
    const maxScroll = Math.max(0, contentHeight - viewportHeight);
    scrollStateRef.current.maxScroll = maxScroll;
    scrollStateRef.current.targetY = THREE.MathUtils.clamp(
      scrollStateRef.current.targetY,
      0,
      maxScroll
    );
    scrollStateRef.current.currentY = THREE.MathUtils.clamp(
      scrollStateRef.current.currentY,
      0,
      maxScroll
    );
  }, []);

  const scrollTo = useCallback((y: number, immediate = false) => {
    const state = scrollStateRef.current;
    const clamped = THREE.MathUtils.clamp(y, 0, state.maxScroll);
    state.targetY = clamped;
    if (immediate) {
      state.currentY = clamped;
      state.velocity = 0;
      if (stageRef.current) {
        stageRef.current.style.transform = `translate3d(0, ${-clamped}px, 0)`;
      }
    }
  }, []);

  const scrollToElement = useCallback(
    (elementId: string) => {
      const targetEl = document.getElementById(elementId);
      const stage = stageRef.current;
      if (!targetEl || !stage) return;

      const stageRect = stage.getBoundingClientRect();
      const elRect = targetEl.getBoundingClientRect();
      // Compute offset relative to the un-scrolled stage top, leaving navbar clearance
      const offsetInStage = elRect.top - stageRect.top - 123;
      scrollTo(offsetInStage);
    },
    [scrollTo]
  );

  useEffect(() => {
    const state = scrollStateRef.current;
    let touchLastY = 0;
    let isTouching = false;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const deltaMultiplier = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerHeight : 1;
      const delta = e.deltaY * deltaMultiplier;
      state.targetY = THREE.MathUtils.clamp(state.targetY + delta, 0, state.maxScroll);
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isTouching = true;
        touchLastY = e.touches[0].clientY;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isTouching || e.touches.length !== 1) return;
      const currentTouchY = e.touches[0].clientY;
      const delta = (touchLastY - currentTouchY) * 1.45;
      touchLastY = currentTouchY;
      state.targetY = THREE.MathUtils.clamp(state.targetY + delta, 0, state.maxScroll);
    };

    const handleTouchEnd = () => {
      isTouching = false;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      const step = 120;
      const pageStep = window.innerHeight * 0.85;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          state.targetY = THREE.MathUtils.clamp(state.targetY + step, 0, state.maxScroll);
          break;
        case 'ArrowUp':
          e.preventDefault();
          state.targetY = THREE.MathUtils.clamp(state.targetY - step, 0, state.maxScroll);
          break;
        case 'PageDown':
        case ' ':
          e.preventDefault();
          state.targetY = THREE.MathUtils.clamp(
            state.targetY + (e.shiftKey ? -pageStep : pageStep),
            0,
            state.maxScroll
          );
          break;
        case 'PageUp':
          e.preventDefault();
          state.targetY = THREE.MathUtils.clamp(state.targetY - pageStep, 0, state.maxScroll);
          break;
        case 'Home':
          e.preventDefault();
          state.targetY = 0;
          break;
        case 'End':
          e.preventDefault();
          state.targetY = state.maxScroll;
          break;
        default:
          break;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      state.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      state.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', recalculateBounds);

    // Observe content stage height changes (images loading, route changes, font load)
    const stage = stageRef.current;
    let resizeObserver: ResizeObserver | null = null;
    if (stage && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        recalculateBounds();
      });
      resizeObserver.observe(stage);
    }

    recalculateBounds();

    // Three.js clock-driven damping loop powering the static page translation & section reveals
    const clock = new THREE.Clock();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const tick = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const lambda = prefersReducedMotion ? 40 : 7.2;

      const prevY = state.currentY;
      state.currentY = THREE.MathUtils.damp(state.currentY, state.targetY, lambda, dt);
      if (Math.abs(state.targetY - state.currentY) < 0.05) {
        state.currentY = state.targetY;
      }

      state.velocity = dt > 0 ? (state.currentY - prevY) / dt : 0;
      state.progress = state.maxScroll > 0 ? state.currentY / state.maxScroll : 0;

      const currentStage = stageRef.current;
      if (currentStage) {
        currentStage.style.transform = `translate3d(0, ${-state.currentY.toFixed(2)}px, 0)`;

        // Reveal elements smoothly as they enter the Three.js camera viewport
        const viewportH = window.innerHeight;
        const revealNodes = currentStage.querySelectorAll<HTMLElement>('[data-reveal]:not([data-revealed="true"])');
        revealNodes.forEach((node) => {
          const rect = node.getBoundingClientRect();
          if (rect.top < viewportH * 0.94) {
            node.setAttribute('data-revealed', 'true');
          }
        });

        // Subtle navbar elevation state
        document.documentElement.toggleAttribute('data-scrolled', state.currentY > 24);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', recalculateBounds);
      resizeObserver?.disconnect();
    };
  }, [recalculateBounds]);

  return (
    <ScrollContext.Provider
      value={{
        scrollStateRef,
        stageRef,
        scrollTo,
        scrollToElement,
        recalculateBounds,
      }}
    >
      {children}
    </ScrollContext.Provider>
  );
};

export function useThreeScroll(): ScrollContextValue {
  const ctx = useContext(ScrollContext);
  if (!ctx) {
    throw new Error('useThreeScroll must be used inside ThreeScrollProvider');
  }
  return ctx;
}
