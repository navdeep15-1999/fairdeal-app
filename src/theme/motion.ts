import { Easing, FadeIn, FadeInDown, FadeOut, Keyframe, LinearTransition, type WithTimingConfig } from 'react-native-reanimated';

/**
 * One motion language for the whole app: calm, decelerating, no overshoot.
 * Things glide into place and settle; nothing wobbles. Springs are critically
 * damped so they feel physical without bouncing.
 */

/** Expo-out curve: fast start, long soft landing. The "expensive" feel. */
export const easeOut = Easing.bezierFn(0.16, 1, 0.3, 1);
/** Symmetric curve for things that move between two states. */
export const easeInOut = Easing.bezierFn(0.65, 0, 0.35, 1);

export const duration = { fast: 180, base: 280, slow: 480, entrance: 560 } as const;

export const timing: WithTimingConfig = { duration: duration.base, easing: easeOut };
export const timingFast: WithTimingConfig = { duration: duration.fast, easing: easeOut };

/** Critically damped springs: physical, zero overshoot. */
export const spring = {
  /** Default for state changes (indicators, pills). */
  smooth: { damping: 30, stiffness: 220, mass: 1, overshootClamping: true },
  /** Press feedback: quick down, quick back. */
  press: { damping: 40, stiffness: 600, mass: 1, overshootClamping: true },
} as const;

/** Delay for item `i` in a list: short steps, capped so long lists never feel slow. */
export const stagger = (i: number, step = 45, max = 8) => Math.min(i, max) * step;

/** Content rises a few points while fading in. Use for cards, sections and rows. */
export const enter = (delay = 0) =>
  FadeInDown.delay(delay)
    .duration(duration.entrance)
    .easing(easeOut)
    .withInitialValues({ opacity: 0, transform: [{ translateY: 14 }] });

/** Pure fade for things that should not move (backgrounds, empty states). */
export const enterFade = (delay = 0) => FadeIn.delay(delay).duration(duration.slow).easing(easeOut);

/** Hero media: a gentle fade with a slight scale from 96% (no pop). */
export const enterHero = (delay = 0) =>
  new Keyframe({
    0: { opacity: 0, transform: [{ scale: 0.96 }] },
    100: { opacity: 1, transform: [{ scale: 1 }], easing: Easing.out(Easing.exp) },
  })
    .delay(delay)
    .duration(700);

/** Sticky bars sliding up from the bottom edge. */
export const enterBar = (delay = 0) =>
  FadeInDown.delay(delay)
    .duration(duration.slow)
    .easing(easeOut)
    .withInitialValues({ opacity: 0, transform: [{ translateY: 24 }] });

export const exitFade = FadeOut.duration(duration.fast);

/** Layout changes (rows reflowing, bars resizing). */
export const layoutEase = LinearTransition.duration(duration.base).easing(easeInOut);
