import { redactSpoilers } from './spoiler';

export const ELEMENT_ORDER = ['Fire', 'Ice', 'Lightning', 'Wind', 'Physical', 'Magic'] as const;

export const AFFINITY_GROUP_ORDER = [
  { value: 'Weakness', prefix: 'Weak' },
  { value: 'Absorbed', prefix: 'Absorbs' },
  { value: 'Immune', prefix: 'Immune' },
  { value: 'Halved', prefix: 'Halves' },
  { value: 'Resistant', prefix: 'Resists' },
] as const;

export interface AffinityChip {
  value: string;
  prefix: string;
  elements: string[];
  className: string;
}

export function affinityBadgeClass(value: string): string {
  switch (value) {
    case 'Weakness':
      return 'border-violet-600/28 bg-violet-600/10 text-violet-950 dark:border-violet-400/30 dark:bg-violet-500/14 dark:text-violet-100';
    case 'Absorbed':
      return 'border-emerald-600/26 bg-emerald-500/10 text-emerald-900 dark:border-emerald-400/28 dark:bg-emerald-500/12 dark:text-emerald-200';
    case 'Immune':
      return 'border-sky-600/26 bg-sky-500/10 text-sky-900 dark:border-sky-400/28 dark:bg-sky-500/12 dark:text-sky-200';
    case 'Resistant':
      return 'border-slate-400/30 bg-slate-500/8 text-slate-800 dark:border-violet-300/22 dark:bg-violet-400/10 dark:text-slate-200';
    case 'Halved':
      return 'border-amber-600/26 bg-amber-500/10 text-amber-950 dark:border-amber-400/28 dark:bg-amber-500/12 dark:text-amber-200';
    default:
      return 'border-[var(--border-subtle)] bg-[var(--bg-surface-tint)] text-[var(--text-secondary)]';
  }
}

export function summarizeAffinities(affinities?: Record<string, string>): AffinityChip[] {
  if (!affinities) return [];
  const chips: AffinityChip[] = [];
  for (const group of AFFINITY_GROUP_ORDER) {
    const matched = ELEMENT_ORDER.filter((el) => affinities[el] === group.value);
    if (matched.length > 0) {
      chips.push({
        value: group.value,
        prefix: group.prefix,
        elements: matched,
        className: affinityBadgeClass(group.value),
      });
    }
  }
  return chips;
}

export function formatDrop(
  drop: string | undefined,
  rate: string | undefined,
  spoilerSafe: boolean,
): string {
  if (!drop || drop === '—' || drop === 'None') return '—';
  const clean = redactSpoilers(drop, spoilerSafe);
  return rate && rate !== '—' ? `${clean} (${rate})` : clean;
}
