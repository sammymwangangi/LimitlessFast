import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import { bands, durationLabel, fastDuration, HOUR, isPaused, relativeDate, stopwatch, timeLabel, timerSnapshot, type Fast, type FinishedFast } from '../fasting';
import { useClock } from '../useClock';
import { Action, colors, common, Copy, fonts, Icon, IconButton, Label, SaveError, Title, type IconName } from '../ui';

const circleRadius = 135;
const circumference = 2 * Math.PI * circleRadius;

export function Timer({ fast, saving, saveError, lastSaved, onStart, onPlans, onEnd, onAdjust, onTogglePause, onViewSaved, onDismissSaved, onEnableReminders }: {
  fast: Fast | null; saving: boolean; saveError: boolean; lastSaved?: FinishedFast;
  onStart: () => void; onPlans: () => void; onEnd: () => void; onAdjust: () => void; onTogglePause: () => void;
  onViewSaved: (id: string) => void; onDismissSaved: () => void;
  onEnableReminders?: () => void;
}) {
  const paused = !!fast && isPaused(fast);
  const now = useClock(fast && !paused ? 250 : 60_000);
  const { width } = useWindowDimensions();
  const size = Math.min(302, width - 54);
  const timer = fast ? timerSnapshot(fast, now) : null;
  const elapsed = stopwatch(timer?.elapsed ?? 0);
  const remaining = stopwatch(timer?.remaining ?? 0, true);
  const progress = timer?.progress ?? 0;
  const reached = progress === 1;
  const running = !!fast && !paused && !reached;
  const timerLabel = `${elapsed.hours}h ${elapsed.minutes}m ${elapsed.seconds}s`;
  const milestone = timer ? bands.findLast((band) => timer.elapsed >= band.from * HOUR)?.from : 0;
  const statusIcon = paused ? 'pause-circle-outline' : reached ? 'check-circle-outline' : 'timer-outline';
  const statusText = paused ? 'Fast paused' : reached ? 'Goal reached' : fast ? (
    milestone ? `${milestone}h milestone reached` : 'Fast in progress'
  ) : 'No active fast';

  return (
    <View style={[common.body, styles.body]}>
      <View style={styles.intro}>
        <Title>Fasting Timer</Title>
        <Copy>{fast ? fast.planName : 'Ready when you are.'}</Copy>
      </View>
      {lastSaved && !fast && (
        <View style={styles.savedCard}>
          <View style={styles.savedHeader}>
            <Icon name="check-circle-outline" />
            <View style={styles.savedCopy}>
              <Copy style={styles.savedTitle}>Fast saved</Copy>
              <Copy>{lastSaved.planName} · {durationLabel(fastDuration(lastSaved))}</Copy>
            </View>
            <IconButton icon="close" label="Dismiss saved fast" onPress={onDismissSaved} />
          </View>
          <Action compact kind="tint" icon="arrow-right" onPress={() => onViewSaved(lastSaved.id)}>View Details</Action>
        </View>
      )}

      <View accessible accessibilityLabel={`${timerLabel} elapsed, ${Math.floor(progress * 100)} percent of goal`}
        style={[styles.gauge, { width: size, height: size }]}
      >
        <Svg width={size} height={size} viewBox="0 0 300 300">
          <Defs>
            <LinearGradient id="timerProgress" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor="#FF973D" />
              <Stop offset="100%" stopColor="#ED521B" />
            </LinearGradient>
          </Defs>
          <Circle cx={150} cy={150} r={147} stroke="#E9EFEE" strokeWidth={1} fill="none" />
          <Circle cx={150} cy={150} r={circleRadius} stroke="#E0E7E6" strokeWidth={10} fill="none" />
          {progress > 0 && (
            <Circle cx={150} cy={150} r={circleRadius} transform="rotate(-90 150 150)"
              stroke="url(#timerProgress)" strokeWidth={10} strokeLinecap="round" fill="none"
              strokeDasharray={circumference} strokeDashoffset={circumference * (1 - progress)}
            />
          )}
          <Circle cx={150} cy={150} r={119} stroke="#E6EEEC" strokeWidth={1} strokeDasharray="2 6" fill="none" />
        </Svg>
        <View style={[StyleSheet.absoluteFill, styles.readout]} importantForAccessibility="no-hide-descendants">
          <Label style={styles.goalLabel}>
            {fast ? `${fast.goalHours}H GOAL  ·  ${Math.floor(progress * 100)}%` : '16H DEFAULT GOAL'}
          </Label>
          <Text style={[styles.digits, { fontSize: size * 0.128 }]}>
            {elapsed.hours}<Text style={styles.unit}>h </Text>
            {elapsed.minutes}<Text style={styles.unit}>m </Text>
            {elapsed.seconds}<Text style={styles.unit}>s</Text>
          </Text>
          <Copy style={styles.remaining}>
            {timer && !reached ? `${remaining.hours}h ${remaining.minutes}m ${remaining.seconds}s remaining` : 'Elapsed time'}
          </Copy>
        </View>
      </View>

      <View style={[styles.status, running && styles.inProgress]}>
        <Icon name={statusIcon} size={17} color={running ? colors.orangeDark : colors.teal} />
        <Copy style={[styles.statusText, running && { color: colors.orangeDark }]}>{statusText}</Copy>
      </View>

      {fast && timer && (
        <View style={styles.anchors}>
          <Anchor icon="play-circle-outline" label="Started" value={fast.startedAt} now={now} />
          <Anchor icon="flag-outline" label="Target end" value={timer.targetEnd} now={now} />
        </View>
      )}

      <View style={styles.actions}>
        {saveError && <SaveError />}
        {fast ? (
          <>
            {paused ? (
              <Action icon="play-circle-outline" onPress={onTogglePause} disabled={saving}>Resume Fast</Action>
            ) : (
              <Action icon="stop-circle-outline" onPress={onEnd} disabled={saving}>End Fast</Action>
            )}
            <View style={styles.secondaryActions}>
              <Action style={styles.secondaryAction} kind="secondary"
                icon={paused ? 'stop-circle-outline' : 'pause-circle-outline'}
                onPress={paused ? onEnd : onTogglePause} disabled={saving}
              >
                {paused ? 'End Fast' : 'Pause Fast'}
              </Action>
              <Action style={styles.secondaryAction} kind="secondary" icon="tune-variant" onPress={onAdjust} disabled={saving}>
                Adjust Goal
              </Action>
            </View>
          </>
        ) : (
          <>
            <Action kind="orange" icon="play-outline" onPress={onStart} disabled={saving}>Start 16h Fast</Action>
            <Action kind="secondary" icon="calendar-clock-outline" onPress={onPlans}>Explore Plans</Action>
          </>
        )}
      </View>
      {onEnableReminders && (
        <Action compact kind="secondary" icon="bell-outline" onPress={onEnableReminders}>Enable Reminders</Action>
      )}
    </View>
  );
}

function Anchor({ icon, label, value, now }: { icon: IconName; label: string; value: number | null; now: number }) {
  return (
    <View style={[common.card, styles.anchor]}>
      <View style={styles.anchorLabel}>
        <Icon name={icon} size={16} />
        <Copy style={styles.anchorCaption}>{label}</Copy>
      </View>
      <Copy style={styles.anchorValue}>{value === null ? 'On resume' : timeLabel(value)}</Copy>
      <Copy style={styles.anchorDate}>{value === null ? 'Timer paused' : relativeDate(value, now)}</Copy>
    </View>
  );
}

const styles = StyleSheet.create({
  body: { gap: 19 },
  intro: { gap: 3 },
  savedCard: { borderRadius: 20, padding: 12, gap: 10, backgroundColor: colors.tealMist },
  savedHeader: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  savedCopy: { flex: 1 },
  savedTitle: { color: colors.teal, fontFamily: fonts.semibold },
  gauge: { alignSelf: 'center', position: 'relative', marginTop: 2 },
  readout: { alignItems: 'center', justifyContent: 'center', gap: 2 },
  goalLabel: { letterSpacing: 1.1 },
  digits: { color: colors.ink, fontFamily: fonts.display, fontVariant: ['tabular-nums'], letterSpacing: -1.25, includeFontPadding: false },
  unit: { fontFamily: fonts.heading, fontSize: 21, letterSpacing: -0.8 },
  remaining: { fontSize: 12, fontVariant: ['tabular-nums'] },
  status: {
    alignSelf: 'center', flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.tealMist,
    borderRadius: 30, paddingHorizontal: 15, paddingVertical: 7,
  },
  inProgress: { backgroundColor: colors.orangeMist },
  statusText: { color: colors.teal, fontFamily: fonts.semibold, fontSize: 12, lineHeight: 17 },
  anchors: { flexDirection: 'row', gap: 11 },
  anchor: { flex: 1, padding: 13, borderRadius: 18 },
  anchorLabel: { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 5 },
  anchorCaption: { fontFamily: fonts.medium, fontSize: 12, lineHeight: 17, flexShrink: 1 },
  anchorValue: { color: colors.ink, fontFamily: fonts.display, fontSize: 18, lineHeight: 24 },
  anchorDate: { fontSize: 12, lineHeight: 17 },
  actions: { gap: 8, marginTop: 1 },
  secondaryActions: { flexDirection: 'row', gap: 8 },
  secondaryAction: { flex: 1 },
});
