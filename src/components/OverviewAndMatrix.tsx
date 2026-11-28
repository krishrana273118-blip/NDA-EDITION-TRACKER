import React from 'react';
import { PILLARS, WEEK_COLORS } from '../data/defaults';
import type { MonthData, PillarKey } from '../types/tracker';
import { getLongestStreak, getWeekdayLetter, getWeekGroups } from '../utils/calculations';
import { DonutChart } from './DonutChart';

interface OverviewAndMatrixProps {
  data: MonthData;
  year: number;
  month: number;
  daysInMonth: number;
  selectedDay: number;
  onSelectDay: (day: number) => void;
  onToggleMatrixCell: (pillar: PillarKey, day: number, checked: boolean) => void;
  onUpdatePillarGoal: (pillar: PillarKey, goal: number) => void;
}

export const OverviewAndMatrix: React.FC<OverviewAndMatrixProps> = ({
  data,
  year,
  month,
  daysInMonth,
  selectedDay,
  onSelectDay,
  onToggleMatrixCell,
  onUpdatePillarGoal,
}) => {
  const weeks = getWeekGroups(daysInMonth);
  const dayNumbers = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  // Monthly totals & averages
  let kcalSum = 0;
  let kcalDays = 0;
  let protSum = 0;
  let protDays = 0;
  let runSum = 0;
  let runDays = 0;
  let sleepSum = 0;
  let sleepDays = 0;
  let studySum = 0;
  let skillMins = 0;
  let workoutCount = 0;

  for (let d = 1; d <= daysInMonth; d++) {
    const day = data.days[d];
    if (!day) continue;
    if (day.kcal && day.kcal > 0) {
      kcalSum += Number(day.kcal);
      kcalDays++;
    }
    if (day.protein && day.protein > 0) {
      protSum += Number(day.protein);
      protDays++;
    }
    if (day.run && day.run > 0) {
      runSum += Number(day.run);
      runDays++;
    }
    if (day.sleep && day.sleep > 0) {
      sleepSum += Number(day.sleep);
      sleepDays++;
    }
    if (day.study && day.study > 0) studySum += Number(day.study);
    if (day.skill && day.skill > 0) skillMins += Number(day.skill);
    if (day.checks?.workout) workoutCount++;
  }

  let totalDone = 0;
  let totalGoals = 0;
  let hitCount = 0;

  const progressRows = PILLARS.map((p) => {
    let count = 0;
    for (let d = 1; d <= daysInMonth; d++) {
      if (data.days[d]?.checks?.[p.key]) count++;
    }
    const goal = Math.max(1, Number(data.pillarGoals[p.key]) || p.defaultGoal);
    const pct = Math.min(100, (count / goal) * 100);
    if (pct >= 80) hitCount++;
    totalDone += count;
    totalGoals += goal;
    return {
      pillar: p,
      count,
      goal,
      pct,
      streak: getLongestStreak(data, p.key, daysInMonth),
    };
  });

  const weekColsTemplate = weeks.map((w) => `${w.end - w.start + 1}fr`).join(' ');

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-4 items-start">
      {/* Main Matrix & Bar Chart Card */}
      <div className="tracker-card min-w-0">
        <div className="p-3.5 border-b border-[var(--border-soft)] space-y-4">
          {/* Bar Chart */}
          <div className="overflow-x-auto pb-1">
            <div className="min-w-[680px]">
              <div
                className="grid gap-1 text-[10.5px] font-semibold uppercase tracking-wide text-[var(--text-muted)] text-center mb-1.5"
                style={{ gridTemplateColumns: weekColsTemplate }}
              >
                {weeks.map((w) => (
                  <div key={w.weekIndex} className="py-0.5 rounded bg-[var(--bg-subtle)]">
                    {w.label}
                  </div>
                ))}
              </div>
              <div
                className="grid gap-1 items-end h-[92px] border-b border-[var(--border-soft)] pb-1"
                style={{ gridTemplateColumns: `repeat(${daysInMonth}, minmax(16px, 1fr))` }}
              >
                {dayNumbers.map((d) => {
                  const color = WEEK_COLORS[Math.floor((d - 1) / 7) % WEEK_COLORS.length].bg;
                  const checks = data.days[d]?.checks || {};
                  const doneCount = PILLARS.filter((p) => checks[p.key]).length;
                  const pct = Math.round((doneCount / PILLARS.length) * 100);
                  return (
                    <button
                      key={d}
                      type="button"
                      onClick={() => onSelectDay(d)}
                      title={`Day ${d}: ${doneCount}/${PILLARS.length} (${pct}%)`}
                      className={`h-full flex items-end justify-center rounded-t cursor-pointer transition-opacity ${
                        d === selectedDay ? 'ring-1 ring-[var(--accent)] bg-[var(--bg-subtle)]' : 'hover:opacity-85'
                      }`}
                    >
                      <div
                        className="w-full max-w-[14px] rounded-t transition-all duration-200"
                        style={{ height: `${Math.max(pct, 3)}%`, backgroundColor: color, opacity: pct === 0 ? 0.25 : 1 }}
                      />
                    </button>
                  );
                })}
              </div>
              <div
                className="grid gap-1 text-center mt-1 text-[9px] tabular-nums text-[var(--text-muted)]"
                style={{ gridTemplateColumns: `repeat(${daysInMonth}, minmax(16px, 1fr))` }}
              >
                {dayNumbers.map((d) => {
                  const checks = data.days[d]?.checks || {};
                  const doneCount = PILLARS.filter((p) => checks[p.key]).length;
                  const pct = Math.round((doneCount / PILLARS.length) * 100);
                  return (
                    <div key={d} className="leading-tight">
                      <div className="font-semibold text-[var(--text-main)]">{pct}%</div>
                      <div>{doneCount}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 5 Week Rings */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-1">
            {weeks.map((w) => {
              const possible = PILLARS.length * (w.end - w.start + 1);
              let done = 0;
              for (let d = w.start; d <= w.end; d++) {
                PILLARS.forEach((p) => {
                  if (data.days[d]?.checks?.[p.key]) done++;
                });
              }
              const pct = possible ? (done / possible) * 100 : 0;
              return (
                <div
                  key={w.weekIndex}
                  className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] py-2.5 px-2 flex flex-col items-center gap-1.5"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                    {w.label}
                  </span>
                  <DonutChart pct={pct} color={WEEK_COLORS[w.weekIndex].bg} size={68} />
                </div>
              );
            })}
          </div>
        </div>

        <div className="tracker-card-header">
          <span className="text-[13.5px] font-bold">Daily Discipline Matrix</span>
          <span className="text-[11.5px] text-[var(--text-muted)]">
            Tap a day header to log numbers, or tap checkboxes directly
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[11.5px]">
            <thead>
              <tr>
                <th
                  rowSpan={2}
                  className="sticky left-0 z-10 bg-[var(--bg-subtle)] text-left px-3 py-2 border-b border-r border-[var(--border-soft)] font-bold min-w-[140px]"
                >
                  Core Pillars
                </th>
                {weeks.map((w) => (
                  <th
                    key={w.weekIndex}
                    colSpan={w.end - w.start + 1}
                    className="text-center text-white font-bold py-1.5 border-b border-r border-[var(--border-soft)] text-[11px] uppercase tracking-wider"
                    style={{ backgroundColor: WEEK_COLORS[w.weekIndex].bg }}
                  >
                    {w.label}
                  </th>
                ))}
              </tr>
              <tr>
                {dayNumbers.map((d) => {
                  const theme = WEEK_COLORS[Math.floor((d - 1) / 7)];
                  const isSelected = d === selectedDay;
                  return (
                    <th
                      key={d}
                      onClick={() => onSelectDay(d)}
                      style={{ backgroundColor: theme.soft }}
                      className={`py-1 px-1 text-center font-semibold border-b border-r border-[var(--border-soft)] cursor-pointer select-none min-w-[28px] tabular-nums transition-all ${
                        isSelected ? 'ring-2 ring-inset ring-[var(--accent)] font-bold' : ''
                      }`}
                    >
                      <div className="text-[9.5px] text-[var(--text-muted)]">
                        {getWeekdayLetter(year, month, d)}
                      </div>
                      <div>{d}</div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {PILLARS.map((p) => (
                <tr key={p.key} className="hover:bg-[var(--bg-hover)]/50">
                  <td className="sticky left-0 z-10 bg-[var(--bg-card)] px-3 py-1.5 border-b border-r border-[var(--border-soft)] font-semibold whitespace-nowrap">
                    {p.label}
                  </td>
                  {dayNumbers.map((d) => {
                    const theme = WEEK_COLORS[Math.floor((d - 1) / 7)];
                    const checked = !!(data.days[d]?.checks?.[p.key]);
                    return (
                      <td
                        key={d}
                        style={{ backgroundColor: checked ? theme.soft : 'var(--bg-card)' }}
                        className="border-b border-r border-[var(--border-soft)] text-center p-0"
                      >
                        <label className="flex items-center justify-center w-full h-8 cursor-pointer">
                          <input
                            type="checkbox"
                            className={`cb-input ${theme.cb}`}
                            checked={checked}
                            onChange={(e) => onToggleMatrixCell(p.key, d, e.target.checked)}
                          />
                        </label>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right Sidebar */}
      <aside className="space-y-3.5">
        <div className="tracker-card">
          <div className="tracker-card-header">
            <span className="text-[13px] font-bold">Monthly Totals &amp; Averages</span>
          </div>
          <div className="p-3 grid grid-cols-2 gap-2">
            <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2">
              <div className="text-[10.5px] text-[var(--text-muted)] font-medium">🔥 Avg Kcal</div>
              <div className="text-[15px] font-bold tabular-nums mt-0.5">
                {kcalDays ? Math.round(kcalSum / kcalDays) : 0}
              </div>
              <div className="text-[10px] text-[var(--text-light)] tabular-nums">{kcalDays} days logged</div>
            </div>
            <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2">
              <div className="text-[10.5px] text-[var(--text-muted)] font-medium">🥩 Avg Protein</div>
              <div className="text-[15px] font-bold tabular-nums mt-0.5">
                {protDays ? Math.round(protSum / protDays) : 0} g
              </div>
              <div className="text-[10px] text-[var(--text-light)] tabular-nums">Goal: {data.targets.protein} g</div>
            </div>
            <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2">
              <div className="text-[10.5px] text-[var(--text-muted)] font-medium">🏃 Total Run</div>
              <div className="text-[15px] font-bold tabular-nums mt-0.5">{runSum.toFixed(1)} km</div>
              <div className="text-[10px] text-[var(--text-light)] tabular-nums">{runDays} run days</div>
            </div>
            <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2">
              <div className="text-[10.5px] text-[var(--text-muted)] font-medium">💪 Workouts</div>
              <div className="text-[15px] font-bold tabular-nums mt-0.5">{workoutCount}</div>
              <div className="text-[10px] text-[var(--text-light)] tabular-nums">
                Goal: {data.pillarGoals.workout} days
              </div>
            </div>
            <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2">
              <div className="text-[10.5px] text-[var(--text-muted)] font-medium">😴 Avg Sleep</div>
              <div className="text-[15px] font-bold tabular-nums mt-0.5">
                {sleepDays ? (sleepSum / sleepDays).toFixed(1) : '0.0'} hrs
              </div>
              <div className="text-[10px] text-[var(--text-light)] tabular-nums">Goal: {data.targets.sleep} hrs</div>
            </div>
            <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2">
              <div className="text-[10.5px] text-[var(--text-muted)] font-medium">📚 Study + Skill</div>
              <div className="text-[15px] font-bold tabular-nums mt-0.5">
                {(studySum + skillMins / 60).toFixed(1)} hrs
              </div>
              <div className="text-[10px] text-[var(--text-light)] tabular-nums">
                {studySum.toFixed(1)}h study · {(skillMins / 60).toFixed(1)}h skill
              </div>
            </div>
          </div>
        </div>

        <div
          className="rounded-lg border border-[var(--border-soft)] px-3.5 py-2.5 text-[12px] font-semibold text-center"
          style={{ backgroundColor: 'var(--w3-soft)' }}
        >
          {hitCount > 0
            ? `Over 80% on ${hitCount} core pillar${hitCount > 1 ? 's' : ''} — keep going! 🚀`
            : 'Stay consistent daily — small wins compound! ✨'}
        </div>

        <div className="tracker-card">
          <div className="tracker-card-header">
            <span className="text-[13px] font-bold">Daily Progress</span>
            <span className="text-[11px] font-semibold text-[var(--text-muted)] tabular-nums">
              {totalDone} / {totalGoals} completed
            </span>
          </div>
          <div className="p-2.5 overflow-x-auto">
            <table className="w-full text-[11px] border-collapse">
              <thead>
                <tr className="text-[var(--text-muted)] border-b border-[var(--border-soft)]">
                  <th className="text-left py-1 font-semibold">pillar</th>
                  <th className="text-center py-1 font-semibold">goal</th>
                  <th className="text-right py-1 font-semibold pr-1.5">%</th>
                  <th className="w-16 py-1"></th>
                  <th className="text-center py-1 font-semibold">count</th>
                  <th className="text-center py-1 font-semibold">streak</th>
                </tr>
              </thead>
              <tbody>
                {progressRows.map(({ pillar, count, goal, pct, streak }) => (
                  <tr key={pillar.key} className="border-b last:border-b-0 border-[var(--border-soft)]/70">
                    <td className="py-1.5 font-semibold whitespace-nowrap pr-1">{pillar.short}</td>
                    <td className="py-1 text-center">
                      <input
                        type="number"
                        min={1}
                        max={31}
                        className="tracker-input w-11 text-center py-0.5 px-1 text-[11px]"
                        value={goal}
                        onChange={(e) =>
                          onUpdatePillarGoal(
                            pillar.key,
                            Math.max(1, Math.min(31, parseInt(e.target.value, 10) || 28))
                          )
                        }
                      />
                    </td>
                    <td className="py-1.5 text-right font-semibold tabular-nums pr-1.5">
                      {Math.round(pct)}%
                    </td>
                    <td className="py-1.5 px-1">
                      <div className="h-1.5 rounded-full bg-[var(--border-soft)] overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{ width: `${pct}%`, backgroundColor: 'var(--w1-bg)' }}
                        />
                      </div>
                    </td>
                    <td className="py-1.5 text-center tabular-nums whitespace-nowrap text-[var(--text-muted)]">
                      {count}/{goal}
                    </td>
                    <td className="py-1.5 text-center font-bold tabular-nums">{streak}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </aside>
    </div>
  );
};
