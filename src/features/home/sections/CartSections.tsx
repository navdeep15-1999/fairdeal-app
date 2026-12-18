import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Card, Gutter } from '@/components/ui/Layout';
import { Pill } from '@/components/ui/Pill';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { getProduct } from '@/data/products';
import { haptics } from '@/hooks/useHaptics';
import { addLines, summarize } from '@/store/cart';
import { colors, gradients, layout, palette, radius } from '@/theme';
import type { CartLine, Persona } from '@/types';
import { rupees } from '@/utils/format';

/** Overlapping product thumbnails. One size scale for the whole app. */
export function Thumbs({ lines, max = 4, size = 44 }: { lines: CartLine[]; max?: number; size?: number }) {
  const extra = lines.length - max;
  return (
    <View style={styles.thumbs}>
      {lines.slice(0, max).map((l, i) => (
        <View key={l.productId} style={[styles.thumb, { width: size, height: size, marginLeft: i === 0 ? 0 : -10, zIndex: max - i }]}>
          <Image source={getProduct(l.productId).image} style={{ width: size - 12, height: size - 12 }} contentFit="contain" />
        </View>
      ))}
      {extra > 0 ? (
        <View style={[styles.thumb, styles.more, { width: size, height: size, marginLeft: -10 }]}>
          <AppText variant="captionStrong" color={colors.primary}>
            +{extra}
          </AppText>
        </View>
      ) : null}
    </View>
  );
}

function IconBadge({ name, color = colors.primary, bg = colors.primarySoft }: { name: string; color?: string; bg?: string }) {
  return (
    <View style={[styles.iconBadge, { backgroundColor: bg }]}>
      <Icon name={name} size={18} color={color} />
    </View>
  );
}

/** Unfinished cart from a previous session, pushed to the top of the page. */
export function ResumeCart({ persona }: { persona: Persona }) {
  const draft = persona.draftCart!;
  const { count, total } = summarize(draft.lines);

  return (
    <Gutter>
      <Card style={styles.resume}>
        <View style={styles.row}>
          <IconBadge name="cart.fill" />
          <View style={styles.flex}>
            <AppText variant="h3">You left {draft.lines.length} products in your cart</AppText>
            <AppText variant="caption" color={colors.textSecondary}>
              {count} packs · saved {draft.savedAgo} · prices locked
            </AppText>
          </View>
        </View>
        <View style={[styles.rowBetween, styles.mtLg]}>
          <Thumbs lines={draft.lines} />
          <Button
            label={`Resume · ${rupees(total)}`}
            trailing="arrow.right"
            haptic={false}
            onPress={() => {
              haptics.success();
              addLines(draft.lines);
              router.push('/cart');
            }}
          />
        </View>
      </Card>
    </Gutter>
  );
}

/** Predicted restock basket — one tap to fill the cart. */
export function SmartCart({ persona }: { persona: Persona }) {
  const smart = persona.smartCart!;
  const { count, total, mrp } = summarize(smart.lines);

  return (
    <Gutter>
      <LinearGradient colors={gradients.brandDeep} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.feature}>
        <View style={[styles.orb, { width: 220, height: 220, right: -80, top: -100 }]} />
        <Pill label={`SMART CART · ${smart.cadence.toUpperCase()}`} icon="sparkles" bg="rgba(255,255,255,0.14)" fg={palette.saffron400} caps />
        <AppText variant="h2" color="#fff" style={styles.mtSm}>
          {smart.title}
        </AppText>
        <AppText variant="caption" color="rgba(255,255,255,0.75)">
          {smart.subtitle}
        </AppText>

        <View style={[styles.tileRow, styles.mtLg]}>
          {smart.lines.slice(0, 4).map((l) => (
            <View key={l.productId} style={styles.whiteTile}>
              <Image source={getProduct(l.productId).image} style={styles.tileImg} contentFit="contain" />
              <View style={styles.qtyBubble}>
                <AppText variant="micro" color={colors.primaryDeep}>
                  ×{l.qty}
                </AppText>
              </View>
            </View>
          ))}
        </View>

        <View style={[styles.rowBetween, styles.mtLg]}>
          <View>
            <AppText variant="caption" color="rgba(255,255,255,0.7)">
              {smart.lines.length} products · {count} packs
            </AppText>
            <View style={styles.priceRow}>
              <AppText variant="h2" color="#fff">
                {rupees(total)}
              </AppText>
              <AppText variant="captionStrong" color="#7CF0C2">
                Save {rupees(mrp - total)}
              </AppText>
            </View>
          </View>
          <Button
            label="Add all to cart"
            icon="bolt.fill"
            variant="accent"
            haptic={false}
            onPress={() => {
              haptics.success();
              addLines(smart.lines);
            }}
          />
        </View>
      </LinearGradient>
    </Gutter>
  );
}

/** Last orders, one-tap reorder. */
export function BuyAgain({ persona }: { persona: Persona }) {
  return (
    <View>
      <SectionHeader title="Order again" action="All orders" onAction={() => router.push('/reorder')} />
      <Gutter style={styles.stack}>
        {persona.pastOrders.slice(0, 2).map((o) => (
          <Card key={o.id} style={styles.row}>
            <View style={styles.flex}>
              <AppText variant="h3">{o.placedOn}</AppText>
              <AppText variant="caption" color={colors.textSecondary}>
                {o.lines.length} products · {rupees(o.total)}
              </AppText>
              <View style={styles.mtMd}>
                <Thumbs lines={o.lines} max={3} size={40} />
              </View>
            </View>
            <Button
              label="Reorder"
              icon="arrow.clockwise"
              variant="secondary"
              size="sm"
              haptic={false}
              onPress={() => {
                haptics.success();
                addLines(o.lines);
              }}
            />
          </Card>
        ))}
      </Gutter>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: layout.gap },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: layout.gap },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  stack: { gap: layout.gap },
  mtSm: { marginTop: 8 },
  mtMd: { marginTop: layout.gap },
  mtLg: { marginTop: layout.cardPadding },
  thumbs: { flexDirection: 'row', alignItems: 'center' },
  thumb: { borderRadius: radius.md, backgroundColor: '#fff', borderWidth: 1.5, borderColor: colors.borderSoft, alignItems: 'center', justifyContent: 'center' },
  more: { backgroundColor: colors.primarySoft },
  iconBadge: { width: 40, height: 40, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  resume: { borderWidth: 1, borderColor: colors.primaryBorder },
  feature: { borderRadius: layout.cardRadius, padding: layout.cardPadding, overflow: 'hidden' },
  orb: { position: 'absolute', borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.07)' },
  tileRow: { flexDirection: 'row', gap: layout.gapSm },
  whiteTile: { flex: 1, aspectRatio: 1, backgroundColor: '#fff', borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  tileImg: { width: '72%', height: '72%' },
  qtyBubble: { position: 'absolute', top: -6, right: -6, backgroundColor: palette.saffron400, borderRadius: 999, paddingHorizontal: 6, paddingVertical: 2, borderWidth: 2, borderColor: palette.blue600 },
});
