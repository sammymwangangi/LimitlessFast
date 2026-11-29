import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Circle, Defs, Line, LinearGradient, Path, Polyline, Stop } from 'react-native-svg';
import {
  analyticsFor, bands, durationLabel, fastDuration, goalReached, HOUR, periods, shortDate, timeLabel, weekdayLabel,
  type FinishedFast, type Period,
} from '../fasting';
import { useClock } from '../useClock';
import { Action, colors, common, Copy, fonts, Icon, Label, SectionTitle, Title, type IconName } from '../ui';

type AnalyticsData = ReturnType<typeof analyticsFor>;

export function Analytics({ history, period, onPeriodChange, onDetails, onStart }: {
  history: FinishedFast[]; period: Period; onPeriodChange: (period: Period) => void;
  onDetails: (id: string) => void; onStart: () => void;
}) {
  const [visibleCount, setVisibleCount] = useState(10);
  const now = useClock(30_000);
  const stats = analyticsFor(history, period, now);
  const share = stats.share > 0 && stats.share < 1 ? '<1%' : `${Math.round(stats.share)}%`;

  return (
    <View style={common.body}>
      <View style={styles.intro}>
        <Title>Analytics</Title>
        <Copy>See your fasting habits over time.</Copy>
      </View>

      <View style={styles.filters} accessibilityRole="tablist">
        {periods.map((item) => (
          <Pressable
            key={item} accessibilityRole="tab" aria-selected={period === item}
            onPress={() => { onPeriodChange(item); setVisibleCount(10); }}
            style={({ pressed }) => [styles.filter, item === period && styles.selectedFilter, pressed && { opacity: 0.6 }]}
          >
            <Copy style={[styles.filterText, item === period && { color: colors.teal }]}>{item}</Copy>
          </Pressable>
        ))}
      </View>

      <View style={styles.summary}>
        <View style={common.sectionHeader}>
          <View style={styles.summaryTitle}>
            <Icon name="chart-bar" size={17} color="#A3F4E6" />
            <Label style={styles.summaryLabel}>FASTING OVERVIEW</Label>
          </View>
          <Copy style={styles.summaryCount}>{stats.fasts.length} {stats.fasts.length === 1 ? 'fast' : 'fasts'}</Copy>
        </View>
        <View style={styles.summaryMetrics}>
          <Metric label="Total fasted" value={stats.total ? durationLabel(stats.total) : '0h'} />
          <Metric label="Active streak" value={`${stats.streak}d`} flame={stats.streak > 0} />
          <Metric label="Goals met" value={stats.fasts.length ? `${stats.consistency}%` : '—'} />
        </View>
      </View>

      <Trend data={stats.trend} weekly={period === 'Week'} />
      <Breakdown total={stats.total} durations={stats.bands} />
      <Heatmap days={stats.calendar} caption={stats.calendarCaption} />

      <View style={styles.statGrid}>
        <View style={styles.statRow}>
          <SnapshotMetric icon="check-circle-outline" label="Goals achieved" value={String(stats.goalsMet)} />
          <SnapshotMetric icon="timer-outline" label="Average fast" value={stats.fasts.length ? durationLabel(stats.average) : '—'} />
        </View>
        <View style={styles.statRow}>
          <SnapshotMetric icon="trophy-outline" label="Longest fast" value={stats.fasts.length ? durationLabel(stats.longest) : '—'} />
          <SnapshotMetric icon="chart-donut" label="Logged fasting share" value={share} />
        </View>
        <Copy style={styles.small}>Share of this period covered by saved fasting time.</Copy>
      </View>

      <View style={styles.history}>
        <SectionTitle>Fasting History</SectionTitle>
        {stats.fasts.length === 0 ? (
          <View style={[common.card, styles.empty]}>
            <View style={styles.emptyIcon}><Icon name="history" size={24} /></View>
            <SectionTitle>{history.length ? 'No fasts in this period' : 'No fasts yet'}</SectionTitle>
            <Copy style={styles.emptyText}>
              {history.length ? 'Choose another period to see more.' : 'Ended fasts will appear here.'}
            </Copy>
            {history.length === 0 && <Action compact kind="tint" onPress={onStart}>Go to Timer</Action>}
          </View>
        ) : (
          <View style={styles.historyList}>
            {stats.fasts.slice(0, visibleCount).map((fast) => (
              <HistoryRow key={fast.id} fast={fast} onPress={() => onDetails(fast.id)} />
            ))}
            {visibleCount < stats.fasts.length && (
              <Action kind="secondary" onPress={() => setVisibleCount((count) => count + 10)}>Show More</Action>
            )}
          </View>
        )}
      </View>
    </View>
  );
}

function Metric({ label, value, flame }: { label: string; value: string; flame?: boolean }) {
  return (
    <View style={styles.metric}>
      <View style={styles.metricValueRow}>
        {flame && <Icon name="fire" color="#FF9C67" size={16} />}
        <Copy style={styles.metricValue} adjustsFontSizeToFit numberOfLines={1}>{value}</Copy>
      </View>
      <Copy style={styles.metricLabel}>{label}</Copy>
    </View>
  );
}

function SnapshotMetric({ icon, label, value }: { icon: IconName; label: string; value: string }) {
  return (
    <View style={[common.card, styles.snapshotMetric]}>
      <Icon name={icon} size={17} />
      <Copy style={styles.snapshotValue}>{value}</Copy>
      <Copy style={styles.small}>{label}</Copy>
    </View>
  );
}

function Trend({ data, weekly }: { data: AnalyticsData['trend']; weekly: boolean }) {
  const [width, setWidth] = useState(310);
  const plotHeight = 118;
  const baseline = plotHeight - 9;
  const upper = Math.max(20, ...data.map((point) => point.hours)) * 1.12;
  const position = (hours: number) => baseline - hours / upper * (baseline - 8);
  const peak = data.reduce<number>((best, item, index) => {
    return item.count && (best < 0 || item.hours > data[best].hours) ? index : best;
  }, -1);
  const points = data.map((point, index) => ({
    x: (index + 0.5) * width / data.length,
    y: position(point.hours),
    count: point.count,
  }));
  const top = points.map(({ x, y }) => `${x},${y}`).join(' ');
  const area = `M${points[0].x},${baseline} L${top} L${points[points.length - 1].x},${baseline} Z`;
  const summary = peak >= 0
    ? data.map((point) => `${point.label} ${point.count ? durationLabel(Math.round(point.hours * HOUR)) : 'no fasts'}`).join(', ')
    : 'No fasts to chart';

  return (
    <View style={[common.card, styles.card]}>
      <View>
        <SectionTitle>Fasting Trend</SectionTitle>
        <Copy style={styles.small}>{weekly ? 'Total duration by day ended' : 'Average duration per fast'}</Copy>
      </View>
      <View onLayout={(event) => setWidth(event.nativeEvent.layout.width)} accessible accessibilityLabel={summary}>
        <Svg width="100%" height={plotHeight}>
          <Defs>
            <LinearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#7CDBCC" stopOpacity={0.48} />
              <Stop offset="1" stopColor="#7CDBCC" stopOpacity={0.07} />
            </LinearGradient>
          </Defs>
          <Line x1={0} x2={width} y1={baseline} y2={baseline} stroke={colors.line} />
          <Line x1={0} x2={width} y1={position(16)} y2={position(16)} stroke="#D89470" strokeDasharray="4 4" strokeWidth={1.2} />
          {peak >= 0 && (
            <>
              <Path d={area} fill="url(#chartFill)" />
              {points.length > 1 && <Polyline points={top} fill="none" stroke="#08766C" strokeWidth={2.6} strokeLinejoin="round" />}
              {points.map((point, index) => (
                <Circle key={index} cx={point.x} cy={point.y} r={index === peak ? 6 : point.count ? 4 : 2.5}
                  fill={index === peak ? colors.orange : point.count ? colors.teal : '#A2BCB8'} stroke={colors.white} strokeWidth={1.3}
                />
              ))}
            </>
          )}
        </Svg>
        {peak < 0 && <Copy style={styles.chartEmpty}>No fasts in this period</Copy>}
        <View style={styles.axis}>
          {data.map((point, index) => (
            <Copy key={index} numberOfLines={1} adjustsFontSizeToFit style={styles.axisLabel}>{point.label}</Copy>
          ))}
        </View>
      </View>
      <View style={styles.chartFooter}>
        {peak >= 0 && (
          <Copy style={[styles.small, styles.peakLabel]}>
            {data[peak].label} peak · {durationLabel(Math.round(data[peak].hours * HOUR))}
          </Copy>
        )}
        <View style={styles.legend}>
          <View style={styles.guide} /><Copy style={styles.small}>16h reference</Copy>
        </View>
      </View>
    </View>
  );
}

function Breakdown({ total, durations }: { total: number; durations: number[] }) {
  const radius = 39;
  const circumference = 2 * Math.PI * radius;
  return (
    <View style={[common.card, styles.card]}>
      <SectionTitle>Time by Fasting Window</SectionTitle>
      <View style={styles.breakdownBody}>
        <View accessible={false} style={styles.donut}>
          <Svg width={100} height={100} viewBox="0 0 100 100">
            <Circle cx={50} cy={50} r={radius} fill="none" stroke={colors.neutral} strokeWidth={11} />
            {bands.map((band, index) => {
              if (!total || !durations[index]) return null;
              const previous = durations.slice(0, index).reduce((sum, duration) => sum + duration, 0);
              const length = durations[index] / total * circumference;
              return (
                <Circle key={band.label} cx={50} cy={50} r={radius} fill="none" stroke={band.color} strokeWidth={11}
                  transform="rotate(-90 50 50)"
                  strokeDasharray={[length, circumference - length]} strokeDashoffset={-previous / total * circumference}
                />
              );
            })}
          </Svg>
          <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.donutContent]}><Icon name="timer-outline" size={25} /></View>
        </View>
        <View style={styles.bandLegend}>
          {bands.map((band, index) => (
            <View key={band.label} style={styles.bandLegendRow}>
              <View style={[styles.dot, { backgroundColor: band.color }]} />
              <Copy style={styles.bandLabel}>{band.range}</Copy>
              <Copy style={styles.bandValue}>{durations[index] ? durationLabel(durations[index]) : '—'}</Copy>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

function Heatmap({ days, caption }: { days: AnalyticsData['calendar']; caption: string }) {
  const weeks = Array.from({ length: days.length / 7 }, (_, index) => days.slice(index * 7, (index + 1) * 7));
  const achievedCount = days.filter((entry) => entry.achieved && entry.inRange).length;
  return (
    <View style={[common.card, styles.card]}>
      <View>
        <SectionTitle>Consistency Calendar</SectionTitle>
        <Copy style={styles.small}>{caption} · {achievedCount} {achievedCount === 1 ? 'day' : 'days'} with a goal met</Copy>
      </View>
      <View style={styles.calendar}>
        <View style={styles.calendarRow}>
          {days.slice(0, 7).map(({ day }) => (
            <Copy key={day} style={styles.axisLabel}>
              {weekdayLabel(day)}
            </Copy>
          ))}
        </View>
        {weeks.map((week) => (
          <View key={week[0].day} style={styles.calendarRow}>
            {week.map(({ day, inRange, achieved, future }) => inRange ? (
              <View key={day} accessible accessibilityLabel={`${shortDate(day)}, ${future ? 'upcoming' : achieved ? 'goal met' : 'no goal met'}`}
                style={[styles.day, achieved && styles.achievedDay, future && styles.futureDay]}
              >
                <Copy style={[styles.dayText, achieved && { color: colors.white }, future && { color: colors.muted }]}>
                  {new Date(day).getDate()}
                </Copy>
              </View>
            ) : <View key={day} style={styles.blankDay} />)}
          </View>
        ))}
      </View>
    </View>
  );
}

function HistoryRow({ fast, onPress }: { fast: FinishedFast; onPress: () => void }) {
  const reached = goalReached(fast);
  return (
    <Pressable
      accessibilityRole="button" accessibilityHint="Opens fasting details" onPress={onPress}
      style={({ pressed }) => [common.card, styles.historyRow, pressed && { backgroundColor: colors.tealMist }]}
    >
      <View style={styles.historyIcon}><Icon name={reached ? 'check-circle-outline' : 'timer-outline'} size={23} /></View>
      <View style={styles.historyCopy}>
        <Copy style={styles.historyName}>{fast.planName}</Copy>
        <Copy style={styles.small}>{shortDate(fast.endedAt)} · {timeLabel(fast.endedAt)}</Copy>
      </View>
      <Copy style={styles.historyDuration}>{durationLabel(fastDuration(fast))}</Copy>
      <Icon name="chevron-right" size={17} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  intro: { gap: 3 },
  filters: { flexDirection: 'row', backgroundColor: colors.neutral, borderRadius: 30, padding: 4, gap: 2 },
  filter: { flex: 1, minHeight: 39, justifyContent: 'center', alignItems: 'center', borderRadius: 24, paddingHorizontal: 2 },
  selectedFilter: { backgroundColor: colors.white, boxShadow: '0px 1px 4px rgba(19, 39, 34, 0.10)' },
  filterText: { fontFamily: fonts.semibold, fontSize: 12, textAlign: 'center' },
  summary: { backgroundColor: colors.teal, borderRadius: 23, padding: 16, gap: 14 },
  summaryTitle: { flexShrink: 1, flexDirection: 'row', alignItems: 'center', gap: 6 },
  summaryLabel: { color: '#C0FAEF' },
  summaryCount: {
    backgroundColor: '#FFFFFF1C', color: '#E5FFF9', borderRadius: 20,
    paddingVertical: 2, paddingHorizontal: 9, fontSize: 11, fontFamily: fonts.medium,
  },
  summaryMetrics: { gap: 10, flexDirection: 'row', borderTopWidth: 1, borderColor: '#FFFFFF38', paddingTop: 12 },
  metric: { flex: 1, gap: 2 },
  metricValueRow: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  metricValue: { flexShrink: 1, color: colors.white, fontFamily: fonts.display, fontSize: 24, lineHeight: 30, letterSpacing: -0.7 },
  metricLabel: { color: '#D3F3ED', fontSize: 11, lineHeight: 17 },
  card: { padding: 15, gap: 11 },
  small: { fontSize: 11, lineHeight: 17 },
  chartEmpty: { position: 'absolute', top: 53, left: 0, right: 0, textAlign: 'center', fontSize: 12 },
  axis: { flexDirection: 'row' },
  axisLabel: { flex: 1, textAlign: 'center', fontSize: 10, lineHeight: 17, fontFamily: fonts.medium },
  chartFooter: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  peakLabel: { color: colors.orangeDark, fontFamily: fonts.semibold, flexShrink: 1 },
  legend: { flexDirection: 'row', gap: 6, alignItems: 'center', marginLeft: 'auto' },
  guide: { width: 16, borderTopWidth: 1, borderStyle: 'dashed', borderColor: '#B5714D' },
  breakdownBody: { flexDirection: 'row', alignItems: 'center', gap: 13 },
  donut: { width: 100, height: 100 },
  donutContent: { alignItems: 'center', justifyContent: 'center' },
  bandLegend: { flex: 1, gap: 5 },
  bandLegendRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  bandLabel: { flex: 1, fontSize: 12, lineHeight: 17, fontFamily: fonts.medium },
  bandValue: { color: colors.ink, fontSize: 11, lineHeight: 17 },
  calendar: { gap: 5 },
  calendarRow: { flexDirection: 'row', gap: 5 },
  day: {
    flex: 1, height: 31, backgroundColor: colors.tealMist, borderRadius: 7,
    alignItems: 'center', justifyContent: 'center',
  },
  achievedDay: { backgroundColor: colors.teal },
  futureDay: { backgroundColor: colors.canvas },
  blankDay: { flex: 1, height: 31 },
  dayText: { color: colors.teal, fontFamily: fonts.semibold, fontSize: 11, lineHeight: 16 },
  statGrid: { gap: 7 },
  statRow: { flexDirection: 'row', gap: 7 },
  snapshotMetric: { flex: 1, padding: 11, gap: 2, borderRadius: 16 },
  snapshotValue: { color: colors.ink, fontFamily: fonts.heading, fontSize: 19, lineHeight: 25 },
  history: { gap: 10, marginTop: 2 },
  historyList: { gap: 8 },
  historyRow: { flexDirection: 'row', alignItems: 'center', padding: 10, gap: 9, minHeight: 66, borderRadius: 17 },
  historyIcon: { width: 40, height: 40, backgroundColor: colors.tealMist, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  historyCopy: { flex: 1 },
  historyName: { color: colors.ink, fontFamily: fonts.semibold, fontSize: 13, lineHeight: 19 },
  historyDuration: { fontFamily: fonts.semibold, color: colors.ink, fontSize: 13 },
  empty: { alignItems: 'center', padding: 18, gap: 8 },
  emptyIcon: { padding: 10, borderRadius: 20, backgroundColor: colors.tealMist },
  emptyText: { textAlign: 'center', marginBottom: 3, fontSize: 12 },
});
