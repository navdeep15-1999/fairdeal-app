import { Image } from 'expo-image';
import { router } from 'expo-router';
import { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { AddButton } from '@/components/ui/AddButton';
import { AppText } from '@/components/ui/AppText';
import { Icon } from '@/components/ui/Icon';
import { PressableScale } from '@/components/ui/PressableScale';
import { colors, layout, palette, shadow } from '@/theme';
import type { Product } from '@/types';
import { percentOff, perUnit, rupees } from '@/utils/format';

type Props = { product: Product; width?: number; showMargin?: boolean; /** Fill the parent instead of a fixed width (grids). */ fluid?: boolean };

const TAG_LABEL: Record<string, { label: string; bg: string; fg: string }> = {
  bestseller: { label: 'Bestseller', bg: palette.saffron100, fg: palette.saffron700 },
  priceDrop: { label: 'Price drop', bg: palette.mint50, fg: palette.mint700 },
  highMargin: { label: 'High margin', bg: palette.mint50, fg: palette.mint700 },
  trending: { label: 'Trending', bg: palette.rose50, fg: palette.rose500 },
  new: { label: 'New', bg: palette.violet50, fg: palette.violet700 },
  limited: { label: 'Limited', bg: palette.violet50, fg: palette.violet700 },
};

export const ProductCard = memo(function ProductCard({ product, width = 148, showMargin, fluid }: Props) {
  const off = percentOff(product.mrp, product.price);
  const tag = product.tags?.[0] ? TAG_LABEL[product.tags[0]] : undefined;
  const isDrop = product.tags?.includes('priceDrop');

  return (
    <PressableScale
      scaleTo={0.97}
      haptic={false}
      onPress={() => router.push({ pathname: '/product/[id]', params: { id: product.id } })}
      style={[styles.card, fluid ? styles.fluid : { width }]}>
      <View style={styles.imageTile}>
        <Image source={product.image} style={styles.image} contentFit="contain" transition={200} />
        {off > 0 ? (
          <View style={styles.offBadge}>
            <AppText variant="micro" color="#fff" style={styles.offText}>
              {off}%{'\n'}OFF
            </AppText>
          </View>
        ) : null}
        <View style={styles.addWrap}>
          <AddButton productId={product.id} size="sm" />
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.packChip}>
          <AppText variant="micro" color={colors.textSecondary} numberOfLines={1}>
            {product.pack}
          </AppText>
        </View>

        <View style={styles.priceRow}>
          <View style={isDrop ? styles.priceHighlight : undefined}>
            <AppText variant="price">{rupees(product.price)}</AppText>
          </View>
          <AppText variant="caption" color={colors.textMuted} strike>
            {rupees(product.mrp)}
          </AppText>
        </View>

        <AppText variant="caption" color={colors.text} numberOfLines={2} style={styles.name}>
          {product.name}
        </AppText>

        <AppText variant="micro" color={colors.primary} style={styles.perUnit}>
          Get it for {perUnit(product.price, product.unitsPerPack)}/pc
        </AppText>

        {showMargin && product.margin ? (
          <View style={styles.marginRow}>
            <Icon name="chart.line.uptrend.xyaxis" size={10} color={palette.mint700} />
            <AppText variant="micro" color={palette.mint700}>
              {product.margin}% margin
            </AppText>
          </View>
        ) : tag ? (
          <View style={[styles.tag, { backgroundColor: tag.bg }]}>
            <AppText variant="micro" color={tag.fg}>
              {tag.label}
            </AppText>
          </View>
        ) : null}
      </View>
    </PressableScale>
  );
});

/** Card frame (6) + body inset (6) = 12pt of breathing room for all text, matching layout.gap. */
const INSET = 6;
const BODY_X = layout.gap - INSET;

const styles = StyleSheet.create({
  /** Framed card: INSET around the image well, INSET + BODY_X on the text, so nothing touches the edge. */
  card: {
    backgroundColor: colors.surface,
    borderRadius: layout.tileRadius,
    padding: INSET,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    ...shadow.card,
  },
  fluid: { flex: 1 },
  imageTile: {
    height: 128,
    borderRadius: layout.tileRadius - INSET,
    backgroundColor: colors.tile,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },
  image: { width: '76%', height: '80%' },
  offBadge: {
    position: 'absolute',
    top: 0,
    left: 10,
    backgroundColor: colors.primary,
    paddingHorizontal: 5,
    paddingTop: 3,
    paddingBottom: 5,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
  },
  offText: { textAlign: 'center', fontSize: 9, lineHeight: 10, fontWeight: '800' },
  addWrap: { position: 'absolute', right: 6, bottom: -14 },
  body: { paddingTop: 22, paddingHorizontal: BODY_X, paddingBottom: BODY_X, gap: 5 },
  packChip: { alignSelf: 'flex-start', backgroundColor: '#FFF4D1', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 4, maxWidth: '100%' },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  priceHighlight: { backgroundColor: palette.saffron400, paddingHorizontal: 4, borderRadius: 4 },
  name: { minHeight: 32, fontWeight: '600' },
  perUnit: { fontWeight: '700' },
  tag: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 4 },
  marginRow: { flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-start', backgroundColor: palette.mint50, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 4 },
});
