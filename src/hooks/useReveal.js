import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../utils/scroll';

/**
 * Reports once an element has scrolled into view. With reduced motion (or no
 * IntersectionObserver) content is visible immediately.
 */
export default function useReveal({ threshold = 0, rootMargin = '0px 0px -10% 0px' } = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(
    () => typeof window === 'undefined' || prefersReducedMotion() || !('IntersectionObserver' in window),
  );

  useEffect(() => {
    if (visible || !ref.current) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Also reveal anything already scrolled past, so returning up never shows blanks.
        if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [visible, threshold, rootMargin]);

  return [ref, visible];
}
