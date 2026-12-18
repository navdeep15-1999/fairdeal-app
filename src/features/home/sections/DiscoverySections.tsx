import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { FlatList, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Icon } from '@/components/ui/Icon';
import { Grid } from '@/components/ui/Layout';
import { Pill } from '@/components/ui/Pill';
import { PressableScale } from '@/components/ui/PressableScale';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { brands, categories, collections } from '@/data/catalog';
import { brandImages } from '@/data/images';
import { getProduct, getProducts } from '@/data/products';
import { colors, layout, palette, radius, shadow } from '@/theme';
import type { Persona } from '@/types';

/** Category tile shared by home, categories and search, so it looks identical everywhere. */
export function CategoryTile({ id, name, image, tint, caption }: { id: string; name: string; image: number; tint: string; caption?: string }) {
  return (
    <PressableScale scaleTo={0.94} onPress={() => router.push({ pathname: '/category/[id]', params: { id } })}>
      <View style={[styles.catTile, { backgroundColor: tint }]}>
        <Image source={image} style={styles.catImg} contentFit="contain" />
      </View>
      <AppText variant="micro" align="center" numberOfLines={2} style={styles.catLabel}>
        {name}
      </AppText>
      {caption ? (
        <AppText variant="micro" align="center" color={colors.textMuted}>
          {caption}
        </AppText>
      ) : null}
    </PressableScale>
  );
}

export function ShopByCategory() {
  return (
    <View>
      <SectionHeader title="Shop by category" onAction={() => router.push('/categories')} />
      <Grid columns={3} gap={layout.gapSm} rowGap={layout.cardPadding} style={styles.gutter}>
        {categories.map((c) => (
          <CategoryTile key={c.id} {...c} />
        ))}
      </Grid>
    </View>
  );
}

export function Collections() {
  return (
    <View>
      <SectionHeader title="Stores in spotlight" subtitle="Curated aisles for every season" />
      <FlatList
        horizontal
        data={collections}
        keyExtractor={(c) => c.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.hList}
        renderItem={({ item }) => (
          <PressableScale scaleTo={0.95}>
            <LinearGradient colors={item.tint} style={styles.collection}>
              <AppText variant="captionStrong">{item.title}</AppText>
              <Image source={item.image} style={styles.collectionImg} contentFit="contain" />
            </LinearGradient>
          </PressableScale>
        )}
      />
    </View>
  );
}

export function BrandSpotlight() {
  return (
    <View>
      <SectionHeader title="Brands in focus" subtitle="Exclusive schemes this week" />
      <FlatList
        horizontal
        data={brands}
        keyExtractor={(b) => b.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.hList}
        renderItem={({ item }) => (
          <PressableScale scaleTo={0.97} style={styles.brand}>
            <LinearGradient colors={item.colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.brandTop}>
              <AppText variant="h2" color="#fff">
                {item.name}
              </AppText>
              <Pill label={item.offer} bg="#fff" fg={item.colors[1]} />
            </LinearGradient>
            <View style={styles.brandRow}>
              {getProducts(item.productIds)
                .slice(0, 3)
                .map((p) => (
                  <View key={p.id} style={styles.brandCell}>
                    <Image source={p.image} style={styles.brandImg} contentFit="contain" />
                  </View>
                ))}
            </View>
          </PressableScale>
        )}
      />
    </View>
  );
}

/** Blinkit-style clusters: frequently bought products grouped in collage cards. */
export function FrequentlyBought({ persona }: { persona: Persona }) {
  const ids = persona.frequentIds ?? [];
  const groups = [ids.slice(0, 2), ids.slice(2, 4), ids.slice(4, 6), ids.slice(6, 8)].filter((g) => g.length);
  return (
    <View>
      <SectionHeader title="Frequently bought" subtitle="Your store's fastest movers" />
      <Grid columns={2} style={styles.gutter}>
        {groups.map((g, i) => {
          const first = getProduct(g[0]);
          return (
            <PressableScale
              key={i}
              scaleTo={0.96}
              onPress={() => router.push({ pathname: '/category/[id]', params: { id: first.categoryId } })}
              style={styles.freqCard}>
              <View style={styles.freqImgs}>
                {g.map((id) => (
                  <View key={id} style={styles.freqCell}>
                    <Image source={getProduct(id).image} style={styles.freqImg} contentFit="contain" />
                  </View>
                ))}
              </View>
              <AppText variant="captionStrong" numberOfLines={1}>
                {first.brand} & more
              </AppText>
              <AppText variant="micro" color={colors.textSecondary}>
                +{4 + i * 3} similar items
              </AppText>
            </PressableScale>
          );
        })}
      </Grid>
    </View>
  );
}

export function Footer() {
  return (
    <View style={styles.footer}>
      <View style={styles.footerBrandRow}>
        <Image source={brandImages.markBlue} style={styles.footerMark} contentFit="contain" />
        <AppText style={styles.footerBrand}>fairdeal</AppText>
      </View>
      <AppText variant="h2" color={colors.textMuted} style={styles.footerLine}>
        Deals that power{'\n'}your business ❤️
      </AppText>
      <View style={styles.footerStats}>
        {[
          ['20,000+', 'retailers'],
          ['1,000+', 'brands'],
          ['60 min', 'delivery'],
        ].map(([v, l]) => (
          <View key={l} style={styles.stat}>
            <AppText variant="h3" color={colors.textSecondary}>
              {v}
            </AppText>
            <AppText variant="micro" color={colors.textMuted}>
              {l}
            </AppText>
          </View>
        ))}
      </View>
      <View style={styles.footerTrust}>
        <Icon name="checkmark.seal.fill" size={12} color={colors.textMuted} />
        <AppText variant="micro" color={colors.textMuted}>
          100% genuine products · GST invoice on every order
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  gutter: { paddingHorizontal: layout.gutter },
  hList: { paddingHorizontal: layout.gutter, gap: layout.gap, paddingBottom: 4 },
  catTile: { width: '100%', aspectRatio: 1, borderRadius: layout.tileRadius, alignItems: 'center', justifyContent: 'center' },
  catImg: { width: '68%', height: '72%' },
  catLabel: { marginTop: 6, fontWeight: '700', color: colors.text, fontSize: 11, lineHeight: 14 },
  collection: { width: 112, height: 132, borderRadius: layout.tileRadius, padding: layout.gap, justifyContent: 'space-between' },
  collectionImg: { width: 70, height: 70, alignSelf: 'flex-end', transform: [{ rotate: '8deg' }] },
  brand: { width: 240, backgroundColor: '#fff', borderRadius: layout.cardRadius, overflow: 'hidden', ...shadow.card },
  brandTop: { padding: layout.cardPadding, gap: 8 },
  brandRow: { flexDirection: 'row', padding: layout.gap, gap: layout.gapSm },
  brandCell: { flex: 1, aspectRatio: 1, backgroundColor: colors.tile, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  brandImg: { width: '75%', height: '75%' },
  freqCard: { backgroundColor: '#fff', borderRadius: layout.tileRadius, padding: layout.gap, gap: 2, ...shadow.card },
  freqImgs: { flexDirection: 'row', gap: layout.gapSm, marginBottom: 8 },
  freqCell: { flex: 1, aspectRatio: 1, backgroundColor: palette.blue50, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  freqImg: { width: '76%', height: '76%' },
  footer: { paddingHorizontal: layout.gutter + 4, paddingTop: layout.sectionGap, paddingBottom: 150 },
  footerBrandRow: { flexDirection: 'row', alignItems: 'center', gap: 10, opacity: 0.35 },
  footerMark: { width: 52, height: 52 },
  footerBrand: { fontSize: 56, lineHeight: 64, fontWeight: '900', color: colors.primary, letterSpacing: -2.5 },
  footerLine: { marginTop: 8, fontSize: 22, lineHeight: 28 },
  footerStats: { flexDirection: 'row', gap: layout.cardPadding + 8, marginTop: layout.cardPadding + 4 },
  stat: { gap: 2 },
  footerTrust: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: layout.cardPadding + 4 },
});
