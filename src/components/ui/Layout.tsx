import { Children, type ReactNode } from 'react';
import { StyleSheet, useWindowDimensions, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, layout, shadow } from '@/theme';

/** Standard white card: same padding, radius and shadow everywhere. */
export function Card({ children, style, padded = true }: { children: ReactNode; style?: StyleProp<ViewStyle>; padded?: boolean }) {
  return <View style={[styles.card, padded && styles.padded, style]}>{children}</View>;
}

/** Horizontal screen gutter wrapper. */
export function Gutter({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.gutter, style]}>{children}</View>;
}

type GridProps = {
  children: ReactNode;
  columns: number;
  gap?: number;
  rowGap?: number;
  /** Total horizontal space outside the grid (defaults to both screen gutters). */
  inset?: number;
  style?: StyleProp<ViewStyle>;
};

/**
 * Pixel-exact grid: cell width is computed from the screen width,
 * so every grid in the app lines up to the same gutters and gaps.
 */
export function Grid({ children, columns, gap = layout.gap, rowGap, inset = layout.gutter * 2, style }: GridProps) {
  const { width } = useWindowDimensions();
  const cell = Math.floor((width - inset - gap * (columns - 1)) / columns);
  return (
    <View style={[styles.grid, { columnGap: gap, rowGap: rowGap ?? gap }, style]}>
      {Children.map(children, (child) => (child ? <View style={{ width: cell }}>{child}</View> : null))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: layout.cardRadius, ...shadow.card },
  padded: { padding: layout.cardPadding },
  gutter: { paddingHorizontal: layout.gutter },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
});
