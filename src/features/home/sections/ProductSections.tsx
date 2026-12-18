import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ProductRail } from '@/components/product/ProductRail';
import { AddButton } from '@/components/ui/AddButton';
import { AppText } from '@/components/ui/AppText';
import { Icon } from '@/components/ui/Icon';
import { Grid } from '@/components/ui/Layout';
import { Pill } from '@/components/ui/Pill';
import { PressableScale } from '@/components/ui/PressableScale';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { getProduct, getProducts, productsByCategory, productsByTag } from '@/data/products';
import { useCountdown } from '@/hooks/useTimers';
import { colors, layout, palette, radius, shadow } from '@/theme';
import type { Location, Persona, ProductTag } from '@/types';
import { percentOff, perUnit, rupees } from '@/utils/format';

type RailProps = { title: string; subtitle?: string; tag?: ProductTag; categoryId?: string; accent?: 'mint' };

export function ProductRailSection({ title, subtitle, tag, categoryId, accent }: RailProps) {
  const items = tag ? productsByTag(tag) : categoryId ? productsByCategory(categoryId) : [];
  return (
    <View>
      <SectionHeader
        title={title}
        subtitle={subtitle}
        onAction={() => router.push({ pathname: '/category/[id]', params: { id: categoryId ?? items[0]?.categoryId ?? 'snacks' } })}
      />
      <ProductRail products={items} showMargin={accent === 'mint'} />
    </View>
  );
}

/** Full-bleed tinted band: same vertical padding for every banded section. */
function Band({ colors: tint, children }: { colors: [string, string]; children: React.ReactNode }) {
  return (
    <View style={styles.band}>
      <LinearGradient colors={tint} style={StyleSheet.absoluteFill} />
      {children}
    </View>
  );
}

export function DealOfDay() {
  const { h, m, s } = useCountdown();
  const deals = getProducts(['p-hideseek', 'p-vim', 'p-mentos', 'p-darkfantasy', 'p-frooti']);
  return (
    <Band colors={['#FFF3D1', '#FFFBF0']}>
      <SectionHeader
        title="Deal of the day"
        subtitle="Lowest prices of the week"
        right={
          <View style={styles.timer}>
            <Icon name="clock.fill" size={11} color="#fff" />
            {[h, m, s].map((v, i) => (
              <View key={i} style={styles.timeRow}>
                <View style={styles.timeBox}>
                  <AppText variant="captionStrong" color="#fff" style={styles.mono}>
                    {v}
                  </AppText>
                </View>
                {i < 2 ? (
                  <AppText variant="captionStrong" color="#fff">
                    :
                  </AppText>
                ) : null}
              </View>
            ))}
          </View>
        }
      />
      <ProductRail products={deals} />
    </Band>
  );
}

export function TrendingNearYou({ location }: { location: Location }) {
  return (
    <Band colors={['#FFE6EB', '#FFF7F8']}>
      <View style={styles.trendPill}>
        <Pill label={location.area.toUpperCase()} icon="location.fill" bg="#fff" fg={palette.rose500} caps />
      </View>
      <SectionHeader large title="Trending near you" subtitle={`What stores in ${location.city} restock this week`} right={<AppText style={styles.fire}>🔥</AppText>} />
      <ProductRail products={getProducts(location.trendingIds)} />
    </Band>
  );
}

export function BecauseYouBought({ persona }: { persona: Persona }) {
  const data = persona.becauseYouBought!;
  const anchor = getProduct(data.anchorId);
  return (
    <View>
      <SectionHeader
        title="Pairs well with your order"
        subtitle={`Because you bought ${anchor.name.split(' ').slice(0, 3).join(' ')}`}
        leading={
          <View style={styles.anchor}>
            <Image source={anchor.image} style={styles.anchorImg} contentFit="contain" />
          </View>
        }
      />
      <ProductRail products={getProducts(data.productIds)} />
    </View>
  );
}

/** Two-column grid of price drops. */
export function PriceDrop() {
  const items = productsByTag('priceDrop').slice(0, 4);
  return (
    <View>
      <SectionHeader title="Price drop zone" subtitle="Rates cut in the last 24 hours" onAction={() => router.push('/category/snacks')} />
      <Grid columns={2} style={styles.gutter}>
        {items.map((p) => (
          <PressableScale
            key={p.id}
            haptic={false}
            scaleTo={0.97}
            onPress={() => router.push({ pathname: '/product/[id]', params: { id: p.id } })}
            style={styles.dropCard}>
            <View style={styles.dropBadge}>
              <Pill label={`${percentOff(p.mrp, p.price)}%`} icon="arrow.down" bg={palette.mint500} fg="#fff" />
            </View>
            <Image source={p.image} style={styles.dropImg} contentFit="contain" />
            <AppText variant="caption" numberOfLines={1} style={styles.semibold}>
              {p.name}
            </AppText>
            <AppText variant="micro" color={colors.textSecondary}>
              {perUnit(p.price, p.unitsPerPack)}/pc
            </AppText>
            <View style={styles.dropFoot}>
              <View>
                <AppText variant="price">{rupees(p.price)}</AppText>
                <AppText variant="micro" color={colors.textMuted} strike>
                  {rupees(p.mrp)}
                </AppText>
              </View>
              <AddButton productId={p.id} size="sm" />
            </View>
          </PressableScale>
        ))}
      </Grid>
    </View>
  );
}

const styles = StyleSheet.create({
  gutter: { paddingHorizontal: layout.gutter },
  semibold: { fontWeight: '600' },
  band: { paddingVertical: layout.sectionGap - 4, overflow: 'hidden' },
  timer: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: palette.rose500, paddingHorizontal: 8, paddingVertical: 5, borderRadius: 999 },
  timeRow: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  timeBox: { backgroundColor: 'rgba(0,0,0,0.18)', borderRadius: 4, paddingHorizontal: 3 },
  mono: { fontVariant: ['tabular-nums'] },
  trendPill: { paddingHorizontal: layout.gutter, marginBottom: 8 },
  fire: { fontSize: 40, lineHeight: 48 },
  anchor: { width: 44, height: 44, borderRadius: radius.md, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.borderSoft },
  anchorImg: { width: 34, height: 34 },
  dropCard: { backgroundColor: '#fff', borderRadius: layout.tileRadius, padding: layout.gap, ...shadow.card },
  dropBadge: { position: 'absolute', top: layout.gap, left: layout.gap, zIndex: 2 },
  dropImg: { width: '100%', height: 96, marginBottom: 8 },
  dropFoot: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 8 },
});
