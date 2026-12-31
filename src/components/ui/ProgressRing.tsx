import { useId } from 'react';

interface ProgressRingProps {
  percent: number;
  size?: number;
  strokeWidth?: number;
  label: string;
}

export function ProgressRing({
  percent,
  size = 50,
  strokeWidth = 5,
  label,
}: ProgressRingProps) {
  const gradId = useId();
  const clamped = Math.max(0, Math.min(100, percent));
  const displayPct = clamped >= 100 ? 100 : Math.floor(clamped);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="relative inline-flex shrink-0 items-center justify-center"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={displayPct}
      aria-valuetext={`${displayPct}%`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        aria-hidden="true"
        className="-rotate-90"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-violet-300/60 dark:text-violet-300/20"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--accent-magenta)" />
            <stop offset="50%" stopColor="var(--accent-violet)" />
            <stop offset="100%" stopColor="var(--accent-cyan)" />
          </linearGradient>
        </defs>
      </svg>
      <span
        aria-hidden="true"
        className={`absolute font-mono font-medium tabular-nums text-[var(--text-primary)] ${
          size <= 42 ? 'text-[11px]' : 'text-xs'
        }`}
      >
        {displayPct}%
      </span>
    </div>
  );
}
