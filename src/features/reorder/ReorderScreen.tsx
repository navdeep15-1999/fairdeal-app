import { Image } from 'expo-image';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { ScreenHeader } from '@/components/navigation/ScreenHeader';
import { ProductCard } from '@/components/product/ProductCard';
import { AppText } from '@/components/ui/AppText';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { Grid } from '@/components/ui/Layout';
import { getProduct, getProducts, productsByTag } from '@/data/products';
import { haptics } from '@/hooks/useHaptics';
import { addLines } from '@/store/cart';
import { useSession } from '@/store/session';
import { colors, layout, radius, shadow } from '@/theme';
import { rupees } from '@/utils/format';
import { enter, stagger } from '@/theme/motion';

export function ReorderScreen() {
  const { persona } = useSession();
  const isNew = persona.pastOrders.length === 0;
  const products = isNew ? productsByTag('bestseller') : getProducts(persona.frequentIds ?? []);

  return (
    <View style={styles.screen}>
      <ScreenHeader title="Reorder" subtitle={isNew ? 'Your buying history will appear here' : `${persona.ordersPlaced} orders · restock in one tap`} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {isNew ? (
          <Animated.View entering={enter()} style={[styles.empty, shadow.card]}>
            <View style={styles.emptyIcon}>
              <Icon name="arrow.clockwise" size={28} color={colors.primary} weight="bold" />
            </View>
            <AppText variant="h2" align="center">
              Reorders get easier with every order
            </AppText>
            <AppText variant="caption" align="center" color={colors.textSecondary} style={styles.mt4}>
              We learn your store's rhythm and build a ready-to-go restock cart for you.
            </AppText>
          </Animated.View>
        ) : (
          persona.pastOrders.map((o, i) => (
            <Animated.View key={o.id} entering={enter(stagger(i, 70))} style={[styles.order, shadow.card]}>
              <View style={styles.orderHead}>
                <View>
                  <AppText variant="h3">{o.placedOn}</AppText>
                  <AppText variant="micro" color={colors.textSecondary}>
                    #{o.id} · saved {rupees(o.savings)}
                  </AppText>
                </View>
                <AppText variant="price">{rupees(o.total)}</AppText>
              </View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.lineRow}>
                {o.lines.map((l) => {
                  const p = getProduct(l.productId);
                  return (
                    <View key={l.productId} style={styles.line}>
                      <View style={styles.lineImgWrap}>
                        <Image source={p.image} style={styles.lineImg} contentFit="contain" />
                        <View style={styles.qty}>
                          <AppText variant="micro" color="#fff">
                            ×{l.qty}
                          </AppText>
                        </View>
                      </View>
                      <AppText variant="micro" numberOfLines={2} style={styles.lineName}>
                        {p.name}
                      </AppText>
                    </View>
                  );
                })}
              </ScrollView>
              <Button
                block
                label={`Reorder all ${o.lines.length} items`}
                icon="arrow.clockwise"
                haptic={false}
                onPress={() => {
                  haptics.success();
                  addLines(o.lines);
                }}
              />
            </Animated.View>
          ))
        )}

        <AppText variant="h2" style={styles.gridTitle}>
          {isNew ? 'Popular first buys' : 'Your usuals'}
        </AppText>
        <Grid columns={2} rowGap={layout.cardPadding + 4}>
          {products.map((p, i) => (
            <Animated.View key={p.id} entering={enter(200 + stagger(i, 40))}>
              <ProductCard product={p} fluid />
            </Animated.View>
          ))}
        </Grid>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { paddingHorizontal: layout.gutter, paddingBottom: 170 },
  mt4: { marginTop: 4 },
  empty: { backgroundColor: '#fff', borderRadius: layout.cardRadius, padding: layout.cardPadding * 1.5, alignItems: 'center', gap: 8 },
  emptyIcon: { width: 64, height: 64, borderRadius: 32, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  order: { backgroundColor: '#fff', borderRadius: layout.cardRadius, padding: layout.cardPadding, marginBottom: layout.gap },
  orderHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  lineRow: { gap: layout.gap, paddingVertical: layout.gap },
  line: { width: 72 },
  lineImgWrap: { width: 72, height: 72, borderRadius: radius.md, backgroundColor: colors.tile, alignItems: 'center', justifyContent: 'center' },
  lineImg: { width: 52, height: 52 },
  qty: { position: 'absolute', top: 4, right: 4, backgroundColor: colors.primary, paddingHorizontal: 5, borderRadius: 999 },
  lineName: { marginTop: 4, color: colors.textSecondary },
  gridTitle: { marginTop: layout.sectionGap, marginBottom: layout.headerGap },
});
