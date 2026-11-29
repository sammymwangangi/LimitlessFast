import { ScrollView, StyleSheet, View } from 'react-native';
import { Action, BrandMark, colors, common, Copy, fonts, Icon, SaveError, Title, type IconName } from '../ui';

const highlights: { icon: IconName; title: string; description: string }[] = [
  { icon: 'timer-outline', title: 'Calm, clear timer', description: 'See your fasting window at a glance.' },
  { icon: 'leaf', title: 'Your own rhythm', description: 'Choose a plan, pause, or adjust your goal.' },
  { icon: 'lock-outline', title: 'Private by default', description: 'Your fasts are saved on this device.' },
];

export function Welcome({ onContinue, saving, saveError }: {
  onContinue: () => void; saving: boolean; saveError: boolean;
}) {
  return (
    <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
        <View style={styles.hero}>
          <View style={styles.outerRing}>
            <View style={styles.innerRing}>
              <View style={styles.logoCard}><BrandMark size={82} radius={19} /></View>
            </View>
          </View>
          <View style={styles.heroCopy}>
            <Title style={styles.name}>LimitlessFast</Title>
            <Copy style={styles.tagline}>Simple, focused fasting without the clutter.</Copy>
          </View>
        </View>

        <View style={[common.card, styles.highlights]}>
          {highlights.map((item) => (
            <View key={item.title} style={styles.highlight}>
              <View style={styles.highlightIcon}><Icon name={item.icon} size={20} /></View>
              <View style={styles.highlightCopy}>
                <Copy style={styles.highlightTitle}>{item.title}</Copy>
                <Copy style={styles.highlightBody}>{item.description}</Copy>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.actions}>
          <Action kind="orange" icon="arrow-right" onPress={onContinue} disabled={saving}>
            Continue as Guest
          </Action>
          {saveError && <SaveError />}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1, justifyContent: 'center', paddingVertical: 36 },
  container: { width: '100%', maxWidth: 440, paddingHorizontal: 20, alignSelf: 'center', gap: 29 },
  hero: { alignItems: 'center', gap: 24 },
  outerRing: {
    width: 154, height: 154, borderRadius: 77, borderWidth: 1, borderStyle: 'dashed',
    borderColor: '#BCDFD9', alignItems: 'center', justifyContent: 'center',
  },
  innerRing: {
    width: 128, height: 128, borderRadius: 64, backgroundColor: '#EAF6F4',
    alignItems: 'center', justifyContent: 'center',
  },
  logoCard: {
    padding: 10, borderRadius: 26, backgroundColor: colors.white,
    boxShadow: '0px 5px 14px rgba(0, 60, 51, 0.13)',
  },
  heroCopy: { gap: 6, alignItems: 'center' },
  name: { fontSize: 38, lineHeight: 46, letterSpacing: -1.6, textAlign: 'center' },
  tagline: { fontSize: 16, lineHeight: 24, textAlign: 'center', maxWidth: 265 },
  highlights: { padding: 15, gap: 14 },
  highlight: { flexDirection: 'row', alignItems: 'center', gap: 13 },
  highlightIcon: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#CCF7F1', alignItems: 'center', justifyContent: 'center' },
  highlightCopy: { flex: 1 },
  highlightTitle: { fontFamily: fonts.semibold, color: colors.ink },
  highlightBody: { fontSize: 12, lineHeight: 18 },
  actions: { gap: 10 },
});
