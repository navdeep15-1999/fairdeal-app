import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { AppText } from '@/components/ui/AppText';
import { Icon } from '@/components/ui/Icon';
import { PressableScale } from '@/components/ui/PressableScale';
import { homeLayouts } from '@/data/homeLayouts';
import { locations } from '@/data/locations';
import { personas } from '@/data/personas';
import { haptics } from '@/hooks/useHaptics';
import { switchLocation, switchPersona, useSession } from '@/store/session';
import { colors, palette, radius, spacing } from '@/theme';
import { enter, stagger } from '@/theme/motion';

const SECTION_LABEL: Record<string, string> = {
  resumeCart: 'Resume cart',
  smartCart: 'Smart cart',
  buyAgain: 'Order again',
  welcomeOffer: 'Welcome offer',
  heroCarousel: 'Banners',
  howItWorks: 'How it works',
  creditLine: 'Pay later',
  shopByCategory: 'Categories',
  starterKits: 'Starter kits',
};

const SIGNAL: Record<string, string> = { coldWave: '🥶 Cold wave', poorAqi: '😷 Poor AQI', weddingSeason: '💍 Wedding season', none: '' };

/** Demo control: switch user type and location to see the home re-personalize. */
export function PersonaScreen() {
  const { persona, location } = useSession();

  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <AppText variant="micro" color={colors.primary} style={styles.kicker}>
        PERSONALIZATION DEMO
      </AppText>
      <AppText variant="h1">Who's shopping?</AppText>
      <AppText variant="caption" color={colors.textSecondary} style={styles.sub}>
        Each store sees a different home: sections, order and products change.
      </AppText>

      {personas.map((p, i) => {
        const on = p.id === persona.id;
        const top = homeLayouts[p.id].slice(0, 3).map((s) => SECTION_LABEL[s.type] ?? s.type);
        return (
          <Animated.View key={p.id} entering={enter(stagger(i, 60))}>
            <PressableScale
              haptic={false}
              scaleTo={0.97}
              onPress={() => {
                if (!on) {
                  haptics.success();
                  switchPersona(p.id);
                }
                router.back();
              }}
              style={[styles.card, on && styles.cardOn]}>
              <View style={[styles.avatar, { backgroundColor: p.avatarColor }]}>
                <AppText variant="bodyStrong" color="#fff">
                  {p.avatarInitials}
                </AppText>
              </View>
              <View style={styles.flex}>
                <View style={styles.nameRow}>
                  <AppText variant="h3">{p.storeName}</AppText>
                </View>
                <AppText variant="caption" color={colors.textSecondary}>
                  {p.ownerName} · {p.storeType}
                </AppText>
                <View style={styles.flow}>
                  {top.map((t, j) => (
                    <View key={t} style={styles.flowItem}>
                      <AppText variant="micro" color={colors.primary}>
                        {j + 1}. {t}
                      </AppText>
                    </View>
                  ))}
                </View>
              </View>
              <View style={[styles.radio, on && styles.radioOn]}>{on ? <Icon name="checkmark" size={10} color="#fff" weight="heavy" /> : null}</View>
            </PressableScale>
          </Animated.View>
        );
      })}

      <AppText variant="h2" style={styles.locTitle}>
        Delivery location
      </AppText>
      <View style={styles.locs}>
        {locations.map((l) => {
          const on = l.id === location.id;
          return (
            <PressableScale
              key={l.id}
              haptic={false}
              onPress={() => {
                if (!on) {
                  haptics.select();
                  switchLocation(l.id);
                }
              }}
              style={[styles.loc, on && styles.locOn]}>
              <Icon name="location.fill" size={14} color={on ? colors.primary : colors.textMuted} />
              <View style={styles.flex}>
                <AppText variant="captionStrong">{l.area}</AppText>
                <AppText variant="micro" color={colors.textSecondary}>
                  {l.eta} min delivery {SIGNAL[l.signal] ? `· ${SIGNAL[l.signal]}` : ''}
                </AppText>
              </View>
              {on ? <Icon name="checkmark.circle.fill" size={18} color={colors.primary} /> : null}
            </PressableScale>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.xl, paddingTop: spacing.xxl, paddingBottom: 60 },
  flex: { flex: 1 },
  kicker: { letterSpacing: 1.2, marginBottom: 4 },
  sub: { marginTop: 4, marginBottom: spacing.xl },
  card: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, borderRadius: radius.xl, borderWidth: 1.5, borderColor: colors.border, marginBottom: spacing.md, backgroundColor: '#fff' },
  cardOn: { borderColor: colors.primary, backgroundColor: '#F7F9FF' },
  avatar: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  flow: { flexDirection: 'row', flexWrap: 'wrap', gap: 4, marginTop: 8 },
  flowItem: { backgroundColor: palette.blue50, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: palette.ink300, alignItems: 'center', justifyContent: 'center' },
  radioOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  locTitle: { marginTop: spacing.lg, marginBottom: spacing.md },
  locs: { gap: spacing.sm },
  loc: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md, borderRadius: radius.lg, borderWidth: 1.2, borderColor: colors.border },
  locOn: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
});
