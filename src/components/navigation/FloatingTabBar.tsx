import { BlurView } from 'expo-blur';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/AppText';
import { Icon } from '@/components/ui/Icon';
import { PressableScale } from '@/components/ui/PressableScale';
import { useCartLines } from '@/store/cart';
import { colors, layout, palette } from '@/theme';

import { CartBar } from './CartBar';
import { timing } from '@/theme/motion';

const TABS: Record<string, { label: string; icon: string; iconActive: string }> = {
  index: { label: 'Home', icon: 'house', iconActive: 'house.fill' },
  categories: { label: 'Categories', icon: 'square.grid.2x2', iconActive: 'square.grid.2x2.fill' },
  reorder: { label: 'Reorder', icon: 'arrow.clockwise.circle', iconActive: 'arrow.clockwise.circle.fill' },
  orders: { label: 'Orders', icon: 'bag', iconActive: 'bag.fill' },
};

/** Subset of expo-router's BottomTabBarProps that this bar uses. */
type TabBarProps = {
  state: { index: number; routes: { key: string; name: string }[] };
  navigateToTab: (routeKey: string) => void;
};

export const TAB_BAR_H = 64;

/** Frosted floating tab bar with a sliding active pill. */
export function FloatingTabBar({ state, navigateToTab }: TabBarProps) {
  const insets = useSafeAreaInsets();
  const bottom = Math.max(insets.bottom - 6, 12);
  const cartCount = useCartLines().length;

  return (
    <>
      <CartBar bottom={bottom + TAB_BAR_H + 10} />
      <View style={[styles.wrap, { bottom }]}>
        <BlurView intensity={60} tint="systemChromeMaterialLight" style={styles.blur}>
          {state.routes.map((route, i) => {
            const meta = TABS[route.name];
            if (!meta) return null;
            const focused = state.index === i;
            return (
              <TabItem
                key={route.key}
                focused={focused}
                label={meta.label}
                icon={focused ? meta.iconActive : meta.icon}
                badge={route.name === 'reorder' && cartCount === 0}
                onPress={() => {
                  if (!focused) navigateToTab(route.key);
                }}
              />
            );
          })}
        </BlurView>
      </View>
    </>
  );
}

function TabItem({ focused, label, icon, onPress, badge }: { focused: boolean; label: string; icon: string; onPress: () => void; badge?: boolean }) {
  const pill = useAnimatedStyle(() => ({
    opacity: withTiming(focused ? 1 : 0, timing),
    transform: [{ scale: withTiming(focused ? 1 : 0.88, timing) }],
  }));
  const iconStyle = useAnimatedStyle(() => ({ transform: [{ translateY: withTiming(focused ? -1 : 0, timing) }] }));

  return (
    <PressableScale haptic="select" scaleTo={0.94} onPress={onPress} style={styles.item}>
      <Animated.View style={[styles.pill, pill]} />
      <Animated.View style={iconStyle}>
        <Icon name={icon} size={21} color={focused ? colors.primary : colors.textSecondary} weight={focused ? 'bold' : 'medium'} />
        {badge ? <View style={styles.badge} /> : null}
      </Animated.View>
      <AppText variant="micro" color={focused ? colors.primary : colors.textSecondary} style={focused && styles.bold}>
        {label}
      </AppText>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', left: layout.gutter, right: layout.gutter, height: TAB_BAR_H, borderRadius: 32, overflow: 'hidden', boxShadow: '0 10px 30px rgba(15,23,42,0.16)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.7)' },
  blur: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 6, backgroundColor: 'rgba(255,255,255,0.55)' },
  item: { flex: 1, height: TAB_BAR_H - 12, alignItems: 'center', justifyContent: 'center', gap: 2 },
  pill: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderRadius: 26, backgroundColor: palette.blue50 },
  bold: { fontWeight: '800' },
  badge: { position: 'absolute', top: -1, right: -4, width: 8, height: 8, borderRadius: 4, backgroundColor: palette.rose500, borderWidth: 1.5, borderColor: '#fff' },
});
