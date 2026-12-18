import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/AppText';
import { Icon } from '@/components/ui/Icon';
import { PressableScale } from '@/components/ui/PressableScale';
import { colors, layout, spacing } from '@/theme';

type Props = { title: string; subtitle?: string; back?: boolean; right?: React.ReactNode; modal?: boolean };

export function ScreenHeader({ title, subtitle, back, right, modal }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.wrap, { paddingTop: modal ? spacing.lg : insets.top + spacing.xs }]}>
      {back || modal ? (
        <PressableScale onPress={() => router.back()} style={styles.back} hitSlop={10}>
          <Icon name={modal ? 'xmark' : 'chevron.left'} size={15} color={colors.text} weight="bold" />
        </PressableScale>
      ) : null}
      <View style={styles.flex}>
        <AppText variant="h1" numberOfLines={1}>
          {title}
        </AppText>
        {subtitle ? (
          <AppText variant="caption" color={colors.textSecondary} numberOfLines={1}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {right}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', alignItems: 'center', gap: layout.gap, paddingHorizontal: layout.gutter, paddingBottom: layout.gap, backgroundColor: colors.bg },
  flex: { flex: 1 },
  back: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(15,23,42,0.08)' },
});
