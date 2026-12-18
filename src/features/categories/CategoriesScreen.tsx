import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { ScreenHeader } from '@/components/navigation/ScreenHeader';
import { AppText } from '@/components/ui/AppText';
import { Icon } from '@/components/ui/Icon';
import { PressableScale } from '@/components/ui/PressableScale';
import { Grid } from '@/components/ui/Layout';
import { Skeleton } from '@/components/ui/Skeleton';
import { categories } from '@/data/catalog';
import { CategoryTile } from '@/features/home/sections/DiscoverySections';
import { productsByCategory } from '@/data/products';
import { useFakeLoad } from '@/hooks/useTimers';
import { colors, gradients, layout } from '@/theme';
import { enter, stagger } from '@/theme/motion';

const GROUPS = [
  { title: 'Grocery & Kitchen', ids: ['staples', 'instant', 'tea'] },
  { title: 'Snacks & Drinks', ids: ['snacks', 'biscuits', 'beverages', 'chocolates'] },
  { title: 'Beauty & Household', ids: ['care', 'homecare'] },
];

export function CategoriesScreen() {
  const loading = useFakeLoad(600);

  return (
    <View style={styles.screen}>
      <ScreenHeader
        title="Categories"
        subtitle="1,000+ products at wholesale rates"
        right={
          <PressableScale onPress={() => router.push('/search')} style={styles.searchBtn}>
            <Icon name="magnifyingglass" size={16} color={colors.text} weight="bold" />
          </PressableScale>
        }
      />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <LinearGradient colors={gradients.brandSoft} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.promo}>
          <View style={styles.flex}>
            <AppText variant="micro" color="#FDE68A" style={styles.kicker}>
              WHOLESALE PROMISE
            </AppText>
            <AppText variant="h3" color="#fff">
              Lowest rate or we refund the difference
            </AppText>
          </View>
          <Icon name="checkmark.shield.fill" size={34} color="rgba(255,255,255,0.9)" />
        </LinearGradient>

        {GROUPS.map((g, gi) => (
          <View key={g.title} style={styles.group}>
            <AppText variant="h2" style={styles.groupTitle}>
              {g.title}
            </AppText>
            <Grid columns={4} gap={layout.gapSm} rowGap={layout.cardPadding}>
              {g.ids.map((id, i) => {
                const c = categories.find((x) => x.id === id)!;
                return loading ? (
                  <View key={id}>
                    <Skeleton height={undefined} radius={layout.tileRadius} style={styles.skelTile} />
                    <Skeleton width="70%" height={10} style={styles.mt6} />
                  </View>
                ) : (
                  <Animated.View key={id} entering={enter(gi * 80 + stagger(i, 40))}>
                    <CategoryTile {...c} caption={`${productsByCategory(id).length * 23}+ items`} />
                  </Animated.View>
                );
              })}
            </Grid>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { paddingHorizontal: layout.gutter, paddingBottom: 140 },
  flex: { flex: 1 },
  kicker: { letterSpacing: 1, marginBottom: 2 },
  searchBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(15,23,42,0.08)' },
  promo: { flexDirection: 'row', alignItems: 'center', gap: layout.gap, borderRadius: layout.cardRadius, padding: layout.cardPadding, marginBottom: layout.sectionGap },
  group: { marginBottom: layout.sectionGap },
  groupTitle: { marginBottom: layout.headerGap },
  skelTile: { aspectRatio: 1 },
  mt6: { marginTop: 6 },
});
