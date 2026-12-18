import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withSequence, withTiming } from 'react-native-reanimated';

import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Card, Gutter } from '@/components/ui/Layout';
import { Pill } from '@/components/ui/Pill';
import { PressableScale } from '@/components/ui/PressableScale';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { starterKits } from '@/data/catalog';
import { getProducts } from '@/data/products';
import { haptics } from '@/hooks/useHaptics';
import { addLines } from '@/store/cart';
import { colors, layout, palette, radius, shadow } from '@/theme';
import type { Location, Persona } from '@/types';
import { rupees } from '@/utils/format';

export function WelcomeOffer() {
  return (
    <Gutter>
      <Card padded={false} style={styles.coupon}>
        <View style={styles.couponLeft}>
          <AppText variant="micro" color={palette.violet700} style={styles.caps}>
            FIRST ORDER
          </AppText>
          <AppText variant="display" color={palette.violet700}>
            ₹300
          </AppText>
          <AppText variant="micro" color={palette.violet700} style={styles.caps}>
            OFF
          </AppText>
        </View>
        <View style={styles.perforation}>
          {Array.from({ length: 9 }).map((_, i) => (
            <View key={i} style={styles.perfDot} />
          ))}
        </View>
        <View style={styles.couponRight}>
          <AppText variant="h3">Welcome, new partner!</AppText>
          <AppText variant="caption" color={colors.textSecondary}>
            Min. order ₹2,000 · valid for 7 days
          </AppText>
          <View style={[styles.row, styles.mtMd]}>
            <View style={styles.code}>
              <AppText variant="captionStrong" color={palette.violet700} style={styles.codeText}>
                FIRST300
              </AppText>
            </View>
            <Button label="Apply" variant="violet" size="sm" haptic="success" />
          </View>
        </View>
      </Card>
    </Gutter>
  );
}

const STEPS = [
  { icon: 'cart.fill', title: 'Order at wholesale', body: '1,000+ FMCG brands, no middlemen', color: palette.blue500 },
  { icon: 'shippingbox.fill', title: 'Delivered in 60 min', body: 'Straight to your shop counter', color: palette.saffron500 },
  { icon: 'indianrupeesign.circle.fill', title: 'Earn better margins', body: 'Up to 21% on every case', color: palette.mint500 },
];

export function HowItWorks() {
  return (
    <View>
      <SectionHeader title="How Fairdeal works" />
      <Gutter>
        <Card>
          {STEPS.map((s, i) => (
            <View key={s.title} style={styles.step}>
              <View style={styles.stepRail}>
                <View style={[styles.iconBadge, { backgroundColor: s.color + '1F' }]}>
                  <Icon name={s.icon} size={18} color={s.color} />
                </View>
                {i < STEPS.length - 1 ? <View style={styles.stepLine} /> : null}
              </View>
              <View style={[styles.flex, i < STEPS.length - 1 && styles.stepGap]}>
                <AppText variant="micro" color={colors.textMuted} style={styles.caps}>
                  STEP {i + 1}
                </AppText>
                <AppText variant="h3">{s.title}</AppText>
                <AppText variant="caption" color={colors.textSecondary}>
                  {s.body}
                </AppText>
              </View>
            </View>
          ))}
        </Card>
      </Gutter>
    </View>
  );
}

export function StarterKits() {
  return (
    <View>
      <SectionHeader title="Starter kits for new stores" subtitle="Assortments that sell from day one" />
      <FlatList
        horizontal
        data={starterKits}
        keyExtractor={(k) => k.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.hList}
        renderItem={({ item }) => (
          <PressableScale scaleTo={0.97} style={styles.kit}>
            <LinearGradient colors={item.colors} style={styles.kitArt}>
              <View style={styles.kitGrid}>
                {getProducts(item.productIds).map((p) => (
                  <View key={p.id} style={styles.kitCell}>
                    <Image source={p.image} style={styles.kitImg} contentFit="contain" />
                  </View>
                ))}
              </View>
            </LinearGradient>
            <View style={styles.kitBody}>
              <AppText variant="h3">{item.title}</AppText>
              <AppText variant="caption" color={colors.textSecondary}>
                {item.items} products · save {rupees(item.saving)}
              </AppText>
              <View style={[styles.rowBetween, styles.mtMd]}>
                <AppText variant="price">{rupees(item.price)}</AppText>
                <Button
                  label="Add kit"
                  size="sm"
                  haptic={false}
                  onPress={() => {
                    haptics.success();
                    addLines(item.productIds.map((productId) => ({ productId, qty: 1 })));
                  }}
                />
              </View>
            </View>
          </PressableScale>
        )}
      />
    </View>
  );
}

/** Loyalty / cashback progress. */
export function Milestone({ persona }: { persona: Persona }) {
  const tier = persona.tier!;
  const isNew = persona.ordersPlaced === 0;
  const progress = useSharedValue(0);
  const shine = useSharedValue(-1);

  useEffect(() => {
    progress.value = withDelay(300, withTiming(isNew ? 0.08 : tier.progress, { duration: 1200, easing: Easing.out(Easing.cubic) }));
    shine.value = withRepeat(withSequence(withTiming(1, { duration: 1400 }), withTiming(-1, { duration: 0 }), withDelay(1600, withTiming(-1, { duration: 0 }))), -1);
  }, [isNew, progress, shine, tier.progress]);

  const fill = useAnimatedStyle(() => ({ width: `${progress.value * 100}%` }));
  const shineStyle = useAnimatedStyle(() => ({ transform: [{ translateX: shine.value * 160 }, { rotate: '25deg' }] }));

  return (
    <Gutter>
      <LinearGradient colors={['#FFF6DB', '#FFE7A3']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.feature, styles.row]}>
        <View style={styles.coin}>
          <AppText style={styles.coinText}>₹</AppText>
          <Animated.View style={[styles.coinShine, shineStyle]} />
        </View>
        <View style={styles.flex}>
          <AppText variant="micro" color={palette.saffron700} style={styles.caps}>
            {isNew ? 'CASHBACK DHAMAKA' : tier.name.toUpperCase()}
          </AppText>
          <AppText variant="h3">{isNew ? 'Earn ₹100 on 5 orders' : tier.nextReward}</AppText>
          <View style={styles.track}>
            <Animated.View style={[styles.fill, fill]} />
          </View>
          <AppText variant="micro" color={colors.textSecondary} style={styles.mtXs}>
            {isNew ? '0 of 5 orders · starts with your first order' : `${Math.round(tier.progress * 100)}% there · keep ordering this month`}
          </AppText>
        </View>
        <Icon name="chevron.right" size={12} color={palette.saffron700} weight="bold" />
      </LinearGradient>
    </Gutter>
  );
}

export function CreditLine({ persona }: { persona: Persona }) {
  const c = persona.credit!;
  const urgent = c.dueInDays <= 3;
  return (
    <Gutter>
      <Card>
        <View style={styles.row}>
          <View style={[styles.iconBadge, { backgroundColor: colors.primarySoft }]}>
            <Icon name="creditcard.fill" size={18} color={colors.primary} />
          </View>
          <View style={styles.flex}>
            <AppText variant="caption" color={colors.textSecondary}>
              Fairdeal Pay Later
            </AppText>
            <AppText variant="h2">{rupees(c.limit - c.used)} available</AppText>
          </View>
          <Pill label={`Due in ${c.dueInDays}d`} bg={urgent ? palette.rose50 : palette.mint50} fg={urgent ? palette.rose500 : palette.mint700} />
        </View>
        <View style={styles.creditTrack}>
          <View style={[styles.creditUsed, { width: `${(c.used / c.limit) * 100}%` }]} />
        </View>
        <View style={[styles.rowBetween, styles.mtMd]}>
          <AppText variant="caption" color={colors.textSecondary}>
            Used {rupees(c.used)} of {rupees(c.limit)}
          </AppText>
          <Button label={`Pay ${rupees(c.used)}`} variant="secondary" size="sm" />
        </View>
      </Card>
    </Gutter>
  );
}

export function LuckyDraw() {
  const wiggle = useSharedValue(0);
  useEffect(() => {
    wiggle.value = withRepeat(withSequence(withTiming(-6, { duration: 90 }), withTiming(6, { duration: 90 }), withTiming(0, { duration: 90 }), withDelay(2200, withTiming(0, { duration: 0 }))), -1);
  }, [wiggle]);
  const giftStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${wiggle.value}deg` }] }));

  return (
    <Gutter>
      <LinearGradient colors={['#1E1B4B', '#4C1D95']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.feature, styles.row]}>
        <View style={styles.flex}>
          <Pill label="हर दिन ₹500 · LUCKY DRAW" bg="rgba(255,255,255,0.12)" fg="#FDE68A" caps />
          <AppText variant="h2" color="#fff" style={styles.mtSm}>
            Order ₹4,000+ today,{'\n'}win ₹500 daily
          </AppText>
          <AppText variant="caption" color="rgba(255,255,255,0.7)" style={styles.mtXs}>
            1 winner every day · results at 9 PM
          </AppText>
        </View>
        <Animated.Text style={[styles.bigEmoji, giftStyle]}>🎁</Animated.Text>
      </LinearGradient>
    </Gutter>
  );
}

const SIGNAL_COPY = {
  coldWave: { emoji: '🥶', kicker: 'COLD WAVE · 6°C', title: 'Winter demand is up 38%', body: 'Chyawanprash, cold cream & coffee are flying off shelves', colors: ['#E0F2FE', '#F0F9FF'] as [string, string], ids: ['p-chyawan', 'p-ponds', 'p-bru', 'p-honey'] },
  poorAqi: { emoji: '😷', kicker: 'AQI 312 IN YOUR AREA', title: 'Poor air quality this week', body: 'Shoppers are buying honey, chyawanprash & warm drinks', colors: ['#FDE7DC', '#FFF6F1'] as [string, string], ids: ['p-honey', 'p-chyawan', 'p-horlicks', 'p-vaseline'] },
  weddingSeason: { emoji: '💍', kicker: '14 WEDDINGS NEARBY', title: 'Shaadi season is here', body: 'Bulk cold drinks, sweets and namkeen are in demand', colors: ['#FCE7F3', '#FFF5FA'] as [string, string], ids: ['p-thumsup', 'p-bhujia', 'p-dairymilk', 'p-bisleri'] },
};

/** A section that only appears for locations with a live local signal. */
export function LocalSignal({ signal, location }: { signal: keyof typeof SIGNAL_COPY; location: Location }) {
  const copy = SIGNAL_COPY[signal];
  return (
    <Gutter>
      <LinearGradient colors={copy.colors} style={styles.feature}>
        <View style={styles.row}>
          <View style={styles.flex}>
            <View style={styles.liveRow}>
              <View style={styles.liveDot} />
              <AppText variant="micro" color={colors.text} style={styles.caps}>
                {copy.kicker}
              </AppText>
            </View>
            <AppText variant="h2" style={styles.mtSm}>
              {copy.title}
            </AppText>
            <AppText variant="caption" color={colors.textSecondary}>
              {copy.body}
            </AppText>
          </View>
          <AppText style={styles.bigEmoji}>{copy.emoji}</AppText>
        </View>
        <View style={[styles.tileRow, styles.mtLg]}>
          {getProducts(copy.ids).map((p) => (
            <View key={p.id} style={styles.whiteTile}>
              <Image source={p.image} style={styles.tileImg} contentFit="contain" />
            </View>
          ))}
        </View>
        <AppText variant="micro" color={colors.textMuted} style={styles.mtMd}>
          Based on demand around {location.area}
        </AppText>
      </LinearGradient>
    </Gutter>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: layout.gap },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: layout.gap },
  caps: { letterSpacing: 0.8 },
  mtXs: { marginTop: 4 },
  mtSm: { marginTop: 8 },
  mtMd: { marginTop: layout.gap },
  mtLg: { marginTop: layout.cardPadding },
  hList: { paddingHorizontal: layout.gutter, gap: layout.gap, paddingBottom: 4 },
  feature: { borderRadius: layout.cardRadius, padding: layout.cardPadding, overflow: 'hidden' },
  iconBadge: { width: 40, height: 40, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  bigEmoji: { fontSize: 46, lineHeight: 56 },
  coupon: { flexDirection: 'row', overflow: 'hidden' },
  couponLeft: { width: 104, backgroundColor: palette.violet50, alignItems: 'center', justifyContent: 'center', paddingVertical: layout.cardPadding },
  perforation: { width: 8, justifyContent: 'space-evenly', alignItems: 'center', backgroundColor: palette.violet50 },
  perfDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.bg },
  couponRight: { flex: 1, padding: layout.cardPadding, gap: 2 },
  code: { height: layout.control.sm, justifyContent: 'center', borderWidth: 1.2, borderStyle: 'dashed', borderColor: palette.violet500, borderRadius: radius.md, paddingHorizontal: 12 },
  codeText: { letterSpacing: 1.5 },
  step: { flexDirection: 'row', gap: layout.gap },
  stepRail: { alignItems: 'center' },
  stepLine: { width: 2, flex: 1, backgroundColor: colors.border, marginVertical: 4, minHeight: 12 },
  stepGap: { paddingBottom: layout.cardPadding },
  kit: { width: 228, backgroundColor: '#fff', borderRadius: layout.cardRadius, overflow: 'hidden', ...shadow.card },
  kitArt: { padding: layout.gap },
  kitGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: layout.gapSm },
  kitCell: { width: '47.5%', aspectRatio: 1.3, backgroundColor: '#fff', borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  kitImg: { width: '70%', height: '75%' },
  kitBody: { padding: layout.cardPadding, gap: 2 },
  coin: { width: 52, height: 52, borderRadius: 26, backgroundColor: palette.saffron500, alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: '#FFE08A', overflow: 'hidden' },
  coinText: { fontSize: 24, lineHeight: 30, fontWeight: '900', color: '#fff' },
  coinShine: { position: 'absolute', width: 14, height: 80, backgroundColor: 'rgba(255,255,255,0.55)' },
  track: { height: 8, backgroundColor: 'rgba(183,110,0,0.15)', borderRadius: 4, marginTop: 8, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: palette.saffron500, borderRadius: 4 },
  creditTrack: { height: 6, backgroundColor: colors.primarySoft, borderRadius: 3, marginTop: layout.cardPadding, overflow: 'hidden' },
  creditUsed: { height: '100%', backgroundColor: colors.primary, borderRadius: 3 },
  liveRow: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', backgroundColor: '#fff', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999 },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: palette.rose500 },
  tileRow: { flexDirection: 'row', gap: layout.gapSm },
  whiteTile: { flex: 1, aspectRatio: 1, backgroundColor: '#fff', borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  tileImg: { width: '72%', height: '72%' },
});
