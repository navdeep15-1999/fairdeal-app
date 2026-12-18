import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeOutUp, interpolate, useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/AppText';
import { Icon } from '@/components/ui/Icon';
import { PressableScale } from '@/components/ui/PressableScale';
import { searchSuggestions, topTabs } from '@/data/catalog';
import { haptics } from '@/hooks/useHaptics';
import { colors, headerThemes, layout, palette, radius, spacing } from '@/theme';
import type { Location, Persona } from '@/types';
import { rupees } from '@/utils/format';
import { easeOut } from '@/theme/motion';

export const TOP_ROW_H = 74;
export const SEARCH_H = 64;
export const TABS_H = 62;

type Props = {
  scrollY: SharedValue<number>;
  persona: Persona;
  location: Location;
  tabId: string;
  onTabChange: (id: string) => void;
};

export function HomeHeader({ scrollY, persona, location, tabId, onTabChange }: Props) {
  const insets = useSafeAreaInsets();
  const theme = headerThemes[topTabs.find((t) => t.id === tabId)?.theme ?? 'all'];

  // Collapse the location row as the page scrolls; search and tabs stay pinned.
  const containerStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: -interpolate(scrollY.value, [0, TOP_ROW_H], [0, TOP_ROW_H], 'clamp') }],
  }));
  const topRowStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [0, TOP_ROW_H * 0.6], [1, 0], 'clamp'),
  }));
  const shadowStyle = useAnimatedStyle(() => ({
    boxShadow: scrollY.value > TOP_ROW_H ? '0 6px 16px rgba(15,23,42,0.08)' : '0 0 0 rgba(0,0,0,0)',
  }));

  return (
    <Animated.View style={[styles.wrap, { paddingTop: insets.top }, containerStyle, shadowStyle]}>
      {/* Keyed by tab so the new colour cross-fades in over the old one. */}
      <Animated.View key={tabId} entering={FadeIn.duration(480).easing(easeOut)} style={StyleSheet.absoluteFill}>
        <LinearGradient colors={[theme.from, theme.to]} style={StyleSheet.absoluteFill} />
      </Animated.View>

      <Animated.View style={[styles.topRow, topRowStyle]}>
        <PressableScale scaleTo={0.98} style={styles.flex} onPress={() => router.push('/persona')}>
          <AppText variant="micro" color={colors.textSecondary} style={styles.kicker}>
            FAIRDEAL DELIVERS IN
          </AppText>
          <View style={styles.etaRow}>
            <AppText variant="display" style={styles.eta}>
              {location.eta} minutes
            </AppText>
            <View style={styles.boltPill}>
              <Icon name="bolt.fill" size={9} color={palette.saffron700} />
            </View>
          </View>
          <View style={styles.locRow}>
            <AppText variant="caption" color={colors.textSecondary} numberOfLines={1} style={styles.locText}>
              <AppText variant="captionStrong">{persona.storeName}</AppText> · {location.area}
            </AppText>
            <Icon name="chevron.down" size={10} color={colors.textSecondary} weight="bold" />
          </View>
        </PressableScale>
        <PressableScale style={styles.wallet} onPress={() => router.push('/persona')}>
          <Icon name="wallet.bifold.fill" size={14} color={colors.primary} />
          <AppText variant="captionStrong" color={colors.primary}>
            {rupees(persona.wallet)}
          </AppText>
        </PressableScale>
        <PressableScale haptic="press" onPress={() => router.push('/persona')} style={[styles.avatar, { backgroundColor: persona.avatarColor }]}>
          <AppText variant="captionStrong" color="#fff">
            {persona.avatarInitials}
          </AppText>
        </PressableScale>
      </Animated.View>

      <SearchBar />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabs}>
        {topTabs.map((tab) => {
          const active = tab.id === tabId;
          return (
            <PressableScale
              key={tab.id}
              haptic="select"
              scaleTo={0.9}
              onPress={() => onTabChange(tab.id)}
              style={styles.tab}>
              <Icon name={tab.symbol} size={20} color={active ? colors.text : colors.textSecondary} weight={active ? 'bold' : 'regular'} />
              <AppText variant="caption" color={active ? colors.text : colors.textSecondary} style={active && styles.tabActive}>
                {tab.label}
              </AppText>
              {active ? <Animated.View entering={FadeIn.duration(220).easing(easeOut)} style={styles.indicator} /> : <View style={styles.indicatorSpacer} />}
            </PressableScale>
          );
        })}
      </ScrollView>
    </Animated.View>
  );
}

/** Search bar with a placeholder that rolls through popular searches. */
function SearchBar() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % searchSuggestions.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <View style={styles.searchRow}>
      <PressableScale scaleTo={0.98} haptic="tap" onPress={() => router.push('/search')} style={styles.search}>
        <Icon name="magnifyingglass" size={17} color={colors.text} weight="bold" />
        <AppText variant="body" color={colors.textSecondary}>
          Search for{' '}
        </AppText>
        <View style={styles.rollWrap}>
          <Animated.View key={i} entering={FadeInDown.duration(380).easing(easeOut).withInitialValues({ opacity: 0, transform: [{ translateY: 10 }] })} exiting={FadeOutUp.duration(240)}>
            <AppText variant="bodyStrong" color={colors.text}>
              “{searchSuggestions[i]}”
            </AppText>
          </Animated.View>
        </View>
      </PressableScale>
      <PressableScale
        haptic={false}
        onPress={() => {
          haptics.press();
          router.push('/search');
        }}
        style={styles.mic}>
        <Icon name="mic.fill" size={17} color={colors.primary} />
      </PressableScale>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10, overflow: 'hidden', borderBottomLeftRadius: 0, borderBottomRightRadius: 0 },
  flex: { flex: 1 },
  topRow: { height: TOP_ROW_H, flexDirection: 'row', alignItems: 'center', paddingHorizontal: layout.gutter, gap: layout.gapSm },
  kicker: { letterSpacing: 1 },
  etaRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  eta: { fontSize: 26, lineHeight: 31 },
  boltPill: { width: 18, height: 18, borderRadius: 9, backgroundColor: palette.saffron400, alignItems: 'center', justifyContent: 'center' },
  locRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  locText: { flexShrink: 1 },
  wallet: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: 'rgba(255,255,255,0.85)', paddingHorizontal: 10, height: 34, borderRadius: 17 },
  avatar: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#fff' },
  searchRow: { height: SEARCH_H, flexDirection: 'row', alignItems: 'center', paddingHorizontal: layout.gutter, gap: layout.gapSm },
  search: { flex: 1, height: 50, borderRadius: radius.lg, backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', paddingHorizontal: layout.gutter, gap: 8, borderWidth: 1, borderColor: 'rgba(15,23,42,0.06)', boxShadow: '0 4px 14px rgba(15,23,42,0.06)' },
  rollWrap: { height: 20, overflow: 'hidden', flex: 1 },
  mic: { width: 50, height: 50, borderRadius: radius.lg, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(15,23,42,0.06)' },
  tabs: { height: TABS_H, paddingHorizontal: spacing.sm, alignItems: 'flex-end' },
  tab: { alignItems: 'center', paddingHorizontal: 13, gap: 4 },
  tabActive: { fontWeight: '800' },
  indicator: { width: 28, height: 3.5, borderRadius: 2, backgroundColor: colors.text, marginTop: 2 },
  indicatorSpacer: { height: 3.5, marginTop: 2 },
});
