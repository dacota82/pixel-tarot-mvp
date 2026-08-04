/**
 * Pixel Tarot Design Tokens — Stitch Baseline v1.0 (Ethereal Pixel)
 * Visual Reference only; fonts/images not copied from Stitch.
 */
export const colors = {
  background: '#FBF9F5',
  backgroundSecondary: '#F5F3EF',
  surface: '#EFEEEA',
  surfaceLowest: '#FFFFFF',
  surfaceHigh: '#EAE8E4',
  border: '#C9C5CE',
  borderStrong: '#78767E',
  textPrimary: '#1B1C1A',
  textSecondary: '#47464D',
  textMuted: '#78767E',
  primary: '#181534',
  primaryContainer: '#2D2A4A',
  onPrimary: '#FFFFFF',
  secondary: '#775A19',
  secondarySoft: '#FED488',
  tertiarySoft: '#E9DDFF',
  accent: '#775A19',
  accentSoft: '#FED488',
  cardBack: '#2D2A4A',
  cardFace: '#FFFFFF',
  success: '#5A7A4A',
  danger: '#BA1A1A',
  dangerSoft: '#FFDAD6',
  disabled: '#E4E2DE',
  disabledText: '#78767E',
  overlay: 'rgba(24, 21, 52, 0.45)',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const typography = {
  brand: {
    fontSize: 28,
    fontWeight: '700' as const,
    letterSpacing: 0.5,
    lineHeight: 34,
  },
  title: {
    fontSize: 24,
    fontWeight: '600' as const,
    lineHeight: 32,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 26,
  },
  caption: {
    fontSize: 13,
    fontWeight: '500' as const,
    lineHeight: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: '500' as const,
    lineHeight: 20,
  },
  button: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 22,
  },
} as const;

export const radii = {
  sm: 4,
  md: 6,
  lg: 8,
  xl: 12,
  card: 4,
  full: 9999,
} as const;

export const touchTarget = {
  minHeight: 48,
  minWidth: 48,
} as const;

export const layout = {
  screenPadding: 20,
  maxContentWidth: 480,
  cardAspectRatio: 2 / 3,
} as const;

export const theme = {
  colors,
  spacing,
  typography,
  radii,
  touchTarget,
  layout,
} as const;

export type Theme = typeof theme;
