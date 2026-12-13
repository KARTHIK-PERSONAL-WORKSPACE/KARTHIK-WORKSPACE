import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../utils/scroll';

/**
 * Cinematic exit for the opening block: as it scrolls out of view it drifts
 * up a little slower than the page and softly fades. Written straight to the
 * element once per frame; skipped with reduced motion.
 */
export default function useScrollAway({ drift = 0.12, minOpacity = 0.35 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const element = ref.current;
      if (!element) return;
      const height = element.offsetHeight || 1;
      const progress = Math.min(1, Math.max(0, window.scrollY / height));
      element.style.transform = progress ? `translate3d(0, ${window.scrollY * drift}px, 0)` : '';
      element.style.opacity = progress ? String(1 - progress * (1 - minOpacity)) : '';
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
    };
  }, [drift, minOpacity]);

  return ref;
}
