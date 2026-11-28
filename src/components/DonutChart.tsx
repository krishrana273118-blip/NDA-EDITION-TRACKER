import React from 'react';

interface DonutChartProps {
  pct: number;
  color: string;
  size?: number;
  centerText?: string | null;
}

export const DonutChart: React.FC<DonutChartProps> = ({
  pct,
  color,
  size = 70,
  centerText = null,
}) => {
  const r = 27;
  const c = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, pct));
  const offset = c - (clamped / 100) * c;

  return (
    <div
      className="relative inline-flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <svg className="donut-svg w-full h-full" viewBox="0 0 68 68">
        <circle className="donut-bg" cx="34" cy="34" r={r} />
        <circle
          className="donut-fg"
          cx="34"
          cy="34"
          r={r}
          stroke={color}
          strokeDasharray={c.toFixed(2)}
          strokeDashoffset={offset.toFixed(2)}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-[11.5px] font-bold tabular-nums text-[var(--text-main)]">
        {centerText !== null ? centerText : `${Math.round(pct)}%`}
      </div>
    </div>
  );
};
