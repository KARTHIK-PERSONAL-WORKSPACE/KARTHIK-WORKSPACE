import { keyframes } from "@mui/material/styles";
import { STATEMENT_MS, STATEMENT_OUT_MS } from "../../utils/showreel";
import { EASE_OUT } from "../common/motion";

/**
 * Motion for the overview film. Sizes are in film units: `u(n)` is n% of the
 * film frame's shorter side (the player sets --u), so the film scales like a
 * video at any screen size. `fs(n)` is a font size with a readable minimum.
 */
export const u = (n) => `calc(var(--u) * ${n})`;
export const fs = (n, min = 12) => `max(${min}px, calc(var(--u) * ${n}))`;

const rise = keyframes`
  from { opacity: 0; transform: translate3d(0, 40%, 0); filter: blur(8px); }
  to { opacity: 1; transform: none; filter: none; }
`;
const fade = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;
const focusIn = keyframes`
  from { opacity: 0; transform: scale(1.12); filter: blur(14px); letter-spacing: 0.04em; }
  to { opacity: 1; transform: none; filter: none; }
`;
const draw = keyframes`
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
`;
const grow = keyframes`
  from { transform: scaleY(0); }
  to { transform: scaleY(1); }
`;
const pop = keyframes`
  0% { opacity: 0; transform: scale(0.6); }
  60% { opacity: 1; transform: scale(1.06); }
  100% { opacity: 1; transform: none; }
`;
export const pushIn = keyframes`
  from { transform: scale(1); }
  to { transform: scale(1.045); }
`;
export const sweep = keyframes`
  from { transform: translateX(-120%); }
  to { transform: translateX(480%); }
`;
export const lensOpen = keyframes`
  from { transform: scaleY(1); }
  to { transform: scaleY(0); }
`;
export const shine = keyframes`
  from { transform: translateX(-150%) skewX(-18deg); }
  to { transform: translateX(350%) skewX(-18deg); }
`;
export const tracking = keyframes`
  from { letter-spacing: 0.7em; opacity: 0; }
  to { letter-spacing: 0.16em; opacity: 1; }
`;
/** A signal moving down the stack rail, again and again. */
export const travel = keyframes`
  0% { top: 0%; opacity: 0; }
  8% { opacity: 1; }
  90% { opacity: 1; }
  100% { top: 100%; opacity: 0; }
`;
/** A layer lighting up as the signal passes it. */
export const pulse = keyframes`
  0%, 100% { opacity: 0; }
  6% { opacity: 1; }
  22% { opacity: 0; }
`;
/** Endless horizontal drift for the technology streams (content is doubled). */
export const drift = keyframes`
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
`;
/** The surveyor's walk along the five stations, across or down. */
export const walkX = keyframes`
  from { left: 0%; }
  to { left: 100%; }
`;
export const walkY = keyframes`
  from { top: 0%; }
  to { top: 100%; }
`;
/** The route behind the surveyor fills in as they walk. */
export const fillX = keyframes`
  from { width: 0%; }
  to { width: 100%; }
`;
export const fillY = keyframes`
  from { height: 0%; }
  to { height: 100%; }
`;
export const ring = keyframes`
  0% { transform: scale(1); opacity: 0.55; }
  100% { transform: scale(1.5); opacity: 0; }
`;
export const crossIn = keyframes`
  from { opacity: 0; filter: blur(10px); }
  to { opacity: 1; filter: none; }
`;
export const crossOut = keyframes`
  from { opacity: 1; filter: none; }
  to { opacity: 0; filter: blur(10px); }
`;

/* Title cards ---------------------------------------------------------- */
const CARD_IN = 650;
const pct = (ms) => `${((ms / STATEMENT_MS) * 100).toFixed(2)}%`;
const wipeEase = "cubic-bezier(0.76, 0, 0.24, 1)";

/**
 * A title card opens as a circle growing from the centre, holds, then
 * shrinks back into a small dot and is gone, revealing the scene beneath.
 */
export const cardWipe = keyframes`
  0% { clip-path: circle(0% at 50% 50%); animation-timing-function: ${wipeEase}; }
  ${pct(CARD_IN)} { clip-path: circle(75% at 50% 50%); }
  ${pct(STATEMENT_MS - STATEMENT_OUT_MS)} { clip-path: circle(75% at 50% 50%); animation-timing-function: ${wipeEase}; }
  ${pct(STATEMENT_MS - 120)} { clip-path: circle(7px at 50% 50%); animation-timing-function: ease-in; }
  100% { clip-path: circle(0px at 50% 50%); }
`;
/** The card's words drift slightly and lift away as it closes. */
export const cardDrift = keyframes`
  0% { transform: scale(1.04); opacity: 1; }
  ${pct(STATEMENT_MS - STATEMENT_OUT_MS)} { transform: scale(1); opacity: 1; }
  ${pct(STATEMENT_MS - 250)} { transform: scale(0.92); opacity: 0; }
  100% { transform: scale(0.92); opacity: 0; }
`;
export const cardFade = keyframes`
  0% { opacity: 0; }
  ${pct(CARD_IN)} { opacity: 1; }
  ${pct(STATEMENT_MS - STATEMENT_OUT_MS)} { opacity: 1; }
  100% { opacity: 0; }
`;
/** The film opens from a single dot of light, like a lens iris. */
export const irisOpen = keyframes`
  0% { clip-path: circle(0px at 50% 50%); }
  18% { clip-path: circle(6px at 50% 50%); animation-timing-function: cubic-bezier(0.76, 0, 0.24, 1); }
  100% { clip-path: circle(75% at 50% 50%); }
`;
export const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;
export const dotWave = keyframes`
  0%, 100% { opacity: 0.18; transform: scale(0.7); }
  50% { opacity: 0.9; transform: scale(1.15); }
`;
export const tickGrow = keyframes`
  from { transform: scaleY(0); }
  to { transform: scaleY(1); }
`;
export const scatterOut = keyframes`
  from { transform: translate(0, 0) scale(0.4); opacity: 0; }
  20% { opacity: 1; }
  to { transform: translate(var(--dx), var(--dy)) scale(1); opacity: 0.85; }
`;
export const letterIn = keyframes`
  from { opacity: 0; transform: translateY(0.25em); filter: blur(4px); }
  to { opacity: 1; transform: none; filter: none; }
`;

const MOTIONS = {
  rise: { name: rise, ms: 1100, ease: EASE_OUT },
  fade: { name: fade, ms: 900, ease: "ease" },
  focus: { name: focusIn, ms: 1800, ease: EASE_OUT },
  draw: { name: draw, ms: 1200, ease: EASE_OUT, origin: "left center" },
  drawCenter: { name: draw, ms: 1200, ease: EASE_OUT, origin: "center" },
  grow: { name: grow, ms: 1300, ease: EASE_OUT, origin: "bottom center" },
  pop: { name: pop, ms: 700, ease: EASE_OUT },
};

/** Entrance animation that starts `delay` ms into the scene. */
export const enter = (delay = 0, kind = "rise") => {
  const motion = MOTIONS[kind];
  return {
    animation: `${motion.name} ${motion.ms}ms ${motion.ease} ${delay}ms both`,
    ...(motion.origin ? { transformOrigin: motion.origin } : {}),
    "@media (prefers-reduced-motion: reduce)": {
      animation: `${fade} 600ms ease ${delay}ms both`,
      transform: "none",
    },
  };
};

const easeOut = (t) => 1 - (1 - t) ** 3;

/** A number counted up over `ms`, starting `delay` ms into the scene. */
export const countAt = (target, local, delay = 0, ms = 1400) => {
  const progress = Math.min(1, Math.max(0, (local - delay) / ms));
  return Math.round(easeOut(progress) * target);
};
