import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

import { ScreenHeader } from '@/components/navigation/ScreenHeader';
import { AppText } from '@/components/ui/AppText';
import { Icon } from '@/components/ui/Icon';
import { getProduct } from '@/data/products';
import { useSession } from '@/store/session';
import { colors, gradients, layout, palette, radius, shadow, spacing } from '@/theme';
import type { PastOrder } from '@/types';
import { rupees } from '@/utils/format';
import { enter, stagger } from '@/theme/motion';

const STATUS = {
  delivered: { label: 'Delivered', color: palette.mint700, bg: palette.mint50, icon: 'checkmark.circle.fill' },
  onTheWay: { label: 'On the way', color: colors.primary, bg: colors.primarySoft, icon: 'shippingbox.fill' },
  processing: { label: 'Packing', color: palette.saffron700, bg: palette.saffron50, icon: 'clock.fill' },
  cancelled: { label: 'Cancelled', color: palette.rose500, bg: palette.rose50, icon: 'xmark.circle.fill' },
};

export function OrdersScreen() {
  const { persona } = useSession();
  const live = persona.pastOrders.find((o) => o.status === 'onTheWay');
  const past = persona.pastOrders.filter((o) => o !== live);

  return (
    <View style={styles.screen}>
      <ScreenHeader title="Orders" subtitle={persona.storeName} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {live ? <LiveOrder order={live} /> : null}
        {persona.pastOrders.length === 0 ? (
          <View style={[styles.empty, shadow.card]}>
            <AppText style={styles.emptyEmoji}>📦</AppText>
            <AppText variant="h2">No orders yet</AppText>
            <AppText variant="caption" color={colors.textSecondary} align="center">
              Place your first order and track it live, right here.
            </AppText>
          </View>
        ) : null}
        {past.map((o, i) => {
          const s = STATUS[o.status];
          return (
            <Animated.View key={o.id} entering={enter(stagger(i, 60))} style={[styles.card, shadow.card]}>
              <View style={styles.row}>
                <View style={[styles.status, { backgroundColor: s.bg }]}>
                  <Icon name={s.icon} size={12} color={s.color} />
                  <AppText variant="micro" color={s.color}>
                    {s.label}
                  </AppText>
                </View>
                <AppText variant="micro" color={colors.textMuted}>
                  #{o.id}
                </AppText>
              </View>
              <View style={[styles.row, styles.mt12]}>
                <View style={styles.thumbs}>
                  {o.lines.map((l, j) => (
                    <View key={l.productId} style={[styles.thumb, { marginLeft: j ? -10 : 0 }]}>
                      <Image source={getProduct(l.productId).image} style={styles.thumbImg} contentFit="contain" />
                    </View>
                  ))}
                </View>
                <View style={styles.right}>
                  <AppText variant="price">{rupees(o.total)}</AppText>
                  <AppText variant="micro" color={colors.textSecondary}>
                    {o.placedOn}
                  </AppText>
                </View>
              </View>
              <View style={styles.divider} />
              <View style={styles.row}>
                <AppText variant="caption" color={palette.mint700} style={styles.bold}>
                  You saved {rupees(o.savings)}
                </AppText>
                <View style={styles.row}>
                  <AppText variant="captionStrong" color={colors.primary}>
                    GST invoice
                  </AppText>
                  <Icon name="arrow.down.doc.fill" size={12} color={colors.primary} />
                </View>
              </View>
            </Animated.View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const STEPS = ['Placed', 'Packed', 'On the way', 'Delivered'];

function LiveOrder({ order }: { order: PastOrder }) {
  const x = useSharedValue(0);
  useEffect(() => {
    x.value = withRepeat(withTiming(1, { duration: 1800 }), -1, true);
  }, [x]);
  const truck = useAnimatedStyle(() => ({ transform: [{ translateX: x.value * 6 }] }));

  return (
    <Animated.View entering={enter()}>
      <LinearGradient colors={gradients.brandDeep} style={styles.live}>
        <View style={styles.row}>
          <View>
            <AppText variant="micro" color="#FDE68A" style={styles.kicker}>
              ARRIVING IN
            </AppText>
            <AppText variant="display" color="#fff">
              18 min
            </AppText>
          </View>
          <Animated.Text style={[styles.truck, truck]}>🛵</Animated.Text>
        </View>
        <View style={styles.steps}>
          {STEPS.map((s, i) => (
            <View key={s} style={styles.step}>
              <View style={[styles.stepDot, i <= 2 && styles.stepDotOn]}>{i <= 2 ? <Icon name="checkmark" size={9} color={colors.primary} weight="heavy" /> : null}</View>
              {i < STEPS.length - 1 ? <View style={[styles.stepLine, i < 2 && styles.stepLineOn]} /> : null}
            </View>
          ))}
        </View>
        <View style={styles.stepLabels}>
          {STEPS.map((s) => (
            <AppText key={s} variant="micro" color="rgba(255,255,255,0.8)" style={styles.stepLabel}>
              {s}
            </AppText>
          ))}
        </View>
        <AppText variant="caption" color="rgba(255,255,255,0.75)" style={styles.mt12}>
          #{order.id} · {order.lines.length} items · {rupees(order.total)}
        </AppText>
      </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { paddingHorizontal: layout.gutter, paddingBottom: 170, gap: layout.gap },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 6 },
  mt12: { marginTop: 12 },
  bold: { fontWeight: '700' },
  kicker: { letterSpacing: 1 },
  empty: { backgroundColor: '#fff', borderRadius: radius.xl, padding: spacing.xxl, alignItems: 'center', gap: 6 },
  emptyEmoji: { fontSize: 48, lineHeight: 58 },
  card: { backgroundColor: '#fff', borderRadius: layout.cardRadius, padding: layout.cardPadding },
  status: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999 },
  thumbs: { flexDirection: 'row' },
  thumb: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#fff', borderWidth: 1.5, borderColor: colors.borderSoft, alignItems: 'center', justifyContent: 'center' },
  thumbImg: { width: 32, height: 32 },
  right: { alignItems: 'flex-end' },
  divider: { height: 1, backgroundColor: colors.borderSoft, marginVertical: layout.gap },
  live: { borderRadius: layout.cardRadius, padding: layout.cardPadding },
  truck: { fontSize: 44, lineHeight: 54 },
  steps: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.lg },
  step: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  stepDot: { width: 18, height: 18, borderRadius: 9, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' },
  stepDotOn: { backgroundColor: '#fff' },
  stepLine: { flex: 1, height: 3, backgroundColor: 'rgba(255,255,255,0.25)', marginHorizontal: 4, borderRadius: 2 },
  stepLineOn: { backgroundColor: '#fff' },
  stepLabels: { flexDirection: 'row', marginTop: 6 },
  stepLabel: { flex: 1 },
});
