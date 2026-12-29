import { memo, useLayoutEffect, useRef } from 'react';
import {
  ArrowRight,
  Bookmark,
  CircleAlert,
  ListChecks,
} from 'lucide-react';
import {
  FragmentCrystalIcon,
  LibraReticleIcon,
  MogClockDialIcon,
} from './GameIcons';
import { redactSpoilers } from '../../lib/spoiler';
import {
  routeBeatId,
  routeItemId,
  type TimelinePosition,
} from '../../lib/timelineRoute';
import type { EraWalkthroughBlock, EraWalkthroughSection, GuidePlatform } from '../../types/guide';
import { CruxCheckbox } from './CruxCheckbox';
import { SpoilerText } from './SpoilerText';
import { WalkthroughDossier } from './WalkthroughDossier';

interface TimelineStopProps {
  section: EraWalkthroughSection;
  active: boolean;
  safe: boolean;
  platform: GuidePlatform;
  hideCompleted: boolean;
  label: (id: string, spoilerSafe: boolean) => string;
  checked: Readonly<Record<string, true>>;
  trackIds: ReadonlySet<string>;
  onCheck: (id: string) => void;
  saved: boolean;
  onSave: (sectionId: string, saved: boolean) => void;
  gateLinks: ReadonlyMap<string, ReadonlyMap<string, TimelinePosition>>;
  onRouteLink: (position: TimelinePosition, from: string) => void;
  onPrerequisite: (position: TimelinePosition, from: string) => void;
}

function Lines({
  lines,
  clean,
}: {
  lines: readonly string[];
  clean: (value: string) => string;
}) {
  return (
    <ul className="list-disc space-y-1.5 pl-5 text-slate-700 dark:text-slate-300">
      {lines.map((line, index) => (
        <li key={index}>{clean(line)}</li>
      ))}
    </ul>
  );
}

const TEXT_LINK =
  'crux-inline-btn inline-flex items-center gap-1 py-1 text-left text-sm font-semibold text-violet-800 underline decoration-violet-500/45 underline-offset-4 hover:text-violet-950 dark:text-violet-300 dark:hover:text-amber-200';

const DECISIONS = {
  missable: {
    label: 'One-time choice',
    calloutClass: 'callout-paradox',
    stampClass: 'crux-stamp crux-stamp-rose',
  },
  replay: {
    label: 'Replay window',
    calloutClass: 'callout-gold',
    stampClass: 'crux-stamp crux-stamp-gold',
  },
  route: {
    label: 'Gate decision',
    calloutClass: 'callout-crystal',
    stampClass: 'crux-stamp crux-stamp-cyan',
  },
} as const;

export const TimelineStop = memo(
  function TimelineStop({
    section,
    active,
    safe,
    platform,
    hideCompleted,
    label,
    checked: checkedState,
    onCheck,
    saved,
    onSave,
    gateLinks,
    onRouteLink,
    onPrerequisite,
  }: TimelineStopProps) {
    const clean = (value: string) => redactSpoilers(value, safe);
    const isChecked = (id: string) => checkedState[id] === true;
    const focusReplacement = useRef<string>();

    useLayoutEffect(() => {
      if (!focusReplacement.current) return;
      document.getElementById(focusReplacement.current)?.focus({ preventScroll: true });
      focusReplacement.current = undefined;
    }, [checkedState]);

    function track(id: string, beatId: string, direction?: string) {
      const checked = isChecked(id);
      const anchorId = routeItemId(beatId, id);
      const checkId = `check-${anchorId}`;
      const undoId = `undo-${anchorId}`;

      function toggle() {
        if (hideCompleted && document.activeElement?.id === (checked ? undoId : checkId)) {
          focusReplacement.current = checked ? checkId : undoId;
        }
        onCheck(id);
      }

      const descId = direction ? `${anchorId}-direction` : undefined;
      const title = label(id, safe);
      const actual = label(id, false);
      const titleNode = (
        <div
          className={`font-semibold ${
            checked
              ? 'text-slate-500 dark:text-slate-400'
              : 'text-slate-950 dark:text-violet-50'
          }`}
        >
          {title !== actual && (id.startsWith('bestiary-') || id.startsWith('adorn-')) ? (
            <SpoilerText safe={title} real={actual} spoilerSafe={safe} />
          ) : (
            title
          )}
          {checked &&
            (hideCompleted ? (
              <button
                id={undoId}
                type="button"
                className="crux-inline-btn ml-2 px-1 text-xs font-semibold text-emerald-800 underline underline-offset-4 dark:text-emerald-300"
                aria-label={`Undo check for ${title}`}
                onClick={toggle}
              >
                Completed · Undo
              </button>
            ) : (
              <span className="crux-stamp crux-stamp-emerald ml-2 text-[10px]">
                Done
              </span>
            ))}
        </div>
      );

      return (
        <div
          key={id}
          id={anchorId}
          className={`crux-anchor flex items-start gap-2 rounded-[2px] border border-[var(--border-crux-subtle)] px-2.5 py-1.5 ${
            checked
              ? 'bg-emerald-500/[0.07] dark:bg-emerald-400/[0.07]'
              : 'bg-[var(--bg-surface-tint)] dark:bg-[#0b091c]'
          }`}
        >
          {(!checked || !hideCompleted) && (
            <CruxCheckbox
              id={checkId}
              checked={checked}
              onChange={toggle}
              describedBy={descId}
              ariaLabel={`Confirm ${title}`}
              accent={
                id.startsWith('wild-') ? 'cyan' : id.startsWith('adorn-') ? 'gold' : 'violet'
              }
            />
          )}
          <div className="min-w-0 flex-1 py-1">
            {direction ? (
              <>
                {titleNode}
                <p id={descId} className="mt-0.5 text-sm text-slate-700 dark:text-slate-300">
                  {clean(direction)}
                </p>
                <WalkthroughDossier
                  id={id}
                  anchorId={anchorId}
                  title={title}
                  safe={safe}
                  platform={platform}
                />
              </>
            ) : (
              <WalkthroughDossier
                id={id}
                anchorId={anchorId}
                title={title}
                safe={safe}
                platform={platform}
                header={titleNode}
              />
            )}
          </div>
        </div>
      );
    }

    function body(beat: EraWalkthroughBlock, beatId: string) {
      switch (beat.kind) {
        case 'prose':
          return (
            <div className="space-y-1.5 text-slate-800 dark:text-slate-200">
              <p>{clean(beat.text)}</p>
              {beat.spoilerText && (
                <SpoilerText safe="Story context" real={beat.spoilerText} spoilerSafe={safe} />
              )}
            </div>
          );
        case 'collect':
          return track(beat.id, beatId, beat.text);
        case 'setup':
          return (
            <section className="callout-crystal space-y-2 px-4 py-3.5 text-sm">
              <p>
                <span className="crux-stamp crux-stamp-cyan text-[10px]">Party setup</span>
              </p>
              <h4 className="font-display text-base font-bold tracking-[0.02em] text-[var(--text-primary)] sm:text-lg">
                {clean(beat.title)}
              </h4>
              <p className="text-[var(--text-primary)]">{clean(beat.text)}</p>
              <Lines lines={beat.tips} clean={clean} />
              {beat.lookup && (
                <a
                  className={TEXT_LINK}
                  href={beat.lookup.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {clean(beat.lookup.label)} <ArrowRight size={14} aria-hidden="true" />
                </a>
              )}
            </section>
          );
        case 'fight':
          return (
            <section className="crux-boss-plate space-y-2.5 p-4 pt-5 text-sm">
              <p>
                <span className="crux-stamp crux-stamp-gold text-[10px]">
                  <LibraReticleIcon size={12} /> Boss &amp; Encounter
                </span>
              </p>
              <h4 className="font-display text-lg font-bold leading-snug tracking-[0.02em] text-[var(--text-primary)] sm:text-xl">
                {beat.realTitle ? (
                  <SpoilerText safe={clean(beat.title)} real={beat.realTitle} spoilerSafe={safe} />
                ) : (
                  clean(beat.title)
                )}
              </h4>
              <p className="text-[var(--text-primary)]">{clean(beat.text)}</p>
              <Lines lines={beat.tactics} clean={clean} />
              {beat.enemyIds?.length ? (
                <div className="space-y-1.5 border-t border-[var(--border-crux-subtle)] pt-3">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-violet-800 dark:text-cyan-300">
                    Record only enemies you defeated, including any summons
                  </p>
                  {beat.enemyIds.map((id) => track(id, beatId))}
                </div>
              ) : section.id === 'era-valhalla-prologue' ? (
                <div className="border-t border-[var(--border-crux-subtle)] pt-2">
                  <WalkthroughDossier
                    id="extra-chaos-bahamut-1"
                    anchorId={`${beatId}-extra-chaos-bahamut-1`}
                    title={clean(beat.title)}
                    safe={safe}
                    platform={platform}
                  />
                </div>
              ) : null}
            </section>
          );
        case 'sweep':
          return (
            <details className="crux-panel px-3.5">
              <summary className="min-h-11 cursor-pointer py-2.5 text-sm font-semibold text-[var(--text-primary)]">
                <ListChecks size={16} className="mr-1.5 inline text-violet-700 dark:text-cyan-400" aria-hidden="true" />
                {clean(beat.title)}{' '}
                <span className="ml-1 whitespace-nowrap font-mono text-xs font-medium tabular-nums text-[var(--text-muted)]">
                  [{beat.enemyIds.filter(isChecked).length}/{beat.enemyIds.length}]
                </span>
              </summary>
              <div className="space-y-2 border-t border-[var(--border-crux-subtle)] pb-3.5 pt-3 text-sm">
                <p className="text-[var(--text-secondary)]">{clean(beat.text)}</p>
                {beat.enemyIds.map((id) => track(id, beatId))}
              </div>
            </details>
          );
        case 'decision': {
          const tone = DECISIONS[beat.priority];
          const unchecked = beat.beforeIds?.filter((id) => !isChecked(id));
          const links = gateLinks.get(beatId);
          return (
            <section className={`space-y-2 px-4 py-3.5 text-sm ${tone.calloutClass}`}>
              <p>
                <span className={`${tone.stampClass} text-[10px]`}>
                  <CircleAlert size={12} aria-hidden="true" /> {tone.label}
                </span>
              </p>
              <h4 className="font-display text-base font-bold tracking-[0.02em] text-[var(--text-primary)] sm:text-lg">
                {clean(beat.title)}
              </h4>
              <p className="text-slate-800 dark:text-slate-200">{clean(beat.text)}</p>
              {beat.rewardId && (
                <p className="font-semibold text-slate-900 dark:text-violet-100" aria-live="polite">
                  {isChecked(beat.rewardId)
                    ? 'Choice reward recorded'
                    : 'Optional cosmetic reward still unchecked below'}
                </p>
              )}
              {unchecked && (
                <p className="font-semibold text-slate-900 dark:text-violet-100" aria-live="polite">
                  {unchecked.length
                    ? `${unchecked.length} still remaining before this gate`
                    : 'All listed checks are complete'}
                </p>
              )}
              {unchecked?.length ? (
                <ul className="space-y-1">
                  {unchecked.map((id) => {
                    const target = links?.get(id);
                    return (
                      <li key={id}>
                        {target ? (
                          <button
                            type="button"
                            className={TEXT_LINK}
                            onClick={() => onPrerequisite(target, beatId)}
                          >
                            {label(id, safe)}
                          </button>
                        ) : (
                          label(id, safe)
                        )}
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </section>
          );
        }
        case 'route-link':
          return (
            <button
              type="button"
              className={TEXT_LINK}
              onClick={() =>
                onRouteLink({ episodeId: beat.targetEpisodeId, anchorId: beat.targetId }, beatId)
              }
            >
              {clean(beat.label)} <ArrowRight size={15} aria-hidden="true" />
            </button>
          );
      }
    }

    const route = (
      <div className="crux-reading space-y-3.5 text-[15px] leading-relaxed">
        {section.narrative.map((beat, index) => {
          const beatId = routeBeatId(section.id, index);
          return (
            <div key={beatId} id={beatId} className="crux-anchor">
              {body(beat, beatId)}
            </div>
          );
        })}
      </div>
    );

    return (
      <article
        id={section.id}
        data-current={active || undefined}
        className="crux-anchor crux-route-node crux-timeline-card relative min-w-0 p-4 sm:p-5"
      >
        <header className="mb-4 flex flex-wrap items-start justify-between gap-x-3 gap-y-2 border-b border-[var(--border-crux-subtle)] pb-3">
          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className={`crux-stamp ${section.optional ? 'crux-stamp-cyan' : 'crux-stamp-magenta'}`}>
                {section.optional ? (
                  <FragmentCrystalIcon size={12} />
                ) : (
                  <MogClockDialIcon size={12} />
                )}
                {clean(section.era)}
              </span>
              {section.optional && (
                <span className="crux-stamp text-[10px]">Detour</span>
              )}
            </div>
            <h3 className="font-display text-lg font-bold leading-snug tracking-[0.02em] text-[var(--text-primary)] sm:text-xl">
              {section.safeTitle ? (
                <SpoilerText safe={section.safeTitle} real={section.title} spoilerSafe={safe} />
              ) : (
                clean(section.title)
              )}
            </h3>
          </div>

          <button
            type="button"
            aria-pressed={saved}
            onClick={() => onSave(section.id, saved)}
            className={`inline-flex min-h-9 items-center gap-1.5 rounded-[2px] border px-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.04em] ${
              saved
                ? 'border-amber-600/60 bg-amber-500/14 text-amber-950 dark:border-amber-400/55 dark:text-amber-200'
                : 'border-[var(--border-crux)] bg-[var(--bg-surface-tint)] text-[var(--text-secondary)] hover:border-fuchsia-600 hover:text-[var(--text-primary)] dark:hover:border-cyan-400'
            }`}
          >
            <Bookmark size={13} aria-hidden="true" />
            {saved ? 'Bookmarked' : 'Bookmark'}
          </button>
        </header>

        {section.optional ? (
          <details className="space-y-3">
            <summary className="min-h-11 w-fit cursor-pointer py-2.5 text-sm font-semibold text-violet-900 dark:text-violet-200">
              Optional route:{' '}
              {section.safeTitle
                ? safe
                  ? section.safeTitle
                  : section.title
                : clean(section.title)}
            </summary>
            {route}
          </details>
        ) : (
          route
        )}
      </article>
    );
  },
  (previous, next) => {
    for (const key in previous) {
      const field = key as keyof TimelineStopProps;
      if (field !== 'checked' && previous[field] !== next[field]) return false;
    }
    if (previous.checked === next.checked) return true;
    for (const id of next.trackIds) {
      if (previous.checked[id] !== next.checked[id]) return false;
    }
    for (const beat of next.section.narrative) {
      if (beat.kind !== 'decision') continue;
      if (beat.rewardId && previous.checked[beat.rewardId] !== next.checked[beat.rewardId]) {
        return false;
      }
      for (const id of beat.beforeIds ?? []) {
        if (previous.checked[id] !== next.checked[id]) return false;
      }
    }
    return true;
  },
);
