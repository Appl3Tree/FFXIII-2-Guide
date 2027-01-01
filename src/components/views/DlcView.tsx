import { useEffect, useState } from 'react';
import { Monitor } from 'lucide-react';
import { DLC_INVENTORY, PLATFORM_COMPARISON } from '../../data/dlcAndPlatforms';
import { EquipmentCrestIcon } from '../ui/GameIcons';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { getProgressItemLabel } from '../../lib/labels';
import { redactSpoilers, scrollElementIntoView } from '../../lib/spoiler';
import type { DlcEntry } from '../../types/guide';
import { CruxCheckbox } from '../ui/CruxCheckbox';
import { ReferenceTableDisclosure } from '../ui/ReferenceTableDisclosure';
import { SpoilerText } from '../ui/SpoilerText';

const FILTERS = [
  { id: 'all', label: 'All DLC' },
  { id: 'Story Scenario', label: 'Story episodes' },
  { id: 'Coliseum Opponent', label: 'Coliseum' },
  { id: 'Omitted Licensed Item', label: 'Not on PC' },
] as const;

function openDestination(id: string) {
  const target = document.getElementById(id);
  const route = target?.closest('details') ?? target?.querySelector('details');
  if (route) route.open = true;
  scrollElementIntoView(target);
}

export interface DlcJump {
  anchorId: string;
  nonce: number;
}

export function DlcView({
  jumpRequest,
  onJumpHandled,
}: {
  jumpRequest?: DlcJump | null;
  onJumpHandled?: (nonce: number) => void;
}) {
  const { state, isChecked, toggleChecked } = useGuideProgress();
  const [filter, setFilter] = useState<DlcEntry['kind'] | 'all'>('all');
  const [followUp, setFollowUp] = useState<string>();
  const kind = jumpRequest?.anchorId ? 'all' : filter;
  const spoilerSafe = state.preferences.spoilerSafe;
  const clean = (value: string) => redactSpoilers(value, spoilerSafe);

  useEffect(() => {
    if (!jumpRequest?.anchorId) return;
    const { anchorId, nonce } = jumpRequest;
    const frame = window.requestAnimationFrame(() => {
      setFilter('all');
      openDestination(anchorId);
      onJumpHandled?.(nonce);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [jumpRequest, onJumpHandled]);

  useEffect(() => {
    if (!followUp) return;
    openDestination(followUp);
    setFollowUp(undefined);
  }, [followUp]);

  const visibleEntries = DLC_INVENTORY.filter((entry) => kind === 'all' || entry.kind === kind);

  return (
    <div className="space-y-6">
      <section className="crux-panel space-y-3 p-5 sm:p-6">
        <p className="crux-eyebrow">Optional Gates</p>
        <h2 className="font-display text-xl font-bold tracking-[0.02em] text-[var(--text-primary)] sm:text-2xl">
          DLC &amp; Coliseum
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          On PC, load clear data after the main story. On console, install the owned packs and
          enter the Historia Crux from Episode 2 onward. Use the separate DLC nodes, not the
          story&apos;s casino or Coliseum. These routes add no achievements and do not count toward
          the 160 Fragments or Monster Professor. The same playable routes are also in
          Walkthrough → Cleanup under optional detours.
        </p>

        <details className="border-t border-[#ebe6f4] pt-2 dark:border-violet-300/12">
          <summary className="min-h-11 cursor-pointer py-2.5 text-sm font-semibold text-violet-900 dark:text-violet-200">
            <Monitor size={16} className="mr-1.5 inline" aria-hidden="true" />
            Compare editions (Steam, Windows Store, PS3, Xbox)
          </summary>
          <div className="mt-2 grid grid-cols-1 gap-px overflow-hidden rounded-[3px] border border-[#ddd6eb] bg-[#ebe6f4] dark:border-violet-300/16 dark:bg-violet-300/12 md:grid-cols-2">
            {PLATFORM_COMPARISON.map((platform) => (
              <article
                key={platform.id}
                className="space-y-1.5 bg-white p-4 text-sm dark:bg-[#0e0b1f]"
              >
                <h3 className="font-display text-xl font-bold text-slate-950 dark:text-violet-50">
                  {clean(platform.edition)}
                </h3>
                <p className="font-medium text-slate-800 dark:text-slate-200">
                  {clean(platform.achievements)}
                </p>
                <p className="text-slate-700 dark:text-slate-300">{clean(platform.dlcModel)}</p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {clean(platform.techNotes)}
                </p>
              </article>
            ))}
          </div>
        </details>
      </section>

      <section aria-labelledby="dlc-routes-heading" className="crux-panel overflow-hidden">
        <div className="space-y-3 border-b border-[#ebe6f4] p-5 dark:border-violet-300/12 sm:p-6">
          <h2
            id="dlc-routes-heading"
            className="flex items-center gap-2 font-display text-2xl font-bold text-slate-950 dark:text-violet-50"
          >
            <EquipmentCrestIcon size={20} className="text-fuchsia-600 dark:text-fuchsia-400" />
            Choose a Route
          </h2>
          <div role="group" aria-label="Filter DLC routes" className="flex flex-wrap gap-1.5">
            {FILTERS.map((f) => (
              <button
                type="button"
                key={f.id}
                aria-pressed={kind === f.id}
                onClick={() => setFilter(f.id)}
                className={`min-h-10 rounded-[3px] border px-3 text-xs font-semibold sm:text-sm ${
                  kind === f.id
                    ? 'border-violet-600 bg-violet-600/12 text-violet-950 dark:border-violet-400 dark:bg-violet-400/18 dark:text-violet-50'
                    : 'border-[#ddd6eb] text-slate-700 hover:bg-violet-50/50 dark:border-violet-300/18 dark:text-slate-300 dark:hover:bg-[#15112c]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[#ebe6f4] dark:divide-violet-300/12">
          {visibleEntries.map((entry) => {
            const done = isChecked(entry.id);
            const title = clean(entry.title);
            return (
              <article
                key={entry.id}
                id={entry.id}
                className={`crux-anchor px-5 py-4 sm:px-6 ${
                  done ? 'bg-emerald-500/[0.04] dark:bg-emerald-400/[0.04]' : ''
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-bold tracking-[0.02em] text-[var(--text-primary)]">
                    <SpoilerText safe={title} real={entry.title} spoilerSafe={spoilerSafe} />
                  </h3>
                  <p className="crux-stamp crux-stamp-magenta">
                    {entry.kind} · {entry.pcIncluded ? 'Included on PC' : 'Console-only DLC'}
                    {done ? ' · Cleared' : ''}
                  </p>
                </div>

                <details className="mt-1">
                  <summary className="min-h-11 w-fit cursor-pointer py-2 text-sm font-semibold text-violet-900 dark:text-violet-200">
                    {entry.pcIncluded
                      ? `Route and rewards: ${title}`
                      : `Edition differences: ${title}`}
                  </summary>
                  <div className="max-w-3xl space-y-4 pb-2 pt-1 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                    <p>
                      <strong>Get there:</strong> {clean(entry.unlockAccess)}
                    </p>
                    <p className="text-slate-600 dark:text-slate-400">
                      <strong>Console:</strong> {entry.consoleAvailability}
                    </p>
                    {entry.warning && (
                      <p className="callout-gold px-4 py-3 text-slate-900 dark:text-amber-100">
                        <strong>Before you commit:</strong> {clean(entry.warning)}
                      </p>
                    )}
                    {entry.referenceTable && (
                      <ReferenceTableDisclosure
                        table={entry.referenceTable}
                        clean={clean}
                        variant="dlc"
                      />
                    )}
                    {entry.beats.map((beat) => (
                      <div
                        key={beat.title ?? beat.text}
                        className="space-y-2 border-l-2 border-[#ddd6eb] pl-3.5 dark:border-violet-300/20"
                      >
                        {beat.title && (
                          <h4 className="font-semibold text-slate-950 dark:text-violet-100">
                            {clean(beat.title)}
                          </h4>
                        )}
                        <p>{clean(beat.text)}</p>
                        {beat.enemyIds?.map((id) => {
                          const report = getProgressItemLabel(id, spoilerSafe).replace(
                            /^DLC Bestiary: /,
                            '',
                          );
                          return (
                            <div
                              key={id}
                              id={id}
                              className="crux-anchor flex items-start gap-2 rounded-[3px] border border-[#ebe6f4] px-2.5 py-1.5 dark:border-violet-300/12"
                            >
                              <CruxCheckbox
                                id={`route-check-${id}`}
                                checked={isChecked(id)}
                                onChange={() => toggleChecked(id)}
                                ariaLabel={`Confirm DLC report: ${report}`}
                                accent="magenta"
                              />
                              <span className="pt-2 text-sm">Enemy Report: {report}</span>
                            </div>
                          );
                        })}
                      </div>
                    ))}
                    {entry.pcIncluded && (
                      <div className="flex items-start gap-2 border-t border-[#ebe6f4] pt-2.5 dark:border-violet-300/12">
                        <CruxCheckbox
                          id={`chk-${entry.id}`}
                          checked={done}
                          onChange={() => toggleChecked(entry.id)}
                          ariaLabel={`${entry.clearLabel ?? 'Record clear'}: ${title}`}
                          accent="magenta"
                        />
                        <span className="pt-2 font-semibold text-slate-950 dark:text-violet-50">
                          {entry.clearLabel ?? 'Record clear'}
                        </span>
                      </div>
                    )}
                    {entry.id === 'dlc-snow' && (
                      <button
                        type="button"
                        onClick={() => {
                          setFilter('all');
                          setFollowUp('dlc-valfodr');
                        }}
                        className="min-h-10 rounded-[3px] border border-violet-600/35 bg-violet-600/8 px-3.5 text-sm font-semibold text-violet-900 hover:bg-violet-600/15 dark:border-violet-400/35 dark:text-violet-100"
                      >
                        Continue to Valfodr Lv. 15
                      </button>
                    )}
                    {entry.id === 'dlc-valfodr' && (
                      <button
                        type="button"
                        onClick={() => {
                          setFilter('all');
                          setFollowUp('dlc-snow');
                        }}
                        className="min-h-10 rounded-[3px] border border-violet-600/35 bg-violet-600/8 px-3.5 text-sm font-semibold text-violet-900 hover:bg-violet-600/15 dark:border-violet-400/35 dark:text-violet-100"
                      >
                        Back to Snow and the Lv. 1 bout
                      </button>
                    )}
                  </div>
                </details>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
