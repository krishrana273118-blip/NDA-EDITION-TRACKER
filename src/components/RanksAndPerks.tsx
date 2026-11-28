import React from 'react';
import type { MonthData, TrackerState } from '../types/tracker';
import { computeNdaStats } from '../utils/calculations';

interface RanksAndPerksProps {
  state: TrackerState;
  monthData: MonthData;
  daysInMonth: number;
}

export const RanksAndPerks: React.FC<RanksAndPerksProps> = ({
  state,
  monthData,
  daysInMonth,
}) => {
  const st = computeNdaStats(state, monthData, daysInMonth);
  const nextText = st.nextRank
    ? `${st.nextRank.minXp - st.totalXp} XP to ${st.nextRank.title}`
    : 'Max Rank Achieved!';

  return (
    <section className="tracker-card">
      <div className="tracker-card-header" style={{ backgroundColor: 'var(--w4-soft)' }}>
        <span className="text-[13.5px] font-bold">🎖️ NDA Cadet Ranks &amp; Tactical Perks</span>
        <span className="text-[11px] text-[var(--text-muted)]">
          Earn XP from habits, streaks, study mastery, progressive runs &amp; gains
        </span>
      </div>

      <div className="p-3.5 space-y-3.5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-md border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg border border-[var(--border-soft)] bg-[var(--bg-card)] flex items-center justify-center text-[22px] shrink-0">
              {st.curRank.icon}
            </div>
            <div>
              <div className="text-[15px] font-bold">{st.curRank.title}</div>
              <div className="text-[11.5px] text-[var(--text-muted)]">
                {st.curRank.sub} · <strong>Perk:</strong> {st.curRank.perk}
              </div>
            </div>
          </div>

          <div className="md:w-80 space-y-1">
            <div className="flex items-center justify-between text-[11.5px] font-semibold tabular-nums">
              <span>{st.totalXp} XP</span>
              <span className="text-[var(--text-muted)] font-medium">{nextText}</span>
            </div>
            <div className="h-2 rounded-full bg-[var(--border-soft)] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${st.xpPct}%`, backgroundColor: '#c4b291' }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {st.perks.map((pk) => (
            <div
              key={pk.title}
              className={`rounded-md border p-2.5 flex items-center gap-2.5 transition-colors ${
                pk.unlocked
                  ? 'border-[var(--good)]/40 bg-[var(--good-soft)]'
                  : 'border-[var(--border-soft)] bg-[var(--bg-subtle)] opacity-85'
              }`}
            >
              <span className="text-[18px] shrink-0">{pk.icon}</span>
              <div className="min-w-0">
                <div className="text-[12px] font-bold truncate">
                  {pk.title} {pk.unlocked ? '✓' : ''}
                </div>
                <div className="text-[10.5px] text-[var(--text-muted)] tabular-nums">
                  {pk.desc} · <strong>{pk.prog}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
