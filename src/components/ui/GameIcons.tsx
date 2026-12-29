import { memo, useId } from 'react';

export interface GameIconProps {
  className?: string;
  size?: number;
}

function sizeProps(size: number | undefined, className: string | undefined) {
  return {
    width: size,
    height: size,
    className: className ?? (size ? undefined : 'h-4 w-4'),
  };
}

/**
 * Signature FFXIII-2 angled faceted pink-cyan temporal diamond cursor
 * used on active navigation ribbons, time gates, and primary actions.
 */
export const TemporalDiamondCursor = memo(function TemporalDiamondCursor({
  className = 'h-3.5 w-3.5',
  size,
}: GameIconProps) {
  const gradId = useId();
  const ringId = useId();
  return (
    <svg
      {...sizeProps(size, `crux-diamond-cursor shrink-0 ${className}`)}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="4" y1="3" x2="20" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--accent-magenta)" />
          <stop offset="52%" stopColor="var(--accent-violet)" />
          <stop offset="100%" stopColor="var(--accent-cyan)" />
        </linearGradient>
        <linearGradient id={ringId} x1="2" y1="12" x2="22" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--accent-cyan)" />
          <stop offset="100%" stopColor="var(--accent-magenta)" />
        </linearGradient>
      </defs>
      {/* Tilted temporal halo arc */}
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.2"
        transform="rotate(-24 12 12)"
        stroke={`url(#${ringId})`}
        strokeWidth="1.25"
        strokeOpacity="0.82"
      />
      {/* Faceted diamond crystal body */}
      <polygon
        points="12,2.4 19.2,12 12,21.6 4.8,12"
        fill={`url(#${gradId})`}
        fillOpacity="0.92"
        stroke="var(--text-primary)"
        strokeOpacity="0.72"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      {/* Upper prism gleam facet */}
      <polygon points="12,3.8 15.6,12 12,13.8 8.4,12" fill="var(--bg-surface-strong)" fillOpacity="0.52" />
      <circle cx="12" cy="12" r="1.6" fill="var(--bg-surface-strong)" />
    </svg>
  );
});

/**
 * Historia Crux Gate Ring — Concentric Etro time-gate dial with intersecting
 * orbital arcs, clockwork ticks, and floating era nodes.
 */
export const HistoriaCruxGateIcon = memo(function HistoriaCruxGateIcon({
  className,
  size,
}: GameIconProps) {
  return (
    <svg
      {...sizeProps(size, `shrink-0 ${className ?? 'h-4 w-4'}`)}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8.6" stroke="currentColor" strokeWidth="1.55" />
      <circle
        cx="12"
        cy="12"
        r="5.6"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeDasharray="2.2 2"
        strokeOpacity="0.75"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="10.2"
        ry="3.8"
        transform="rotate(-28 12 12)"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeOpacity="0.88"
      />
      <path
        d="M12 1.6V4.1 M12 19.9V22.4 M1.6 12H4.1 M19.9 12H22.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <polygon points="12,8.8 15.2,12 12,15.2 8.8,12" fill="currentColor" fillOpacity="0.88" />
      <circle cx="19.2" cy="7.2" r="1.4" fill="currentColor" />
      <circle cx="4.8" cy="16.8" r="1.4" fill="currentColor" />
    </svg>
  );
});

/**
 * Glowing Fragment Crystal — Faceted multi-cleave FFXIII-2 Fragment shard
 * surrounded by an astral orbital ring and temporal starlight glints.
 */
export const FragmentCrystalIcon = memo(function FragmentCrystalIcon({
  className,
  size,
}: GameIconProps) {
  return (
    <svg
      {...sizeProps(size, `shrink-0 ${className ?? 'h-4 w-4'}`)}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="9.4"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeDasharray="3.5 2.5"
        strokeOpacity="0.55"
      />
      <polygon
        points="12,2.2 17.8,9.2 15.8,18.2 12,21.8 8.2,18.2 6.2,9.2"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M12 2.4 L12 21.6 M6.4 9.4 L12 12.2 L17.6 9.4 M8.4 18 L12 12.2 L15.6 18"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeOpacity="0.82"
        strokeLinejoin="round"
      />
      <polygon points="12,5.8 14.3,10.1 12,12 9.7,10.1" fill="currentColor" fillOpacity="0.55" />
      <path
        d="M19.8 3.6V6.2 M18.5 4.9H21.1 M3.6 17.4V19.6 M2.5 18.5H4.7"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
});

/**
 * Wild Artefact Key — Out-of-Place crystalline gate-unlocking key with
 * diamond prism bow, central eye node, and symmetric temporal wards.
 */
export const WildArtefactKeyIcon = memo(function WildArtefactKeyIcon({
  className,
  size,
}: GameIconProps) {
  return (
    <svg
      {...sizeProps(size, `shrink-0 ${className ?? 'h-4 w-4'}`)}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      {/* Ornate diamond bow */}
      <polygon
        points="12,1.8 17.4,7.2 12,12.6 6.6,7.2"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Lateral crystalline wings on bow */}
      <path
        d="M6.4 7.2 L3 5.4 L4.4 9.2 M17.6 7.2 L21 5.4 L19.6 9.2"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="7.2" r="1.9" fill="currentColor" />
      {/* Key shaft & dual wards */}
      <path
        d="M12 12.6 V22.2 M12 16.2 H16.5 L15.2 18 H12 M12 19.6 H15.6 M12 17.8 H8.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

/**
 * Mog Clock Dial — Authentic FFXIII-2 Mog Clock encounter gauge featuring
 * segmented circular ring, top-left faceted Mog pom-pom diamond, and sweep hand.
 */
export const MogClockDialIcon = memo(function MogClockDialIcon({
  className,
  size,
}: GameIconProps) {
  return (
    <svg
      {...sizeProps(size, `shrink-0 ${className ?? 'h-4 w-4'}`)}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      {/* Mog pom-pom antenna & faceted diamond */}
      <path
        d="M8.8 6.4 Q6.6 3.8 5.2 4.4"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <polygon
        points="4.8,1.8 7,4.2 4.8,6.6 2.6,4.2"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      {/* Main Mog Clock circular gauge */}
      <circle cx="12.6" cy="13.2" r="8.2" stroke="currentColor" strokeWidth="1.6" />
      {/* Green/amber/red arc sector indicator */}
      <path
        d="M12.6 7.4 A5.8 5.8 0 0 1 18.2 14.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeOpacity="0.6"
      />
      {/* Cardinal ticks */}
      <path
        d="M12.6 5.2V7.2 M12.6 19.2V21.2 M4.6 13.2H6.6 M18.6 13.2H20.6"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      {/* Sweeping clock hand & pivot */}
      <path
        d="M12.6 13.2 L16.2 9.8 M12.6 13.2 L10.2 15.2"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <circle cx="12.6" cy="13.2" r="1.6" fill="currentColor" />
    </svg>
  );
});

/**
 * Paradigm Monster Crystal — Chamfered hexagonal FFXIII-2 monster prism
 * (echoing the hexagonal Paradigm Pack plates in the in-game menu) with inner beast core.
 */
export const MonsterCrystalIcon = memo(function MonsterCrystalIcon({
  className,
  size,
}: GameIconProps) {
  return (
    <svg
      {...sizeProps(size, `shrink-0 ${className ?? 'h-4 w-4'}`)}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <polygon
        points="12,1.8 20.4,6.7 20.4,17.3 12,22.2 3.6,17.3 3.6,6.7"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <polygon
        points="12,5.4 17.2,8.5 17.2,15.5 12,18.6 6.8,15.5 6.8,8.5"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeOpacity="0.72"
        strokeLinejoin="round"
      />
      {/* Faceted crystal spirit core */}
      <path
        d="M12 7.2 L14.8 11.4 L12 16.4 L9.2 11.4 Z"
        fill="currentColor"
        fillOpacity="0.88"
      />
      <path
        d="M3.6 6.7 L6.8 8.5 M20.4 6.7 L17.2 8.5 M12 18.6 V22.2"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeOpacity="0.6"
      />
    </svg>
  );
});

/**
 * Paradox Hourglass Rift — Twin-chamber temporal hourglass cleaved diagonally
 * by a glowing Chaos Paradox rift arc.
 */
export const ParadoxHourglassIcon = memo(function ParadoxHourglassIcon({
  className,
  size,
}: GameIconProps) {
  return (
    <svg
      {...sizeProps(size, `shrink-0 ${className ?? 'h-4 w-4'}`)}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      {/* Top & bottom gilded caps */}
      <path
        d="M5.5 2.6 H18.5 M5.5 21.4 H18.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Hourglass chambers */}
      <path
        d="M7.2 2.8 C7.2 8.4, 12 10.6, 12 12 C12 13.4, 7.2 15.6, 7.2 21.2 M16.8 2.8 C16.8 8.4, 12 10.6, 12 12 C12 13.4, 16.8 15.6, 16.8 21.2"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Flowing temporal sand facets */}
      <polygon points="9.4,5.4 14.6,5.4 12,9.2" fill="currentColor" fillOpacity="0.65" />
      <polygon points="12,15.4 15.1,19.4 8.9,19.4" fill="currentColor" fillOpacity="0.82" />
      {/* Diagonal Paradox Rift Slash */}
      <path
        d="M2.8 16.4 Q12 11.4 21.2 7.6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <circle cx="20.4" cy="7.9" r="1.2" fill="currentColor" />
    </svg>
  );
});

/**
 * Serendipity Chocobo / Slot Star — Celestial 4-point fortune star framed by
 * winged chocobo plume sweeps & Serendipity casino coin rim.
 */
export const SerendipityStarIcon = memo(function SerendipityStarIcon({
  className,
  size,
}: GameIconProps) {
  return (
    <svg
      {...sizeProps(size, `shrink-0 ${className ?? 'h-4 w-4'}`)}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      {/* Winged Chocobo plume arcs */}
      <path
        d="M3 10.2 C3.4 6.6, 6.2 4.2, 9.6 3.8 M21 10.2 C20.6 6.6, 17.8 4.2, 14.4 3.8 M4.4 16.4 C6.4 19.4, 9.4 20.8, 12 20.8 C14.6 20.8, 17.6 19.4, 19.6 16.4"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeOpacity="0.72"
      />
      {/* 4-point Serendipity starburst */}
      <path
        d="M12 2.2 L14.4 9.6 L21.8 12 L14.4 14.4 L12 21.8 L9.6 14.4 L2.2 12 L9.6 9.6 Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
    </svg>
  );
});

/**
 * Libra Bestiary Reticle — FFXIII-2 Libra targeting prism with chamfered
 * lock-on brackets, concentric scan ring, and central eye jewel.
 */
export const LibraReticleIcon = memo(function LibraReticleIcon({
  className,
  size,
}: GameIconProps) {
  return (
    <svg
      {...sizeProps(size, `shrink-0 ${className ?? 'h-4 w-4'}`)}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      {/* Outer chamfered Libra lock brackets */}
      <path
        d="M7.6 2.8 L3.2 7.2 V10 M16.4 2.8 L20.8 7.2 V10 M7.6 21.2 L3.2 16.8 V14 M16.4 21.2 L20.8 16.8 V14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Inner scan circle & crosshairs */}
      <circle cx="12" cy="12" r="5.6" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M12 3.2V6.4 M12 17.6V20.8 M3.2 12H6.4 M17.6 12H20.8"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeOpacity="0.78"
      />
      {/* Central Libra analysis diamond */}
      <polygon points="12,9.1 14.9,12 12,14.9 9.1,12" fill="currentColor" />
    </svg>
  );
});

/**
 * Equipment / Adornment Crest — Intersecting Noel flame-blade & Serah crystal-bow
 * silhouette framed by an octagonal filigree adornment clasp.
 */
export const EquipmentCrestIcon = memo(function EquipmentCrestIcon({
  className,
  size,
}: GameIconProps) {
  return (
    <svg
      {...sizeProps(size, `shrink-0 ${className ?? 'h-4 w-4'}`)}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      {/* Octagonal adornment clasp */}
      <polygon
        points="8.8,4 15.2,4 20,8.8 20,15.2 15.2,20 8.8,20 4,15.2 4,8.8"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      {/* Crossed blade & bow-sword diagonal */}
      <path
        d="M5.2 18.8 L18.8 5.2 M14.8 4.8 L19.2 4.8 L19.2 9.2"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.4 5.4 L18.6 18.6 M4.8 14.8 L9.2 19.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Center adornment jewel */}
      <polygon
        points="12,8.8 15.2,12 12,15.2 8.8,12"
        fill="currentColor"
        stroke="var(--bg-surface)"
        strokeWidth="0.8"
      />
    </svg>
  );
});
