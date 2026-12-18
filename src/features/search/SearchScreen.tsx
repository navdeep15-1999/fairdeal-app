import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AddButton } from '@/components/ui/AddButton';
import { AppText } from '@/components/ui/AppText';
import { Icon } from '@/components/ui/Icon';
import { PressableScale } from '@/components/ui/PressableScale';
import { Grid } from '@/components/ui/Layout';
import { categories, searchSuggestions } from '@/data/catalog';
import { CategoryTile } from '@/features/home/sections/DiscoverySections';
import { products } from '@/data/products';
import { colors, layout, radius, spacing } from '@/theme';
import { rupees } from '@/utils/format';
import { enter, enterFade, stagger } from '@/theme/motion';

export function SearchScreen() {
  const insets = useSafeAreaInsets();
  const [q, setQ] = useState('');
  const query = q.trim().toLowerCase();
  const results = query ? products.filter((p) => `${p.name} ${p.brand}`.toLowerCase().includes(query)) : [];

  return (
    <View style={[styles.screen, { paddingTop: insets.top + spacing.sm }]}>
      <View style={styles.bar}>
        <PressableScale onPress={() => router.back()} hitSlop={10} style={styles.back}>
          <Icon name="chevron.left" size={16} color={colors.text} weight="bold" />
        </PressableScale>
        <View style={styles.input}>
          <Icon name="magnifyingglass" size={16} color={colors.textSecondary} weight="bold" />
          <TextInput
            autoFocus
            value={q}
            onChangeText={setQ}
            placeholder="Search 1,000+ wholesale products"
            placeholderTextColor={colors.textMuted}
            style={styles.text}
            returnKeyType="search"
          />
          {q ? (
            <PressableScale onPress={() => setQ('')} hitSlop={10}>
              <Icon name="xmark.circle.fill" size={16} color={colors.textMuted} />
            </PressableScale>
          ) : null}
        </View>
      </View>

      {!query ? (
        <ScrollView contentContainerStyle={styles.idle} keyboardShouldPersistTaps="handled">
          <AppText variant="h3" style={styles.label}>
            Trending searches
          </AppText>
          <View style={styles.chips}>
            {searchSuggestions.map((s, i) => (
              <Animated.View key={s} entering={enter(stagger(i, 35))}>
                <PressableScale haptic="select" onPress={() => setQ(s)} style={styles.chip}>
                  <Icon name="arrow.up.right" size={10} color={colors.textSecondary} weight="bold" />
                  <AppText variant="captionStrong">{s}</AppText>
                </PressableScale>
              </Animated.View>
            ))}
          </View>
          <AppText variant="h3" style={styles.label}>
            Browse categories
          </AppText>
          <Grid columns={4} gap={layout.gapSm} rowGap={layout.cardPadding}>
            {categories.slice(0, 8).map((c) => (
              <CategoryTile key={c.id} {...c} />
            ))}
          </Grid>
        </ScrollView>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(p) => p.id}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.results}
          ListHeaderComponent={
            <AppText variant="caption" color={colors.textSecondary} style={styles.count}>
              {results.length} results for “{q}”
            </AppText>
          }
          ListEmptyComponent={
            <Animated.View entering={enterFade()} style={styles.none}>
              <AppText style={styles.noneEmoji}>🔍</AppText>
              <AppText variant="h3">No matches yet</AppText>
              <AppText variant="caption" color={colors.textSecondary}>
                Try a brand like “Parle” or “Coca-Cola”
              </AppText>
            </Animated.View>
          }
          renderItem={({ item, index }) => (
            <Animated.View entering={enter(stagger(index, 30))}>
              <PressableScale haptic={false} scaleTo={0.98} onPress={() => router.push({ pathname: '/product/[id]', params: { id: item.id } })} style={styles.row}>
                <View style={styles.thumb}>
                  <Image source={item.image} style={styles.thumbImg} contentFit="contain" />
                </View>
                <View style={styles.flex}>
                  <AppText variant="caption" numberOfLines={2} style={styles.bold}>
                    {item.name}
                  </AppText>
                  <AppText variant="micro" color={colors.textSecondary}>
                    {item.pack}
                  </AppText>
                  <AppText variant="bodyStrong" style={styles.mt4}>
                    {rupees(item.price)}
                  </AppText>
                </View>
                <AddButton productId={item.id} size="sm" />
              </PressableScale>
            </Animated.View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  flex: { flex: 1 },
  bold: { fontWeight: '600' },
  mt4: { marginTop: 4 },
  bar: { flexDirection: 'row', alignItems: 'center', gap: layout.gapSm, paddingHorizontal: layout.gutter, paddingBottom: layout.gap },
  back: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surfaceMuted },
  input: { flex: 1, height: layout.control.md, borderRadius: radius.lg, backgroundColor: colors.surfaceMuted, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: spacing.md, borderWidth: 1, borderColor: colors.border },
  text: { flex: 1, fontSize: 15, color: colors.text, fontWeight: '500' },
  idle: { paddingHorizontal: layout.gutter },
  label: { marginTop: layout.cardPadding, marginBottom: layout.headerGap },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: 1, borderColor: colors.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 },
  cats: { flexDirection: 'row', flexWrap: 'wrap', rowGap: spacing.lg, columnGap: spacing.sm },
  cat: { width: '23.4%', alignItems: 'center', gap: 4 },
  catTile: { width: '100%', aspectRatio: 1, borderRadius: radius.lg, alignItems: 'center', justifyContent: 'center' },
  catImg: { width: '72%', height: '72%' },
  results: { paddingHorizontal: layout.gutter, paddingBottom: 40 },
  count: { marginBottom: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.md, borderBottomWidth: 1, borderColor: colors.borderSoft },
  thumb: { width: 64, height: 64, borderRadius: radius.md, backgroundColor: colors.tile, alignItems: 'center', justifyContent: 'center' },
  thumbImg: { width: 48, height: 48 },
  none: { alignItems: 'center', paddingTop: 60, gap: 6 },
  noneEmoji: { fontSize: 44, lineHeight: 54 },
});
