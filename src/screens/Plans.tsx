import { StyleSheet, View } from 'react-native';
import { plans, type Plan } from '../fasting';
import { Action, colors, common, Copy, fonts, Icon, Label, SaveError, Title } from '../ui';

const tones = {
  blue: '#DAE6FB',
  teal: colors.tealLight,
  mint: colors.mint,
  gray: '#E6E9EC',
};

export function Plans({ active, saving, saveError, onStart, onCustom }: {
  active: boolean; saving: boolean; saveError: boolean;
  onStart: (plan: Plan) => void; onCustom: () => void;
}) {
  return (
    <View style={common.body}>
      <View style={styles.intro}>
        <View style={styles.introCopy}>
          <Title>Choose your rhythm</Title>
          <Copy>Pick a fasting window to begin.</Copy>
        </View>
        <View style={styles.introIcon}><Icon name="spa-outline" size={25} /></View>
      </View>
      {active && (
        <View style={styles.activeNotice}>
          <Icon name="timer-outline" size={18} />
          <Copy style={styles.activeText}>End your current fast to start another plan.</Copy>
        </View>
      )}
      {saveError && <SaveError />}
      <View style={styles.list}>
        {plans.map((plan) => {
          const featured = 'featured' in plan;
          return (
            <View key={plan.id} style={[common.card, styles.plan, featured && styles.featured]}>
              <View style={[styles.durationBox, { backgroundColor: tones[plan.tone] }]}>
                <Copy style={styles.duration}>{plan.hours}h</Copy>
                {plan.hours === 168 && <Copy style={styles.dayCount}>7 days</Copy>}
              </View>
              <View style={styles.planCopy}>
                {featured && <Label style={styles.popular}>POPULAR</Label>}
                <Copy style={styles.planName}>{plan.name}</Copy>
                <Copy style={styles.description}>{plan.description}</Copy>
              </View>
              <Action
                kind={featured ? 'teal' : 'tint'} compact icon="play-outline"
                accessibilityLabel={`Start ${plan.hours}h ${plan.name}`}
                onPress={() => onStart(plan)} disabled={active || saving}
              >
                Start
              </Action>
            </View>
          );
        })}
        <View style={[styles.plan, styles.custom]}>
          <View style={[styles.durationBox, { backgroundColor: colors.white }]}><Icon name="tune-variant" size={23} /></View>
          <View style={styles.planCopy}>
            <Copy style={styles.planName}>Custom Duration</Copy>
            <Copy style={styles.description}>Set your own goal</Copy>
          </View>
          <Action kind="secondary" compact icon="chevron-down" onPress={onCustom} disabled={active || saving}>Set</Action>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  intro: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 3 },
  introCopy: { flex: 1, gap: 3 },
  introIcon: { width: 46, height: 46, borderRadius: 16, backgroundColor: colors.tealLight, alignItems: 'center', justifyContent: 'center' },
  activeNotice: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.tealMist, borderRadius: 13, padding: 10 },
  activeText: { color: colors.teal, fontSize: 12, flex: 1 },
  list: { gap: 11 },
  plan: { flexDirection: 'row', alignItems: 'center', gap: 11, padding: 11, minHeight: 77 },
  featured: { backgroundColor: '#F0FBF9', borderColor: '#BDE6E0' },
  durationBox: { width: 54, minHeight: 52, borderRadius: 13, paddingHorizontal: 2, alignItems: 'center', justifyContent: 'center' },
  duration: { fontFamily: fonts.display, color: '#16312F', fontSize: 17, lineHeight: 22, letterSpacing: -0.45 },
  dayCount: { fontSize: 9, lineHeight: 12, color: '#344D4B' },
  planCopy: { flex: 1 },
  planName: { fontFamily: fonts.heading, color: colors.ink, fontSize: 16, lineHeight: 20 },
  description: { fontSize: 12, lineHeight: 17, marginTop: 2 },
  popular: { fontSize: 9, letterSpacing: 0.8, color: colors.teal, lineHeight: 12, marginBottom: 2 },
  custom: { backgroundColor: colors.neutral, borderRadius: 20 },
});
