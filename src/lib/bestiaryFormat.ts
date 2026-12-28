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
      return 'border-rose-500/40 bg-rose-500/10 text-rose-900 dark:border-rose-400/45 dark:bg-rose-500/15 dark:text-rose-200';
    case 'Absorbed':
      return 'border-emerald-600/40 bg-emerald-500/10 text-emerald-900 dark:border-emerald-400/45 dark:bg-emerald-500/15 dark:text-emerald-200';
    case 'Immune':
      return 'border-sky-600/40 bg-sky-500/10 text-sky-900 dark:border-sky-400/45 dark:bg-sky-500/15 dark:text-sky-200';
    case 'Resistant':
      return 'border-violet-600/40 bg-violet-500/10 text-violet-900 dark:border-violet-400/45 dark:bg-violet-500/15 dark:text-violet-200';
    case 'Halved':
      return 'border-amber-600/40 bg-amber-500/10 text-amber-950 dark:border-amber-400/45 dark:bg-amber-500/15 dark:text-amber-200';
    default:
      return 'border-[#ddd6eb] bg-[#faf8fe] text-slate-700 dark:border-violet-300/18 dark:bg-[#15112c] dark:text-slate-300';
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
