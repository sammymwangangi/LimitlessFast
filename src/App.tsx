import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_500Medium } from '@expo-google-fonts/inter/500Medium';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { Manrope_700Bold } from '@expo-google-fonts/manrope/700Bold';
import { Manrope_800ExtraBold } from '@expo-google-fonts/manrope/800ExtraBold';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { endFast, isPaused, plans, toggleFastPause, type Period, type ReminderPreferences } from './fasting';
import { useLocalFasts } from './localFasts';
import { defaultReminders, latestGoalFast } from './reminderSchedule';
import { Analytics } from './screens/Analytics';
import { EndSheet, GoalSheet, HistorySheet } from './screens/FastSheets';
import { Plans } from './screens/Plans';
import { NotificationSheet, RepeatFastSheet } from './screens/ReminderSheets';
import { Timer } from './screens/Timer';
import { Welcome } from './screens/Welcome';
import { Action, BrandMark, colors, common, Copy, fonts, Icon, IconButton, Label, type IconName } from './ui';
import { useFastingNotifications } from './useFastingNotifications';

const tabs = [
  { name: 'Timer', icon: 'timer-outline' },
  { name: 'Plans', icon: 'clipboard-text-outline' },
  { name: 'Analytics', icon: 'chart-box-outline' },
] as const satisfies readonly { name: string; icon: IconName }[];
type Tab = (typeof tabs)[number]['name'];
type OpenSheet = { type: 'end' | 'adjust' | 'custom' | 'notifications' } | { type: 'history' | 'repeat'; id: string };
const defaultPlan = plans[1];

export default function App() {
  return (
    <SafeAreaProvider style={styles.root}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.root}>
        <LimitlessFast />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

function LimitlessFast() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Manrope_700Bold, Manrope_800ExtraBold,
  });
  const { data, load, loadError, commit, saving, saveError } = useLocalFasts();
  const reminders = useFastingNotifications(data);
  const { tap, clearTap } = reminders;
  const [tab, setTab] = useState<Tab>('Timer');
  const [period, setPeriod] = useState<Period>('Week');
  const [sheet, setSheet] = useState<OpenSheet | null>(null);
  const [lastSavedId, setLastSavedId] = useState<string | null>(null);
  const closeSheet = () => setSheet(null);
  const sheetStatus = { saving, saveError, onClose: closeSheet };

  useEffect(() => {
    if (!tap || !data?.guest) return;
    setTab('Timer');
    if (tap.kind === 'weekly') {
      const previous = !data.active && data.reminders?.weekly ? latestGoalFast(data.history) : undefined;
      setSheet(previous?.id === tap.fastId ? { type: 'repeat', id: tap.fastId } : null);
    } else {
      const saved = data.history.find((fast) => fast.id === tap.fastId);
      setSheet(saved ? { type: 'history', id: saved.id } : null);
    }
    clearTap();
  }, [clearTap, data, tap]);

  async function enableReminders() {
    if (!data?.reminders) {
      const saved = await commit((current) => ({ ...current, reminders: defaultReminders }));
      if (!saved) return;
    }
    await reminders.changePermission();
  }

  function setReminder(key: keyof ReminderPreferences, value: boolean) {
    void commit((current) => ({
      ...current,
      reminders: { progress: false, weekly: false, ...current.reminders, [key]: value },
    }));
  }

  async function startFast(goalHours: number, planName: string) {
    const startedAt = Date.now();
    const id = `${startedAt}-${Math.random().toString(36).slice(2)}`;
    const saved = await commit((current) => current.active ? current : {
      ...current,
      active: { id, planName, startedAt, goalHours },
    });
    if (saved) {
      closeSheet();
      setLastSavedId(null);
      setTab('Timer');
    }
  }

  async function adjustGoal(goalHours: number) {
    const saved = await commit((current) => current.active ? {
      ...current,
      active: { ...current.active, goalHours },
    } : current);
    if (saved) closeSheet();
  }

  async function togglePause() {
    const now = Date.now();
    await commit((current) => current.active ? {
      ...current,
      active: toggleFastPause(current.active, now),
    } : current);
  }

  async function finishFast() {
    const id = data?.active?.id;
    const now = Date.now();
    const saved = await commit((current) => current.active && current.active.id === id ? {
      ...current,
      active: null,
      history: [endFast(current.active, now), ...current.history],
    } : current);
    if (saved) {
      setLastSavedId(id ?? null);
      closeSheet();
    }
  }

  async function deleteFast(id: string) {
    const saved = await commit((current) => ({
      ...current, history: current.history.filter((fast) => fast.id !== id),
    }));
    if (saved) closeSheet();
  }

  if (loadError) {
    return (
      <View style={styles.center}>
        <Copy style={styles.centerCopy}>Couldn’t open your fasting data on this device.</Copy>
        <Action onPress={() => void load()}>Try Again</Action>
      </View>
    );
  }
  if (!data || (!fontsLoaded && !fontError)) {
    return <View style={styles.center}><ActivityIndicator size="large" color={colors.teal} accessibilityLabel="Loading LimitlessFast" /></View>;
  }
  if (!data.guest) {
    return <Welcome onContinue={() => void commit((current) => ({ ...current, guest: true }))} saving={saving} saveError={saveError} />;
  }

  const selectedFast = sheet?.type === 'history' ? data.history.find((fast) => fast.id === sheet.id) : undefined;
  const repeatFast = sheet?.type === 'repeat' && !data.active ? data.history.find((fast) => fast.id === sheet.id) : undefined;
  const lastSaved = data.history.find((fast) => fast.id === lastSavedId);

  return (
    <>
      <View style={styles.topBar}>
        <View style={[common.width, styles.header]}>
          <View style={styles.identity}>
            <BrandMark size={36} radius={10} />
            <View>
              <Copy style={styles.brand}>LimitlessFast</Copy>
              <Copy style={styles.headerCaption}>{tab}</Copy>
            </View>
          </View>
          <View style={styles.headerActions}>
            <View style={styles.guest} accessible accessibilityLabel="Guest mode">
              <Icon name="account-outline" size={15} />
              <Label style={styles.guestText}>Guest</Label>
            </View>
            {reminders.supported && (
              <IconButton icon="bell-outline" label="Notifications" onPress={() => setSheet({ type: 'notifications' })} />
            )}
          </View>
        </View>
      </View>

      <ScrollView key={tab} style={styles.content} contentContainerStyle={common.width} showsVerticalScrollIndicator={false}>
        {tab === 'Timer' && (
          <Timer fast={data.active} saving={saving} saveError={saveError} lastSaved={lastSaved}
            onViewSaved={(id) => setSheet({ type: 'history', id })} onDismissSaved={() => setLastSavedId(null)}
            onStart={() => void startFast(defaultPlan.hours, defaultPlan.name)} onPlans={() => setTab('Plans')}
            onEnd={() => setSheet({ type: 'end' })} onAdjust={() => setSheet({ type: 'adjust' })}
            onTogglePause={() => void togglePause()}
            onEnableReminders={reminders.supported && !data.reminders ? () => setSheet({ type: 'notifications' }) : undefined}
          />
        )}
        {tab === 'Plans' && (
          <Plans active={!!data.active} saving={saving} saveError={saveError}
            onStart={(plan) => void startFast(plan.hours, plan.name)} onCustom={() => setSheet({ type: 'custom' })}
          />
        )}
        {tab === 'Analytics' && (
          <Analytics history={data.history} period={period} onPeriodChange={setPeriod}
            onDetails={(id) => setSheet({ type: 'history', id })} onStart={() => setTab('Timer')}
          />
        )}
      </ScrollView>

      <View style={styles.bottomBar}>
        <View style={[common.width, styles.navigation]} accessibilityRole="tablist">
          {tabs.map((item) => {
            const selected = tab === item.name;
            return (
              <Pressable
                key={item.name} accessibilityRole="tab" accessibilityLabel={item.name} aria-selected={selected}
                onPress={() => setTab(item.name)}
                style={({ pressed }) => [styles.tab, pressed && { opacity: 0.6 }]}
              >
                <View style={[styles.tabIcon, selected && styles.selectedIcon]}>
                  <Icon name={item.icon} size={22} color={selected ? colors.teal : colors.muted} />
                </View>
                <Copy style={[styles.tabText, selected && styles.selectedText]}>{item.name}</Copy>
              </Pressable>
            );
          })}
        </View>
      </View>
      {sheet?.type === 'end' && data.active && <EndSheet {...sheetStatus} paused={isPaused(data.active)} onEnd={() => void finishFast()} />}
      {sheet?.type === 'adjust' && data.active && (
        <GoalSheet {...sheetStatus} goalHours={data.active.goalHours} onSave={(hours) => void adjustGoal(hours)} />
      )}
      {sheet?.type === 'custom' && (
        <GoalSheet {...sheetStatus} onSave={(hours) => void startFast(hours, 'Custom Fast')} />
      )}
      {sheet?.type === 'notifications' && reminders.supported && (
        <NotificationSheet preferences={data.reminders} allowed={!!reminders.permission?.allowed}
          canAsk={reminders.permission?.canAsk ?? true} exact={reminders.permission?.exact ?? null}
          busy={saving || reminders.busy} error={reminders.error} saveError={saveError}
          onAllow={() => void enableReminders()} onExact={() => void reminders.changePermission(true)}
          onRetry={reminders.retry} onChange={setReminder} onClose={closeSheet}
        />
      )}
      {repeatFast && (
        <RepeatFastSheet fast={repeatFast} {...sheetStatus} onStart={() => void startFast(repeatFast.goalHours, repeatFast.planName)} />
      )}
      {selectedFast && <HistorySheet {...sheetStatus} fast={selectedFast} onDelete={() => void deleteFast(selectedFast.id)} />}
    </>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  center: { flex: 1, gap: 14, padding: 24, alignItems: 'center', justifyContent: 'center' },
  centerCopy: { textAlign: 'center' },
  topBar: { backgroundColor: colors.canvas, borderBottomWidth: 1, borderColor: colors.line },
  header: { minHeight: 62, paddingHorizontal: 20, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  identity: { flexDirection: 'row', alignItems: 'center', gap: 9, flexShrink: 1 },
  brand: { fontFamily: fonts.display, fontSize: 17, lineHeight: 22, color: colors.ink, letterSpacing: -0.4 },
  headerCaption: { fontFamily: fonts.medium, fontSize: 11, lineHeight: 14 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  guest: { flexDirection: 'row', gap: 4, alignItems: 'center', backgroundColor: colors.tealMist, borderRadius: 20, paddingHorizontal: 9, paddingVertical: 5 },
  guestText: { fontSize: 11, letterSpacing: 0 },
  content: { flex: 1 },
  bottomBar: { borderTopWidth: 1, borderColor: colors.line, backgroundColor: colors.canvas },
  navigation: { minHeight: 64, paddingHorizontal: 15, paddingTop: 5, paddingBottom: 4, flexDirection: 'row' },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2 },
  tabIcon: { minWidth: 54, height: 30, paddingHorizontal: 12, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  selectedIcon: { backgroundColor: '#D8F5EF' },
  tabText: { fontFamily: fonts.medium, fontSize: 11, lineHeight: 17 },
  selectedText: { color: colors.teal, fontFamily: fonts.semibold },
});
