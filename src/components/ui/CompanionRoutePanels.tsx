import { ArrowRight, ChevronDown, CircleAlert } from 'lucide-react';
import { CHOCOLINA_SHOP_MILESTONES } from '../../data/crystariumAndShops';
import { RECOVERY_BADGE_META, type EvaluatedGate } from '../../lib/companionRoute';
import { redactSpoilers } from '../../lib/spoiler';
import type { TimelinePosition } from '../../lib/timelineRoute';
import type { BossQuickCard, InlineShopUnlock, RecoveryStatus } from '../../types/guide';
import { EquipmentCrestIcon } from './GameIcons';
import { SpoilerText } from './SpoilerText';

const FIELDS = [
  ['weakness', 'Weakness'],
  ['immuneAbsorb', 'Immune / Absorb'],
  ['keyDropReward', 'Key Drop / Reward'],
  ['staggerTrigger', 'Stagger / Break Trigger'],
  ['killMoveWarning', 'Kill-Move Warning'],
] as const;

export function BossQuickCardPanel({ card, safe }: { card: BossQuickCard; safe: boolean }) {
  return (
    <div className="crux-panel px-3 py-2.5" aria-label="Boss Quick-Card">
      <p className="crux-eyebrow mb-2 text-amber-900 dark:text-amber-300">Boss Quick-Card</p>
      <dl className="grid gap-1.5 sm:grid-cols-2">
        {FIELDS.map(([field, heading]) => (
          <div key={field} className={`rounded-[2px] bg-[var(--bg-surface-tint)] px-2.5 py-2 ${field === 'killMoveWarning' ? 'sm:col-span-2' : ''}`}>
            <dt className={`font-mono text-[11px] font-bold uppercase tracking-wide ${field === 'killMoveWarning' ? 'text-rose-800 dark:text-rose-300' : 'text-violet-800 dark:text-cyan-200'}`}>
              {heading}
            </dt>
            <dd className="mt-0.5 leading-snug text-[var(--text-primary)]">
              <SpoilerText safe={card.safe?.[field] ?? redactSpoilers(card[field], true)} real={card[field]} spoilerSafe={safe} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function InlineShopPanel({ shop, safe }: { shop: InlineShopUnlock; safe: boolean }) {
  const milestone = CHOCOLINA_SHOP_MILESTONES.find((item) => item.id === shop.milestoneId);
  if (!milestone) return null;
  const visibleBuys = shop.firstVisit
    ? milestone.buyList.filter((item) => !item.laterVisitOnly)
    : milestone.buyList;
  return (
    <details className="crux-panel group px-3.5 text-sm">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 py-2.5 font-display text-xs font-bold tracking-wide text-[var(--text-primary)] [&::-webkit-details-marker]:hidden">
        <EquipmentCrestIcon size={16} className="shrink-0 text-amber-700 dark:text-amber-300" />
        <span className="flex-1">{redactSpoilers(shop.heading ?? 'Chocolina: New Shop Stock & Recommended Buys', safe)}</span>
        <ChevronDown size={16} className="shrink-0 group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="space-y-2.5 border-t border-[var(--border-subtle)] py-3">
        <p className="crux-eyebrow">{redactSpoilers(milestone.era, safe)}</p>
        {shop.note && <p className="font-medium">{redactSpoilers(shop.note, safe)}</p>}
        {!shop.firstVisit && <p>{redactSpoilers(milestone.summary, safe)}</p>}
        {visibleBuys.length > 0 && (
          <ul className="divide-y divide-[var(--border-subtle)]">
            {visibleBuys.map((item) => (
              <li key={item.item} className="py-2">
                <span className={`crux-stamp mr-2 ${item.verdict === 'Buy' ? 'crux-stamp-emerald' : 'crux-stamp-gold'}`}>{item.verdict}</span>
                <strong>{redactSpoilers(item.item, safe)}</strong>
                <p className="mt-1 text-[var(--text-secondary)]">{redactSpoilers(item.detail, safe)}</p>
              </li>
            ))}
          </ul>
        )}
        {!shop.firstVisit && milestone.skipList.length > 0 && (
          <p className="text-[var(--text-secondary)]"><strong>Skip:</strong> {redactSpoilers(milestone.skipList.join(' '), safe)}</p>
        )}
        {!shop.firstVisit && (
          <p className="callout-gold px-2.5 py-2">{redactSpoilers(milestone.shopTip, safe)}</p>
        )}
      </div>
    </details>
  );
}

const EARLY_RECOVERY_LABELS: Partial<Record<RecoveryStatus, string>> = {
  'gate-seal': 'Replayable Later',
  revisit: 'Can Revisit Later',
};

export function RecoveryBadge({ status, earlyChapter = false }: { status: RecoveryStatus; earlyChapter?: boolean }) {
  const { stampClass, label } = RECOVERY_BADGE_META[status];
  const displayLabel = earlyChapter ? (EARLY_RECOVERY_LABELS[status] ?? label) : label;
  return <span className={`crux-stamp ${stampClass}`}>{displayLabel}</span>;
}

export function PreCutoffGate({ gate, onPrerequisite, earlyChapter = false }: {
  gate: EvaluatedGate;
  onPrerequisite: (target: TimelinePosition, from: string) => void;
  earlyChapter?: boolean;
}) {
  const { spec, remaining, safeToAdvance } = gate;
  return (
    <section aria-label={`Before You Leave: ${spec.title}`} className={`space-y-2 rounded-[2px] px-3.5 py-3 text-sm ${safeToAdvance ? 'border border-emerald-700/50 bg-emerald-500/10 dark:border-emerald-400/45' : 'callout-gold'}`}>
      <div className="flex flex-wrap items-center gap-2">
        <p className="crux-eyebrow">Before You Leave</p>
        <RecoveryBadge status={spec.recovery} earlyChapter={earlyChapter} />
      </div>
      <p className="font-display font-bold">{spec.title}</p>
      <p role="status" className={`font-semibold ${safeToAdvance ? 'text-emerald-900 dark:text-emerald-300' : 'text-amber-950 dark:text-amber-200'}`}>
        {safeToAdvance ? 'Safe to Advance' : `Not yet safe to advance · ${remaining.length} unchecked`}
      </p>
      {!safeToAdvance && (
        <ul className="divide-y divide-[var(--border-subtle)]">
          {remaining.map((item) => (
            <li key={item.id} className="py-1.5">
              <div className="flex flex-wrap items-center gap-x-2">
                <button type="button" className="crux-inline-btn inline-flex min-h-8 items-center gap-1.5 text-left font-semibold text-violet-900 underline underline-offset-4 dark:text-violet-200" onClick={() => onPrerequisite(item.target, spec.beatId)}>
                  <CircleAlert size={12} className="shrink-0" aria-hidden="true" /> {item.label} <ArrowRight size={12} className="shrink-0" aria-hidden="true" />
                </button>
                {item.recovery && <RecoveryBadge status={item.recovery} earlyChapter={earlyChapter} />}
              </div>
              {item.detail && <p className="pl-[18px] text-xs leading-snug text-[var(--text-secondary)]">{item.detail}</p>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
