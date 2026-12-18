/**
 * Fairdeal colour tokens, derived from the logo blue #0E6EFC.
 * Saffron is the "deal" accent; mint marks savings and margins.
 */
export const palette = {
  blue50: '#EEF5FF',
  blue100: '#DCEAFF',
  blue200: '#B6D3FF',
  blue400: '#4A92FF',
  blue500: '#0E6EFC', // logo blue
  blue600: '#0A5FE0',
  blue700: '#084DBA',
  blue900: '#062B6B',

  saffron50: '#FFF8E6',
  saffron100: '#FFEDB8',
  saffron400: '#FFC53D',
  saffron500: '#FFB01C',
  saffron700: '#B76E00',

  mint50: '#E8FAF2',
  mint500: '#12A26B',
  mint700: '#0A7A4F',

  rose50: '#FFF0F1',
  rose500: '#E5484D',

  violet50: '#F4F0FF',
  violet500: '#7C3AED',
  violet700: '#5B21B6',

  ink900: '#0F172A',
  ink700: '#334155',
  ink500: '#64748B',
  ink400: '#94A3B8',
  ink300: '#CBD5E1',
  ink200: '#E2E8F0',
  ink100: '#F1F5F9',
  ink50: '#F8FAFC',
  white: '#FFFFFF',
  black: '#000000',
} as const;

export const colors = {
  primary: palette.blue500,
  primaryPressed: palette.blue600,
  primaryDeep: palette.blue900,
  primarySoft: palette.blue50,
  primaryBorder: palette.blue100,
  accent: palette.saffron500,
  accentSoft: palette.saffron50,
  success: palette.mint500,
  successSoft: palette.mint50,
  danger: palette.rose500,
  dangerSoft: palette.rose50,

  bg: '#F3F6FB',
  surface: palette.white,
  surfaceMuted: palette.ink50,
  tile: '#F2F6FD',
  border: palette.ink200,
  borderSoft: '#EAF0F8',

  text: palette.ink900,
  textSecondary: palette.ink500,
  textMuted: palette.ink400,
  textInverse: palette.white,
} as const;

/** Brand gradients. Every blue surface in the app uses one of these. */
export const gradients = {
  /** Splash, hero brand cards: the logo's own light-to-deep blue. */
  brand: ['#1C7DFF', '#0E6EFC', '#0849C4'] as [string, string, string],
  /** Large feature cards (smart cart, live order). */
  brandDeep: ['#0E6EFC', '#0743B0'] as [string, string],
  /** Thin promo strips. */
  brandSoft: ['#0E6EFC', '#4A92FF'] as [string, string],
} as const;

/** Coloured glows for primary surfaces. */
export const glow = {
  primary: '0 8px 20px rgba(14, 110, 252, 0.35)',
  primarySoft: '0 4px 10px rgba(14, 110, 252, 0.3)',
} as const;

/** Per-tab header themes, Blinkit-style: the header recolours with the selected tab. */
export const headerThemes = {
  all: { from: '#D6E7FF', to: '#F3F6FB', ink: palette.ink900 },
  winter: { from: '#D4ECFF', to: '#F3F6FB', ink: palette.ink900 },
  wedding: { from: '#FFE1E6', to: '#FFF7F8', ink: palette.ink900 },
  snacks: { from: '#FFE9C7', to: '#FFF9F0', ink: palette.ink900 },
  beverages: { from: '#D9F5EA', to: '#F3FBF8', ink: palette.ink900 },
  care: { from: '#EADFFF', to: '#F8F5FF', ink: palette.ink900 },
  home: { from: '#DDF3FF', to: '#F3FAFF', ink: palette.ink900 },
} as const;

export type HeaderThemeKey = keyof typeof headerThemes;
