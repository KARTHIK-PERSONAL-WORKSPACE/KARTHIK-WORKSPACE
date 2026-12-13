/**
 * Design tokens — the single source for colour, type and layout constants.
 * Components read these through the MUI theme; only non-theme code
 * (e.g. scroll offsets) imports this file directly.
 */

export const colors = {
  canvas: '#F8F7F3', // warm off-white page background
  surface: '#FFFFFF',
  subtle: '#F1F0EB',
  ink: '#0E1B33', // deep navy — primary text
  inkSoft: '#36435A',
  inkMuted: '#5E697D', // ≥ 4.5:1 on canvas
  accent: '#2F5482', // muted blue
  accentHover: '#24456D',
  accentSoft: '#E8EEF5',
  border: '#E2E0D8',
  borderStrong: '#CBC8BD',
  success: '#2F6446',
  successSoft: '#E6EFE8',
  warning: '#7F5A1C',
  warningSoft: '#F4ECDC',
  neutralSoft: '#ECEBE6',
};

/**
 * Muted tones for technology areas (periodic table). Keyed by skill group id;
 * `bg` is the tile fill, `fg` the symbol and edge colour. All fg values keep
 * at least 4.5:1 contrast on their bg.
 */
export const areaTones = {
  frontend: { bg: '#E8EEF5', fg: '#2F5482' },
  backend: { bg: '#E6EFE8', fg: '#2F6446' },
  mobile: { bg: '#E2EFEE', fg: '#265F5B' },
  'ai-video': { bg: '#EEEAF5', fg: '#56467F' },
  data: { bg: '#F4ECDC', fg: '#715218' },
  cloud: { bg: '#E9ECF1', fg: '#3E4A63' },
  linux: { bg: '#F1E9E3', fg: '#6A4732' },
  testing: { bg: '#F5E7EA', fg: '#843C4B' },
  default: { bg: '#ECEBE6', fg: '#4A5468' },
};

export const fonts = {
  sans: '"Outfit", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  editorial: '"Plus Jakarta Sans", Georgia, "Times New Roman", serif',
  mono: 'ui-monospace, "SF Mono", "Cascadia Mono", "Segoe UI Mono", Consolas, monospace',
};

export const layout = {
  navHeight: 60,
  gutter: { xs: 20, sm: 32, md: 56, xl: 88 },
  radius: 6,
};
