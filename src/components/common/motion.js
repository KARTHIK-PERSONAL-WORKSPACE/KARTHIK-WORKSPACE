import { keyframes } from '@mui/material/styles';

/**
 * One motion language for the whole page: a long, soft expo-out ease and a
 * small set of durations. Every entrance fades, lifts and comes into focus.
 */
export const EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';
export const EASE_SOFT = 'cubic-bezier(0.22, 1, 0.36, 1)';

export const DURATION = { quick: 180, base: 700, slow: 1000 };

const NO_MOTION = {
  '@media (prefers-reduced-motion: reduce)': { animation: 'none', transition: 'none', opacity: 1, transform: 'none', filter: 'none' },
  '@media print': { animation: 'none', opacity: 1, transform: 'none', filter: 'none' },
};

/** Styles for an element that rises into place once `visible` turns true. */
export const revealStyle = (visible, { delay = 0, distance = 18, blur = 4 } = {}) => ({
  opacity: visible ? 1 : 0,
  transform: visible ? 'none' : `translate3d(0, ${distance}px, 0)`,
  filter: visible || !blur ? 'none' : `blur(${blur}px)`,
  transition: [
    `opacity ${DURATION.base}ms ease ${delay}ms`,
    `transform ${DURATION.slow}ms ${EASE_OUT} ${delay}ms`,
    `filter ${DURATION.base}ms ease ${delay}ms`,
  ].join(', '),
  ...NO_MOTION,
});

export const fadeUpKeyframes = keyframes`
  from { opacity: 0; transform: translate3d(0, 14px, 0); filter: blur(3px); }
  to { opacity: 1; transform: none; filter: none; }
`;

export const fadeDownKeyframes = keyframes`
  from { opacity: 0; transform: translate3d(0, -100%, 0); }
  to { opacity: 1; transform: none; }
`;

/** Staggered entrance for list items; replays whenever the item remounts. */
export const rowEntrance = (index, step = 35) => ({
  animation: `${fadeUpKeyframes} ${DURATION.base}ms ${EASE_OUT} both`,
  animationDelay: `${Math.min(index, 12) * step}ms`,
  ...NO_MOTION,
});
