import { useId } from 'react';

export type TemporalProgressTone = 'temporal' | 'gold' | 'cyan' | 'emerald' | 'magenta';

interface TemporalProgressBarProps {
  percent: number;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  tone?: TemporalProgressTone;
  ticks?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-[7px]',
  md: 'h-[9px]',
  lg: 'h-[11px]',
};

const TONE_STOPS: Record<TemporalProgressTone, readonly [string, string, string]> = {
  temporal: ['var(--progress-start)', 'var(--progress-mid)', 'var(--progress-end)'],
  gold: ['var(--accent-gold)', 'var(--accent-magenta)', 'var(--accent-cyan)'],
  cyan: ['var(--accent-violet)', 'var(--accent-cyan)', 'var(--accent-cyan)'],
  emerald: ['var(--accent-emerald)', 'var(--accent-cyan)', 'var(--accent-emerald)'],
  magenta: ['var(--accent-magenta)', 'var(--accent-violet)', 'var(--accent-magenta)'],
};

const SEGMENT_POSITIONS = [100, 200, 300, 400, 500, 600, 700, 800, 900] as const;
const MILESTONE_POSITIONS = [250, 500, 750] as const;

export function TemporalProgressBar({
  percent,
  label,
  size = 'md',
  tone = 'temporal',
  ticks = true,
  className = '',
}: TemporalProgressBarProps) {
  const gradId = useId();
  const clamped = Math.max(0, Math.min(100, Number.isFinite(percent) ? percent : 0));
  const displayPct = clamped >= 100 ? 100 : Math.floor(clamped);
  const fillWidth = Math.round(clamped * 10);
  const [stopStart, stopMid, stopEnd] = TONE_STOPS[tone];

  const ariaProps = label
    ? {
        role: 'progressbar' as const,
        'aria-label': label,
        'aria-valuenow': displayPct,
        'aria-valuemin': 0,
        'aria-valuemax': 100,
        'aria-valuetext': `${displayPct}%`,
      }
    : { 'aria-hidden': true as const };

  return (
    <div
      {...ariaProps}
      className={`crux-progress-track relative w-full overflow-hidden ${SIZE_CLASSES[size]} ${
        clamped > 0 ? 'crux-progress-glow' : ''
      } ${className}`}
    >
      <svg
        viewBox="0 0 1000 16"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="block h-full w-full"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={stopStart} />
            <stop offset="52%" stopColor={stopMid} />
            <stop offset="100%" stopColor={stopEnd} />
          </linearGradient>
        </defs>

        {fillWidth > 0 && (
          <>
            <rect x="0" y="0" width={fillWidth} height="16" fill={`url(#${gradId})`} />
            <rect
              x="0"
              y="0"
              width={fillWidth}
              height="4"
              fill="var(--progress-sheen)"
            />
            {clamped < 100 && (
              <rect
                x={Math.max(0, fillWidth - 7)}
                y="0"
                width="7"
                height="16"
                fill="var(--progress-spark)"
              />
            )}
          </>
        )}

        {ticks && (
          <>
            {SEGMENT_POSITIONS.map((x) => (
              <rect
                key={`seg-${x}`}
                x={x - 1.5}
                y="0"
                width="3"
                height="16"
                fill="var(--progress-tick)"
              />
            ))}
            {MILESTONE_POSITIONS.map((x) => (
              <rect
                key={`ms-${x}`}
                x={x - 2}
                y="0"
                width="4"
                height="16"
                fill="var(--progress-milestone)"
              />
            ))}
          </>
        )}
      </svg>
    </div>
  );
}
