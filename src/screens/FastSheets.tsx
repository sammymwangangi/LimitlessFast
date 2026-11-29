import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { bandDurations, bands, durationLabel, fastDuration, fullDate, goalReached, pauseDuration, type FinishedFast } from '../fasting';
import { Action, colors, Copy, fonts, Icon, IconButton, Label, SaveError, Sheet } from '../ui';

type SheetStatus = { saving: boolean; saveError: boolean; onClose: () => void };

export function GoalSheet({ goalHours, onSave, onClose, saving, saveError }: SheetStatus & {
  goalHours?: number; onSave: (hours: number) => void;
}) {
  const [input, setInput] = useState(String(goalHours ?? 16));
  const hours = Number(input);
  const valid = /^\d+$/.test(input) && hours >= 1 && hours <= 168;
  const adjusting = goalHours !== undefined;
  function step(delta: number) {
    const next = Number.isInteger(hours) ? hours + delta : 16;
    setInput(String(Math.min(168, Math.max(1, next))));
  }

  return (
    <Sheet title={adjusting ? 'Adjust Goal' : 'Custom Duration'}
      subtitle={adjusting ? 'Elapsed time carries over to the new goal.' : 'Set a fasting window that fits your schedule.'}
      busy={saving} onClose={onClose}
      footer={
        <Action icon={adjusting ? 'check' : 'play-outline'} onPress={() => onSave(hours)} disabled={!valid || saving}>
          {adjusting ? 'Save Goal' : 'Start Fast'}
        </Action>
      }
    >
      <View style={styles.inputBlock}>
        <Label style={styles.fieldLabel}>Duration</Label>
        <View style={styles.inputWrapper}>
          <IconButton icon="minus" label="Decrease duration by one hour" onPress={() => step(-1)} disabled={saving || hours === 1} />
          <View style={styles.durationEntry}>
            <TextInput
              accessibilityLabel="Duration in hours" value={input} onChangeText={setInput} keyboardType="number-pad"
              maxLength={3} selectTextOnFocus editable={!saving} style={styles.input}
              onSubmitEditing={() => { if (valid && !saving) onSave(hours); }}
            />
            <Copy style={styles.hoursUnit}>hours</Copy>
          </View>
          <IconButton icon="plus" label="Increase duration by one hour" onPress={() => step(1)} disabled={saving || hours === 168} />
        </View>
        <Copy style={[styles.small, !valid && { color: colors.danger }]}>Enter a whole number from 1 to 168.</Copy>
      </View>
      <View style={styles.quickPicks}>
        {[12, 16, 24].map((preset) => (
          <Action key={preset} kind={hours === preset && valid ? 'tint' : 'secondary'} compact
            style={{ flex: 1 }} onPress={() => setInput(String(preset))} disabled={saving}
          >
            {`${preset}h`}
          </Action>
        ))}
      </View>
      {saveError && <SaveError />}
    </Sheet>
  );
}

export function EndSheet({ onEnd, onClose, saving, saveError, paused }: SheetStatus & { onEnd: () => void; paused: boolean }) {
  return (
    <Sheet title="End this fast?" busy={saving} onClose={onClose} footer={
      <View style={styles.actions}>
        <Action kind="secondary" style={styles.action} onPress={onClose} disabled={saving}>
          {paused ? 'Stay Paused' : 'Keep Fasting'}
        </Action>
        <Action style={styles.action} onPress={onEnd} disabled={saving}>End & Save</Action>
      </View>
    }>
      <Copy>Your fasting time will be saved to your history.</Copy>
      {saveError && <SaveError />}
    </Sheet>
  );
}

export function HistorySheet({ fast, onDelete, onClose, saving, saveError }: SheetStatus & {
  fast: FinishedFast; onDelete: () => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const duration = fastDuration(fast);
  const paused = pauseDuration(fast);
  const reached = goalReached(fast);
  const durations = bandDurations([fast]);
  return (
    <Sheet
      title={confirming ? 'Delete this fast?' : 'Fasting Details'}
      subtitle={confirming ? undefined : `${fullDate(fast.endedAt)} · ${fast.planName}`}
      busy={saving} onClose={onClose}
      footer={confirming ? (
        <View style={styles.actions}>
          <Action style={styles.action} kind="secondary" onPress={() => setConfirming(false)} disabled={saving}>Cancel</Action>
          <Action style={styles.action} kind="danger" onPress={onDelete} disabled={saving}>Delete Fast</Action>
        </View>
      ) : (
        <View style={styles.actions}>
          <Action kind="danger" onPress={() => setConfirming(true)} disabled={saving}>Delete</Action>
          <Action style={styles.action} onPress={onClose} disabled={saving}>Done</Action>
        </View>
      )}
    >
      {confirming ? <Copy>This fast will be removed from your history and analytics.</Copy> : (
        <>
          <View style={styles.total}>
            <View style={styles.totalCopy}>
              <Label>TOTAL DURATION</Label>
              <Copy style={styles.totalNumber}>{durationLabel(duration)}</Copy>
            </View>
            <View style={[styles.goalBadge, reached && { backgroundColor: colors.mint }]}>
              <Icon name={reached ? 'check-circle-outline' : 'flag-outline'} size={14} />
              <Copy style={styles.goalBadgeText}>{reached ? 'Target achieved' : `${fast.goalHours}h target`}</Copy>
            </View>
          </View>
          <View style={styles.timestamps}>
            <Timestamp label="Started" value={fast.startedAt} />
            <Timestamp label="Ended" value={fast.endedAt} />
          </View>
          {paused > 0 && (
            <View style={styles.pausedRow}>
              <Icon name="pause-circle-outline" size={16} />
              <Copy style={styles.bandName}>Time paused</Copy>
              <Copy style={styles.small}>{durationLabel(paused)}</Copy>
            </View>
          )}
          <View style={styles.breakdown}>
            <Label>TIME BY FASTING WINDOW</Label>
            {bands.map((band, index) => (
              <View key={band.label} style={styles.band}>
                <View style={styles.bandRow}>
                  <View style={[styles.dot, { backgroundColor: band.color }]} />
                  <Copy style={styles.bandName}>{band.label}</Copy>
                  <Copy style={styles.small}>{durations[index] ? durationLabel(durations[index]) : '—'}</Copy>
                </View>
                <View style={styles.bar}>
                  <View style={[
                    styles.barFill, { width: `${duration ? durations[index] / duration * 100 : 0}%`, backgroundColor: band.color },
                  ]} />
                </View>
              </View>
            ))}
          </View>
        </>
      )}
      {saveError && <SaveError />}
    </Sheet>
  );
}

function Timestamp({ label, value }: { label: string; value: number }) {
  const exactTime = new Date(value).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit', second: '2-digit' });
  return (
    <View style={styles.timestamp}>
      <Copy style={styles.small}>{label}</Copy>
      <Copy style={styles.timestampValue}>{fullDate(value)}</Copy>
      <Copy style={styles.timestampValue}>{exactTime}</Copy>
    </View>
  );
}

const styles = StyleSheet.create({
  inputBlock: { gap: 6 },
  fieldLabel: { color: colors.ink, letterSpacing: 0, fontSize: 13 },
  inputWrapper: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 55, borderRadius: 15, gap: 8,
    borderColor: '#C9D9D7', borderWidth: 1, backgroundColor: colors.canvas, paddingHorizontal: 13,
  },
  durationEntry: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  input: { width: 58, textAlign: 'center', fontSize: 21, fontFamily: fonts.heading, color: colors.ink, paddingVertical: 8 },
  hoursUnit: { color: colors.muted, fontFamily: fonts.medium },
  small: { fontSize: 12, lineHeight: 17 },
  quickPicks: { flexDirection: 'row', gap: 7 },
  actions: { flexDirection: 'row', gap: 9 },
  action: { flex: 1 },
  total: {
    borderRadius: 16, padding: 12, backgroundColor: colors.tealMist, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'space-between', gap: 7,
  },
  totalCopy: { flex: 1 },
  totalNumber: { color: colors.ink, fontFamily: fonts.display, fontSize: 30, lineHeight: 37, letterSpacing: -1 },
  goalBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 4,
    backgroundColor: colors.white, borderRadius: 20,
  },
  goalBadgeText: { color: colors.teal, fontFamily: fonts.semibold, fontSize: 10, lineHeight: 16 },
  timestamps: { flexDirection: 'row', gap: 9 },
  pausedRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.canvas, padding: 10, borderRadius: 14, gap: 6 },
  timestamp: { flex: 1, padding: 10, borderRadius: 14, backgroundColor: colors.canvas },
  timestampValue: { color: colors.ink, fontFamily: fonts.semibold, fontSize: 11, lineHeight: 17 },
  breakdown: { gap: 7 },
  band: { gap: 4 },
  bandRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot: { width: 7, height: 7, borderRadius: 4 },
  bandName: { flex: 1, fontSize: 12, lineHeight: 17, color: colors.ink },
  bar: { height: 5, borderRadius: 3, backgroundColor: colors.neutral, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 3 },
});
