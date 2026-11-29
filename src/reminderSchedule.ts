import { fastMilestoneAt, goalReached, HOUR, isPaused, type Fast, type FastingData, type FinishedFast } from './fasting';

export const reminderPrefix = 'limitlessfast:';
export const defaultReminders = { progress: true, weekly: true };

export type ReminderKind = 'halfway' | 'goal' | 'weekly';
export type ReminderTap = { kind: ReminderKind; fastId: string };
export type FastingReminder = ReminderTap & {
  id: string;
  time: number;
  goalHours: number;
  title: string;
  body: string;
};

export function latestGoalFast(history: FinishedFast[]) {
  return history.reduce<FinishedFast | undefined>((latest, fast) => (
    (!latest || fast.endedAt > latest.endedAt) && goalReached(fast) ? fast : latest
  ), undefined);
}

function reminder(fast: Fast, kind: ReminderKind, time: number, title: string, body: string): FastingReminder {
  return {
    id: `${reminderPrefix}${kind}:${fast.id}`,
    kind, time, fastId: fast.id, goalHours: fast.goalHours, title, body,
  };
}

export function remindersFor(data: FastingData, now: number): FastingReminder[] {
  if (!data.guest || !data.reminders) return [];

  const { active, history, reminders } = data;
  if (active) {
    if (!reminders.progress || isPaused(active)) return [];
    const goal = active.goalHours * HOUR;
    const halfway = fastMilestoneAt(active, goal / 2);
    const done = fastMilestoneAt(active, goal);
    const scheduled: FastingReminder[] = [];
    if (halfway !== null && halfway > now) {
      scheduled.push(reminder(active, 'halfway', halfway, 'You’re halfway there',
        `You’ve logged ${active.goalHours / 2} of ${active.goalHours} hours. Open LimitlessFast to see your progress.`));
    }
    if (done !== null && done > now) {
      scheduled.push(reminder(active, 'goal', done, 'Fasting goal reached',
        `You’ve reached your ${active.goalHours}-hour goal. Open LimitlessFast when you’re ready to end and save.`));
    }
    return scheduled;
  }

  const previous = reminders.weekly ? latestGoalFast(history) : undefined;
  if (!previous) return [];
  const nextWeek = new Date(previous.endedAt);
  nextWeek.setDate(nextWeek.getDate() + 7);
  const time = nextWeek.getTime();
  return time > now ? [reminder(previous, 'weekly', time, 'Want to repeat your fast?',
    `It’s been a week since your ${previous.goalHours}-hour fast. Open LimitlessFast to choose whether to repeat it.`)] : [];
}

export function readReminderTap(data: Record<string, unknown> | undefined): ReminderTap | null {
  const kind = data?.kind;
  const fastId = data?.fastId;
  if ((kind === 'halfway' || kind === 'goal' || kind === 'weekly') && typeof fastId === 'string') {
    return { kind, fastId };
  }
  return null;
}
