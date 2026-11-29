import * as Notifications from 'expo-notifications';
import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import { AppState, Linking, Platform } from 'react-native';
import type { FastingData } from './fasting';
import { readReminderTap, reminderPrefix, remindersFor, type ReminderTap } from './reminderSchedule';

const supported = Platform.OS === 'android' || Platform.OS === 'ios';
const channels = { progress: 'fast-progress', weekly: 'weekly-check-ins' };

if (supported) {
  Notifications.setNotificationHandler({
    handleNotification: async (notification) => {
      const show = notification.request.identifier.startsWith(reminderPrefix);
      return { shouldShowBanner: show, shouldShowList: show, shouldPlaySound: show, shouldSetBadge: false };
    },
  });
}

async function prepareChannels() {
  if (Platform.OS !== 'android') return;
  await Promise.all([
    Notifications.setNotificationChannelAsync(channels.progress, {
      name: 'Fast milestones',
      importance: Notifications.AndroidImportance.DEFAULT,
    }),
    Notifications.setNotificationChannelAsync(channels.weekly, {
      name: 'Weekly check-ins',
      importance: Notifications.AndroidImportance.DEFAULT,
    }),
  ]);
}

function hasNotificationPermission(permission: Notifications.NotificationPermissionsStatus) {
  const iosStatus = permission.ios?.status;
  return permission.granted || iosStatus === Notifications.IosAuthorizationStatus.PROVISIONAL
    || iosStatus === Notifications.IosAuthorizationStatus.EPHEMERAL;
}

type Permission = {
  allowed: boolean;
  canAsk: boolean;
  exact: { granted: boolean; canAskAgain: boolean } | null;
};

async function permissions(): Promise<Permission> {
  const allowed = await Notifications.getPermissionsAsync();
  const exact = Platform.OS === 'android'
    ? await Notifications.getExactAlarmPermissionsAsync().catch(() => null)
    : null;
  return { allowed: hasNotificationPermission(allowed), canAsk: allowed.canAskAgain, exact };
}

async function syncNotifications(data: FastingData, permission: Permission) {
  const desired = permission.allowed ? remindersFor(data, Date.now()) : [];
  if (desired.length) await prepareChannels();

  const installed = await Notifications.getAllScheduledNotificationsAsync();
  const pending = new Map(desired.map((item) => [item.id, item]));
  const precise = permission.exact?.granted ?? Platform.OS === 'ios';

  for (const request of installed) {
    if (!request.identifier.startsWith(reminderPrefix)) continue;
    const item = pending.get(request.identifier);
    const metadata = request.content.data;
    if (item && metadata?.time === item.time && metadata.goalHours === item.goalHours && metadata.precise === precise) {
      pending.delete(request.identifier);
    } else {
      await Notifications.cancelScheduledNotificationAsync(request.identifier);
    }
  }

  for (const item of pending.values()) {
    if (item.time <= Date.now()) continue;
    await Notifications.scheduleNotificationAsync({
      identifier: item.id,
      content: {
        title: item.title,
        body: item.body,
        sound: 'default',
        data: { kind: item.kind, fastId: item.fastId, time: item.time, goalHours: item.goalHours, precise },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: item.time,
        channelId: item.kind === 'weekly' ? channels.weekly : channels.progress,
      },
    });
  }
}

export function useFastingNotifications(data: FastingData | null) {
  const [permission, setPermission] = useState<Permission | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const [syncError, setSyncError] = useState(false);
  const [tap, setTap] = useState<ReminderTap | null>(null);
  const [revision, refresh] = useReducer((count: number) => count + 1, 0);
  const queue = useRef(Promise.resolve());

  useEffect(() => {
    if (!supported) return;
    const appState = AppState.addEventListener('change', (state) => { if (state === 'active') refresh(); });
    function readResponse(response: Notifications.NotificationResponse | null) {
      const request = response?.notification.request;
      if (request?.identifier.startsWith(reminderPrefix)) {
        setTap(readReminderTap(request.content.data));
      }
    }
    const subscription = Notifications.addNotificationResponseReceivedListener(readResponse);
    void Notifications.getLastNotificationResponseAsync().then(readResponse).catch(() => {});
    return () => {
      appState.remove();
      subscription.remove();
    };
  }, []);

  useEffect(() => {
    if (!supported || !data?.guest) return;
    let current = true;
    queue.current = queue.current.then(async () => {
      if (!current) return;
      try {
        const status = await permissions();
        if (!current) return;
        setPermission(status);
        await syncNotifications(data, status);
        if (current) setSyncError(false);
      } catch {
        if (current) setSyncError(true);
      }
    });
    return () => { current = false; };
  }, [data, revision]);

  async function changePermission(exact = false) {
    setBusy(true);
    setError(false);
    try {
      if (exact) {
        await Notifications.requestExactAlarmPermissionsAsync();
      } else {
        await prepareChannels();
        const status = await Notifications.getPermissionsAsync();
        if (!hasNotificationPermission(status)) {
          if (status.canAskAgain) await Notifications.requestPermissionsAsync();
          else await Linking.openSettings();
        }
      }
    } catch {
      setError(true);
    } finally {
      setBusy(false);
      refresh();
    }
  }

  const clearTap = useCallback(() => {
    setTap(null);
    void Notifications.clearLastNotificationResponseAsync().catch(() => {});
  }, []);

  function retry() {
    setError(false);
    refresh();
  }

  return { supported, permission, busy, error: error || syncError, changePermission, retry, tap, clearTap };
}
