import React from 'react';
import type { MonthData, NumericPillarKey } from '../types/tracker';
import { getSafeDayObj } from '../utils/calculations';

interface DailyCheckInLoggerProps {
  data: MonthData;
  year: number;
  month: number;
  selectedDay: number;
  daysInMonth: number;
  onSelectDay: (day: number) => void;
  onUpdateNumericLog: (key: NumericPillarKey, val: number | null) => void;
  onUpdateTarget: (key: NumericPillarKey, val: number) => void;
  onToggleBinary: (key: 'workout' | 'screen') => void;
}

const LOG_ITEMS: {
  key: NumericPillarKey;
  label: string;
  unit: string;
  placeholder: string;
  min: number;
  max?: number;
  step: number;
  targetMin: number;
  targetMax?: number;
}[] = [
  { key: 'kcal', label: '🔥 Kcal Intake', unit: 'kcal', placeholder: 'e.g. 2650', min: 0, step: 50, targetMin: 500 },
  { key: 'protein', label: '🥩 Protein', unit: 'g', placeholder: 'e.g. 115', min: 0, step: 5, targetMin: 20 },
  { key: 'water', label: '💧 Hydration', unit: 'L', placeholder: 'e.g. 3.0', min: 0, step: 0.25, targetMin: 1 },
  { key: 'run', label: '🏃 Running', unit: 'km', placeholder: 'e.g. 2.5', min: 0, step: 0.1, targetMin: 0.5 },
  { key: 'sleep', label: '😴 Sleep', unit: 'hrs', placeholder: 'e.g. 8.0', min: 0, max: 24, step: 0.5, targetMin: 4, targetMax: 14 },
  { key: 'study', label: '📚 Study Duration', unit: 'hrs', placeholder: 'e.g. 3.5', min: 0, max: 24, step: 0.5, targetMin: 0.5, targetMax: 16 },
  { key: 'skill', label: '🧠 Skill / Reading', unit: 'mins', placeholder: 'e.g. 30', min: 0, step: 5, targetMin: 5 },
];

export const DailyCheckInLogger: React.FC<DailyCheckInLoggerProps> = ({
  data,
  year,
  month,
  selectedDay,
  daysInMonth,
  onSelectDay,
  onUpdateNumericLog,
  onUpdateTarget,
  onToggleBinary,
}) => {
  const dObj = getSafeDayObj(data, selectedDay);
  const wLetter = new Date(year, month, selectedDay).toLocaleDateString('en-US', { weekday: 'short' });

  const renderBadge = (key: NumericPillarKey) => {
    const val = dObj[key];
    const target = data.targets[key];
    const isChecked = !!dObj.checks[key];
    if (val !== null && target > 0) {
      const pct = Math.round((Number(val) / target) * 100);
      const hit = pct >= 100 || isChecked;
      return (
        <span
          className={`text-[10.5px] font-bold tabular-nums ${
            hit ? 'text-[var(--good)]' : 'text-[var(--text-muted)]'
          }`}
        >
          {pct >= 100 ? `${pct}% ✓` : `${pct}%`}
        </span>
      );
    }
    return (
      <span
        className={`text-[10.5px] font-bold tabular-nums ${
          isChecked ? 'text-[var(--good)]' : 'text-[var(--text-muted)]'
        }`}
      >
        {isChecked ? 'Done ✓' : '0%'}
      </span>
    );
  };

  const wkDone = !!dObj.checks.workout;
  const scDone = !!dObj.checks.screen;

  return (
    <section className="tracker-card">
      <div className="tracker-card-header">
        <span className="text-[13.5px] font-bold">Daily Check-In Logger</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="tracker-btn"
            onClick={() => selectedDay > 1 && onSelectDay(selectedDay - 1)}
            disabled={selectedDay <= 1}
          >
            ◀ Prev Day
          </button>
          <span className="text-[12.5px] font-bold tabular-nums px-2 text-[var(--text-main)] whitespace-nowrap">
            Day {selectedDay} ({wLetter})
          </span>
          <button
            type="button"
            className="tracker-btn"
            onClick={() => selectedDay < daysInMonth && onSelectDay(selectedDay + 1)}
            disabled={selectedDay >= daysInMonth}
          >
            Next Day ▶
          </button>
        </div>
      </div>

      <div className="p-3.5 space-y-3">
        <p className="text-[11.5px] text-[var(--text-muted)]">
          Log your numbers for the selected day (or tap any day number in the grid below). Hitting your target automatically checks off that habit!
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-2.5">
          {LOG_ITEMS.slice(0, 4).map((item) => (
            <div
              key={item.key}
              className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2.5 flex flex-col gap-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-semibold">{item.label}</span>
                {renderBadge(item.key)}
              </div>
              <div className="flex items-center gap-1.5">
                <input
                  type="number"
                  className="tracker-input w-full font-semibold"
                  value={dObj[item.key] ?? ''}
                  placeholder={item.placeholder}
                  min={item.min}
                  max={item.max}
                  step={item.step}
                  onChange={(e) =>
                    onUpdateNumericLog(
                      item.key,
                      e.target.value === '' ? null : parseFloat(e.target.value)
                    )
                  }
                />
                <span className="text-[11px] text-[var(--text-muted)] shrink-0">{item.unit}</span>
              </div>
              <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
                <span>Daily Goal (&ge;)</span>
                <input
                  type="number"
                  className="tracker-input w-16 py-0.5 px-1.5 text-right text-[11px]"
                  value={data.targets[item.key]}
                  min={item.targetMin}
                  max={item.targetMax}
                  step={item.step}
                  onChange={(e) => {
                    const v = parseFloat(e.target.value);
                    onUpdateTarget(item.key, !isNaN(v) && v > 0 ? v : 0);
                  }}
                />
              </div>
            </div>
          ))}

          {/* Workout Box */}
          <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2.5 flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-semibold">💪 Workout</span>
              <span
                className={`text-[10.5px] font-bold ${
                  wkDone ? 'text-[var(--good)]' : 'text-[var(--text-muted)]'
                }`}
              >
                {wkDone ? 'Done ✓' : 'Pending'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onToggleBinary('workout')}
              className={`w-full rounded-md py-1.5 px-2.5 text-[12px] font-semibold border transition-colors cursor-pointer ${
                wkDone
                  ? 'bg-[var(--good-soft)] text-[var(--good)] border-[var(--good)]/40'
                  : 'bg-[var(--bg-card)] text-[var(--text-main)] border-[var(--border-soft)] hover:bg-[var(--bg-hover)]'
              }`}
            >
              {wkDone ? '✓ Workout Completed' : 'Mark Workout Done'}
            </button>
            <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
              <span>Monthly Goal</span>
              <span className="tabular-nums font-medium">{data.pillarGoals.workout} days</span>
            </div>
          </div>

          {LOG_ITEMS.slice(4).map((item) => (
            <div
              key={item.key}
              className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2.5 flex flex-col gap-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-semibold">{item.label}</span>
                {renderBadge(item.key)}
              </div>
              <div className="flex items-center gap-1.5">
                <input
                  type="number"
                  className="tracker-input w-full font-semibold"
                  value={dObj[item.key] ?? ''}
                  placeholder={item.placeholder}
                  min={item.min}
                  max={item.max}
                  step={item.step}
                  onChange={(e) =>
                    onUpdateNumericLog(
                      item.key,
                      e.target.value === '' ? null : parseFloat(e.target.value)
                    )
                  }
                />
                <span className="text-[11px] text-[var(--text-muted)] shrink-0">{item.unit}</span>
              </div>
              <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
                <span>Daily Goal (&ge;)</span>
                <input
                  type="number"
                  className="tracker-input w-16 py-0.5 px-1.5 text-right text-[11px]"
                  value={data.targets[item.key]}
                  min={item.targetMin}
                  max={item.targetMax}
                  step={item.step}
                  onChange={(e) => {
                    const v = parseFloat(e.target.value);
                    onUpdateTarget(item.key, !isNaN(v) && v > 0 ? v : 0);
                  }}
                />
              </div>
            </div>
          ))}

          {/* Screen Discipline Box */}
          <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2.5 flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-semibold">📵 Screen Discipline</span>
              <span
                className={`text-[10.5px] font-bold ${
                  scDone ? 'text-[var(--good)]' : 'text-[var(--text-muted)]'
                }`}
              >
                {scDone ? 'Done ✓' : 'Pending'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onToggleBinary('screen')}
              className={`w-full rounded-md py-1.5 px-2.5 text-[12px] font-semibold border transition-colors cursor-pointer ${
                scDone
                  ? 'bg-[var(--good-soft)] text-[var(--good)] border-[var(--good)]/40'
                  : 'bg-[var(--bg-card)] text-[var(--text-main)] border-[var(--border-soft)] hover:bg-[var(--bg-hover)]'
              }`}
            >
              {scDone ? '✓ Stayed Off Junk Scroll' : 'No Doomscrolling'}
            </button>
            <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
              <span>Focus Rule</span>
              <span>Phone away at night</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
