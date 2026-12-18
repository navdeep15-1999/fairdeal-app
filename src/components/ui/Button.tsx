import { ActivityIndicator, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, glow, layout, palette, radius } from '@/theme';

import { AppText } from './AppText';
import { Icon } from './Icon';
import { PressableScale } from './PressableScale';

type Variant = 'primary' | 'secondary' | 'accent' | 'light' | 'violet';
type Size = 'sm' | 'md' | 'lg';

type Props = {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  size?: Size;
  icon?: string;
  /** Trailing chevron/arrow. */
  trailing?: string;
  loading?: boolean;
  disabled?: boolean;
  block?: boolean;
  haptic?: 'tap' | 'press' | 'success' | false;
  style?: StyleProp<ViewStyle>;
};

const VARIANTS: Record<Variant, { bg: string; fg: string; border?: string; shadow?: string }> = {
  primary: { bg: colors.primary, fg: '#fff', shadow: glow.primarySoft },
  secondary: { bg: colors.primarySoft, fg: colors.primary, border: colors.primary },
  accent: { bg: palette.saffron400, fg: colors.primaryDeep },
  light: { bg: '#fff', fg: colors.text },
  violet: { bg: palette.violet500, fg: '#fff' },
};

const SIZES: Record<Size, { h: number; px: number; text: 'captionStrong' | 'bodyStrong'; icon: number }> = {
  sm: { h: layout.control.sm, px: 12, text: 'captionStrong', icon: 11 },
  md: { h: layout.control.md, px: 16, text: 'captionStrong', icon: 12 },
  lg: { h: layout.control.lg, px: 20, text: 'bodyStrong', icon: 13 },
};

/** The one button used for every call to action in the app. */
export function Button({ label, onPress, variant = 'primary', size = 'md', icon, trailing, loading, disabled, block, haptic = 'press', style }: Props) {
  const v = VARIANTS[variant];
  const s = SIZES[size];
  return (
    <PressableScale
      haptic={haptic}
      disabled={disabled || loading}
      onPress={onPress}
      style={[
        styles.base,
        { height: s.h, paddingHorizontal: s.px, backgroundColor: v.bg },
        v.border && { borderWidth: 1.2, borderColor: v.border },
        v.shadow && { boxShadow: v.shadow },
        block && styles.block,
        disabled && styles.disabled,
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={v.fg} />
      ) : (
        <View style={styles.row}>
          {icon ? <Icon name={icon} size={s.icon} color={v.fg} weight="bold" /> : null}
          <AppText variant={s.text} color={v.fg}>
            {label}
          </AppText>
          {trailing ? <Icon name={trailing} size={s.icon - 1} color={v.fg} weight="bold" /> : null}
        </View>
      )}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  base: { borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', alignSelf: 'flex-start' },
  block: { alignSelf: 'stretch' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  disabled: { opacity: 0.5 },
});
