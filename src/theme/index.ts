import { Platform } from 'react-native';

export * from './colors';

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

/**
 * Layout rhythm. Every screen and component uses these, so spacing stays identical app-wide.
 * Base unit is 4; gutters and card padding are 16, section gaps 28.
 */
export const layout = {
  /** Horizontal padding of every screen and every home section. */
  gutter: 16,
  /** Vertical space between home sections. */
  sectionGap: 28,
  /** Space between a section title and its content. */
  headerGap: 12,
  /** Inner padding of every card. */
  cardPadding: 16,
  /** Gap between cards in rails and grids. */
  gap: 12,
  /** Gap between small tiles (category tiles, thumbnails). */
  gapSm: 8,
  /** Corner radius of large cards and banners. */
  cardRadius: 20,
  /** Corner radius of product tiles and inner tiles. */
  tileRadius: 16,
  /** Standard control heights. */
  control: { sm: 34, md: 44, lg: 52 },
} as const;

export const radius = {
  xs: 6,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  pill: 999,
} as const;

/** Type scale. System font (SF Pro on iOS) keeps it crisp and native. */
export const type = {
  display: { fontSize: 30, lineHeight: 34, fontWeight: '800', letterSpacing: -0.8 },
  h1: { fontSize: 22, lineHeight: 28, fontWeight: '800', letterSpacing: -0.4 },
  h2: { fontSize: 18, lineHeight: 24, fontWeight: '800', letterSpacing: -0.3 },
  h3: { fontSize: 15, lineHeight: 20, fontWeight: '700', letterSpacing: -0.1 },
  body: { fontSize: 14, lineHeight: 19, fontWeight: '500' },
  bodyStrong: { fontSize: 14, lineHeight: 19, fontWeight: '700' },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '500' },
  captionStrong: { fontSize: 12, lineHeight: 16, fontWeight: '700' },
  micro: { fontSize: 10, lineHeight: 13, fontWeight: '600' },
  price: { fontSize: 16, lineHeight: 20, fontWeight: '800', letterSpacing: -0.3 },
} as const;

export const fonts = {
  rounded: Platform.select({ ios: 'ui-rounded', default: undefined }),
};

export const shadow = {
  card: { boxShadow: '0 2px 10px rgba(15, 23, 42, 0.06)' },
  raised: { boxShadow: '0 8px 24px rgba(15, 23, 42, 0.12)' },
  floating: { boxShadow: '0 12px 32px rgba(6, 43, 107, 0.22)' },
} as const;

/** Legacy spring presets, now critically damped (no overshoot). Prefer '@/theme/motion'. */
export const motion = {
  spring: { damping: 30, stiffness: 220, mass: 1, overshootClamping: true },
  snappy: { damping: 36, stiffness: 380, mass: 1, overshootClamping: true },
  bouncy: { damping: 30, stiffness: 260, mass: 1, overshootClamping: true },
  press: { damping: 40, stiffness: 600, mass: 1, overshootClamping: true },
} as const;
