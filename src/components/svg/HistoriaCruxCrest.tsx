import { memo, useId } from 'react';

interface HistoriaCruxCrestProps {
  size?: number;
  className?: string;
}

const TWELVE_TICKS = Array.from({ length: 12 }, (_, idx) => {
  const deg = idx * 30;
  const rad = (deg * Math.PI) / 180;
  const isCardinal = idx % 3 === 0;
  const rOuter = 44;
  const rInner = isCardinal ? 36 : 39;
  return {
    deg,
    isCardinal,
    x1: 50 + Math.cos(rad) * rInner,
    y1: 50 + Math.sin(rad) * rInner,
    x2: 50 + Math.cos(rad) * rOuter,
    y2: 50 + Math.sin(rad) * rOuter,
    cx: 50 + Math.cos(rad) * 44,
    cy: 50 + Math.sin(rad) * 44,
  };
});

export const HistoriaCruxCrest = memo(function HistoriaCruxCrest({
  size = 44,
  className = '',
}: HistoriaCruxCrestProps) {
  const ringGradId = useId();
  const orbitGradId = useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <defs>
        <linearGradient id={ringGradId} x1="8" y1="8" x2="92" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--accent-gold)" />
          <stop offset="52%" stopColor="var(--accent-violet)" />
          <stop offset="100%" stopColor="var(--accent-magenta)" />
        </linearGradient>
        <linearGradient id={orbitGradId} x1="10" y1="82" x2="90" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--accent-crystal)" />
          <stop offset="50%" stopColor="var(--accent-violet)" />
          <stop offset="100%" stopColor="var(--accent-gold)" />
        </linearGradient>
      </defs>

      {/* Outer astrolabe dial */}
      <circle
        cx="50"
        cy="50"
        r="44"
        stroke={`url(#${ringGradId})`}
        strokeWidth="2"
      />
      <circle
        cx="50"
        cy="50"
        r="34"
        className="stroke-violet-600/35 dark:stroke-violet-300/30"
        strokeWidth="1.2"
        strokeDasharray="2.5 3.5"
      />

      {/* Intersecting Historia Crux orbital time-gate arcs */}
      <ellipse
        cx="50"
        cy="50"
        rx="41"
        ry="15.5"
        transform="rotate(-28 50 50)"
        stroke={`url(#${orbitGradId})`}
        strokeWidth="1.45"
        strokeOpacity="0.88"
      />
      <ellipse
        cx="50"
        cy="50"
        rx="41"
        ry="15.5"
        transform="rotate(28 50 50)"
        stroke={`url(#${ringGradId})`}
        strokeWidth="1.3"
        strokeOpacity="0.72"
      />

      {/* 12-point clockwork ticks and cardinal diamond points */}
      {TWELVE_TICKS.map((tick) => (
        <g key={tick.deg}>
          <line
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            className={
              tick.isCardinal
                ? 'stroke-amber-600 dark:stroke-amber-400'
                : 'stroke-violet-600/55 dark:stroke-violet-300/50'
            }
            strokeWidth={tick.isCardinal ? '2' : '1.25'}
            strokeLinecap="round"
          />
          {tick.isCardinal && (
            <rect
              x={tick.cx - 2.3}
              y={tick.cy - 2.3}
              width="4.6"
              height="4.6"
              transform={`rotate(45 ${tick.cx} ${tick.cy})`}
              className="fill-amber-500 dark:fill-amber-300"
            />
          )}
        </g>
      ))}

      {/* Inner timepiece medallion */}
      <circle
        cx="50"
        cy="50"
        r="24"
        className="fill-white/95 stroke-violet-500/40 dark:fill-[#0e0b1f] dark:stroke-violet-300/35"
        strokeWidth="1.25"
      />

      {/* XIII-2 serif display numeral */}
      <text
        x="50"
        y="55.5"
        textAnchor="middle"
        className="fill-slate-900 dark:fill-violet-50"
        fontFamily='"Cormorant Garamond", Georgia, serif'
        fontWeight="700"
        fontSize="16.5"
        letterSpacing="0.06em"
      >
        XIII-2
      </text>

      {/* Orbital time-gate nodes */}
      <circle cx="17" cy="67" r="2.6" className="fill-sky-600 dark:fill-sky-400" />
      <circle cx="83" cy="33" r="2.6" className="fill-fuchsia-600 dark:fill-fuchsia-400" />
    </svg>
  );
});
