import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

/**
 * Progressive reveal for a list of `count` items: starts with `step`, grows
 * by `step` on demand, resets when `resetKey` changes and shows everything
 * when printing.
 */
export default function useShowMore(count, resetKey, step = 8) {
  const [limit, setLimit] = useState(step);
  const [lastKey, setLastKey] = useState(resetKey);

  if (resetKey !== lastKey) {
    setLastKey(resetKey);
    setLimit(step);
  }

  useEffect(() => {
    const showAllForPrint = () => flushSync(() => setLimit(Number.POSITIVE_INFINITY));
    window.addEventListener('beforeprint', showAllForPrint);
    return () => window.removeEventListener('beforeprint', showAllForPrint);
  }, []);

  const shown = Math.min(count, limit);
  return {
    shown,
    remaining: count - shown,
    canCollapse: shown > step && shown >= count,
    showMore: () => setLimit((current) => current + step),
    collapse: () => setLimit(step),
  };
}
