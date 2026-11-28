import React, { useState } from 'react';
import { NDA_SPLIT } from '../data/defaults';
import type { BodyCompProfile, MonthData, NdaProfile } from '../types/tracker';
import {
  calculateBodyCompAndTdee,
  describeRunSession,
  formatSec,
  getLatestTrackerWeight,
  parseTimeToSec,
} from '../utils/calculations';
import { DonutChart } from './DonutChart';

interface RunningAndBodyCompProps {
  profile: NdaProfile;
  monthData: MonthData;
  year: number;
  month: number;
  selectedDay: number;
  daysInMonth: number;
  onUpdateSessionsCompleted: (sessions: number) => void;
  onLogRunSession: (km: number, time1600Sec: number | null) => void;
  onSyncRunTarget: () => void;
  onUpdateBodyComp: (patch: Partial<BodyCompProfile>) => void;
}

export const RunningAndBodyComp: React.FC<RunningAndBodyCompProps> = ({
  profile,
  monthData,
  year,
  month,
  selectedDay,
  daysInMonth,
  onUpdateSessionsCompleted,
  onLogRunSession,
  onSyncRunTarget,
  onUpdateBodyComp,
}) => {
  const runState = profile.running;
  const completed = Math.max(0, Number(runState.sessionsCompleted) || 0);
  const nextSession = describeRunSession(completed + 1);
  const isPhase2 = completed >= 15;

  const [time1600Input, setTime1600Input] = useState('');
  const [logKmInput, setLogKmInput] = useState<string>(String(nextSession.distKm));

  const currentBuildKm = isPhase2
    ? 5.0
    : completed === 0
      ? 1.0
      : describeRunSession(completed).distKm;

  let speedPct = 0;
  let speedCenter = '—';
  if (runState.best1600Sec) {
    speedPct = Math.max(
      15,
      Math.min(100, Math.round(100 - ((runState.best1600Sec - 330) / 210) * 55))
    );
    speedCenter = formatSec(runState.best1600Sec);
  }

  let plannedRuns = 0;
  let plannedLifts = 0;
  let actualRuns = 0;
  let actualLifts = 0;
  let totalRunKm = 0;
  for (let d = 1; d <= daysInMonth; d++) {
    const dow = new Date(year, month, d).getDay();
    const dayObj = monthData.days[d];
    if (dow === 0 || dow === 6) plannedRuns++;
    if (dow !== 0 && dow !== 4) plannedLifts++;
    if (dayObj?.checks?.run || (dayObj?.run && dayObj.run > 0)) actualRuns++;
    if (dayObj?.run && dayObj.run > 0) totalRunKm += Number(dayObj.run);
    if (dayObj?.checks?.workout) actualLifts++;
  }

  const selectedDow = new Date(year, month, selectedDay).getDay();
  const todaySplit = NDA_SPLIT[selectedDow];
  const upcomingQueue = [1, 2, 3, 4, 5, 6].map((i) => describeRunSession(completed + i));

  const handleCompleteRun = () => {
    const kmVal = parseFloat(logKmInput);
    const loggedKm = !isNaN(kmVal) && kmVal > 0 ? kmVal : nextSession.distKm;
    const sec = parseTimeToSec(time1600Input);
    onLogRunSession(loggedKm, sec);
    setTime1600Input('');
    setLogKmInput(String(describeRunSession(completed + 2).distKm));
  };

  // Body Comp & TDEE
  const bc = profile.bodyComp;
  const res = calculateBodyCompAndTdee(profile, monthData, year, month, selectedDay);
  const totPos = Math.max(
    0.01,
    Math.max(0, res.weeklyMuscleKg) +
      Math.max(0, res.weeklyFatKg) +
      Math.max(0, res.weeklyGlycogenScaleKg)
  );
  const musclePct = res.surplus > 0 ? (Math.max(0, res.weeklyMuscleKg) / totPos) * 100 : 100;
  const sign = (n: number) => `${n >= 0 ? '+' : ''}${n.toFixed(2)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Running Lab */}
      <section className="tracker-card">
        <div className="tracker-card-header" style={{ backgroundColor: 'var(--w1-soft)' }}>
          <span className="text-[13.5px] font-bold">🏃 NDA Split &amp; Progressive Running Lab</span>
          <span
            className={`text-[11px] font-bold ${
              isPhase2 ? 'text-[var(--good)]' : 'text-[var(--text-muted)]'
            }`}
          >
            {isPhase2
              ? 'Phase 2: 1.6km Max + 5km(+400m/wk)'
              : `Phase 1: Build-Up (${completed}/15 to 5 km)`}
          </span>
        </div>

        <div className="p-3.5 space-y-3.5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2 flex flex-col items-center text-center gap-1">
              <span className="text-[10.5px] font-semibold text-[var(--text-muted)]">5 km Milestone</span>
              <DonutChart
                pct={Math.min(100, (currentBuildKm / 5.0) * 100)}
                color="#92ada9"
                size={66}
              />
              <span className="text-[10px] text-[var(--text-muted)] tabular-nums">
                {currentBuildKm.toFixed(1)} / 5.0 km
              </span>
            </div>
            <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2 flex flex-col items-center text-center gap-1">
              <span className="text-[10.5px] font-semibold text-[var(--text-muted)]">1.6 km Speed</span>
              <DonutChart pct={speedPct} color="#c495aa" size={66} centerText={speedCenter} />
              <span className="text-[10px] text-[var(--text-muted)]">
                {runState.best1600Sec
                  ? runState.best1600Sec <= 420
                    ? 'NDA Pass ✓'
                    : 'Goal < 7:00'
                  : 'Log time'}
              </span>
            </div>
            <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2 flex flex-col items-center text-center gap-1">
              <span className="text-[10.5px] font-semibold text-[var(--text-muted)]">Monthly Runs</span>
              <DonutChart
                pct={Math.min(100, (actualRuns / Math.max(1, plannedRuns)) * 100)}
                color="#93a3c7"
                size={66}
              />
              <span className="text-[10px] text-[var(--text-muted)] tabular-nums">
                {actualRuns}/{plannedRuns} ({totalRunKm.toFixed(1)}km)
              </span>
            </div>
            <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2 flex flex-col items-center text-center gap-1">
              <span className="text-[10.5px] font-semibold text-[var(--text-muted)]">Gym Split</span>
              <DonutChart
                pct={Math.min(100, (actualLifts / Math.max(1, plannedLifts)) * 100)}
                color="#c4b291"
                size={66}
              />
              <span className="text-[10px] text-[var(--text-muted)] tabular-nums">
                {actualLifts}/{plannedLifts} lifts
              </span>
            </div>
          </div>

          <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2.5 flex items-center justify-between gap-3">
            <div>
              <div className="font-bold text-[12.5px]">
                Next Run (#{nextSession.sessionNum}): {nextSession.distKm} km — {nextSession.type}
              </div>
              <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
                Selected Day ({todaySplit.day}): <strong>{todaySplit.lift}</strong> ·{' '}
                {todaySplit.runWalk}
              </div>
            </div>
            <div className="text-right text-[11px] tabular-nums shrink-0">
              <div>
                Best 1.6k: <strong>{formatSec(runState.best1600Sec)}</strong>
              </div>
              <div className="text-[var(--text-muted)]">
                Latest: {formatSec(runState.latest1600Sec)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 items-end">
            <div className="flex flex-col gap-1">
              <label className="text-[10.5px] font-semibold text-[var(--text-muted)]">
                Run Sessions Done
              </label>
              <input
                type="number"
                min={0}
                step={1}
                className="tracker-input w-full"
                value={completed}
                onChange={(e) => {
                  const v = Math.max(0, parseInt(e.target.value, 10) || 0);
                  onUpdateSessionsCompleted(v);
                  setLogKmInput(String(describeRunSession(v + 1).distKm));
                }}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10.5px] font-semibold text-[var(--text-muted)]">
                1.6 km Time (mm:ss)
              </label>
              <input
                type="text"
                className="tracker-input w-full"
                placeholder="e.g. 6:45"
                value={time1600Input}
                onChange={(e) => setTime1600Input(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10.5px] font-semibold text-[var(--text-muted)]">
                Log Distance (km)
              </label>
              <input
                type="number"
                step="0.1"
                min={0}
                className="tracker-input w-full"
                value={logKmInput}
                onChange={(e) => setLogKmInput(e.target.value)}
              />
            </div>
            <button
              type="button"
              onClick={handleCompleteRun}
              className="tracker-btn tracker-btn-primary w-full py-1.5"
            >
              ✓ Log Run Session
            </button>
          </div>

          <div>
            <div className="text-[11px] font-semibold text-[var(--text-muted)] mb-1.5">
              Next 6 Planned Runs (1 km → +300m/session to 5 km → Sat 1.6 km Max + Sun 5 km + 400m/wk)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {upcomingQueue.map((info, idx) => (
                <div
                  key={info.sessionNum}
                  className={`rounded border px-2 py-1 text-[11px] tabular-nums ${
                    idx === 0
                      ? 'border-[var(--accent)] bg-[var(--w1-soft)] font-semibold'
                      : 'border-[var(--border-soft)] bg-[var(--bg-subtle)]'
                  }`}
                >
                  #{info.sessionNum} · {info.slotLabel}: <strong>{info.distKm} km</strong>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                Weekly Lifting, Walk &amp; Run Schedule
              </span>
              <button
                type="button"
                onClick={onSyncRunTarget}
                className="tracker-btn py-0.5 px-2 text-[11px]"
              >
                Set Day&apos;s Run Target
              </button>
            </div>
            <div className="overflow-x-auto border border-[var(--border-soft)] rounded">
              <table className="w-full text-[11px] border-collapse">
                <thead className="bg-[var(--bg-subtle)] text-[var(--text-muted)] border-b border-[var(--border-soft)]">
                  <tr>
                    <th className="text-left py-1.5 px-2 font-semibold">Day</th>
                    <th className="text-left py-1.5 px-2 font-semibold">Lifting Focus</th>
                    <th className="text-left py-1.5 px-2 font-semibold">Running &amp; Walking</th>
                    <th className="text-left py-1.5 px-2 font-semibold">Recovery &amp; Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3, 4, 5, 6, 0].map((dow) => {
                    const row = NDA_SPLIT[dow];
                    let runCell: React.ReactNode = row.runWalk;
                    if (dow === 6 && !isPhase2) {
                      const satDist = nextSession.slotLabel.includes('Sat')
                        ? nextSession.distKm
                        : describeRunSession(completed + 2).distKm;
                      runCell = (
                        <span>
                          Run 1: <strong>{satDist} km</strong>{' '}
                          <span className="text-[var(--text-muted)]">(→ later Fast 1.6 km)</span>
                        </span>
                      );
                    }
                    if (dow === 0) {
                      runCell = !isPhase2 ? (
                        <span>
                          Run 2:{' '}
                          <strong>
                            {nextSession.slotLabel.includes('Sun')
                              ? nextSession.distKm
                              : describeRunSession(completed + 2).distKm}{' '}
                            km
                          </strong>{' '}
                          <span className="text-[var(--text-muted)]">(→ later 5 km + 400m/wk)</span>
                        </span>
                      ) : (
                        <span>
                          Run 2 (Slow:{' '}
                          <strong>
                            {+(5.0 + (Math.floor((completed - 15) / 2) + 1) * 0.4).toFixed(1)} km
                          </strong>
                          )
                        </span>
                      );
                    }
                    return (
                      <tr
                        key={dow}
                        className={`border-b last:border-b-0 border-[var(--border-soft)]/70 ${
                          dow === selectedDow ? 'bg-[var(--w1-soft)]' : ''
                        }`}
                      >
                        <td className="py-1.5 px-2 font-semibold whitespace-nowrap">{row.day}</td>
                        <td className="py-1.5 px-2 font-semibold">{row.lift}</td>
                        <td className="py-1.5 px-2">{runCell}</td>
                        <td className="py-1.5 px-2 text-[var(--text-muted)]">{row.notes}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Body Comp & TDEE */}
      <section className="tracker-card">
        <div className="tracker-card-header" style={{ backgroundColor: 'var(--w5-soft)' }}>
          <span className="text-[13.5px] font-bold">
            🧬 Daily Activity, TDEE &amp; Expected Gains
          </span>
          <span className="text-[11px] font-semibold text-[var(--text-muted)]">
            {res.formulaUsed}
          </span>
        </div>

        <div className="p-3.5 space-y-3.5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <label className="text-[11.5px] font-semibold flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                className="cb-input cb-w5"
                checked={!!bc.syncSelectedDay}
                onChange={(e) => onUpdateBodyComp({ syncSelectedDay: e.target.checked })}
              />
              Sync Selected Day (Sleep, Study, Run, Kcal, Protein, Gym)
            </label>
            <button
              type="button"
              onClick={() => onUpdateBodyComp({ weight: getLatestTrackerWeight(monthData) })}
              className="tracker-btn py-1 px-2.5 text-[11px]"
            >
              ↻ Pull Latest Weight
            </button>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            <div className="flex flex-col gap-0.5">
              <label className="text-[10px] font-semibold text-[var(--text-muted)]">Sex</label>
              <select
                className="tracker-input py-1 px-1.5 text-[11.5px]"
                value={bc.sex}
                onChange={(e) =>
                  onUpdateBodyComp({ sex: e.target.value as 'male' | 'female' })
                }
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <div className="flex flex-col gap-0.5">
              <label className="text-[10px] font-semibold text-[var(--text-muted)]">Age (yrs)</label>
              <input
                type="number"
                min={14}
                max={60}
                className="tracker-input py-1 text-[11.5px]"
                value={bc.age}
                onChange={(e) => onUpdateBodyComp({ age: parseFloat(e.target.value) || 17 })}
              />
            </div>
            <div className="flex flex-col gap-0.5">
              <label className="text-[10px] font-semibold text-[var(--text-muted)]">Height (cm)</label>
              <input
                type="number"
                min={130}
                max={220}
                className="tracker-input py-1 text-[11.5px]"
                value={bc.height}
                onChange={(e) => onUpdateBodyComp({ height: parseFloat(e.target.value) || 173 })}
              />
            </div>
            <div className="flex flex-col gap-0.5">
              <label className="text-[10px] font-semibold text-[var(--text-muted)]">Weight (kg)</label>
              <input
                type="number"
                min={35}
                max={150}
                step="0.1"
                className="tracker-input py-1 text-[11.5px]"
                value={bc.weight}
                onChange={(e) => onUpdateBodyComp({ weight: parseFloat(e.target.value) || 56 })}
              />
            </div>
            <div className="flex flex-col gap-0.5">
              <label className="text-[10px] font-semibold text-[var(--text-muted)]">Body Fat %</label>
              <input
                type="number"
                min={4}
                max={45}
                step="0.5"
                placeholder="Auto"
                className="tracker-input py-1 text-[11.5px]"
                value={bc.bf}
                onChange={(e) =>
                  onUpdateBodyComp({
                    bf: e.target.value === '' ? '' : parseFloat(e.target.value),
                  })
                }
              />
            </div>
            <div className="flex flex-col gap-0.5">
              <label className="text-[10px] font-semibold text-[var(--text-muted)]">Lifting Exp.</label>
              <select
                className="tracker-input py-1 px-1 text-[11.5px]"
                value={bc.exp}
                onChange={(e) =>
                  onUpdateBodyComp({
                    exp: e.target.value as BodyCompProfile['exp'],
                  })
                }
              >
                <option value="beginner">Beginner (&lt;1y)</option>
                <option value="intermediate">Intermed (1-3y)</option>
                <option value="advanced">Advanced (3y+)</option>
              </select>
            </div>
          </div>

          <div>
            <div className="text-[11px] font-semibold text-[var(--text-muted)] mb-1.5">
              Daily Activities (24-Hour Maintenance &amp; Tissue Gain Calculator)
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              <div className="flex flex-col gap-0.5">
                <label className="text-[10px] font-semibold text-[var(--text-muted)]">😴 Sleep (hrs)</label>
                <input
                  type="number"
                  step="0.5"
                  className="tracker-input py-1 text-[11.5px]"
                  value={res.sleepHrs}
                  onChange={(e) =>
                    onUpdateBodyComp({
                      syncSelectedDay: false,
                      sleepHrs: parseFloat(e.target.value) || 0,
                    })
                  }
                />
              </div>
              <div className="flex flex-col gap-0.5">
                <label className="text-[10px] font-semibold text-[var(--text-muted)]">📚 Study (hrs)</label>
                <input
                  type="number"
                  step="0.5"
                  className="tracker-input py-1 text-[11.5px]"
                  value={res.studyHrs}
                  onChange={(e) =>
                    onUpdateBodyComp({
                      syncSelectedDay: false,
                      studyHrs: parseFloat(e.target.value) || 0,
                    })
                  }
                />
              </div>
              <div className="flex flex-col gap-0.5">
                <label className="text-[10px] font-semibold text-[var(--text-muted)]">🚶 Standing (h)</label>
                <input
                  type="number"
                  step="0.5"
                  className="tracker-input py-1 text-[11.5px]"
                  value={bc.standHrs}
                  onChange={(e) => onUpdateBodyComp({ standHrs: parseFloat(e.target.value) || 0 })}
                />
              </div>
              <div className="flex flex-col gap-0.5">
                <label className="text-[10px] font-semibold text-[var(--text-muted)]">👟 Extra Steps</label>
                <input
                  type="number"
                  step="500"
                  className="tracker-input py-1 text-[11.5px]"
                  value={bc.steps}
                  onChange={(e) => onUpdateBodyComp({ steps: parseFloat(e.target.value) || 0 })}
                />
              </div>
              <div className="flex flex-col gap-0.5">
                <label className="text-[10px] font-semibold text-[var(--text-muted)]">🏋️ Lift (min)</label>
                <input
                  type="number"
                  step="5"
                  className="tracker-input py-1 text-[11.5px]"
                  value={res.liftMins}
                  onChange={(e) =>
                    onUpdateBodyComp({
                      syncSelectedDay: false,
                      liftMins: parseFloat(e.target.value) || 0,
                    })
                  }
                />
              </div>
              <div className="flex flex-col gap-0.5">
                <label className="text-[10px] font-semibold text-[var(--text-muted)]">💪 Lift Effort</label>
                <select
                  className="tracker-input py-1 px-1 text-[11.5px]"
                  value={String(res.liftMet)}
                  onChange={(e) => {
                    const m = parseFloat(e.target.value) || 0;
                    onUpdateBodyComp({
                      syncSelectedDay: false,
                      liftMet: m,
                      liftMins: m === 0 ? 0 : bc.liftMins || 60,
                    });
                  }}
                >
                  <option value="0">Rest (0)</option>
                  <option value="4.2">Moderate</option>
                  <option value="5.5">Heavy</option>
                </select>
              </div>
              <div className="flex flex-col gap-0.5">
                <label className="text-[10px] font-semibold text-[var(--text-muted)]">🚶 Walk (km)</label>
                <input
                  type="number"
                  step="0.5"
                  className="tracker-input py-1 text-[11.5px]"
                  value={res.walkKm}
                  onChange={(e) =>
                    onUpdateBodyComp({
                      syncSelectedDay: false,
                      walkKm: parseFloat(e.target.value) || 0,
                    })
                  }
                />
              </div>
              <div className="flex flex-col gap-0.5">
                <label className="text-[10px] font-semibold text-[var(--text-muted)]">🏃 Run (km)</label>
                <input
                  type="number"
                  step="0.1"
                  className="tracker-input py-1 text-[11.5px]"
                  value={res.runKm}
                  onChange={(e) =>
                    onUpdateBodyComp({
                      syncSelectedDay: false,
                      runKm: parseFloat(e.target.value) || 0,
                    })
                  }
                />
              </div>
              <div className="flex flex-col gap-0.5">
                <label className="text-[10px] font-semibold text-[var(--text-muted)]">⚡ Run Pace</label>
                <select
                  className="tracker-input py-1 px-1 text-[11.5px]"
                  value={res.runEffort}
                  onChange={(e) =>
                    onUpdateBodyComp({ runEffort: e.target.value as 'slow' | 'fast' })
                  }
                >
                  <option value="slow">Slow Pace</option>
                  <option value="fast">Fast 1.6km</option>
                </select>
              </div>
              <div className="flex flex-col gap-0.5">
                <label className="text-[10px] font-semibold text-[var(--text-muted)]">🪖 PT/Drill (m)</label>
                <input
                  type="number"
                  step="5"
                  className="tracker-input py-1 text-[11.5px]"
                  value={bc.ptMins}
                  onChange={(e) => onUpdateBodyComp({ ptMins: parseFloat(e.target.value) || 0 })}
                />
              </div>
              <div className="flex flex-col gap-0.5">
                <label className="text-[10px] font-semibold text-[var(--text-muted)]">🔥 Intake (kcal)</label>
                <input
                  type="number"
                  step="50"
                  className="tracker-input py-1 text-[11.5px]"
                  value={res.kcal}
                  onChange={(e) =>
                    onUpdateBodyComp({
                      syncSelectedDay: false,
                      kcal: parseFloat(e.target.value) || 0,
                    })
                  }
                />
              </div>
              <div className="flex flex-col gap-0.5">
                <label className="text-[10px] font-semibold text-[var(--text-muted)]">🥩 Protein (g)</label>
                <input
                  type="number"
                  step="5"
                  className="tracker-input py-1 text-[11.5px]"
                  value={res.protein}
                  onChange={(e) =>
                    onUpdateBodyComp({
                      syncSelectedDay: false,
                      protein: parseFloat(e.target.value) || 0,
                    })
                  }
                />
              </div>
            </div>
          </div>

          {/* Outputs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2">
              <div className="text-[10px] font-semibold uppercase text-[var(--text-muted)]">
                Today Maintenance
              </div>
              <div className="text-[15px] font-bold tabular-nums">{res.todayTdee} kcal</div>
              <div className="text-[10px] text-[var(--text-muted)] tabular-nums">
                7d Avg: <strong>{res.weeklyAvgTdee}</strong> · BMI {res.bmi.toFixed(1)}
              </div>
            </div>
            <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2">
              <div className="text-[10px] font-semibold uppercase text-[var(--text-muted)]">
                Expected Muscle
              </div>
              <div className="text-[15px] font-bold tabular-nums text-[var(--good)]">
                {sign(res.weeklyMuscleKg)} kg/wk
              </div>
              <div className="text-[10px] text-[var(--text-muted)] tabular-nums">
                {sign(res.weeklyMuscleKg * 4.33)} kg/mo · {res.proteinPerKg.toFixed(1)}g/kg
              </div>
            </div>
            <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2">
              <div className="text-[10px] font-semibold uppercase text-[var(--text-muted)]">
                Expected Fat
              </div>
              <div className="text-[15px] font-bold tabular-nums">
                {sign(res.weeklyFatKg)} kg/wk
              </div>
              <div className="text-[10px] text-[var(--text-muted)] tabular-nums">
                Surplus:{' '}
                <strong
                  className={
                    res.surplus > 100
                      ? 'text-[var(--good)]'
                      : res.surplus < -100
                        ? 'text-[var(--warn)]'
                        : ''
                  }
                >
                  {res.surplus >= 0 ? '+' : ''}
                  {Math.round(res.surplus)}
                </strong>
              </div>
            </div>
            <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2">
              <div className="text-[10px] font-semibold uppercase text-[var(--text-muted)]">
                Glycogen + Water
              </div>
              <div className="text-[15px] font-bold tabular-nums">
                {sign(res.acuteGlycogenScaleKg)} kg pool
              </div>
              <div className="text-[10px] text-[var(--text-muted)] tabular-nums">
                {sign(res.weeklyGlycogenScaleKg)} kg/wk (1g=3g H₂O)
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3 items-center rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-3">
            <div>
              <div className="text-[11px] font-bold mb-1.5 tabular-nums">
                24-Hr Maintenance ({res.trackedHrs.toFixed(1)}h tracked +{' '}
                {res.remLeisureHrs.toFixed(1)}h rest = 24h)
              </div>
              <div className="h-2.5 rounded-full overflow-hidden flex bg-[var(--border-soft)]">
                <div
                  style={{
                    width: `${((res.bmr / res.todayTdee) * 100).toFixed(1)}%`,
                    backgroundColor: '#93a3c7',
                  }}
                />
                <div
                  style={{
                    width: `${((res.totalNeat / res.todayTdee) * 100).toFixed(1)}%`,
                    backgroundColor: '#92ada9',
                  }}
                />
                <div
                  style={{
                    width: `${((res.totalEat / res.todayTdee) * 100).toFixed(1)}%`,
                    backgroundColor: '#c495aa',
                  }}
                />
                <div
                  style={{
                    width: `${((res.tef / res.todayTdee) * 100).toFixed(1)}%`,
                    backgroundColor: '#c4b291',
                  }}
                />
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10.5px] text-[var(--text-muted)] mt-1.5 tabular-nums">
                <span>BMR: {Math.round(res.bmr)}</span>
                <span>·</span>
                <span>NEAT: {Math.round(res.totalNeat)}</span>
                <span>·</span>
                <span>Exercise: {Math.round(res.totalEat)}</span>
                <span>·</span>
                <span>TEF: {Math.round(res.tef)}</span>
              </div>
              <div className="text-[11px] text-[var(--text-muted)] mt-1.5 tabular-nums">
                <strong>Bulk Targets:</strong> Lean <strong>{res.leanBulkTarget} kcal</strong> · Faster{' '}
                <strong>{res.standardBulkTarget} kcal</strong> · Scale:{' '}
                <strong>{sign(res.totalWeeklyScaleKg)} kg/wk</strong>
                {res.sleepF < 1 && (
                  <span className="text-[var(--warn)]"> · ⚠ Sleep &lt;7.5h hurts gains</span>
                )}
                {res.proteinF < 0.9 && (
                  <span className="text-[var(--warn)]">
                    {' '}
                    · ⚠ Aim {Math.round(res.weight * 1.7)}g+ protein
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col items-center">
              <DonutChart pct={musclePct} color="#3b7a57" size={74} />
              <span className="text-[10px] text-[var(--text-muted)] mt-1">
                {res.surplus > 0 ? 'Muscle Share' : 'Lean Hold'}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
