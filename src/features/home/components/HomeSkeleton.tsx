import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

import { Skeleton } from '@/components/ui/Skeleton';
import { radius, spacing } from '@/theme';

/** Mirrors the real layout so content lands where the eye already is. */
export function HomeSkeleton({ top }: { top: number }) {
  return (
    <Animated.View entering={FadeIn.duration(150)} exiting={FadeOut.duration(250)} style={[styles.wrap, { paddingTop: top + spacing.lg }]}>
      <Skeleton height={176} radius={radius.xl} />
      <View style={styles.gap} />
      <Skeleton width={180} height={20} />
      <Skeleton width={120} height={12} style={styles.mt6} />
      <View style={styles.row}>
        {[0, 1, 2].map((i) => (
          <View key={i} style={styles.card}>
            <Skeleton height={132} radius={radius.lg} />
            <Skeleton width="50%" height={12} style={styles.mt8} />
            <Skeleton width="70%" height={16} style={styles.mt6} />
            <Skeleton width="90%" height={12} style={styles.mt6} />
          </View>
        ))}
      </View>
      <View style={styles.gap} />
      <Skeleton height={150} radius={radius.xl} />
      <View style={styles.gap} />
      <View style={styles.grid}>
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} width="31.6%" height={104} radius={radius.lg} />
        ))}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, paddingHorizontal: spacing.lg, zIndex: 5, backgroundColor: '#F4F6FB' },
  gap: { height: spacing.xxl },
  row: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.md },
  card: { flex: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  mt6: { marginTop: 6 },
  mt8: { marginTop: 8 },
});
