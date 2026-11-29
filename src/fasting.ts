export const HOUR = 3_600_000;
const MINUTE = 60_000;

export const plans = [
  { id: 'circadian', hours: 12, name: 'Circadian Rhythm', description: 'An overnight window', tone: 'blue' },
  { id: 'daily', hours: 16, name: 'Daily Intermittent', description: 'A 16:8 fasting schedule', tone: 'teal', featured: true },
  { id: 'full-day', hours: 24, name: 'Full Day / OMAD', description: 'One full day', tone: 'blue' },
  { id: 'extended-48', hours: 48, name: '48-Hour Fast', description: 'Two full days', tone: 'mint' },
  { id: 'extended-72', hours: 72, name: '72-Hour Fast', description: 'Three full days', tone: 'mint' },
  { id: 'extended-week', hours: 168, name: 'One Week', description: 'Seven full days', tone: 'gray' },
] as const;

export type Plan = (typeof plans)[number];
type Pause = { startedAt: number; endedAt: number | null };

export type Fast = {
  id: string;
  planName: string;
  startedAt: number;
  goalHours: number;
  pauses?: Pause[];
};
export type FinishedFast = Fast & { endedAt: number };
export type ReminderPreferences = { progress: boolean; weekly: boolean };
export type FastingData = {
  version: 1;
  guest: boolean;
  active: Fast | null;
  history: FinishedFast[];
  reminders?: ReminderPreferences;
};

export const initialData: FastingData = { version: 1, guest: false, active: null, history: [] };

export function isPaused(fast: Fast) {
  return fast.pauses?.at(-1)?.endedAt === null;
}

export function toggleFastPause(fast: Fast, now: number): Fast {
  const pauses = fast.pauses ?? [];
  const last = pauses.at(-1);
  if (last?.endedAt === null) {
    return {
      ...fast,
      pauses: [...pauses.slice(0, -1), { ...last, endedAt: Math.max(now, last.startedAt) }],
    };
  }
  return {
    ...fast,
    pauses: [...pauses, { startedAt: Math.max(now, last?.endedAt ?? fast.startedAt), endedAt: null }],
  };
}

export function endFast(fast: Fast, now: number): FinishedFast {
  const last = fast.pauses?.at(-1);
  const endedAt = Math.max(now, last?.endedAt ?? last?.startedAt ?? fast.startedAt);
  const finished = isPaused(fast) ? toggleFastPause(fast, endedAt) : fast;
  return { ...finished, endedAt };
}

function pausedBetween(fast: Fast, from: number, to: number) {
  return (fast.pauses ?? []).reduce((total, pause) => {
    const start = Math.max(pause.startedAt, from);
    const end = Math.min(pause.endedAt ?? to, to);
    return total + Math.max(0, end - start);
  }, 0);
}

function trackedDuration(fast: Fast, from: number, to: number) {
  const start = Math.max(fast.startedAt, from);
  return Math.max(0, to - start - pausedBetween(fast, start, to));
}

export function fastMilestoneAt(fast: Fast, elapsedTarget: number) {
  let time = fast.startedAt + elapsedTarget;
  for (const pause of fast.pauses ?? []) {
    if (pause.startedAt >= time) break;
    if (pause.endedAt === null) return null;
    time += pause.endedAt - pause.startedAt;
  }
  return time;
}

export function timerSnapshot(fast: Fast, now: number) {
  const target = fast.goalHours * HOUR;
  const elapsed = trackedDuration(fast, fast.startedAt, now);
  return {
    elapsed,
    remaining: Math.max(0, target - elapsed),
    progress: Math.min(1, elapsed / target),
    targetEnd: fastMilestoneAt(fast, target),
  };
}

export function fastDuration(fast: FinishedFast) {
  return trackedDuration(fast, fast.startedAt, fast.endedAt);
}

export function pauseDuration(fast: FinishedFast) {
  return pausedBetween(fast, fast.startedAt, fast.endedAt);
}

export function goalReached(fast: FinishedFast) {
  return fastDuration(fast) >= fast.goalHours * HOUR;
}

export function stopwatch(milliseconds: number, roundUp = false) {
  const seconds = roundUp ? Math.ceil(milliseconds / 1000) : Math.floor(milliseconds / 1000);
  return {
    hours: String(Math.floor(seconds / 3600)).padStart(2, '0'),
    minutes: String(Math.floor(seconds / 60) % 60).padStart(2, '0'),
    seconds: String(seconds % 60).padStart(2, '0'),
  };
}

export function durationLabel(milliseconds: number) {
  const minutes = Math.floor(milliseconds / MINUTE);
  if (minutes === 0) return '<1m';
  return `${Math.floor(minutes / 60)}h ${String(minutes % 60).padStart(2, '0')}m`;
}

export const timeLabel = (timestamp: number) => new Date(timestamp).toLocaleTimeString(undefined, {
  hour: 'numeric',
  minute: '2-digit',
});
export const shortDate = (timestamp: number) => new Date(timestamp).toLocaleDateString(undefined, {
  month: 'short',
  day: 'numeric',
});
export const weekdayLabel = (timestamp: number) => new Date(timestamp).toLocaleDateString(undefined, { weekday: 'short' });
export const fullDate = (timestamp: number) => new Date(timestamp).toLocaleDateString(undefined, {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
  year: 'numeric',
});

export function dayStart(timestamp: number, offset = 0) {
  const date = new Date(timestamp);
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + offset).getTime();
}

export function relativeDate(timestamp: number, now: number) {
  const day = dayStart(timestamp);
  if (day === dayStart(now)) return 'Today';
  if (day === dayStart(now, -1)) return 'Yesterday';
  if (day === dayStart(now, 1)) return 'Tomorrow';
  return shortDate(timestamp);
}

export const bands = [
  { from: 0, to: 12, label: 'First 12 hours', range: '0–12h', color: '#8AE2D8' },
  { from: 12, to: 18, label: '12 to 18 hours', range: '12–18h', color: '#16877D' },
  { from: 18, to: 24, label: '18 to 24 hours', range: '18–24h', color: '#005C55' },
  { from: 24, to: Infinity, label: 'Beyond 24 hours', range: '24h+', color: '#F47538' },
];

export function bandDurations(fasts: FinishedFast[]) {
  return bands.map((band) => fasts.reduce((total, fast) => {
    const end = Math.min(fastDuration(fast), band.to * HOUR);
    return total + Math.max(0, end - band.from * HOUR);
  }, 0));
}

export const periods = ['Week', 'Month', 'Year', 'All-time'] as const;
export type Period = (typeof periods)[number];

function monthStart(timestamp: number, offset: number) {
  const date = new Date(timestamp);
  return new Date(date.getFullYear(), date.getMonth() + offset, 1).getTime();
}

const monthLabel = (timestamp: number) => new Date(timestamp).toLocaleDateString(undefined, { month: 'short' });

export function analyticsFor(history: FinishedFast[], period: Period, now: number) {
  const today = dayStart(now);
  const start = {
    Week: dayStart(now, -6),
    Month: monthStart(now, 0),
    Year: monthStart(now, -11),
    'All-time': 0,
  }[period];
  const fasts = history.filter((fast) => fast.endedAt >= start && fast.endedAt <= now)
    .sort((first, second) => second.endedAt - first.endedAt);
  const total = fasts.reduce((sum, fast) => sum + fastDuration(fast), 0);
  const reached = fasts.filter(goalReached);
  const achievedDays = new Set(history.filter((fast) => fast.endedAt <= now && goalReached(fast))
    .map((fast) => dayStart(fast.endedAt)));
  let streak = 0;
  for (let offset = achievedDays.has(today) ? 0 : -1; achievedDays.has(dayStart(now, offset)); offset -= 1) {
    streak += 1;
  }

  const trackedStart = period === 'All-time' ? fasts.reduce((time, fast) => Math.min(time, fast.startedAt), now) : start;
  const tracked = history.reduce((sum, fast) => {
    return sum + trackedDuration(fast, trackedStart, Math.min(fast.endedAt, now));
  }, 0);
  const share = now > trackedStart ? Math.min(100, tracked / (now - trackedStart) * 100) : 0;

  const firstDay = period === 'Week' ? start : monthStart(now, 0);
  const nextMonth = monthStart(now, 1);
  const daysInMonth = new Date(dayStart(nextMonth, -1)).getDate();
  const leadingDays = (new Date(firstDay).getDay() + 6) % 7;
  const calendarStart = period === 'Week' ? firstDay : dayStart(firstDay, -leadingDays);
  const dayCount = period === 'Week' ? 7 : Math.ceil((daysInMonth + leadingDays) / 7) * 7;
  const calendar = Array.from({ length: dayCount }, (_, index) => {
    const day = dayStart(calendarStart, index);
    const inRange = period === 'Week' || (day >= firstDay && day < nextMonth);
    return { day, inRange, achieved: achievedDays.has(day), future: day > today };
  });

  return {
    fasts,
    total,
    streak,
    consistency: fasts.length ? Math.round(reached.length / fasts.length * 100) : 0,
    goalsMet: reached.length,
    average: fasts.length ? total / fasts.length : 0,
    longest: fasts.reduce((longest, fast) => Math.max(longest, fastDuration(fast)), 0),
    share,
    trend: trendFor(fasts, period, now, daysInMonth),
    calendar,
    calendarCaption: period === 'Week' ? 'Last 7 days' : new Date(now).toLocaleDateString(undefined, {
      month: 'long', year: 'numeric',
    }),
    bands: bandDurations(fasts),
  };
}

function trendFor(fasts: FinishedFast[], period: Period, now: number, daysInMonth: number) {
  const firstEnd = fasts.reduce((earliest, fast) => Math.min(earliest, fast.endedAt), now);
  const firstDate = new Date(firstEnd);
  const date = new Date(now);
  let trendPeriod = period;
  if (period === 'All-time') {
    if (firstEnd >= dayStart(now, -6)) trendPeriod = 'Week';
    else if (firstEnd >= monthStart(now, 0)) trendPeriod = 'Month';
    else if (firstEnd >= monthStart(now, -11)) trendPeriod = 'Year';
  }
  const allTimeYears = date.getFullYear() - firstDate.getFullYear() + 1;
  const firstYear = firstDate.getFullYear();
  const yearsPerBucket = Math.max(1, Math.ceil(allTimeYears / 6));
  const daysPerBucket = Math.ceil(daysInMonth / 6);
  const trendCount = {
    Week: 7,
    Month: Math.ceil(daysInMonth / daysPerBucket),
    Year: 6,
    'All-time': Math.ceil(allTimeYears / yearsPerBucket),
  }[trendPeriod];
  return Array.from({ length: trendCount }, (_, index) => {
    const year = firstYear + index * yearsPerBucket;
    const from = {
      Week: dayStart(now, index - 6),
      Month: dayStart(monthStart(now, 0), index * daysPerBucket),
      Year: monthStart(now, index * 2 - 11),
      'All-time': new Date(year, 0, 1).getTime(),
    }[trendPeriod];
    const to = {
      Week: dayStart(from, 1),
      Month: dayStart(from, daysPerBucket),
      Year: monthStart(from, 2),
      'All-time': new Date(year + yearsPerBucket, 0, 1).getTime(),
    }[trendPeriod];
    const group = fasts.filter((fast) => fast.endedAt >= from && fast.endedAt < to);
    const hours = group.reduce((sum, fast) => sum + fastDuration(fast) / HOUR, 0);
    const label = {
      Week: weekdayLabel(from),
      Month: shortDate(from),
      Year: monthLabel(from),
      'All-time': String(year),
    }[trendPeriod];
    const value = period === 'Week' || !group.length ? hours : hours / group.length;
    return { label, hours: value, count: group.length };
  });
}
