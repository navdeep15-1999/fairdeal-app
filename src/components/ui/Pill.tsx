import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors } from '@/theme';

import { AppText } from './AppText';
import { Icon } from './Icon';

type Props = {
  label: string;
  bg?: string;
  fg?: string;
  icon?: string;
  /** Square-ish tag (4px radius) instead of a fully rounded pill. */
  tag?: boolean;
  /** Letter-spaced uppercase kicker style. */
  caps?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** Every chip, badge and tag in the app: one size, one padding. */
export function Pill({ label, bg = colors.primarySoft, fg = colors.primary, icon, tag, caps, style }: Props) {
  return (
    <View style={[styles.base, { backgroundColor: bg, borderRadius: tag ? 4 : 999 }, style]}>
      {icon ? <Icon name={icon} size={10} color={fg} weight="bold" /> : null}
      <AppText variant="micro" color={fg} style={caps && styles.caps} numberOfLines={1}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  base: { flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3 },
  caps: { letterSpacing: 0.8 },
});
