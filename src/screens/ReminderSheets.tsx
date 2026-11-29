import { StyleSheet, Switch, View } from 'react-native';
import { shortDate, type FinishedFast, type ReminderPreferences } from '../fasting';
import { Action, colors, Copy, fonts, Icon, SaveError, Sheet, type IconName } from '../ui';

export function NotificationSheet({
  preferences, allowed, canAsk, exact, busy, error, saveError, onAllow, onExact, onChange, onClose, onRetry,
}: {
  preferences?: ReminderPreferences;
  allowed: boolean;
  canAsk: boolean;
  exact: { granted: boolean; canAskAgain: boolean } | null;
  busy: boolean;
  error: boolean;
  saveError: boolean;
  onAllow: () => void;
  onExact: () => void;
  onChange: (key: keyof ReminderPreferences, value: boolean) => void;
  onClose: () => void;
  onRetry: () => void;
}) {
  const anyEnabled = !!(preferences?.progress || preferences?.weekly);
  const showAllow = !preferences || (!allowed && anyEnabled);

  return (
    <Sheet title="Notifications" subtitle="Choose which reminders you want from LimitlessFast." busy={busy} onClose={onClose}>
      <View style={styles.status}>
        <Icon name={allowed ? 'bell-ring-outline' : 'bell-off-outline'} size={21} />
        <View style={styles.copy}>
          <Copy style={styles.name}>{allowed ? 'Device permission allowed' : 'Notifications need permission'}</Copy>
          <Copy style={styles.caption}>
            {allowed ? 'Your phone can deliver reminders while the app is closed.' : 'Allow notifications on this device to receive reminders.'}
          </Copy>
        </View>
      </View>
      {showAllow && (
        <Action icon={canAsk || allowed ? 'bell-outline' : 'cog-outline'} onPress={onAllow} disabled={busy}>
          {allowed ? 'Turn On Reminders' : canAsk ? 'Allow Notifications' : 'Open Phone Settings'}
        </Action>
      )}

      <View style={styles.options}>
        <ReminderOption icon="timer-outline" title="Fast milestones"
          detail="Halfway and when you reach your goal"
          enabled={!!preferences?.progress} disabled={busy} onChange={(value) => onChange('progress', value)}
        />
        <ReminderOption icon="calendar-refresh-outline" title="Weekly check-in"
          detail="One invitation to repeat your fast a week later"
          enabled={!!preferences?.weekly} disabled={busy} onChange={(value) => onChange('weekly', value)}
        />
      </View>

      {allowed && anyEnabled && exact && !exact.granted && (
        <View style={styles.exact}>
          <Copy style={styles.name}>Precise timing</Copy>
          <Copy style={styles.caption}>
            Android can delay reminders in the background. Alarms &amp; reminders access gives you more precise timing.
          </Copy>
          {exact.canAskAgain && (
            <Action kind="secondary" compact icon="alarm" onPress={onExact} disabled={busy}>Allow Precise Timing</Action>
          )}
        </View>
      )}

      {error && (
        <View style={styles.exact}>
          <Copy accessibilityRole="alert" style={styles.error}>Couldn’t set up reminders. Please try again.</Copy>
          <Action kind="secondary" compact onPress={onRetry} disabled={busy}>Retry</Action>
        </View>
      )}
      {saveError && <SaveError />}
    </Sheet>
  );
}

function ReminderOption({ icon, title, detail, enabled, disabled, onChange }: {
  icon: IconName; title: string; detail: string; enabled: boolean; disabled: boolean; onChange: (value: boolean) => void;
}) {
  return (
    <View style={styles.option}>
      <View style={styles.icon}><Icon name={icon} size={18} /></View>
      <View style={styles.copy}>
        <Copy style={styles.name}>{title}</Copy>
        <Copy style={styles.caption}>{detail}</Copy>
      </View>
      <Switch accessibilityLabel={title} value={enabled} disabled={disabled} onValueChange={onChange}
        trackColor={{ false: colors.line, true: '#82C9BE' }} thumbColor={enabled ? colors.teal : colors.white}
      />
    </View>
  );
}

export function RepeatFastSheet({ fast, saving, saveError, onClose, onStart }: {
  fast: FinishedFast; saving: boolean; saveError: boolean; onClose: () => void; onStart: () => void;
}) {
  return (
    <Sheet title={`Repeat your ${fast.goalHours}h fast?`} onClose={onClose} busy={saving} footer={
      <>
        <Action icon="play-outline" onPress={onStart} disabled={saving}>{`Start ${fast.goalHours}h Fast`}</Action>
        <Action kind="secondary" onPress={onClose} disabled={saving}>Maybe Later</Action>
      </>
    }>
      <Copy>You reached your {fast.goalHours}-hour goal on {shortDate(fast.endedAt)}. Start a new fast with that same goal when you’re ready.</Copy>
      {saveError && <SaveError />}
    </Sheet>
  );
}

const styles = StyleSheet.create({
  status: { flexDirection: 'row', gap: 10, alignItems: 'center', borderRadius: 16, backgroundColor: colors.tealMist, padding: 12 },
  copy: { flex: 1, gap: 2 },
  name: { color: colors.ink, fontFamily: fonts.semibold },
  caption: { fontSize: 12, lineHeight: 17 },
  options: { borderRadius: 16, backgroundColor: colors.canvas },
  option: { flexDirection: 'row', alignItems: 'center', padding: 11, gap: 9, minHeight: 64 },
  icon: { width: 34, height: 34, borderRadius: 11, backgroundColor: colors.tealMist, alignItems: 'center', justifyContent: 'center' },
  exact: { gap: 5, paddingHorizontal: 1 },
  error: { color: colors.danger },
});
