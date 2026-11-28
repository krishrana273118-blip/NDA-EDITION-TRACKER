import React, { useState } from 'react';
import { PILLARS } from '../data/defaults';
import type { MonthData } from '../types/tracker';
import { DonutChart } from './DonutChart';

interface WeightAndImprovementProps {
  data: MonthData;
  daysInMonth: number;
  onUpdateWeightMeta: (field: 'start' | 'target' | 'weeklyGoal', val: number) => void;
  onUpdateWeekWeight: (weekIdx: number, val: number | null) => void;
  onUpdateImprovementText: (field: 'wins' | 'focus', val: string) => void;
  onToggleAction: (id: string, done: boolean) => void;
  onEditActionText: (id: string, text: string) => void;
  onDeleteAction: (id: string) => void;
  onAddAction: (text: string) => void;
}

export const WeightAndImprovement: React.FC<WeightAndImprovementProps> = ({
  data,
  daysInMonth,
  onUpdateWeightMeta,
  onUpdateWeekWeight,
  onUpdateImprovementText,
  onToggleAction,
  onEditActionText,
  onDeleteAction,
  onAddAction,
}) => {
  const [newStep, setNewStep] = useState('');

  // Weight Calculations
  const w = data.weight;
  const start = Number(w.start) || 0;
  const target = Number(w.target) || start;
  const wkGoal = Number(w.weeklyGoal) || 0.5;

  let prev = start;
  let latest = start;
  const plotPoints: { label: string; val: number }[] = [{ label: 'Start', val: start }];

  const weekRows = [0, 1, 2, 3, 4].map((i) => {
    const val = w.weeks[i];
    const hasVal = val !== null && val !== undefined && !isNaN(val);
    let diff = 0;
    let statusType: 'none' | 'hit' | 'gain' | 'low' = 'none';
    if (hasVal) {
      const num = Number(val);
      diff = num - prev;
      latest = num;
      prev = num;
      plotPoints.push({ label: `W${i + 1}`, val: num });
      if (diff >= wkGoal) statusType = 'hit';
      else if (diff > 0) statusType = 'gain';
      else statusType = 'low';
    }
    return { idx: i, val, hasVal, diff, statusType };
  });

  const totalGain = latest - start;
  const weightPct =
    target > start
      ? Math.max(0, Math.min(100, (totalGain / Math.max(0.1, target - start)) * 100))
      : 100;

  const vals = plotPoints.map((p) => p.val);
  const minV = Math.min(...vals, start) - 0.5;
  const maxV = Math.max(...vals, target) + 0.5;
  const span = Math.max(1, maxV - minV);
  const W = 360;
  const H = 95;
  const padX = 28;
  const padY = 14;
  const coords = plotPoints.map((pt, idx) => ({
    x:
      plotPoints.length === 1
        ? W / 2
        : padX + (idx / Math.max(1, plotPoints.length - 1)) * (W - padX * 2),
    y: H - padY - ((pt.val - minV) / span) * (H - padY * 2),
    ...pt,
  }));
  const poly = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const targetY = H - padY - ((target - minV) / span) * (H - padY * 2);

  // Improvement Auto-Insights
  let best = { label: '—', pct: -1 };
  let worst = { label: '—', pct: 101 };
  let activeDays = 0;
  let totalScore = 0;

  PILLARS.forEach((p) => {
    let count = 0;
    for (let d = 1; d <= daysInMonth; d++) {
      if (data.days[d]?.checks?.[p.key]) count++;
    }
    const pct = (count / Math.max(1, data.pillarGoals[p.key] || p.defaultGoal)) * 100;
    if (pct > best.pct) best = { label: p.short, pct };
    if (pct < worst.pct) worst = { label: p.short, pct };
  });

  for (let d = 1; d <= daysInMonth; d++) {
    const done = PILLARS.filter((p) => data.days[d]?.checks?.[p.key]).length;
    if (done > 0) {
      activeDays++;
      totalScore += (done / PILLARS.length) * 100;
    }
  }

  const handleAddStep = () => {
    const trimmed = newStep.trim();
    if (!trimmed) return;
    onAddAction(trimmed);
    setNewStep('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Weight Gain Per Week */}
      <section className="tracker-card">
        <div className="tracker-card-header" style={{ backgroundColor: 'var(--w2-soft)' }}>
          <span className="text-[13.5px] font-bold">⚖️ Weight Gain Per Week</span>
          <span
            className={`text-[11px] font-bold tabular-nums ${
              totalGain > 0
                ? 'text-[var(--good)]'
                : totalGain < 0
                  ? 'text-[var(--warn)]'
                  : 'text-[var(--text-muted)]'
            }`}
          >
            {totalGain >= 0 ? '+' : ''}
            {totalGain.toFixed(1)} kg total
          </span>
        </div>

        <div className="p-3.5 space-y-3.5">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex flex-col items-center">
              <DonutChart pct={weightPct} color="#c495aa" size={82} />
              <span className="text-[10.5px] text-[var(--text-muted)] mt-1">Goal Progress</span>
            </div>

            <div className="grid grid-cols-3 gap-2.5 flex-1 w-full">
              <div className="flex flex-col gap-1">
                <label className="text-[10.5px] font-semibold text-[var(--text-muted)]">
                  Start Weight (kg)
                </label>
                <input
                  type="number"
                  step="0.1"
                  className="tracker-input w-full font-semibold"
                  value={w.start ?? ''}
                  onChange={(e) => onUpdateWeightMeta('start', parseFloat(e.target.value) || 0)}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10.5px] font-semibold text-[var(--text-muted)]">
                  Target Weight (kg)
                </label>
                <input
                  type="number"
                  step="0.1"
                  className="tracker-input w-full font-semibold"
                  value={w.target ?? ''}
                  onChange={(e) => onUpdateWeightMeta('target', parseFloat(e.target.value) || 0)}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10.5px] font-semibold text-[var(--text-muted)]">
                  Weekly Goal (kg)
                </label>
                <input
                  type="number"
                  step="0.1"
                  className="tracker-input w-full font-semibold"
                  value={w.weeklyGoal ?? 0.5}
                  onChange={(e) =>
                    onUpdateWeightMeta('weeklyGoal', parseFloat(e.target.value) || 0.5)
                  }
                />
              </div>
            </div>
          </div>

          <table className="w-full text-[12px] border-collapse">
            <thead>
              <tr className="text-[var(--text-muted)] border-b border-[var(--border-soft)]">
                <th className="text-left py-1.5 font-semibold">Period</th>
                <th className="text-left py-1.5 font-semibold">Weight (kg)</th>
                <th className="text-left py-1.5 font-semibold">Weekly Gain</th>
                <th className="text-left py-1.5 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {weekRows.map((row) => (
                <tr key={row.idx} className="border-b last:border-b-0 border-[var(--border-soft)]/70">
                  <td className="py-1.5 font-semibold">Week {row.idx + 1}</td>
                  <td className="py-1">
                    <input
                      type="number"
                      step="0.1"
                      placeholder="kg"
                      className="tracker-input w-20 py-1 px-2 text-[12px]"
                      value={row.hasVal ? row.val ?? '' : ''}
                      onChange={(e) =>
                        onUpdateWeekWeight(
                          row.idx,
                          e.target.value === '' ? null : parseFloat(e.target.value)
                        )
                      }
                    />
                  </td>
                  <td className="py-1.5 tabular-nums font-semibold">
                    {!row.hasVal ? (
                      <span className="text-[var(--text-light)]">—</span>
                    ) : (
                      <span
                        className={
                          row.diff > 0
                            ? 'text-[var(--good)]'
                            : row.diff < 0
                              ? 'text-[var(--warn)]'
                              : 'text-[var(--text-muted)]'
                        }
                      >
                        {row.diff > 0 ? '+' : ''}
                        {row.diff.toFixed(1)} kg
                      </span>
                    )}
                  </td>
                  <td className="py-1.5 text-[11.5px]">
                    {row.statusType === 'none' && (
                      <span className="text-[var(--text-light)]">Not logged</span>
                    )}
                    {row.statusType === 'hit' && (
                      <span className="text-[var(--good)] font-semibold">Goal Hit ✓</span>
                    )}
                    {row.statusType === 'gain' && (
                      <span className="text-[var(--text-muted)]">Gaining</span>
                    )}
                    {row.statusType === 'low' && (
                      <span className="text-[var(--warn)] font-semibold">Increase Kcal</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="pt-1">
            <div className="text-[11px] font-semibold text-[var(--text-muted)] mb-1">
              Weight Trend (dashed = {target} kg target)
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-[95px] overflow-visible">
              <line
                x1={padX}
                y1={targetY}
                x2={W - padX}
                y2={targetY}
                stroke="#c495aa"
                strokeDasharray="4 3"
                strokeWidth="1.3"
              />
              {coords.length > 1 && (
                <polyline fill="none" stroke="#9b6c82" strokeWidth="2.2" points={poly} />
              )}
              {coords.map((c) => (
                <g key={c.label}>
                  <circle cx={c.x} cy={c.y} r="3.8" fill="#9b6c82" />
                  <text
                    x={c.x}
                    y={c.y - 7}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill="var(--text-main)"
                  >
                    {c.val}
                  </text>
                  <text
                    x={c.x}
                    y={H - 1}
                    textAnchor="middle"
                    fontSize="9"
                    fill="var(--text-muted)"
                  >
                    {c.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </section>

      {/* Improvement Section */}
      <section className="tracker-card">
        <div className="tracker-card-header" style={{ backgroundColor: 'var(--w3-soft)' }}>
          <span className="text-[13.5px] font-bold">📈 Improvement Section</span>
          <span className="text-[11px] text-[var(--text-muted)]">Auto-Insights &amp; Action Plan</span>
        </div>

        <div className="p-3.5 space-y-3.5">
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2.5">
              <div className="text-[10.5px] text-[var(--text-muted)] font-medium">Strongest Pillar</div>
              <div className="text-[13px] font-bold tabular-nums mt-0.5 text-[var(--good)]">
                {best.label} ({Math.round(Math.max(0, best.pct))}%)
              </div>
            </div>
            <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2.5">
              <div className="text-[10.5px] text-[var(--text-muted)] font-medium">Needs Focus</div>
              <div className="text-[13px] font-bold tabular-nums mt-0.5 text-[var(--warn)]">
                {worst.label} ({Math.round(Math.min(100, worst.pct))}%)
              </div>
            </div>
            <div className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2.5">
              <div className="text-[10.5px] text-[var(--text-muted)] font-medium">Active Day Score</div>
              <div className="text-[13px] font-bold tabular-nums mt-0.5">
                {activeDays ? Math.round(totalScore / activeDays) : 0}% avg
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-semibold text-[var(--text-muted)]">
                What Improved (Wins)
              </label>
              <textarea
                rows={3}
                className="tracker-input w-full resize-none"
                placeholder="e.g., Hit 2600 kcal + 110g protein 6 days in a row..."
                value={data.improvement.wins || ''}
                onChange={(e) => onUpdateImprovementText('wins', e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-semibold text-[var(--text-muted)]">
                Where to Improve Next
              </label>
              <textarea
                rows={3}
                className="tracker-input w-full resize-none"
                placeholder="e.g., Keep phone out of bed after 10:30 PM to hit 8 hrs sleep..."
                value={data.improvement.focus || ''}
                onChange={(e) => onUpdateImprovementText('focus', e.target.value)}
              />
            </div>
          </div>

          <div>
            <div className="text-[11px] font-semibold text-[var(--text-muted)] mb-1.5">
              Action Steps for Improvement
            </div>
            <div className="space-y-1.5">
              {(data.improvement.actions || []).map((a) => (
                <div
                  key={a.id}
                  className="flex items-center gap-2 rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] px-2.5 py-1.5"
                >
                  <input
                    type="checkbox"
                    className="cb-input cb-w3 shrink-0"
                    checked={a.done}
                    onChange={(e) => onToggleAction(a.id, e.target.checked)}
                  />
                  <input
                    type="text"
                    className={`bg-transparent flex-1 text-[12px] outline-none ${
                      a.done ? 'line-through text-[var(--text-light)]' : 'text-[var(--text-main)]'
                    }`}
                    value={a.text}
                    onChange={(e) => onEditActionText(a.id, e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => onDeleteAction(a.id)}
                    title="Delete"
                    className="text-[var(--text-light)] hover:text-[var(--warn)] text-[15px] leading-none px-1 cursor-pointer"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              className="tracker-input flex-1"
              placeholder="Add an improvement step..."
              value={newStep}
              onChange={(e) => setNewStep(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddStep()}
            />
            <button type="button" className="tracker-btn tracker-btn-primary" onClick={handleAddStep}>
              + Add
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
