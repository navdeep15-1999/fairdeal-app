import { useMemo, useState } from 'react';
import { RefreshControl, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { haptics } from '@/hooks/useHaptics';
import { useFakeLoad } from '@/hooks/useTimers';
import { buildHomeFeed } from '@/personalization/buildHomeFeed';
import { useCartLines } from '@/store/cart';
import { useSession } from '@/store/session';
import { colors, layout } from '@/theme';
import type { SectionConfig } from '@/types';

import { HomeHeader, SEARCH_H, TABS_H, TOP_ROW_H } from './components/HomeHeader';
import { HomeSkeleton } from './components/HomeSkeleton';
import { FULL_BLEED, renderSection } from './sections/registry';
import { enter, stagger } from '@/theme/motion';

export function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { persona, location, version } = useSession();
  const cart = useCartLines();
  const [tabId, setTabId] = useState('all');
  const [refreshKey, setRefreshKey] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  const loadKey = `${version}-${tabId}-${refreshKey}`;
  const loading = useFakeLoad(tabId === 'all' ? 1100 : 650, loadKey);

  // Only the presence of a live cart affects ordering, so avoid rebuilding on every qty change.
  const hasCart = cart.length > 0;
  const feed = useMemo(
    () => buildHomeFeed({ persona, location, cart: hasCart ? [{ productId: 'x', qty: 1 }] : [], tabId }),
    [persona, location, hasCart, tabId],
  );

  const scrollY = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler((e) => {
    scrollY.value = e.contentOffset.y;
  });

  const headerH = insets.top + TOP_ROW_H + SEARCH_H + TABS_H;

  const onRefresh = () => {
    haptics.press();
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      setRefreshKey((k) => k + 1);
      haptics.success();
    }, 900);
  };

  return (
    <View style={styles.screen}>
      <HomeHeader
        scrollY={scrollY}
        persona={persona}
        location={location}
        tabId={tabId}
        onTabChange={(id) => {
          setTabId(id);
          scrollY.value = 0;
        }}
      />

      {!loading ? (
        <Animated.FlatList<SectionConfig>
          key={loadKey}
          data={feed}
          keyExtractor={(s) => s.key}
          onScroll={onScroll}
          scrollEventThrottle={16}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingTop: headerH + layout.gap }}
          progressViewOffset={headerH}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} progressViewOffset={headerH} tintColor={colors.primary} />}
          initialNumToRender={5}
          maxToRenderPerBatch={4}
          windowSize={9}
          renderItem={({ item, index }) => (
            <Animated.View
              entering={index < 6 ? enter(stagger(index, 60)) : undefined}
              style={FULL_BLEED.has(item.type) ? styles.bleed : styles.section}>
              {renderSection(item, { persona, location })}
            </Animated.View>
          )}
        />
      ) : null}

      {loading ? <HomeSkeleton top={headerH} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  section: { marginBottom: layout.sectionGap },
  bleed: { marginBottom: layout.sectionGap },
});
