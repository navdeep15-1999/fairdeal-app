import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenHeader } from '@/components/navigation/ScreenHeader';
import { ProductRail } from '@/components/product/ProductRail';
import { AddButton } from '@/components/ui/AddButton';
import { AppText } from '@/components/ui/AppText';
import { Icon } from '@/components/ui/Icon';
import { PressableScale } from '@/components/ui/PressableScale';
import { getProduct, productsByTag } from '@/data/products';
import { haptics } from '@/hooks/useHaptics';
import { clearCart, summarize, useCartLines } from '@/store/cart';
import { useSession } from '@/store/session';
import { colors, glow, layout, palette, radius, shadow, spacing } from '@/theme';
import { rupees } from '@/utils/format';
import { enter, enterFade, enterHero, layoutEase } from '@/theme/motion';

const FREE_DELIVERY_AT = 5000;

export function CartScreen() {
  const insets = useSafeAreaInsets();
  const lines = useCartLines();
  const { persona, location } = useSession();
  const { count, total, mrp } = summarize(lines);
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);
  const toFree = Math.max(0, FREE_DELIVERY_AT - total);
  const delivery = toFree > 0 ? 49 : 0;

  if (placed) return <OrderPlaced eta={location.eta} />;

  return (
    <View style={styles.screen}>
      <ScreenHeader modal title="Your cart" subtitle={count ? `${count} packs · delivering to ${persona.storeName}` : undefined} />
      {count === 0 ? (
        <Animated.View entering={enterFade()} style={styles.empty}>
          <AppText style={styles.emptyEmoji}>🛒</AppText>
          <AppText variant="h2">Your cart is empty</AppText>
          <AppText variant="caption" color={colors.textSecondary}>
            Add products and they will show up here
          </AppText>
          <PressableScale onPress={() => router.back()} style={styles.browse}>
            <AppText variant="bodyStrong" color="#fff">
              Browse products
            </AppText>
          </PressableScale>
        </Animated.View>
      ) : (
        <>
          <ScrollView contentContainerStyle={{ paddingBottom: 140 + insets.bottom }} showsVerticalScrollIndicator={false}>
            <View style={styles.pad}>
              <View style={[styles.freeBar, toFree === 0 && styles.freeDone]}>
                <Icon name={toFree ? 'shippingbox.fill' : 'checkmark.seal.fill'} size={16} color={toFree ? colors.primary : palette.mint700} />
                <View style={styles.flex}>
                  <AppText variant="captionStrong" color={toFree ? colors.text : palette.mint700}>
                    {toFree ? `Add ${rupees(toFree)} more for free delivery` : 'Yay! Free delivery unlocked'}
                  </AppText>
                  <View style={styles.track}>
                    <Animated.View layout={layoutEase} style={[styles.fill, { width: `${Math.min(100, (total / FREE_DELIVERY_AT) * 100)}%` }, toFree === 0 && styles.fillDone]} />
                  </View>
                </View>
              </View>

              <View style={[styles.card, shadow.card]}>
                <View style={styles.etaRow}>
                  <View style={styles.etaIcon}>
                    <Icon name="bolt.fill" size={14} color={palette.saffron700} />
                  </View>
                  <View>
                    <AppText variant="h3">Delivery in {location.eta} minutes</AppText>
                    <AppText variant="micro" color={colors.textSecondary}>
                      Shipment of {lines.length} products
                    </AppText>
                  </View>
                </View>
                {lines.map((l) => {
                  const p = getProduct(l.productId);
                  return (
                    <Animated.View key={l.productId} layout={layoutEase} entering={enter()} exiting={FadeOut.duration(180)} style={styles.line}>
                      <View style={styles.lineImg}>
                        <Image source={p.image} style={styles.img} contentFit="contain" />
                      </View>
                      <View style={styles.flex}>
                        <AppText variant="caption" numberOfLines={2} style={styles.lineName}>
                          {p.name}
                        </AppText>
                        <AppText variant="micro" color={colors.textSecondary}>
                          {p.pack}
                        </AppText>
                      </View>
                      <View style={styles.lineRight}>
                        <AddButton productId={p.id} size="sm" />
                        <AppText variant="captionStrong">{rupees(p.price * l.qty)}</AppText>
                      </View>
                    </Animated.View>
                  );
                })}
              </View>
            </View>

            <AppText variant="h2" style={styles.railTitle}>
              Don't miss these
            </AppText>
            <ProductRail products={productsByTag('highMargin')} showMargin />

            <View style={styles.pad}>
              <View style={[styles.card, shadow.card, styles.mt]}>
                <AppText variant="h3" style={styles.mb8}>
                  Bill details
                </AppText>
                <BillRow label="Items total (MRP)" value={rupees(mrp)} />
                <BillRow label="Wholesale discount" value={`− ${rupees(mrp - total)}`} green />
                <BillRow label="Delivery fee" value={delivery ? rupees(delivery) : 'FREE'} green={!delivery} />
                <View style={styles.divider} />
                <BillRow label="To pay" value={rupees(total + delivery)} strong />
                <View style={styles.saved}>
                  <AppText variant="captionStrong" color={palette.mint700}>
                    🎉 You're saving {rupees(mrp - total)} on this order
                  </AppText>
                </View>
              </View>
              <PressableScale haptic="warning" onPress={clearCart} style={styles.clear}>
                <AppText variant="captionStrong" color={colors.textSecondary}>
                  Clear cart
                </AppText>
              </PressableScale>
            </View>
          </ScrollView>

          <View style={[styles.bottom, { paddingBottom: insets.bottom + spacing.md }]}>
            <View style={styles.payWith}>
              <Icon name={persona.credit ? 'creditcard.fill' : 'banknote.fill'} size={14} color={colors.textSecondary} />
              <View>
                <AppText variant="micro" color={colors.textMuted}>
                  PAY USING
                </AppText>
                <AppText variant="captionStrong">{persona.credit ? 'Pay Later' : 'Cash / UPI'}</AppText>
              </View>
            </View>
            <PressableScale
              haptic={false}
              disabled={placing}
              onPress={() => {
                haptics.heavy();
                setPlacing(true);
                setTimeout(() => {
                  haptics.success();
                  clearCart();
                  setPlaced(true);
                }, 1400);
              }}
              style={styles.place}>
              {placing ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <>
                  <View>
                    <AppText variant="bodyStrong" color="#fff">
                      {rupees(total + delivery)}
                    </AppText>
                    <AppText variant="micro" color="rgba(255,255,255,0.8)">
                      TOTAL
                    </AppText>
                  </View>
                  <View style={styles.placeRight}>
                    <AppText variant="bodyStrong" color="#fff">
                      Place order
                    </AppText>
                    <Icon name="chevron.right" size={12} color="#fff" weight="bold" />
                  </View>
                </>
              )}
            </PressableScale>
          </View>
        </>
      )}
    </View>
  );
}

function BillRow({ label, value, green, strong }: { label: string; value: string; green?: boolean; strong?: boolean }) {
  return (
    <View style={styles.billRow}>
      <AppText variant={strong ? 'bodyStrong' : 'caption'} color={strong ? colors.text : colors.textSecondary}>
        {label}
      </AppText>
      <AppText variant={strong ? 'bodyStrong' : 'captionStrong'} color={green ? palette.mint700 : colors.text}>
        {value}
      </AppText>
    </View>
  );
}

function OrderPlaced({ eta }: { eta: number }) {
  return (
    <View style={[styles.screen, styles.placedWrap]}>
      <Animated.View entering={enterHero()} style={styles.tick}>
        <Icon name="checkmark" size={46} color="#fff" weight="heavy" />
      </Animated.View>
      <Animated.View entering={enter(300)} style={styles.placedCopy}>
        <AppText variant="display" align="center">
          Order placed!
        </AppText>
        <AppText variant="body" color={colors.textSecondary} align="center">
          Arriving at your store in {eta} minutes
        </AppText>
      </Animated.View>
      <Animated.View entering={enter(450)}>
        <PressableScale onPress={() => router.dismissTo('/orders')} style={styles.browse}>
          <AppText variant="bodyStrong" color="#fff">
            Track order
          </AppText>
        </PressableScale>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  pad: { paddingHorizontal: layout.gutter },
  flex: { flex: 1 },
  mt: { marginTop: layout.sectionGap },
  mb8: { marginBottom: 8 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 6, paddingBottom: 80 },
  emptyEmoji: { fontSize: 56, lineHeight: 66 },
  browse: { marginTop: layout.cardPadding, backgroundColor: colors.primary, height: layout.control.lg, justifyContent: 'center', paddingHorizontal: 24, borderRadius: radius.md, boxShadow: glow.primarySoft },
  freeBar: { flexDirection: 'row', alignItems: 'center', gap: layout.gap, backgroundColor: colors.primarySoft, padding: layout.gap, borderRadius: layout.tileRadius, marginBottom: layout.gap },
  freeDone: { backgroundColor: palette.mint50 },
  track: { height: 5, backgroundColor: 'rgba(14,110,252,0.15)', borderRadius: 3, marginTop: 6, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: colors.primary, borderRadius: 3 },
  fillDone: { backgroundColor: palette.mint500 },
  card: { backgroundColor: '#fff', borderRadius: layout.cardRadius, padding: layout.cardPadding },
  etaRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.sm },
  etaIcon: { width: 34, height: 34, borderRadius: 12, backgroundColor: palette.saffron50, alignItems: 'center', justifyContent: 'center' },
  line: { flexDirection: 'row', alignItems: 'center', gap: layout.gap, paddingVertical: layout.gap, borderTopWidth: 1, borderColor: colors.borderSoft },
  lineImg: { width: 56, height: 56, borderRadius: radius.md, backgroundColor: colors.tile, alignItems: 'center', justifyContent: 'center' },
  img: { width: 42, height: 42 },
  lineName: { fontWeight: '600' },
  lineRight: { alignItems: 'flex-end', gap: 6 },
  railTitle: { paddingHorizontal: layout.gutter, marginTop: layout.sectionGap, marginBottom: layout.headerGap },
  billRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 5 },
  divider: { height: 1, backgroundColor: colors.borderSoft, marginVertical: 6 },
  saved: { backgroundColor: palette.mint50, borderRadius: radius.sm, padding: spacing.sm, marginTop: spacing.sm, alignItems: 'center' },
  clear: { alignSelf: 'center', padding: spacing.lg },
  bottom: { position: 'absolute', left: 0, right: 0, bottom: 0, flexDirection: 'row', alignItems: 'center', gap: layout.gap, paddingHorizontal: layout.gutter, paddingTop: layout.gap, backgroundColor: '#fff', boxShadow: '0 -6px 20px rgba(15,23,42,0.08)' },
  payWith: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  place: { flex: 1, height: layout.control.lg + 4, borderRadius: radius.md, backgroundColor: colors.primary, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: layout.cardPadding, boxShadow: glow.primarySoft },
  placeRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  placedWrap: { alignItems: 'center', justifyContent: 'center', gap: spacing.xl, backgroundColor: '#fff' },
  tick: { width: 104, height: 104, borderRadius: 52, backgroundColor: palette.mint500, alignItems: 'center', justifyContent: 'center', boxShadow: '0 16px 40px rgba(18,162,107,0.4)' },
  placedCopy: { gap: 6, paddingHorizontal: spacing.xxl },
});
