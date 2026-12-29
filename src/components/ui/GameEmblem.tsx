import { memo, useId } from 'react';

interface GameEmblemMarkProps {
  size?: number;
  className?: string;
}

const COMPACT_TICKS = Array.from({ length: 12 }, (_, idx) => {
  const rad = ((idx * 30 - 90) * Math.PI) / 180;
  const isCardinal = idx % 3 === 0;
  const rOuter = 44;
  const rInner = isCardinal ? 36.5 : 39.5;
  return {
    idx,
    isCardinal,
    x1: 50 + Math.cos(rad) * rInner,
    y1: 50 + Math.sin(rad) * rInner,
    x2: 50 + Math.cos(rad) * rOuter,
    y2: 50 + Math.sin(rad) * rOuter,
  };
});

/**
 * Compact FFXIII-2 twin-wing Historia Crux seal for the left navigation spine.
 * Theme-aware via CSS custom properties in both Void Dark and Astral Light modes.
 */
export const GameEmblemMark = memo(function GameEmblemMark({
  size = 38,
  className = '',
}: GameEmblemMarkProps) {
  const uid = useId();
  const ringGrad = `${uid}-ring`;
  const chaosGrad = `${uid}-chaos`;
  const valkGrad = `${uid}-valk`;
  const coreGrad = `${uid}-core`;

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
        <linearGradient id={ringGrad} x1="8" y1="8" x2="92" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--emblem-valkyrie-rose)" />
          <stop offset="50%" stopColor="var(--emblem-ring-primary)" />
          <stop offset="100%" stopColor="var(--emblem-ring-secondary)" />
        </linearGradient>
        <linearGradient id={chaosGrad} x1="12" y1="14" x2="48" y2="82" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--emblem-chaos-deep)" />
          <stop offset="58%" stopColor="var(--emblem-chaos-mid)" />
          <stop offset="100%" stopColor="var(--emblem-chaos-edge)" />
        </linearGradient>
        <linearGradient id={valkGrad} x1="88" y1="14" x2="52" y2="82" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--emblem-valkyrie-light)" />
          <stop offset="52%" stopColor="var(--emblem-valkyrie-rose)" />
          <stop offset="100%" stopColor="var(--emblem-ring-secondary)" />
        </linearGradient>
        <linearGradient id={coreGrad} x1="40" y1="34" x2="60" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--emblem-valkyrie-light)" />
          <stop offset="50%" stopColor="var(--accent-magenta)" />
          <stop offset="100%" stopColor="var(--accent-cyan)" />
        </linearGradient>
      </defs>

      {/* Concentric Historia Crux Celestial Gate Rings */}
      <circle cx="50" cy="50" r="44" stroke={`url(#${ringGrad})`} strokeWidth="2.2" />
      <circle
        cx="50"
        cy="50"
        r="34"
        stroke="var(--emblem-ring-primary)"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />
      <ellipse
        cx="50"
        cy="50"
        rx="44"
        ry="15"
        transform="rotate(-24 50 50)"
        stroke={`url(#${ringGrad})`}
        strokeWidth="1.45"
        strokeOpacity="0.78"
      />

      {/* 12-hour Etro dial ticks */}
      {COMPACT_TICKS.map((t) => (
        <line
          key={t.idx}
          x1={t.x1}
          y1={t.y1}
          x2={t.x2}
          y2={t.y2}
          stroke={t.isCardinal ? 'var(--accent-cyan)' : 'var(--emblem-ring-primary)'}
          strokeOpacity={t.isCardinal ? 0.92 : 0.55}
          strokeWidth={t.isCardinal ? '2' : '1.25'}
          strokeLinecap="round"
        />
      ))}

      {/* Opposing Left Chaos Wing Sweep */}
      <path
        d="M15 16 C22 31, 31 41, 44 48 C34 52, 27 62, 26 80 C21 63, 18 50, 12 37 C17 38, 19 31, 15 16 Z"
        fill={`url(#${chaosGrad})`}
        fillOpacity="0.92"
      />

      {/* Opposing Right Valkyrie Wing & Crystal Blade */}
      <path
        d="M85 16 C78 31, 69 41, 56 48 C66 52, 73 62, 74 80 C79 63, 82 50, 88 37 C83 38, 81 31, 85 16 Z"
        fill={`url(#${valkGrad})`}
        fillOpacity="0.92"
      />
      <path
        d="M79 21 L57 57"
        stroke="var(--emblem-valkyrie-light)"
        strokeWidth="2.1"
        strokeLinecap="round"
      />

      {/* Central Temporal Diamond Core */}
      <polygon
        points="50,31 63,50 50,69 37,50"
        fill={`url(#${coreGrad})`}
        stroke="var(--bg-surface-strong)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <polygon
        points="50,34 56.5,50 50,55 43.5,50"
        fill="var(--emblem-valkyrie-light)"
        fillOpacity="0.65"
      />
      <circle cx="50" cy="50" r="3.4" fill="var(--bg-canvas)" />
      <circle cx="50" cy="50" r="1.6" fill="var(--emblem-valkyrie-light)" />
    </svg>
  );
});

const DIAL_TICKS = Array.from({ length: 24 }, (_, idx) => {
  const rad = ((idx * 15 - 90) * Math.PI) / 180;
  const isCardinal = idx % 6 === 0;
  const isMajor = idx % 2 === 0;
  const rOuter = 114;
  const rInner = isCardinal ? 99 : isMajor ? 105 : 108.5;
  return {
    idx,
    isCardinal,
    isMajor,
    x1: 454 + Math.cos(rad) * rInner,
    y1: 142 + Math.sin(rad) * rInner,
    x2: 454 + Math.cos(rad) * rOuter,
    y2: 142 + Math.sin(rad) * rOuter,
    dx: 454 + Math.cos(rad) * 121,
    dy: 142 + Math.sin(rad) * 121,
  };
});

export interface GameEmblemProps {
  className?: string;
}

/**
 * Authentic Final Fantasy XIII-2 Main-Menu Title Emblem Lockup.
 * Renders on an open, borderless cosmic timeline stage (never a boxed card):
 * concentric Historia Crux celestial gate rings & twin opposing Chaos-wing /
 * Valkyrie-blade crystalline rift arcs in rose-violet, ice-cyan, and silver-white,
 * intersected directly by wide-tracked `FINAL FANTASY XIII-2` typography and its
 * signature razor-sharp horizontal rule.
 */
export const GameEmblem = memo(function GameEmblem({ className = '' }: GameEmblemProps) {
  const uid = useId();
  const auraGrad = `${uid}-aura`;
  const chaosWingGrad = `${uid}-chaos-wing`;
  const chaosRibGrad = `${uid}-chaos-rib`;
  const valkWingGrad = `${uid}-valk-wing`;
  const valkBladeGrad = `${uid}-valk-blade`;
  const gateRingGrad = `${uid}-gate-ring`;
  const orbitCyanGrad = `${uid}-orbit-cyan`;
  const riftBeamGrad = `${uid}-rift-beam`;
  const coreBurstGrad = `${uid}-core-burst`;

  return (
    <div
      className={`crux-title-stage relative mx-auto w-full select-none py-3 sm:py-5 ${className}`}
    >
      {/* Asymmetric Hand-Crafted FFXIII-2 Celestial Gate + Opposing Twin-Wing Emblem SVG */}
      <div className="pointer-events-none relative mx-auto flex min-h-[156px] w-full max-w-[820px] items-center justify-center sm:min-h-[210px]">
        <svg
          viewBox="0 0 880 284"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          className="block h-[156px] w-full sm:h-auto"
        >
          <defs>
            <radialGradient id={auraGrad} cx="52%" cy="50%" r="48%">
              <stop offset="0%" stopColor="var(--emblem-core-glow)" stopOpacity="0.42" />
              <stop offset="46%" stopColor="var(--emblem-ring-primary)" stopOpacity="0.16" />
              <stop offset="100%" stopColor="var(--emblem-ring-primary)" stopOpacity="0" />
            </radialGradient>

            <linearGradient id={chaosWingGrad} x1="88" y1="14" x2="392" y2="256" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--emblem-chaos-deep)" />
              <stop offset="42%" stopColor="var(--emblem-chaos-mid)" />
              <stop offset="82%" stopColor="var(--emblem-chaos-edge)" />
              <stop offset="100%" stopColor="var(--emblem-valkyrie-rose)" />
            </linearGradient>

            <linearGradient id={chaosRibGrad} x1="126" y1="30" x2="365" y2="210" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--emblem-chaos-edge)" stopOpacity="0.9" />
              <stop offset="100%" stopColor="var(--emblem-valkyrie-light)" stopOpacity="0.35" />
            </linearGradient>

            <linearGradient id={valkWingGrad} x1="772" y1="20" x2="508" y2="262" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--emblem-valkyrie-light)" />
              <stop offset="38%" stopColor="var(--emblem-valkyrie-rose)" />
              <stop offset="76%" stopColor="var(--emblem-chaos-edge)" />
              <stop offset="100%" stopColor="var(--emblem-ring-secondary)" />
            </linearGradient>

            <linearGradient id={valkBladeGrad} x1="726" y1="26" x2="588" y2="246" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--emblem-valkyrie-light)" />
              <stop offset="48%" stopColor="var(--emblem-ring-secondary)" />
              <stop offset="100%" stopColor="var(--emblem-valkyrie-rose)" />
            </linearGradient>

            <linearGradient id={gateRingGrad} x1="330" y1="24" x2="584" y2="260" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--emblem-chaos-edge)" />
              <stop offset="48%" stopColor="var(--emblem-ring-primary)" />
              <stop offset="100%" stopColor="var(--emblem-ring-secondary)" />
            </linearGradient>

            <linearGradient id={orbitCyanGrad} x1="170" y1="196" x2="740" y2="92" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--emblem-chaos-edge)" stopOpacity="0.2" />
              <stop offset="32%" stopColor="var(--emblem-ring-primary)" stopOpacity="0.88" />
              <stop offset="68%" stopColor="var(--emblem-ring-secondary)" stopOpacity="0.92" />
              <stop offset="100%" stopColor="var(--emblem-valkyrie-rose)" stopOpacity="0.22" />
            </linearGradient>

            <linearGradient id={riftBeamGrad} x1="30" y1="142" x2="850" y2="142" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--emblem-chaos-edge)" stopOpacity="0" />
              <stop offset="20%" stopColor="var(--emblem-chaos-edge)" stopOpacity="0.58" />
              <stop offset="50%" stopColor="var(--emblem-valkyrie-light)" stopOpacity="0.88" />
              <stop offset="80%" stopColor="var(--emblem-ring-secondary)" stopOpacity="0.6" />
              <stop offset="100%" stopColor="var(--emblem-ring-secondary)" stopOpacity="0" />
            </linearGradient>

            <radialGradient id={coreBurstGrad} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--emblem-valkyrie-light)" stopOpacity="0.72" />
              <stop offset="45%" stopColor="var(--emblem-valkyrie-rose)" stopOpacity="0.34" />
              <stop offset="100%" stopColor="var(--emblem-ring-secondary)" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Soft open cosmic rift nebula aura behind emblem */}
          <ellipse cx="454" cy="142" rx="348" ry="126" fill={`url(#${auraGrad})`} />

          {/* Horizontal dotted Historia Crux cosmic timeline beam */}
          <line
            x1="28"
            y1="142"
            x2="852"
            y2="142"
            stroke={`url(#${riftBeamGrad})`}
            strokeWidth="1.25"
            strokeDasharray="2 7"
          />

          {/* Wide Tilted Orbital Gate Rings (Historia Crux crossroads) */}
          <ellipse
            cx="454"
            cy="142"
            rx="276"
            ry="66"
            transform="rotate(-11 454 142)"
            stroke={`url(#${orbitCyanGrad})`}
            strokeWidth="1.65"
          />
          <ellipse
            cx="454"
            cy="142"
            rx="246"
            ry="54"
            transform="rotate(9 454 142)"
            stroke={`url(#${gateRingGrad})`}
            strokeWidth="1.2"
            strokeOpacity="0.62"
            strokeDasharray="5 5"
          />

          {/* Concentric Historia Crux Celestial Clock-Gate Dial (off-center at x=454) */}
          <circle
            cx="454"
            cy="142"
            r="114"
            stroke={`url(#${gateRingGrad})`}
            strokeWidth="2.1"
            strokeOpacity="0.92"
          />
          <circle
            cx="454"
            cy="142"
            r="102"
            stroke="var(--emblem-ring-primary)"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
          <circle
            cx="454"
            cy="142"
            r="84"
            stroke="var(--emblem-ring-secondary)"
            strokeWidth="1.25"
            strokeDasharray="4 4.5"
            strokeOpacity="0.65"
          />
          <circle
            cx="454"
            cy="142"
            r="60"
            stroke={`url(#${gateRingGrad})`}
            strokeWidth="1.1"
            strokeOpacity="0.48"
          />

          {/* Etro Baroque Crest Finials perched on upper gate ring (inspired by Historiacrux_04) */}
          <path
            d="M376 58 C362 42, 344 26, 326 18 C346 34, 355 50, 360 68 C346 60, 336 62, 328 70 C344 72, 356 76, 368 84"
            stroke={`url(#${gateRingGrad})`}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.72"
          />
          <path
            d="M532 58 C546 42, 564 26, 582 18 C562 34, 553 50, 548 68 C562 60, 572 62, 580 70 C564 72, 552 76, 540 84"
            stroke={`url(#${gateRingGrad})`}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.72"
          />

          {/* 24-Point Engraved Etro Temporal Dial Ticks & Cardinal Diamonds */}
          {DIAL_TICKS.map((t) => (
            <g key={t.idx}>
              <line
                x1={t.x1}
                y1={t.y1}
                x2={t.x2}
                y2={t.y2}
                stroke={t.isCardinal ? 'var(--accent-cyan)' : 'var(--emblem-ring-primary)'}
                strokeOpacity={t.isCardinal ? 0.95 : t.isMajor ? 0.65 : 0.36}
                strokeWidth={t.isCardinal ? '2.2' : t.isMajor ? '1.35' : '1'}
                strokeLinecap="round"
              />
              {t.isCardinal && (
                <polygon
                  points={`${t.dx},${t.dy - 4.2} ${t.dx + 4.2},${t.dy} ${t.dx},${t.dy + 4.2} ${t.dx - 4.2},${t.dy}`}
                  fill="var(--accent-magenta)"
                  fillOpacity="0.88"
                />
              )}
            </g>
          ))}

          {/* Etro's Throne Crescent Halo & Central Faceted Rift Core */}
          <path
            d="M424 72 A74 74 0 1 0 512 194 A62 62 0 1 1 424 72 Z"
            fill={`url(#${coreBurstGrad})`}
          />
          <circle cx="454" cy="142" r="42" fill={`url(#${coreBurstGrad})`} />

          {/* LEFT ASYMMETRIC ARC — Jagged Chaos Wing & Crimson-Violet Blade Rift (Caius motif) */}
          <g>
            {/* Primary soaring jagged Chaos wing sweep rising up-left */}
            <path
              d="M92 16 C126 52, 168 88, 224 114 C264 132, 314 140, 384 138 C346 154, 318 176, 304 206 C294 228, 276 248, 232 268 C258 238, 266 212, 260 184 C230 162, 186 146, 138 118 C114 102, 98 80, 92 48 C108 66, 124 76, 144 82 C122 58, 104 38, 92 16 Z"
              fill={`url(#${chaosWingGrad})`}
              fillOpacity="0.88"
            />
            {/* Secondary inner chaos plume feathers & rift ribbons */}
            <path
              d="M158 58 C206 94, 258 114, 336 122 C292 132, 256 144, 228 164 C194 144, 168 114, 158 58 Z"
              fill={`url(#${chaosWingGrad})`}
              fillOpacity="0.58"
            />
            <path
              d="M276 74 C298 60, 326 62, 344 82 C360 100, 358 134, 344 166 C334 188, 352 214, 378 236 C340 222, 316 196, 312 162 C308 132, 318 104, 304 88 C294 76, 284 78, 276 74 Z"
              fill={`url(#${chaosWingGrad})`}
              fillOpacity="0.82"
            />
            {/* Razor-sharp crystalline chaos slash filaments */}
            <path
              d="M114 38 Q224 106 364 136 M136 86 Q226 124 334 150 M182 146 Q246 164 294 202"
              stroke={`url(#${chaosRibGrad})`}
              strokeWidth="1.45"
              strokeLinecap="round"
            />
            {/* Signature diagonal ground shadow sweep beneath left arc (official logo motif) */}
            <path
              d="M242 272 L408 234 L416 238 L254 276 Z"
              fill="var(--emblem-chaos-mid)"
              fillOpacity="0.58"
            />
          </g>

          {/* RIGHT ASYMMETRIC ARC — Valkyrie Feathered Wing & Crystal Gunblade (Lightning motif) */}
          <g>
            {/* Luminous upward feathered Valkyrie wing sweep */}
            <path
              d="M748 48 C714 82, 672 108, 616 122 C580 132, 540 136, 494 134 C534 150, 566 172, 584 204 C598 228, 616 250, 650 266 C630 236, 624 210, 634 182 C664 166, 704 148, 738 118 C754 104, 766 86, 774 64 C758 76, 742 84, 724 88 C740 72, 746 60, 748 48 Z"
              fill={`url(#${valkWingGrad})`}
              fillOpacity="0.86"
            />
            {/* Sweeping Valkyrie plume layers */}
            <path
              d="M660 64 C626 92, 586 110, 526 118 C562 128, 594 142, 620 166 C650 144, 670 112, 660 64 Z"
              fill={`url(#${valkWingGrad})`}
              fillOpacity="0.56"
            />
            {/* Graceful Valkyrie crystalline crescent rib */}
            <path
              d="M598 64 C578 86, 574 118, 586 150 C596 178, 576 212, 536 244 C576 226, 608 196, 614 156 C620 120, 614 86, 598 64 Z"
              fill={`url(#${valkWingGrad})`}
              fillOpacity="0.78"
            />
            {/* Iconic slender upward-angled Valkyrie Crystal Blade */}
            <path
              d="M736 24 L610 218 L602 212 L722 36 Z"
              fill={`url(#${valkBladeGrad})`}
              fillOpacity="0.94"
            />
            <path
              d="M734 26 L608 216"
              stroke="var(--emblem-valkyrie-light)"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
            {/* Sweeping counter-diagonal rose-light lines beneath right arc */}
            <path
              d="M548 272 L752 224 L760 228 L560 276 Z"
              fill="var(--emblem-valkyrie-rose)"
              fillOpacity="0.62"
            />
            <path
              d="M664 236 L758 214 L764 217 L672 239 Z"
              fill="var(--emblem-ring-secondary)"
              fillOpacity="0.48"
            />
          </g>

          {/* Floating Historia Crux Era Orb Nodes & Crystalline Starlight Shards */}
          <g>
            {/* Left Orbital Gate Orb */}
            <circle cx="176" cy="202" r="10.5" fill="var(--bg-canvas)" fillOpacity="0.82" stroke="var(--accent-magenta)" strokeWidth="1.6" />
            <circle cx="176" cy="202" r="5" fill="var(--accent-magenta)" fillOpacity="0.75" />
            {/* Right Orbital Gate Orb */}
            <circle cx="702" cy="108" r="11.5" fill="var(--bg-canvas)" fillOpacity="0.82" stroke="var(--accent-cyan)" strokeWidth="1.6" />
            <circle cx="702" cy="108" r="5.4" fill="var(--accent-cyan)" fillOpacity="0.78" />
            {/* Upper Crest Orb */}
            <circle cx="454" cy="28" r="7.5" fill="var(--bg-canvas)" fillOpacity="0.88" stroke="var(--emblem-valkyrie-rose)" strokeWidth="1.5" />
            <circle cx="454" cy="28" r="3" fill="var(--emblem-valkyrie-light)" />

            {/* Floating temporal crystal shards */}
            <polygon points="154,188 159,194 154,200 149,194" fill="var(--accent-magenta)" fillOpacity="0.82" />
            <polygon points="312,44 316,50 312,56 308,50" fill="var(--accent-cyan)" fillOpacity="0.78" />
            <polygon points="628,44 633,50 628,56 623,50" fill="var(--emblem-valkyrie-rose)" fillOpacity="0.88" />
            <polygon points="758,168 762,173 758,178 754,173" fill="var(--accent-cyan)" fillOpacity="0.85" />
          </g>
        </svg>

        {/* Intersecting Wordmark Lockup Overlapping the Asymmetric Emblem */}
        <div className="pointer-events-auto absolute inset-0 flex flex-col items-center justify-center px-2 text-center">
          <div className="w-full max-w-[740px]">
            <h1 className="crux-title-wordmark flex flex-wrap items-baseline justify-center gap-x-2 gap-y-0.5 font-display font-bold uppercase leading-none text-[var(--emblem-ink)] sm:gap-x-3.5">
              <span className="text-[clamp(1.1rem,3.7vw,2.4rem)] tracking-[0.18em] sm:tracking-[0.22em]">
                Final Fantasy
              </span>{' '}
              <span className="crux-title-numeral text-[clamp(1.45rem,5vw,3.25rem)] tracking-[0.08em]">
                XIII-2
              </span>
            </h1>

            {/* Iconic Razor-Sharp Underline Rule Intersecting Both Twin Arcs */}
            <div
              aria-hidden="true"
              className="crux-title-rule mx-auto mt-1.5 h-[2.5px] w-[min(94%,660px)] sm:mt-2"
            />

            <div className="mx-auto mt-1.5 flex w-[min(94%,660px)] flex-wrap items-center justify-center gap-x-4 gap-y-0.5 px-0.5 sm:mt-2 sm:justify-between">
              <span className="crux-title-caption font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--text-primary)] sm:text-[10.5px] sm:tracking-[0.22em]">
                Time &amp; Memory, Frozen in Crystal
              </span>
              <span className="crux-title-caption hidden font-mono text-[10.5px] font-bold uppercase tracking-[0.18em] text-[var(--text-primary)] dark:text-cyan-200 sm:inline">
                100% Historia Crux Chronicle
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
