import { useTheme } from '@mui/material';
import { memo } from 'react';

/*
 * Small line glyphs, one per project, in the spirit of an icon rather than a
 * picture: a few strokes in navy with a single accent part. They draw
 * themselves in once the card is on screen, and the accent part lifts on hover
 * (see ProjectGallery). Drawn on a 96 × 64 canvas.
 *
 *   L  outline, drawn in on reveal
 *   A  accent part (filled); `g-accent` moves on hover
 *   S  soft accent fill
 */

const L = { className: 'g-line', pathLength: 1, fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' };
const A = { className: 'g-fill g-accent', fill: 'var(--glyph-accent)' };
const S = { className: 'g-fill', fill: 'var(--glyph-soft)' };
const W = { className: 'g-fill', fill: 'var(--glyph-paper)' };

const glyphs = {
  // CCTV plans: a floor plan and the camera that covers it.
  railway: () => (
    <>
      <path {...S} d="M70 24 L56 54 H90 Z" />
      <rect {...L} x="6" y="14" width="40" height="40" rx="3" />
      <path {...L} d="M6 34 H24 V54 M24 14 V22" />
      <path {...L} d="M52 6 V20 M52 13 H58" />
      <rect {...L} x="58" y="9" width="24" height="14" rx="3" />
      <circle {...A} cx="77" cy="16" r="2.6" />
    </>
  ),

  // Live video wall with one feed flagged.
  cameraWall: () => (
    <>
      {[8, 38, 68].map((x) => [12, 36].map((y) => (x === 38 && y === 36 ? null : <rect key={`${x}${y}`} {...L} x={x} y={y} width="22" height="16" rx="2" />)))}
      <rect {...A} x="38" y="36" width="22" height="16" rx="2" />
      <circle {...W} cx="44" cy="41" r="1.6" />
    </>
  ),

  // Stock, stores and barcodes.
  inventory: () => (
    <>
      <rect {...L} x="8" y="32" width="28" height="22" rx="2" />
      <rect {...L} x="38" y="32" width="28" height="22" rx="2" />
      <rect {...A} x="23" y="9" width="28" height="21" rx="2" />
      <path {...L} d="M18 32 V38 H26 V32 M48 32 V38 H56 V32" />
      <path {...L} d="M76 20 V44 M80 20 V44 M85 20 V44 M89 20 V44" />
    </>
  ),

  // Monitored network devices.
  network: () => (
    <>
      <path {...L} d="M48 18 V30 M18 44 V30 H78 V44 M48 30 V44" />
      <rect {...A} x="37" y="6" width="22" height="12" rx="3" />
      <rect {...L} x="7" y="44" width="22" height="12" rx="3" />
      <rect {...L} x="37" y="44" width="22" height="12" rx="3" />
      <rect {...L} x="67" y="44" width="22" height="12" rx="3" />
    </>
  ),

  // Temple campus monitoring, on web and mobile.
  temple: () => (
    <>
      <path {...L} d="M6 56 H60 M14 56 V36 H52 V56 M12 36 Q33 10 54 36 M33 23 V15 M24 56 V44 M42 56 V44" />
      <circle {...A} cx="33" cy="12" r="2.8" />
      <rect {...L} x="68" y="8" width="22" height="48" rx="4" />
      <rect {...S} x="72" y="16" width="14" height="14" rx="2" />
      <path {...L} d="M73 38 H85 M73 44 H81" />
    </>
  ),

  // Counting people in a crowd.
  peopleCount: () => (
    <>
      {[14, 32, 50].map((x) => (
        <g key={x}>
          <circle {...L} cx={x} cy="30" r="4.5" />
          <path {...L} d={`M${x - 7} 50 Q${x} 36 ${x + 7} 50`} />
        </g>
      ))}
      {/* Detection box: a fixed dashed outline, so it is not drawn in like the others. */}
      <rect className="g-fill" fill="none" stroke="var(--glyph-accent)" strokeWidth="1.4" strokeDasharray="3 3" x="23" y="20" width="18" height="34" rx="2" />
      <rect {...A} x="62" y="12" width="28" height="16" rx="3" />
      <path {...W} className="g-fill" d="M67 18 h4 v4 h-4 z M74 18 h4 v4 h-4 z M81 18 h4 v4 h-4 z" />
    </>
  ),

  // Tender documents read by AI.
  tenderAi: () => (
    <>
      <rect {...L} x="8" y="6" width="32" height="42" rx="3" />
      <rect {...W} x="18" y="16" width="32" height="42" rx="3" />
      <rect {...L} x="18" y="16" width="32" height="42" rx="3" />
      <path {...L} d="M24 26 H44 M24 33 H40 M24 40 H44 M24 47 H36" />
      <path {...A} d="M74 16 C75.5 25 77 26.5 86 28 C77 29.5 75.5 31 74 40 C72.5 31 71 29.5 62 28 C71 26.5 72.5 25 74 16 Z" />
    </>
  ),

  // A local AI assistant conversation.
  aiStudio: () => (
    <>
      <path {...L} d="M10 8 H54 Q58 8 58 12 V24 Q58 28 54 28 H20 L12 34 V28 Q8 28 8 24 V12 Q8 8 12 8 Z" />
      <path {...L} d="M16 16 H44 M16 21 H36" />
      <path {...A} d="M42 34 H84 Q88 34 88 38 V50 Q88 54 84 54 H82 V60 L75 54 H42 Q38 54 38 50 V38 Q38 34 42 34 Z" />
      <path {...W} d="M46 41 H76 V43 H46 Z M46 46 H68 V48 H46 Z" />
    </>
  ),

  // Operator check-in with face verification.
  attendance: () => (
    <>
      <rect {...L} x="30" y="4" width="30" height="56" rx="5" />
      <circle {...L} cx="45" cy="24" r="5" />
      <path {...L} d="M37 38 Q45 28 53 38" />
      <path {...L} d="M36 16 V13 H39 M54 16 V13 H51 M36 34 V37 H39 M54 34 V37 H51" />
      <g className="g-accent">
        <circle {...A} className="g-fill" cx="74" cy="42" r="9" />
        <path {...W} className="g-fill" d="M69.5 42 L72.8 45.3 L78.8 39.3 L80 40.5 L72.8 47.7 L68.3 43.2 Z" />
      </g>
    </>
  ),

  // Booth readiness survey on location.
  survey: () => (
    <>
      <path {...A} d="M20 46 C11 36 9 30 9 25 A11 11 0 0 1 31 25 C31 30 29 36 20 46 Z" />
      <circle {...W} cx="20" cy="25" r="3.6" />
      <rect {...L} x="42" y="8" width="44" height="48" rx="4" />
      {[18, 30, 42].map((y, i) => (
        <g key={y}>
          <rect {...L} x="49" y={y - 3} width="6" height="6" rx="1.5" />
          <path {...L} d={`M60 ${y} H${i === 1 ? 74 : 79}`} />
        </g>
      ))}
    </>
  ),

  // IoT SIM fleet.
  simIot: () => (
    <>
      <path {...L} d="M16 6 H44 L56 18 V58 H16 Z" />
      <rect {...A} x="25" y="28" width="22" height="18" rx="2" />
      <path {...W} d="M35 28 h2 v18 h-2 z M25 35 h22 v2 h-22 z" />
      <path {...L} d="M68 42 Q76 34 68 26 M74 48 Q88 34 74 20" />
    </>
  ),

  // HR and office management: leave calendar and people.
  hrSuite: () => (
    <>
      <rect {...L} x="8" y="10" width="52" height="46" rx="4" />
      <path {...L} d="M8 22 H60 M20 6 V14 M48 6 V14" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect key={i} {...(i === 5 ? A : S)} x={14 + (i % 4) * 11} y={28 + Math.floor(i / 4) * 12} width="7" height="7" rx="1.5" />
      ))}
      <circle {...L} cx="80" cy="26" r="6" />
      <path {...L} d="M70 46 Q80 32 90 46" />
    </>
  ),

  // Smart surveillance for ATMs.
  atm: () => (
    <>
      <path {...L} d="M48 6 L70 13 V30 C70 44 61 52 48 58 C35 52 26 44 26 30 V13 Z" />
      <path {...S} d="M48 14 L62 18.5 V30 C62 40 56 46 48 50 C40 46 34 40 34 30 V18.5 Z" />
      <path {...L} className="g-line g-accent" stroke="var(--glyph-accent)" strokeWidth="2.6" d="M40 32 L46 38 L57 26" />
    </>
  ),

  // HR letters on the letterhead, sent by email.
  documents: () => (
    <>
      <rect {...L} x="8" y="6" width="36" height="50" rx="3" />
      <rect {...A} x="8" y="6" width="36" height="9" rx="3" />
      <path {...L} d="M15 24 H37 M15 31 H33 M15 38 H37 M15 45 H29" />
      <rect {...L} x="52" y="26" width="38" height="26" rx="3" />
      <path {...L} d="M52 29 L71 41 L90 29" />
    </>
  ),

  // Visitor log with phone capture.
  visitor: () => (
    <>
      <rect {...L} x="12" y="10" width="40" height="48" rx="4" />
      <rect {...A} x="12" y="10" width="40" height="11" rx="4" />
      <rect {...W} x="26" y="6" width="12" height="7" rx="2" />
      <rect {...L} x="26" y="6" width="12" height="7" rx="2" />
      <circle {...L} cx="32" cy="32" r="5" />
      <path {...L} d="M22 50 Q32 38 42 50" />
      <rect {...L} x="64" y="14" width="24" height="42" rx="4" />
      <path {...S} d="M69 22 h6 v6 h-6 z M77 22 h6 v6 h-6 z M69 30 h6 v6 h-6 z M79 32 h3 v3 h-3 z" />
    </>
  ),

  // Asset tag with QR and barcode.
  assetTag: () => (
    <>
      <path {...L} d="M28 8 H86 V56 H28 L10 32 Z" />
      <circle {...L} cx="24" cy="32" r="3" />
      <rect {...A} x="38" y="16" width="10" height="10" rx="1.5" />
      <rect {...S} x="52" y="16" width="10" height="10" rx="1.5" />
      <rect {...S} x="38" y="30" width="10" height="10" rx="1.5" />
      <path {...L} d="M68 16 V40 M72 16 V40 M77 16 V40 M80 16 V40 M38 48 H78" />
    </>
  ),

  // Certificate with a verification seal.
  certificate: () => (
    <>
      <rect {...L} x="6" y="8" width="62" height="44" rx="3" />
      <path {...L} d="M18 20 H56 M22 28 H52 M18 36 H46" />
      <g className="g-accent">
        <path {...A} className="g-fill" d="M70 48 L66 62 L74 58 L82 62 L78 48 Z" />
        <circle {...A} className="g-fill" cx="74" cy="42" r="11" />
        <circle {...W} className="g-fill" cx="74" cy="42" r="5" />
      </g>
    </>
  ),

  // Company website and admin panel.
  website: () => (
    <>
      <rect {...L} x="6" y="6" width="84" height="52" rx="4" />
      <path {...L} d="M6 16 H90 M14 26 H42 M14 32 H36 M14 42 H30" />
      <circle {...L} cx="12" cy="11" r="0.8" />
      <g className="g-accent">
        <circle {...S} cx="68" cy="37" r="13" />
        <circle {...L} stroke="var(--glyph-accent)" cx="68" cy="37" r="10" />
        <path {...L} stroke="var(--glyph-accent)" d="M58 37 H78 M68 27 C63 33 63 41 68 47 C73 41 73 33 68 27" />
      </g>
    </>
  ),

  // VMS dashboard: navigation and charts.
  vmsDashboard: () => (
    <>
      <rect {...L} x="6" y="6" width="84" height="52" rx="4" />
      <path {...L} d="M24 6 V58 M11 16 H19 M11 23 H19 M11 30 H19" />
      <rect {...S} x="30" y="13" width="24" height="14" rx="2" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} {...(i === 2 ? A : S)} x={32 + i * 13} y={50 - [10, 16, 22, 13][i]} width="8" height={[10, 16, 22, 13][i]} rx="1.5" />
      ))}
      <path {...L} d="M60 15 H82 M60 21 H76" />
    </>
  ),

  // Client demo dashboards, several of them.
  demoDashboards: () => (
    <>
      <rect {...L} x="22" y="4" width="66" height="40" rx="4" />
      <rect {...W} x="10" y="16" width="66" height="44" rx="4" />
      <rect {...L} x="10" y="16" width="66" height="44" rx="4" />
      <path {...L} className="g-line g-accent" stroke="var(--glyph-accent)" strokeWidth="2.2" d="M18 48 L30 36 L40 42 L54 28 L66 34" />
      <path {...L} d="M18 54 H66" />
    </>
  ),
};

const CATEGORY_FALLBACK = {
  software: 'website',
  monitoring: 'cameraWall',
  ai: 'aiStudio',
  infrastructure: 'network',
  integration: 'simIot',
  engineering: 'railway',
};

/** The glyph for a project: its own `illustration` key, else one that suits its category. */
function ProjectGlyph({ name, categoryId, width = 96 }) {
  const { palette } = useTheme();
  const draw = glyphs[name] ?? glyphs[CATEGORY_FALLBACK[categoryId]] ?? glyphs.demoDashboards;

  return (
    <svg
      viewBox="0 0 96 64"
      width={width}
      height={(width * 2) / 3}
      aria-hidden
      focusable="false"
      style={{
        display: 'block',
        overflow: 'visible',
        color: palette.custom.ink,
        '--glyph-accent': palette.custom.accent,
        '--glyph-soft': palette.custom.accentSoft,
        '--glyph-paper': palette.background.paper,
      }}
    >
      {draw()}
    </svg>
  );
}

export default memo(ProjectGlyph);
