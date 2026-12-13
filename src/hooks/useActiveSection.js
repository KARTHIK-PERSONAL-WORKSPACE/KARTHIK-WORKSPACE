import { useEffect, useState } from 'react';

/**
 * Tracks which section is currently in the reading zone (a band just below
 * the sticky navigation). Falls back to the last section at page bottom.
 */
export default function useActiveSection(ids) {
  const [activeId, setActiveId] = useState(ids[0] ?? null);
  const key = ids.join('|');

  useEffect(() => {
    const sectionIds = key.split('|');
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length) return undefined;

    const visible = new Map();
    const pickActive = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) return setActiveId(sectionIds[sectionIds.length - 1]);
      const first = sectionIds.find((id) => visible.get(id));
      if (first) setActiveId(first);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting));
        pickActive();
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );

    elements.forEach((element) => observer.observe(element));
    window.addEventListener('scroll', pickActive, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', pickActive);
    };
  }, [key]);

  return activeId;
}
