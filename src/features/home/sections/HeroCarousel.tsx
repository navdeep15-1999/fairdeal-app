import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef, useState } from 'react';
import { FlatList, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';

import { AppText } from '@/components/ui/AppText';
import { Icon } from '@/components/ui/Icon';
import { PressableScale } from '@/components/ui/PressableScale';
import { banners } from '@/data/catalog';
import { colors, layout, radius } from '@/theme';
import type { Banner } from '@/types';
import { timing } from '@/theme/motion';

type Props = { bannerIds: string[] };

export function HeroCarousel({ bannerIds }: Props) {
  const { width } = useWindowDimensions();
  const cardW = width - layout.gutter * 2;
  const step = cardW + layout.gapSm;
  const data = bannerIds.map((id) => banners[id]).filter(Boolean);
  const [index, setIndex] = useState(0);
  const listRef = useRef<FlatList<Banner>>(null);

  useEffect(() => {
    if (data.length < 2) return;
    const t = setInterval(() => {
      const next = (index + 1) % data.length;
      listRef.current?.scrollToOffset({ offset: next * step, animated: true });
    }, 4200);
    return () => clearInterval(t);
  }, [index, data.length, step]);

  return (
    <View>
      <FlatList
        ref={listRef}
        horizontal
        data={data}
        keyExtractor={(b) => b.id}
        showsHorizontalScrollIndicator={false}
        snapToInterval={step}
        decelerationRate="fast"
        contentContainerStyle={{ paddingHorizontal: layout.gutter, gap: layout.gapSm }}
        onMomentumScrollEnd={(e) => setIndex(Math.round(e.nativeEvent.contentOffset.x / step))}
        renderItem={({ item }) => <BannerCard banner={item} width={cardW} />}
      />
      {data.length > 1 ? (
        <View style={styles.dots}>
          {data.map((b, i) => (
            <Dot key={b.id} active={i === index} />
          ))}
        </View>
      ) : null}
    </View>
  );
}

function Dot({ active }: { active: boolean }) {
  const style = useAnimatedStyle(() => ({
    width: withTiming(active ? 18 : 6, timing),
    opacity: withTiming(active ? 1 : 0.35, timing),
  }));
  return <Animated.View style={[styles.dot, style]} />;
}

export function BannerCard({ banner, width }: { banner: Banner; width: number }) {
  return (
    <PressableScale scaleTo={0.98} style={[styles.card, { width }]}>
      <LinearGradient colors={banner.colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
      {/* soft decorative orbs */}
      <View style={[styles.orb, { right: -40, top: -50, width: 180, height: 180 }]} />
      <View style={[styles.orb, { right: 50, bottom: -70, width: 140, height: 140 }]} />

      <View style={styles.copy}>
        {banner.badge ? (
          <View style={styles.badge}>
            <AppText variant="micro" color="#1F2937">
              {banner.badge}
            </AppText>
          </View>
        ) : null}
        {banner.kicker ? (
          <AppText variant="micro" color="rgba(255,255,255,0.75)" style={styles.kicker}>
            {banner.kicker}
          </AppText>
        ) : null}
        <AppText variant="h1" color={banner.ink} style={styles.title}>
          {banner.title}
        </AppText>
        <AppText variant="caption" color="rgba(255,255,255,0.85)" numberOfLines={1}>
          {banner.subtitle}
        </AppText>
        <View style={styles.cta}>
          <AppText variant="captionStrong" color="#0F172A">
            {banner.cta}
          </AppText>
          <Icon name="arrow.right" size={11} color="#0F172A" weight="bold" />
        </View>
      </View>

      <View style={styles.art}>
        <View style={styles.artPlate}>
          <Image source={banner.image} style={styles.artImage} contentFit="contain" />
        </View>
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: { height: 176, borderRadius: layout.cardRadius, overflow: 'hidden', flexDirection: 'row' },
  orb: { position: 'absolute', borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.08)' },
  copy: { flex: 1.25, padding: layout.cardPadding + 4, justifyContent: 'center' },
  badge: { alignSelf: 'flex-start', backgroundColor: '#FFC53D', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999, marginBottom: 6 },
  kicker: { letterSpacing: 1.2, marginBottom: 4 },
  title: { marginBottom: 4, fontSize: 21, lineHeight: 25 },
  cta: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', backgroundColor: '#fff', height: layout.control.sm, paddingHorizontal: 14, borderRadius: 999, marginTop: layout.gap },
  art: { flex: 0.85, alignItems: 'center', justifyContent: 'center', paddingRight: layout.gap },
  artPlate: { width: 118, height: 118, borderRadius: 30, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '-8deg' }], boxShadow: '0 14px 28px rgba(0,0,0,0.25)' },
  artImage: { width: 92, height: 92 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 5, marginTop: layout.gap },
  dot: { height: 6, borderRadius: 3, backgroundColor: colors.primary },
});
