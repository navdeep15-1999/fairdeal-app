import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeOutDown, useAnimatedStyle, useSharedValue, withSequence, withTiming } from 'react-native-reanimated';

import { AppText } from '@/components/ui/AppText';
import { Icon } from '@/components/ui/Icon';
import { PressableScale } from '@/components/ui/PressableScale';
import { getProduct } from '@/data/products';
import { summarize, useCartLines } from '@/store/cart';
import { colors, glow, layout, radius } from '@/theme';
import { rupees } from '@/utils/format';
import { easeOut, enterBar } from '@/theme/motion';

/** Floating "View cart" pill. Slides up with the first item; bumps on every change. */
export function CartBar({ bottom }: { bottom: number }) {
  const lines = useCartLines();
  const { count, total, mrp } = summarize(lines);
  const bump = useSharedValue(1);

  useEffect(() => {
    if (count) bump.value = withSequence(withTiming(1.03, { duration: 120 }), withTiming(1, { duration: 320, easing: easeOut }));
  }, [count, bump]);

  const bumpStyle = useAnimatedStyle(() => ({ transform: [{ scale: bump.value }] }));

  if (!count) return null;

  return (
    <Animated.View entering={enterBar()} exiting={FadeOutDown.duration(220)} style={[styles.wrap, { bottom }]}>
      <Animated.View style={bumpStyle}>
        <PressableScale haptic="press" scaleTo={0.97} onPress={() => router.push('/cart')} style={styles.bar}>
          <View style={styles.thumbs}>
            {lines.slice(-3).map((l, i) => (
              <View key={l.productId} style={[styles.thumb, { marginLeft: i ? -14 : 0 }]}>
                <Image source={getProduct(l.productId).image} style={styles.thumbImg} contentFit="contain" />
              </View>
            ))}
          </View>
          <View style={styles.flex}>
            <AppText variant="bodyStrong" color="#fff">
              View cart
            </AppText>
            <AppText variant="micro" color="rgba(255,255,255,0.8)">
              {count} packs · {rupees(total)} · saving {rupees(mrp - total)}
            </AppText>
          </View>
          <View style={styles.arrow}>
            <Icon name="chevron.right" size={13} color={colors.primary} weight="bold" />
          </View>
        </PressableScale>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', left: layout.gutter * 3, right: layout.gutter * 3, zIndex: 20 },
  bar: { flexDirection: 'row', alignItems: 'center', gap: layout.gapSm, backgroundColor: colors.primary, borderRadius: radius.pill, padding: 8, boxShadow: glow.primary },
  thumbs: { flexDirection: 'row' },
  thumb: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: colors.primary },
  thumbImg: { width: 24, height: 24 },
  flex: { flex: 1 },
  arrow: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
});
