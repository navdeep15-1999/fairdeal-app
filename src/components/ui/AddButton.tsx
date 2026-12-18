import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeOut } from 'react-native-reanimated';

import { haptics } from '@/hooks/useHaptics';
import { setQty, useQty } from '@/store/cart';
import { colors, glow, radius } from '@/theme';

import { AppText } from './AppText';
import { Icon } from './Icon';
import { PressableScale } from './PressableScale';
import { easeOut, layoutEase } from '@/theme/motion';

type Props = { productId: string; size?: 'sm' | 'md' | 'lg'; options?: number };

/** "ADD" morphs into a − qty + stepper; the number pops on every change. */
export function AddButton({ productId, size = 'md', options }: Props) {
  const qty = useQty(productId);
  const h = size === 'lg' ? 44 : size === 'sm' ? 30 : 34;
  const w = size === 'lg' ? 132 : size === 'sm' ? 68 : 76;

  if (qty === 0) {
    return (
      <PressableScale
        haptic="press"
        scaleTo={0.95}
        onPress={() => setQty(productId, 1)}
        style={[styles.add, { height: h, minWidth: w }]}>
        <Animated.View entering={FadeIn.duration(160)} exiting={FadeOut.duration(100)} style={styles.center}>
          <AppText variant={size === 'lg' ? 'bodyStrong' : 'captionStrong'} color={colors.primary} style={styles.addLabel}>
            ADD
          </AppText>
          {options ? (
            <AppText variant="micro" color={colors.textMuted} style={styles.options}>
              {options} options
            </AppText>
          ) : null}
        </Animated.View>
      </PressableScale>
    );
  }

  const change = (delta: number) => {
    delta > 0 ? haptics.tap() : haptics.soft();
    setQty(productId, qty + delta);
  };

  return (
    <Animated.View
      entering={FadeIn.duration(220).easing(easeOut)}
      exiting={FadeOut.duration(140)}
      layout={layoutEase}
      style={[styles.stepper, { height: h, minWidth: w }]}>
      <Pressable hitSlop={8} onPress={() => change(-1)} style={styles.stepBtn}>
        <Icon name="minus" size={size === 'lg' ? 15 : 12} color="#fff" weight="bold" />
      </Pressable>
      <View style={styles.qtyWrap}>
        <Animated.View key={qty} entering={FadeInDown.duration(240).easing(easeOut).withInitialValues({ opacity: 0, transform: [{ translateY: 6 }] })}>
          <AppText variant={size === 'lg' ? 'h3' : 'captionStrong'} color="#fff">
            {qty}
          </AppText>
        </Animated.View>
      </View>
      <Pressable hitSlop={8} onPress={() => change(1)} style={styles.stepBtn}>
        <Icon name="plus" size={size === 'lg' ? 15 : 12} color="#fff" weight="bold" />
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  add: {
    borderRadius: radius.sm,
    borderWidth: 1.2,
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  center: { alignItems: 'center' },
  addLabel: { letterSpacing: 0.6 },
  options: { marginTop: -1, fontSize: 8 },
  stepper: {
    borderRadius: radius.sm,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 6,
    boxShadow: glow.primarySoft,
  },
  stepBtn: { width: 22, height: '100%', alignItems: 'center', justifyContent: 'center' },
  qtyWrap: { minWidth: 18, alignItems: 'center' },
});
