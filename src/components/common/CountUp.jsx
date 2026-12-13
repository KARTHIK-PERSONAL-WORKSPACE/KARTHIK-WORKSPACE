import { useEffect, useState } from 'react';
import useReveal from '../../hooks/useReveal';
import { prefersReducedMotion } from '../../utils/scroll';
import PlaceholderText from './PlaceholderText';

const NUMERIC = /^(\d+)(\+?)$/;
const DURATION = 900;
const easeOut = (t) => 1 - (1 - t) ** 3;

/**
 * Counts a leading number up from zero when it scrolls into view
 * ("20+" → 0…20 then "+"). Non-numeric values render as-is.
 */
export default function CountUp({ value }) {
  const match = String(value).match(NUMERIC);
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : '';
  const [ref, visible] = useReveal({ threshold: 0.4 });
  // Decided once: no animation with reduced motion or in a background tab
  // (requestAnimationFrame is paused there).
  const [animate] = useState(
    () => target != null && !prefersReducedMotion() && document.visibilityState !== 'hidden',
  );
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!visible || !animate) return undefined;
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / DURATION, 1);
      setCurrent(Math.round(easeOut(progress) * target));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, animate, target]);

  if (target == null) return <PlaceholderText>{value}</PlaceholderText>;

  return (
    <span ref={ref} aria-label={String(value)}>
      <span aria-hidden>
        {animate ? current : target}
        {suffix}
      </span>
    </span>
  );
}
