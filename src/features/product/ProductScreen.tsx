import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ProductRail } from '@/components/product/ProductRail';
import { AddButton } from '@/components/ui/AddButton';
import { AppText } from '@/components/ui/AppText';
import { Icon } from '@/components/ui/Icon';
import { PressableScale } from '@/components/ui/PressableScale';
import { getCategory } from '@/data/catalog';
import { getProduct, productsByCategory } from '@/data/products';
import { useQty } from '@/store/cart';
import { colors, palette, radius, spacing } from '@/theme';
import { compact, percentOff, perUnit, rupees } from '@/utils/format';
import { enter, enterBar, enterHero } from '@/theme/motion';

export function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const p = getProduct(id);
  const insets = useSafeAreaInsets();
  const qty = useQty(p.id);
  const slabs = p.slabs ?? [
    { minQty: 1, price: p.price },
    { minQty: 5, price: Math.round(p.price * 0.985) },
    { minQty: 10, price: Math.round(p.price * 0.97) },
  ];
  const activeSlab = [...slabs].reverse().find((s) => qty >= s.minQty) ?? slabs[0];
  const similar = productsByCategory(p.categoryId).filter((x) => x.id !== p.id);

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 + insets.bottom }} showsVerticalScrollIndicator={false}>
        <LinearGradient colors={[getCategory(p.categoryId).tint, '#fff']} style={styles.hero}>
          <View style={styles.topBar}>
            <PressableScale onPress={() => router.back()} style={styles.round}>
              <Icon name="chevron.down" size={15} color={colors.text} weight="bold" />
            </PressableScale>
            <View style={styles.topRight}>
              <PressableScale haptic="success" style={styles.round}>
                <Icon name="heart" size={16} color={colors.text} weight="bold" />
              </PressableScale>
              <PressableScale style={styles.round}>
                <Icon name="square.and.arrow.up" size={15} color={colors.text} weight="bold" />
              </PressableScale>
            </View>
          </View>
          <Animated.View entering={enterHero()}>
            <Image source={p.image} style={styles.heroImg} contentFit="contain" />
          </Animated.View>
          <View style={styles.dots}>
            {[0, 1, 2].map((i) => (
              <View key={i} style={[styles.dot, i === 0 && styles.dotOn]} />
            ))}
          </View>
        </LinearGradient>

        <Animated.View entering={enter(120)} style={styles.info}>
          <View style={styles.row}>
            <View style={styles.brandPill}>
              <AppText variant="micro" color={colors.primary}>
                {p.brand.toUpperCase()}
              </AppText>
            </View>
            {p.rating ? (
              <View style={styles.rating}>
                <Icon name="star.fill" size={10} color={palette.saffron500} />
                <AppText variant="captionStrong">{p.rating}</AppText>
                <AppText variant="caption" color={colors.textMuted}>
                  ({compact(p.ratingCount ?? 0)})
                </AppText>
              </View>
            ) : null}
          </View>
          <AppText variant="h1" style={styles.name}>
            {p.name}
          </AppText>
          <AppText variant="caption" color={colors.textSecondary}>
            {p.pack}
          </AppText>

          <View style={styles.priceRow}>
            <AppText variant="display">{rupees(activeSlab.price)}</AppText>
            <AppText variant="body" color={colors.textMuted} strike>
              {rupees(p.mrp)}
            </AppText>
            <View style={styles.off}>
              <AppText variant="captionStrong" color="#fff">
                {percentOff(p.mrp, activeSlab.price)}% OFF
              </AppText>
            </View>
          </View>
          <AppText variant="captionStrong" color={colors.primary}>
            Get it for {perUnit(activeSlab.price, p.unitsPerPack)}/pc · MRP {perUnit(p.mrp, p.unitsPerPack)}/pc
          </AppText>
        </Animated.View>

        <Animated.View entering={enter(200)} style={styles.block}>
          <AppText variant="h3" style={styles.blockTitle}>
            Buy more, pay less
          </AppText>
          <View style={styles.slabs}>
            {slabs.map((s) => {
              const on = s === activeSlab;
              return (
                <View key={s.minQty} style={[styles.slab, on && styles.slabOn]}>
                  <AppText variant="micro" color={on ? colors.primary : colors.textSecondary}>
                    {s.minQty}+ packs
                  </AppText>
                  <AppText variant="price" color={on ? colors.primary : colors.text}>
                    {rupees(s.price)}
                  </AppText>
                  <AppText variant="micro" color={colors.textMuted}>
                    {perUnit(s.price, p.unitsPerPack)}/pc
                  </AppText>
                  {on ? (
                    <View style={styles.slabCheck}>
                      <Icon name="checkmark" size={8} color="#fff" weight="heavy" />
                    </View>
                  ) : null}
                </View>
              );
            })}
          </View>
        </Animated.View>

        <Animated.View entering={enter(280)} style={styles.perks}>
          {[
            { icon: 'chart.line.uptrend.xyaxis', title: `${p.margin ?? 14}% margin`, sub: 'on MRP' },
            { icon: 'bolt.fill', title: '60 min', sub: 'delivery' },
            { icon: 'arrow.uturn.left', title: 'Easy', sub: 'returns' },
            { icon: 'doc.text.fill', title: 'GST', sub: 'invoice' },
          ].map((k) => (
            <View key={k.title} style={styles.perk}>
              <View style={styles.perkIcon}>
                <Icon name={k.icon} size={15} color={colors.primary} />
              </View>
              <AppText variant="captionStrong">{k.title}</AppText>
              <AppText variant="micro" color={colors.textMuted}>
                {k.sub}
              </AppText>
            </View>
          ))}
        </Animated.View>

        <View style={styles.similar}>
          <AppText variant="h2" style={styles.similarTitle}>
            Similar products
          </AppText>
          <ProductRail products={similar} />
        </View>
      </ScrollView>

      <Animated.View entering={enterBar(150)} style={[styles.bottom, { paddingBottom: insets.bottom + spacing.md }]}>
        <View style={styles.flex}>
          <AppText variant="caption" color={colors.textSecondary}>
            {qty ? `${qty} × ${rupees(activeSlab.price)}` : p.pack}
          </AppText>
          <AppText variant="h2">{rupees(activeSlab.price * Math.max(qty, 1))}</AppText>
        </View>
        <AddButton productId={p.id} size="lg" />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  flex: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  hero: { paddingTop: spacing.lg, paddingBottom: spacing.lg, alignItems: 'center' },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignSelf: 'stretch', paddingHorizontal: spacing.lg },
  topRight: { flexDirection: 'row', gap: spacing.sm },
  round: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(15,23,42,0.1)' },
  heroImg: { width: 240, height: 240, marginTop: spacing.sm },
  dots: { flexDirection: 'row', gap: 5, marginTop: spacing.md },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: palette.ink300 },
  dotOn: { width: 18, backgroundColor: colors.text },
  info: { paddingHorizontal: spacing.lg, gap: 4 },
  brandPill: { backgroundColor: colors.primarySoft, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  rating: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  name: { marginTop: 6 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.md },
  off: { backgroundColor: palette.mint500, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  block: { marginTop: spacing.xl, paddingHorizontal: spacing.lg },
  blockTitle: { marginBottom: spacing.sm },
  slabs: { flexDirection: 'row', gap: spacing.sm },
  slab: { flex: 1, borderWidth: 1.2, borderColor: colors.border, borderRadius: radius.md, padding: spacing.md, gap: 2 },
  slabOn: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  slabCheck: { position: 'absolute', top: -7, right: -7, width: 18, height: 18, borderRadius: 9, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#fff' },
  perks: { flexDirection: 'row', marginTop: spacing.xl, marginHorizontal: spacing.lg, backgroundColor: colors.surfaceMuted, borderRadius: radius.lg, paddingVertical: spacing.lg },
  perk: { flex: 1, alignItems: 'center', gap: 2 },
  perkIcon: { width: 34, height: 34, borderRadius: 17, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  similar: { marginTop: spacing.xxl },
  similarTitle: { paddingHorizontal: spacing.lg, marginBottom: spacing.md },
  bottom: { position: 'absolute', left: 0, right: 0, bottom: 0, flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.lg, paddingTop: spacing.md, backgroundColor: '#fff', borderTopWidth: 1, borderColor: colors.borderSoft, boxShadow: '0 -6px 20px rgba(15,23,42,0.06)' },
});
