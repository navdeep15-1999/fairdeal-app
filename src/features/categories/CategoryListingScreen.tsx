import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { FlatList, ScrollView, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { ScreenHeader } from '@/components/navigation/ScreenHeader';
import { CartBar } from '@/components/navigation/CartBar';
import { ProductCard } from '@/components/product/ProductCard';
import { AppText } from '@/components/ui/AppText';
import { PressableScale } from '@/components/ui/PressableScale';
import { Skeleton } from '@/components/ui/Skeleton';
import { categories, getCategory } from '@/data/catalog';
import { productsByCategory } from '@/data/products';
import { useFakeLoad } from '@/hooks/useTimers';
import { colors, layout, radius, spacing } from '@/theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { enter, enterFade, layoutEase, stagger } from '@/theme/motion';

const SORTS = ['Relevance', 'Best margin', 'Price: low to high', 'Bestsellers'];

/** Blinkit-style listing: category rail on the left, product grid on the right. */
export function CategoryListingScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const [active, setActive] = useState(id ?? categories[0].id);
  const [sort, setSort] = useState(SORTS[0]);
  const loading = useFakeLoad(550, `${active}-${sort}`);

  let items = productsByCategory(active);
  if (sort === 'Best margin') items = [...items].sort((a, b) => (b.margin ?? 0) - (a.margin ?? 0));
  if (sort === 'Price: low to high') items = [...items].sort((a, b) => a.price - b.price);
  if (sort === 'Bestsellers') items = [...items].sort((a, b) => (b.ratingCount ?? 0) - (a.ratingCount ?? 0));

  return (
    <View style={styles.screen}>
      <ScreenHeader back title={getCategory(active).name} subtitle={`${items.length * 23}+ products`} />
      <View style={styles.body}>
        <ScrollView style={styles.rail} contentContainerStyle={styles.railContent} showsVerticalScrollIndicator={false}>
          {categories.map((c) => {
            const on = c.id === active;
            return (
              <PressableScale key={c.id} haptic="select" scaleTo={0.92} onPress={() => setActive(c.id)} style={styles.railItem}>
                {on ? <Animated.View layout={layoutEase} entering={enterFade()} style={styles.railBar} /> : null}
                <View style={[styles.railTile, { backgroundColor: on ? c.tint : colors.surfaceMuted }]}>
                  <Image source={c.image} style={styles.railImg} contentFit="contain" />
                </View>
                <AppText variant="micro" align="center" numberOfLines={2} color={on ? colors.text : colors.textSecondary} style={on && styles.railOn}>
                  {c.name}
                </AppText>
              </PressableScale>
            );
          })}
        </ScrollView>

        <View style={styles.flex}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.sorts} style={styles.sortBar}>
            {SORTS.map((s) => (
              <PressableScale key={s} haptic="select" onPress={() => setSort(s)} style={[styles.chip, s === sort && styles.chipOn]}>
                <AppText variant="captionStrong" color={s === sort ? colors.primary : colors.textSecondary}>
                  {s}
                </AppText>
              </PressableScale>
            ))}
          </ScrollView>
          {loading ? (
            <View style={styles.gridSkel}>
              {[0, 1, 2, 3].map((i) => (
                <View key={i} style={styles.skelCell}>
                  <Skeleton height={132} radius={radius.lg} />
                  <Skeleton width="60%" height={12} style={styles.mt8} />
                  <Skeleton width="85%" height={12} style={styles.mt6} />
                </View>
              ))}
            </View>
          ) : (
            <FlatList
              data={items}
              numColumns={2}
              keyExtractor={(p) => p.id}
              columnWrapperStyle={styles.col}
              contentContainerStyle={[styles.grid, { paddingBottom: insets.bottom + 100 }]}
              showsVerticalScrollIndicator={false}
              renderItem={({ item, index }) => (
                <Animated.View entering={enter(stagger(index, 45))} style={styles.cell}>
                  <ProductCard product={item} fluid showMargin={sort === 'Best margin'} />
                </Animated.View>
              )}
            />
          )}
        </View>
      </View>
      <CartBar bottom={insets.bottom + 12} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  body: { flex: 1, flexDirection: 'row', borderTopWidth: 1, borderColor: colors.borderSoft },
  flex: { flex: 1 },
  rail: { width: 84, flexGrow: 0, borderRightWidth: 1, borderColor: colors.borderSoft },
  railContent: { paddingVertical: spacing.sm, paddingBottom: 120 },
  railItem: { alignItems: 'center', paddingVertical: spacing.sm, paddingHorizontal: 6 },
  railBar: { position: 'absolute', right: -1, top: 10, bottom: 10, width: 4, borderTopLeftRadius: 4, borderBottomLeftRadius: 4, backgroundColor: colors.primary },
  railTile: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  railImg: { width: 40, height: 40 },
  railOn: { fontWeight: '800' },
  sortBar: { flexGrow: 0 },
  sorts: { paddingHorizontal: layout.gap, paddingVertical: spacing.sm, gap: spacing.sm },
  chip: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999, borderWidth: 1, borderColor: colors.border, backgroundColor: '#fff' },
  chipOn: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  grid: { padding: layout.gap, gap: layout.gap },
  col: { gap: layout.gap },
  cell: { flex: 1 },
  gridSkel: { flexDirection: 'row', flexWrap: 'wrap', padding: layout.gap, gap: layout.gap },
  skelCell: { width: '48.5%', marginBottom: spacing.lg },
  mt6: { marginTop: 6 },
  mt8: { marginTop: 8 },
});
