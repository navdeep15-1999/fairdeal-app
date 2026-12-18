import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';

import { brandImages } from '@/data/images';
import { haptics } from '@/hooks/useHaptics';
import { fonts, gradients, palette } from '@/theme';

/** Must match the native splash (app.json → expo-splash-screen imageWidth). */
const MARK = 120;
const WORD = 'fairdeal'.split('');
const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  angle: (i / 14) * Math.PI * 2 + (i % 2 ? 0.2 : 0),
  dist: 120 + (i % 3) * 34,
  size: i % 4 === 0 ? 10 : i % 3 === 0 ? 7 : 5,
  color: i % 3 === 0 ? palette.saffron400 : 'rgba(255,255,255,0.9)',
}));

/**
 * Picks up exactly where the native splash leaves off (same blue, same mark, same size),
 * then plays a ~2.4s brand moment and zooms through into the app.
 */
export function AnimatedSplash() {
  const [done, setDone] = useState(false);

  const pop = useSharedValue(0); // mark squeeze + spring
  const lift = useSharedValue(0); // mark moves up to make room for the wordmark
  const ripple = useSharedValue(0);
  const burst = useSharedValue(0);
  const word = useSharedValue(0);
  const tag = useSharedValue(0);
  const glowPulse = useSharedValue(0);
  const exit = useSharedValue(0);

  useEffect(() => {
    pop.value = withSequence(withTiming(-1, { duration: 160, easing: Easing.out(Easing.quad) }), withSpring(0, { damping: 16, stiffness: 140 }));
    ripple.value = withDelay(140, withTiming(1, { duration: 1300, easing: Easing.out(Easing.cubic) }));
    burst.value = withDelay(200, withTiming(1, { duration: 900, easing: Easing.out(Easing.exp) }));
    glowPulse.value = withDelay(300, withRepeat(withTiming(1, { duration: 900, easing: Easing.inOut(Easing.sin) }), -1, true));
    lift.value = withDelay(620, withTiming(1, { duration: 700, easing: Easing.bezierFn(0.16, 1, 0.3, 1) }));
    word.value = withDelay(760, withTiming(1, { duration: 700 }));
    tag.value = withDelay(1250, withTiming(1, { duration: 500 }, (f) => {
      if (f) runOnJS(haptics.soft)();
    }));
    exit.value = withDelay(2200, withTiming(1, { duration: 420, easing: Easing.in(Easing.cubic) }, (f) => {
      if (f) runOnJS(setDone)(true);
    }));
  }, [burst, exit, glowPulse, lift, pop, ripple, tag, word]);

  const rootStyle = useAnimatedStyle(() => ({ opacity: interpolate(exit.value, [0, 0.4, 1], [1, 1, 0]) }));
  const stageStyle = useAnimatedStyle(() => ({ transform: [{ scale: interpolate(exit.value, [0, 1], [1, 1.12]) }] }));

  const markStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: interpolate(lift.value, [0, 1], [0, -58]) + interpolate(exit.value, [0, 1], [0, -10]) },
      { scale: interpolate(pop.value, [-1, 0], [0.86, 1]) * interpolate(lift.value, [0, 1], [1, 0.82]) * interpolate(exit.value, [0, 1], [1, 3.2]) },
      { rotate: `${interpolate(pop.value, [-1, 0], [-14, 0])}deg` },
    ],
  }));

  const haloStyle = useAnimatedStyle(() => ({
    opacity: interpolate(glowPulse.value, [0, 1], [0.1, 0.2]),
    transform: [{ translateY: interpolate(lift.value, [0, 1], [0, -58]) }, { scale: interpolate(glowPulse.value, [0, 1], [0.95, 1.08]) }],
  }));

  const wordWrapStyle = useAnimatedStyle(() => ({
    opacity: interpolate(exit.value, [0, 0.5], [1, 0], 'clamp'),
    transform: [{ translateY: interpolate(lift.value, [0, 1], [30, 46]) }],
  }));

  const tagStyle = useAnimatedStyle(() => ({
    opacity: tag.value * interpolate(exit.value, [0, 0.5], [1, 0], 'clamp'),
    letterSpacing: interpolate(tag.value, [0, 1], [6, 2.4]),
    transform: [{ translateY: interpolate(tag.value, [0, 1], [8, 0]) }],
  }));

  if (done) return null;

  return (
    <Animated.View
      style={[styles.root, rootStyle]}
      pointerEvents="none"
      // Hide the native splash only once this view has painted, so there is never a blank frame.
      onLayout={() => requestAnimationFrame(() => SplashScreen.hideAsync())}>
      <LinearGradient colors={gradients.brand} start={{ x: 0.2, y: 0 }} end={{ x: 0.8, y: 1 }} style={StyleSheet.absoluteFill} />
      {/* soft background orbs for depth */}
      <View style={[styles.orb, { width: 420, height: 420, top: -140, right: -160 }]} />
      <View style={[styles.orb, { width: 320, height: 320, bottom: -100, left: -140 }]} />

      <Animated.View style={[styles.stage, stageStyle]}>
        <Ripple progress={ripple} delay={0} />
        <Ripple progress={ripple} delay={0.18} />
        <Ripple progress={ripple} delay={0.36} />

        {PARTICLES.map((p, i) => (
          <Particle key={i} progress={burst} {...p} />
        ))}

        <Animated.View style={[styles.halo, haloStyle]} />
        <Animated.View style={markStyle}>
          <Image source={brandImages.mark} style={styles.mark} contentFit="contain" />
        </Animated.View>

        <Animated.View style={[styles.wordWrap, wordWrapStyle]}>
          <View style={styles.wordRow}>
            {WORD.map((ch, i) => (
              <Letter key={i} ch={ch} index={i} progress={word} />
            ))}
          </View>
          <Animated.Text style={[styles.tag, tagStyle]}>DEALS THAT POWER YOUR BUSINESS</Animated.Text>
        </Animated.View>
      </Animated.View>

      <Animated.View style={[styles.footer, tagStyle]}>
        <Animated.Text style={styles.footerText}>B2B wholesale · 60 min delivery</Animated.Text>
      </Animated.View>
    </Animated.View>
  );
}

function Ripple({ progress, delay }: { progress: SharedValue<number>; delay: number }) {
  const style = useAnimatedStyle(() => {
    const t = Math.max(0, Math.min(1, (progress.value - delay) / (1 - delay)));
    return { opacity: t === 0 ? 0 : 0.45 * (1 - t), transform: [{ scale: 0.5 + t * 2.6 }] };
  });
  return <Animated.View style={[styles.ring, style]} />;
}

function Particle({ progress, angle, dist, size, color }: { progress: SharedValue<number>; angle: number; dist: number; size: number; color: string }) {
  const style = useAnimatedStyle(() => {
    const t = progress.value;
    return {
      opacity: t === 0 ? 0 : interpolate(t, [0, 0.2, 1], [0, 1, 0]),
      transform: [{ translateX: Math.cos(angle) * dist * t }, { translateY: Math.sin(angle) * dist * t }, { scale: interpolate(t, [0, 0.3, 1], [0.2, 1, 0.4]) }],
    };
  });
  return <Animated.View style={[styles.particle, { width: size, height: size, borderRadius: size / 2, backgroundColor: color }, style]} />;
}

function Letter({ ch, index, progress }: { ch: string; index: number; progress: SharedValue<number> }) {
  const style = useAnimatedStyle(() => {
    const start = index * 0.08;
    const t = Math.max(0, Math.min(1, (progress.value - start) / 0.4));
    const eased = 1 - Math.pow(1 - t, 3);
    return { opacity: t, transform: [{ translateY: (1 - eased) * 22 }, { scale: 0.7 + eased * 0.3 }] };
  });
  return <Animated.Text style={[styles.letter, style]}>{ch}</Animated.Text>;
}

const styles = StyleSheet.create({
  root: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 999, backgroundColor: palette.blue500 },
  orb: { position: 'absolute', borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.06)' },
  stage: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  ring: { position: 'absolute', width: 200, height: 200, borderRadius: 100, borderWidth: 2, borderColor: '#fff' },
  particle: { position: 'absolute' },
  halo: { position: 'absolute', width: 190, height: 190, borderRadius: 95, backgroundColor: '#fff' },
  mark: { width: MARK, height: MARK },
  wordWrap: { position: 'absolute', alignItems: 'center', top: '50%' },
  wordRow: { flexDirection: 'row' },
  letter: { fontFamily: fonts.rounded, fontSize: 44, lineHeight: 52, fontWeight: '800', color: '#fff', letterSpacing: -0.5 },
  tag: { marginTop: 6, fontSize: 11, fontWeight: '700', color: 'rgba(255,255,255,0.85)' },
  footer: { position: 'absolute', bottom: 56, left: 0, right: 0, alignItems: 'center' },
  footerText: { fontSize: 12, fontWeight: '600', color: 'rgba(255,255,255,0.7)', letterSpacing: 0.4 },
});
