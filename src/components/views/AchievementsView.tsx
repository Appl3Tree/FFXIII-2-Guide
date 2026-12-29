import { useEffect, useMemo, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { ACHIEVEMENTS } from '../../data/achievements';
import { SerendipityStarIcon } from '../ui/GameIcons';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { redactSpoilers, scrollElementIntoView } from '../../lib/spoiler';
import type { GuidePlatform } from '../../types/guide';
import { CruxCheckbox } from '../ui/CruxCheckbox';
import { SpoilerText } from '../ui/SpoilerText';
import { TemporalProgressBar } from '../ui/TemporalProgressBar';

const PLATFORM_TABS: readonly { id: GuidePlatform; label: string }[] = [
  { id: 'steam', label: 'Steam (31)' },
  { id: 'win-store', label: 'Windows Store (31)' },
  { id: 'ps3', label: 'PS3 (32)' },
  { id: 'xbox', label: 'Xbox (31)' },
];

export function AchievementsView({
  jumpRequest,
  onJumpHandled,
}: {
  jumpRequest?: { achievementId: string; nonce: number } | null;
  onJumpHandled?: (nonce: number) => void;
}) {
  const { state, isChecked, toggleChecked, updatePreferences } = useGuideProgress();
  const [category, setCategory] = useState<string>('ALL');
  const spoilerSafe = state.preferences.spoilerSafe;
  const selectedPlatform: GuidePlatform = state.preferences.platform ?? 'steam';

  const platformKey: 'PS3' | 'Xbox' | 'Steam' =
    selectedPlatform === 'ps3'
      ? 'PS3'
      : selectedPlatform === 'xbox' || selectedPlatform === 'win-store'
        ? 'Xbox'
        : 'Steam';

  useEffect(() => {
    if (!jumpRequest) return;
    setCategory('ALL');
    if (jumpRequest.achievementId === 'ach-master-of-time' && selectedPlatform !== 'ps3') {
      updatePreferences({ platform: 'ps3' });
    }
    const { achievementId, nonce } = jumpRequest;
    const timer = window.setTimeout(() => {
      scrollElementIntoView(document.getElementById(achievementId));
      onJumpHandled?.(nonce);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [jumpRequest, onJumpHandled, selectedPlatform, updatePreferences]);

  const platformList = useMemo(
    () => ACHIEVEMENTS.filter((a) => a.platforms.includes(platformKey)),
    [platformKey],
  );
  const earned = platformList.filter((a) => isChecked(a.id)).length;
  const visible = useMemo(
    () => platformList.filter((a) => (category === 'ALL' ? true : a.category === category)),
    [platformList, category],
  );

  return (
    <div className="space-y-6">
      <section className="crux-frame space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <p className="crux-eyebrow">Completion Milestones</p>
            <h2 className="flex items-center gap-2 font-display text-xl font-bold tracking-[0.02em] text-[var(--text-primary)] sm:text-2xl">
              <SerendipityStarIcon className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              {selectedPlatform === 'ps3' ? 'Trophies' : 'Achievements'} ({earned}/
              {platformList.length})
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-1.5"
            role="group"
            aria-label="Game edition trophy list"
          >
            {PLATFORM_TABS.map((p) => {
              const active = selectedPlatform === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updatePreferences({ platform: p.id })}
                  className={`min-h-9 rounded-[3px] border px-3 text-xs font-semibold ${
                    active
                      ? 'border-violet-600 bg-violet-600/12 text-violet-950 dark:border-violet-400 dark:bg-violet-400/18 dark:text-violet-50'
                      : 'border-[#ddd6eb] text-slate-700 hover:bg-violet-50/50 dark:border-violet-300/18 dark:text-slate-300 dark:hover:bg-[#15112c]'
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        </div>

        <TemporalProgressBar
          percent={platformList.length ? (earned / platformList.length) * 100 : 0}
          label="Trophies and Achievements earned"
          size="md"
        />

        <p className="callout-crystal flex items-start gap-2 px-4 py-2.5 text-sm text-[var(--text-primary)]">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-sky-700 dark:text-sky-400"
            aria-hidden="true"
          />
          <span>
            <strong>Zero missable achievements.</strong> 32 Trophies on PS3 (including{' '}
            <em>Master of Time</em>) · 31 Achievements on Steam, Windows Store (1,000G), and Xbox
            (1,000G).
          </span>
        </p>

        <div
          role="group"
          aria-label="Filter achievements by category"
          className="flex flex-wrap gap-1.5 border-t border-[#ebe6f4] pt-3 dark:border-violet-300/12"
        >
          {[
            'ALL',
            'Story',
            'Fragments & Paradox',
            'Combat & Monsters',
            'Serendipity & Exploration',
          ].map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
              className={`min-h-8 rounded-[3px] border px-3 py-1 text-xs font-semibold ${
                category === cat
                  ? 'border-violet-600 bg-violet-600/12 text-violet-950 dark:border-violet-400 dark:bg-violet-400/18 dark:text-violet-50'
                  : 'border-[#ddd6eb] text-slate-700 hover:bg-violet-50/50 dark:border-violet-300/16 dark:text-slate-300 dark:hover:bg-[#15112c]'
              }`}
            >
              {cat === 'ALL' ? 'All Categories' : cat}
            </button>
          ))}
        </div>
      </section>

      <section aria-label="Achievements checklist" className="crux-panel overflow-hidden">
        <div className="divide-y divide-[#ebe6f4] dark:divide-violet-300/12">
          {visible.map((ach) => {
            const done = isChecked(ach.id);
            return (
              <article
                key={ach.id}
                id={ach.id}
                className={`crux-anchor flex items-start gap-2.5 px-4 py-4 sm:px-6 ${
                  done ? 'bg-emerald-500/[0.05] dark:bg-emerald-400/[0.05]' : ''
                }`}
              >
                <CruxCheckbox
                  id={`chk-${ach.id}`}
                  checked={done}
                  onChange={() => toggleChecked(ach.id)}
                  ariaLabel={`Mark achievement earned: ${ach.name}`}
                  accent="gold"
                />
                <div className="min-w-0 flex-1 space-y-1 pt-0.5 text-xs sm:text-[13px]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3
                      className={`font-display text-[15px] font-bold leading-snug tracking-[0.02em] ${
                        done
                          ? 'text-slate-500 line-through dark:text-slate-400'
                          : 'text-[var(--text-primary)]'
                      }`}
                    >
                      {ach.name}
                    </h3>
                    <span className="crux-stamp crux-stamp-gold text-[10px]">
                      <SerendipityStarIcon className="h-3 w-3" />
                      {selectedPlatform === 'xbox' || selectedPlatform === 'win-store'
                        ? ach.xboxGamerscore
                          ? `${ach.xboxGamerscore}G`
                          : 'Achievement'
                        : selectedPlatform === 'steam'
                          ? 'Achievement'
                          : ach.grade}
                    </span>
                  </div>
                  <p className="leading-relaxed text-slate-800 dark:text-slate-200">
                    {ach.conditionReal ? (
                      <SpoilerText
                        safe={ach.conditionSafe}
                        real={ach.conditionReal}
                        spoilerSafe={spoilerSafe}
                      />
                    ) : (
                      ach.conditionSafe
                    )}
                  </p>
                  <p className="leading-relaxed text-slate-600 dark:text-slate-400">
                    <strong>Tip:</strong> {redactSpoilers(ach.guideTip, spoilerSafe)}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
