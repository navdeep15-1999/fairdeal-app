import { StyleSheet, View } from 'react-native';

import { colors, layout } from '@/theme';

import { AppText } from './AppText';
import { Icon } from './Icon';
import { PressableScale } from './PressableScale';

type Props = {
  title: string;
  subtitle?: string;
  action?: string;
  onAction?: () => void;
  /** Element before the title, e.g. a product thumbnail. */
  leading?: React.ReactNode;
  /** Replaces the default "See all" action. */
  right?: React.ReactNode;
  /** Large display title for hero-style sections. */
  large?: boolean;
};

/** The single header used above every section, so titles align and space identically. */
export function SectionHeader({ title, subtitle, action = 'See all', onAction, leading, right, large }: Props) {
  return (
    <View style={styles.row}>
      {leading}
      <View style={styles.flex}>
        <AppText variant={large ? 'h1' : 'h2'} style={large && styles.large}>
          {title}
        </AppText>
        {subtitle ? (
          <AppText variant="caption" color={colors.textSecondary} numberOfLines={1} style={styles.sub}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {right ??
        (onAction ? (
          <PressableScale onPress={onAction} style={styles.action} hitSlop={10}>
            <AppText variant="captionStrong" color={colors.primary}>
              {action}
            </AppText>
            <Icon name="chevron.right" size={10} color={colors.primary} weight="bold" />
          </PressableScale>
        ) : null)}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: layout.gap, paddingHorizontal: layout.gutter, marginBottom: layout.headerGap },
  flex: { flex: 1 },
  large: { fontSize: 26, lineHeight: 30 },
  sub: { marginTop: 2 },
  action: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingVertical: 4 },
});
