import { Box } from '@mui/material';
import { Fragment } from 'react';
import { STATEMENT_MS } from '../../utils/showreel';
import { colors, fonts } from '../../theme/tokens';
import { cardDrift, cardFade, cardWipe, dotWave, enter, fs, letterIn, scatterOut, spin, tickGrow, u } from './filmMotion';

/**
 * A chapter's title card: a few words on a dark card with a quiet geometric
 * graphic moving behind them, in the style of a kinetic corporate film. It
 * opens as a growing circle and closes into a dot that reveals the scene.
 */

const HIGHLIGHT = '#A9C1E0'; // the accent, lifted for the dark card
const LINE = 'rgba(248, 247, 243, 0.16)';
const MARK = 'rgba(248, 247, 243, 0.55)';
const STILL = { '@media (prefers-reduced-motion: reduce)': { animation: 'none' } };

/** Stable pseudo-random numbers, so the graphics look the same every time. */
const hash = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/* Motifs: SVG drawn around (0, 0), cropped to fill the screen ------------- */

function Orbits() {
  const rings = [
    { r: 15, speed: 46, shapes: ['dot', 'square', 'dot'] },
    { r: 26, speed: 70, shapes: ['triangle', 'dot', 'dot', 'square'] },
    { r: 39, speed: 96, shapes: ['dot', 'pentagon', 'dot', 'triangle', 'dot'] },
  ];
  const shape = (kind, x, y, key) => {
    if (kind === 'square') return <rect key={key} x={x - 0.8} y={y - 0.8} width={1.6} height={1.6} fill={MARK} />;
    if (kind === 'triangle') return <polygon key={key} points={`${x},${y - 1.1} ${x + 1},${y + 0.7} ${x - 1},${y + 0.7}`} fill={MARK} />;
    if (kind === 'pentagon') {
      const points = Array.from({ length: 5 }, (_, i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        return `${(x + Math.cos(a) * 1.2).toFixed(2)},${(y + Math.sin(a) * 1.2).toFixed(2)}`;
      }).join(' ');
      return <polygon key={key} points={points} fill={MARK} />;
    }
    return <circle key={key} cx={x} cy={y} r={0.75} fill={MARK} />;
  };
  return rings.map((ring, ringIndex) => (
    <g key={ring.r}>
      <circle r={ring.r} fill="none" stroke={LINE} strokeWidth={0.12} />
      <Box
        component="g"
        sx={{ animation: `${spin} ${ring.speed}s linear infinite`, animationDirection: ringIndex % 2 ? 'reverse' : 'normal', transformOrigin: '0px 0px', ...STILL }}
      >
        {ring.shapes.map((kind, i) => {
          const a = (i / ring.shapes.length) * Math.PI * 2 + ringIndex;
          return shape(kind, Math.cos(a) * ring.r, Math.sin(a) * ring.r, i);
        })}
      </Box>
    </g>
  ));
}

function Dots() {
  const dots = [];
  const step = 4.6;
  for (let x = -46; x <= 46; x += step) {
    for (let y = -46; y <= 46; y += step) {
      const distance = Math.hypot(x, y);
      // Keep an oval clear behind the words.
      if (distance > 46 || (x / 27) ** 2 + (y / 12) ** 2 < 1) continue;
      dots.push({ x, y, distance });
    }
  }
  return dots.map((dot) => (
    <Box
      component="circle"
      key={`${dot.x}-${dot.y}`}
      cx={dot.x}
      cy={dot.y}
      r={0.42}
      fill="#F8F7F3"
      sx={{ opacity: 0.35, transformBox: 'fill-box', transformOrigin: 'center', animation: `${dotWave} 2600ms ease-in-out ${Math.round(dot.distance * 34)}ms infinite both`, ...STILL }}
    />
  ));
}

const BASE = 12.5; // the tick line sits below the words

function Ticks() {
  const count = 13;
  return (
    <g>
      <line x1={-44} x2={44} y1={BASE} y2={BASE} stroke={LINE} strokeWidth={0.18} />
      {Array.from({ length: count }, (_, i) => {
        const x = -44 + (i * 88) / (count - 1);
        const height = 1.2 + (1 - Math.abs(i - (count - 1) / 2) / ((count - 1) / 2)) ** 1.6 * 5.5;
        return (
          <Box
            component="line"
            key={i}
            x1={x}
            x2={x}
            y1={BASE - height}
            y2={BASE + height}
            stroke={MARK}
            strokeWidth={0.16}
            sx={{ transformBox: 'fill-box', transformOrigin: 'center', animation: `${tickGrow} 900ms cubic-bezier(0.16, 1, 0.3, 1) ${250 + i * 70}ms both`, ...STILL }}
          />
        );
      })}
      <Box component="circle" cx={44} cy={BASE} r={0.8} fill="#F8F7F3" sx={{ ...enter(1200, 'pop'), transformBox: 'fill-box', transformOrigin: 'center' }} />
    </g>
  );
}

function Scatter() {
  return Array.from({ length: 34 }, (_, i) => {
    const angle = hash(i) * Math.PI * 2;
    const distance = 20 + hash(i + 50) * 30;
    return (
      <Box
        component="circle"
        key={i}
        r={0.35 + hash(i + 99) * 0.6}
        fill="#F8F7F3"
        style={{ '--dx': `${(Math.cos(angle) * distance).toFixed(2)}px`, '--dy': `${(Math.sin(angle) * distance).toFixed(2)}px` }}
        sx={{
          transformBox: 'fill-box',
          transformOrigin: 'center',
          animation: `${scatterOut} 2400ms cubic-bezier(0.16, 1, 0.3, 1) ${Math.round(hash(i + 7) * 400)}ms both`,
          '@media (prefers-reduced-motion: reduce)': { animation: 'none', transform: 'translate(var(--dx), var(--dy))' },
        }}
      />
    );
  });
}

const MOTIFS = { orbits: Orbits, dots: Dots, ticks: Ticks, scatter: Scatter };

/* Words: plain words rise in, highlighted words appear letter by letter --- */
function Words({ text }) {
  const parts = String(text)
    .split('*')
    .flatMap((part, partIndex) =>
      part
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => ({ word, highlight: partIndex % 2 === 1 })),
    );
  let clock = 380;
  return parts.map(({ word, highlight }, index) => {
    const start = clock;
    clock += highlight ? word.length * 45 + 120 : 110;
    const space = index < parts.length - 1 ? ' ' : '';
    if (!highlight) {
      return (
        <Fragment key={index}>
          <Box component="span" aria-hidden sx={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', pb: '0.12em', mb: '-0.12em' }}>
            <Box component="span" sx={{ display: 'inline-block', ...enter(start, 'rise') }}>{word}</Box>
          </Box>
          {space}
        </Fragment>
      );
    }
    return (
      <Fragment key={index}>
      <Box component="span" aria-hidden sx={{ display: 'inline-block', color: HIGHLIGHT, fontWeight: 400 }}>
        {[...word].map((letter, letterIndex) => (
          <Box
            key={letterIndex}
            component="span"
            sx={{ display: 'inline-block', animation: `${letterIn} 520ms cubic-bezier(0.16, 1, 0.3, 1) ${start + letterIndex * 45}ms both`, '@media (prefers-reduced-motion: reduce)': { animation: 'none' } }}
          >
            {letter}
          </Box>
        ))}
      </Box>
      {space}
      </Fragment>
    );
  });
}

export default function FilmStatement({ text, motif, number, chapter, reduced }) {
  const Motif = MOTIFS[motif] ?? Orbits;
  const plain = String(text).replaceAll('*', '');
  return (
    <Box
      aria-label={plain}
      sx={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        bgcolor: colors.ink,
        color: colors.canvas,
        pointerEvents: 'none',
        animation: `${reduced ? cardFade : cardWipe} ${STATEMENT_MS}ms linear both`,
      }}
    >
      <Box component="svg" aria-hidden viewBox="-50 -50 100 100" preserveAspectRatio="xMidYMid slice" sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'hidden' }}>
        <Motif />
      </Box>
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          px: u(8),
          animation: reduced ? 'none' : `${cardDrift} ${STATEMENT_MS}ms linear both`,
        }}
      >
        <Box sx={{ fontFamily: fonts.mono, fontSize: fs(1.45, 11), letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(248, 247, 243, 0.6)', mb: u(2.4), ...enter(200, 'fade') }}>
          {String(number).padStart(2, '0')} — {chapter}
        </Box>
        <Box sx={{ fontFamily: fonts.sans, fontWeight: 300, fontSize: fs(6.4, 26), lineHeight: 1.12, letterSpacing: '-0.015em', maxWidth: u(150) }}>
          <Words text={text} />
        </Box>
        <Box sx={{ mt: u(3), width: u(9), height: '1.5px', bgcolor: HIGHLIGHT, ...enter(900, 'drawCenter') }} />
      </Box>
    </Box>
  );
}
