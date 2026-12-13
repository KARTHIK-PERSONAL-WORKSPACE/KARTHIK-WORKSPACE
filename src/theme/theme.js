import { alpha, createTheme } from '@mui/material/styles';
import { areaTones, colors, fonts, layout } from './tokens';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: colors.accent, dark: colors.accentHover, light: colors.accentSoft, contrastText: '#fff' },
    secondary: { main: colors.ink },
    success: { main: colors.success, light: colors.successSoft },
    warning: { main: colors.warning, light: colors.warningSoft },
    text: { primary: colors.ink, secondary: colors.inkSoft, disabled: colors.inkMuted },
    background: { default: colors.canvas, paper: colors.surface },
    divider: colors.border,
    custom: colors,
    areaTones,
  },
  shape: { borderRadius: layout.radius },
  spacing: 8,
  typography: {
    fontFamily: fonts.sans,
    htmlFontSize: 16,
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    h1: {
      fontSize: 'clamp(2.25rem, 1.55rem + 2.6vw, 3.4rem)',
      fontWeight: 500,
      lineHeight: 1.06,
      letterSpacing: '-0.025em',
    },
    h2: {
      fontSize: 'clamp(1.6rem, 1.3rem + 1.1vw, 2.15rem)',
      fontWeight: 500,
      lineHeight: 1.15,
      letterSpacing: '-0.018em',
    },
    h3: { fontSize: '1.375rem', fontWeight: 500, lineHeight: 1.25, letterSpacing: '-0.01em' },
    h4: { fontSize: '1.0625rem', fontWeight: 500, lineHeight: 1.35 },
    h5: { fontSize: '0.975rem', fontWeight: 600, lineHeight: 1.4 },
    subtitle1: { fontSize: '1.125rem', lineHeight: 1.6, color: colors.inkSoft },
    body1: { fontSize: '1rem', lineHeight: 1.65 },
    body2: { fontSize: '0.9125rem', lineHeight: 1.6 },
    caption: { fontSize: '0.8rem', lineHeight: 1.5, color: colors.inkMuted },
    overline: {
      fontSize: '0.7rem',
      fontWeight: 600,
      letterSpacing: '0.14em',
      lineHeight: 1.6,
      textTransform: 'uppercase',
      color: colors.inkMuted,
    },
    button: { textTransform: 'none', fontWeight: 500, letterSpacing: 0 },
    mono: { fontFamily: fonts.mono, fontSize: '0.78rem', letterSpacing: '0.02em' },
    editorial: { fontFamily: fonts.editorial, fontStyle: 'italic', fontWeight: 400 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          scrollPaddingTop: layout.navHeight + 16,
          '@media (prefers-reduced-motion: no-preference)': { scrollBehavior: 'smooth' },
        },
        body: {
          backgroundColor: colors.canvas,
          color: colors.ink,
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
          textRendering: 'optimizeLegibility',
          overflowX: 'hidden',
        },
        'button, input, select, textarea': { fontFamily: 'inherit' },
        '::selection': { backgroundColor: alpha(colors.accent, 0.16) },
        'a:focus-visible, button:focus-visible, [tabindex]:focus-visible': {
          outline: `2px solid ${colors.accent}`,
          outlineOffset: 2,
        },
        '@media (prefers-reduced-motion: reduce)': {
          '*, *::before, *::after': {
            animationDuration: '0.01ms !important',
            transitionDuration: '0.01ms !important',
            scrollBehavior: 'auto !important',
          },
        },
      },
    },
    MuiTypography: {
      defaultProps: {
        variantMapping: { mono: 'span', editorial: 'p', subtitle1: 'p' },
      },
    },
    MuiContainer: {
      defaultProps: { maxWidth: false },
      styleOverrides: {
        // Full-width layout: content spans the viewport, only the side
        // gutter grows with the screen.
        root: {
          maxWidth: 'none',
          paddingLeft: layout.gutter.xs,
          paddingRight: layout.gutter.xs,
          '@media (min-width: 600px)': { paddingLeft: layout.gutter.sm, paddingRight: layout.gutter.sm },
          '@media (min-width: 900px)': { paddingLeft: layout.gutter.md, paddingRight: layout.gutter.md },
          '@media (min-width: 1536px)': { paddingLeft: layout.gutter.xl, paddingRight: layout.gutter.xl },
        },
      },
    },
    MuiButtonBase: { defaultProps: { disableRipple: true } },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: layout.radius, paddingInline: 14 },
        outlined: {
          borderColor: colors.borderStrong,
          color: colors.ink,
          '&:hover': { borderColor: colors.ink, backgroundColor: 'transparent' },
        },
        text: { '&:hover': { backgroundColor: colors.subtle } },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: layout.radius,
          color: colors.inkSoft,
          '&:hover': { backgroundColor: colors.subtle, color: colors.ink },
        },
      },
    },
    MuiChip: {
      defaultProps: { size: 'small' },
      styleOverrides: {
        root: { borderRadius: 4, fontWeight: 500, fontSize: '0.75rem', height: 24 },
        outlined: { borderColor: colors.border, color: colors.inkSoft, backgroundColor: colors.surface },
        label: { paddingInline: 8 },
      },
    },
    MuiTooltip: {
      defaultProps: { arrow: true, enterDelay: 250 },
      styleOverrides: {
        tooltip: {
          backgroundColor: colors.ink,
          fontSize: '0.75rem',
          fontWeight: 400,
          padding: '6px 10px',
          borderRadius: 4,
        },
        arrow: { color: colors.ink },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: colors.surface,
          '& .MuiOutlinedInput-notchedOutline': { borderColor: colors.border },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: colors.borderStrong },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: colors.accent, borderWidth: 1 },
        },
        input: { fontSize: '0.925rem' },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: { backgroundColor: colors.canvas, borderLeft: `1px solid ${colors.border}` },
      },
    },
    MuiBackdrop: {
      // Tint only real modal backdrops (drawer); menus and popovers keep their invisible one.
      styleOverrides: { root: { '&:not(.MuiBackdrop-invisible)': { backgroundColor: alpha(colors.ink, 0.28) } } },
    },
    MuiSnackbarContent: {
      styleOverrides: {
        root: { backgroundColor: colors.ink, borderRadius: layout.radius, fontSize: '0.875rem' },
      },
    },
    MuiDivider: { styleOverrides: { root: { borderColor: colors.border } } },
    MuiLink: {
      defaultProps: { underline: 'hover' },
      styleOverrides: { root: { color: colors.accent, fontWeight: 500 } },
    },
  },
});

export default theme;
