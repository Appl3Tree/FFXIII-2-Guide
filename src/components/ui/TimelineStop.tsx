import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  CircleAlert,
  ListChecks,
  Package,
} from 'lucide-react';
import {
  FragmentCrystalIcon,
  LibraReticleIcon,
  MogClockDialIcon,
} from './GameIcons';
import { isTrackableInPlaystyle } from '../../data/progressIds';
import { STEPPE_REWARD_ID } from '../../data/rewardChecks';
import {
  evaluatePreCutoffGate,
  getSectionPickups,
  isPickupAvailable,
  recoveryForTrackable,
  type PreCutoffGateSpec,
} from '../../lib/companionRoute';
import { TIPUR_CHOICE_ID } from '../../lib/companionStorage';
import { redactSpoilers } from '../../lib/spoiler';
import {
  routeBeatId,
  routeItemId,
  type TimelinePosition,
} from '../../lib/timelineRoute';
import type {
  EraWalkthroughBlock,
  EraWalkthroughSection,
  GuidePlatform,
  PlaystyleMode,
} from '../../types/guide';
import {
  BossQuickCardPanel,
  InlineShopPanel,
  PreCutoffGate,
  RecoveryBadge,
} from './CompanionRoutePanels';
import { CruxCheckbox } from './CruxCheckbox';
import { ReferenceTableDisclosure } from './ReferenceTableDisclosure';
import { SpoilerText } from './SpoilerText';
import { WalkthroughDossier } from './WalkthroughDossier';

interface TimelineStopProps {
  section: EraWalkthroughSection;
  active: boolean;
  focused?: boolean;
  safe: boolean;
  platform: GuidePlatform;
  playstyle: PlaystyleMode;
  hideCompleted: boolean;
  label: (id: string, spoilerSafe: boolean) => string;
  checked: Readonly<Record<string, true>>;
  pickupChecks: Readonly<Record<string, true>>;
  onCheck: (id: string) => void;
  onCheckPickup: (pickupId: string, done: boolean) => void;
  saved: boolean;
  onSave: (sectionId: string, saved: boolean) => void;
  gateLinks: ReadonlyMap<string, ReadonlyMap<string, TimelinePosition>>;
  cutoffGates: ReadonlyMap<string, PreCutoffGateSpec>;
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
    calloutClass: 'callout-missable',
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
    focused = false,
    safe,
    platform,
    playstyle,
    hideCompleted,
    label,
    checked: checkedState,
    pickupChecks,
    onCheck,
    onCheckPickup,
    saved,
    onSave,
    gateLinks,
    cutoffGates,
    onRouteLink,
    onPrerequisite,
  }: TimelineStopProps) {
    const clean = (value: string) => redactSpoilers(value, safe);
    const isChecked = (id: string) => checkedState[id] === true;
    const isPickupChecked = (id: string) => pickupChecks[id] === true;
    const focusReplacement = useRef<string>();
    const isEp1 = section.episodeId === 'ep-01';
    const showScope = section.episodeId === 'ep-postgame';
    const sectionPickups = useMemo(() => getSectionPickups(section), [section]);
    const visiblePickups = useMemo(
      () =>
        sectionPickups.filter((pickup) =>
          isPickupAvailable(pickup.requiresId, section.id, section.episodeId, checkedState),
        ),
      [sectionPickups, section.id, section.episodeId, checkedState],
    );
    const [pickupsOpen, setPickupsOpen] = useState(() => playstyle === '100%');

    useEffect(() => {
      if (playstyle === '100%') setPickupsOpen(true);
    }, [playstyle]);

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
      const recovery = recoveryForTrackable(id);
      const inPlaystyle = isTrackableInPlaystyle(id, playstyle, platform);
      const titleNode = (
        <div
          className={`flex flex-wrap items-center gap-x-2 gap-y-1 font-semibold ${
            checked
              ? 'text-slate-500 dark:text-slate-400'
              : 'text-slate-950 dark:text-violet-50'
          }`}
        >
          <span>
            {title !== actual && (id.startsWith('bestiary-') || id.startsWith('adorn-')) ? (
              <SpoilerText safe={title} real={actual} spoilerSafe={safe} />
            ) : (
              title
            )}
          </span>
          {recovery && <RecoveryBadge status={recovery} earlyChapter={isEp1} />}
          {!inPlaystyle && (
            <span className="crux-stamp opacity-80">
              {id.startsWith('dlc-') || id.startsWith('bestiary-dlc-') ? 'Optional DLC'
                : id === 'ach-master-of-time' ? 'PS3 only'
                  : `Optional in ${playstyle === 'story' ? 'Story' : 'Platinum'}`}
            </span>
          )}
          {checked &&
            (hideCompleted ? (
              <button
                id={undoId}
                type="button"
                className="crux-inline-btn px-1 text-xs font-semibold text-emerald-800 underline underline-offset-4 dark:text-emerald-300"
                aria-label={`Undo check for ${title}`}
                onClick={toggle}
              >
                Completed · Undo
              </button>
            ) : (
              <span className="crux-stamp crux-stamp-emerald">
                Done
              </span>
            ))}
        </div>
      );

      return (
        <div
          key={id}
          id={anchorId}
          className={`crux-anchor flex items-start gap-2 rounded-[2px] border border-[var(--border-subtle)] px-2.5 py-1.5 ${
            checked
              ? 'bg-emerald-500/[0.07] dark:bg-emerald-400/[0.07]'
              : 'bg-[var(--bg-surface-tint)]'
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
                  showTaming={!isEp1 && !(section.id === 'era-bresha-005' && id === 'bestiary-149')}
                  showScope={showScope}
                />
              </>
            ) : (
              <WalkthroughDossier
                id={id}
                anchorId={anchorId}
                title={title}
                safe={safe}
                platform={platform}
                showTaming={!isEp1 && !(section.id === 'era-bresha-005' && id === 'bestiary-149')}
                showScope={showScope}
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
                <span className="crux-stamp crux-stamp-cyan">Party setup</span>
              </p>
              <h4 className="font-display text-base font-bold tracking-[0.02em] text-[var(--text-primary)] sm:text-lg">
                {clean(beat.title)}
              </h4>
              <p className="text-[var(--text-primary)]">{clean(beat.text)}</p>
              {beat.tips.length > 0 && <Lines lines={beat.tips} clean={clean} />}
              {beat.table && <ReferenceTableDisclosure table={beat.table} clean={clean} />}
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
                <span className="crux-stamp crux-stamp-gold">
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
              {beat.quickCard && <BossQuickCardPanel card={beat.quickCard} safe={safe} />}
              <p className="text-[var(--text-primary)]">{clean(beat.text)}</p>
              <Lines lines={beat.tactics} clean={clean} />
              {beat.enemyIds?.length ? (
                <div className="space-y-1.5 border-t border-[var(--border-subtle)] pt-3">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-violet-800 dark:text-sky-300">
                    Record only enemies you defeated, including any summons
                  </p>
                  {beat.enemyIds.map((id) => track(id, beatId))}
                </div>
              ) : section.id === 'era-valhalla-prologue' ? (
                <div className="border-t border-[var(--border-subtle)] pt-2">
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
                <ListChecks size={16} className="mr-1.5 inline text-violet-700 dark:text-sky-400" aria-hidden="true" />
                {clean(beat.title)}{' '}
                <span className="ml-1 whitespace-nowrap font-mono text-xs font-medium tabular-nums text-[var(--text-muted)]">
                  [{beat.enemyIds.filter(isChecked).length}/{beat.enemyIds.length}]
                </span>
              </summary>
              <div className="space-y-2 border-t border-[var(--border-subtle)] pb-3.5 pt-3 text-sm">
                <p className="text-[var(--text-secondary)]">{clean(beat.text)}</p>
                {beat.enemyIds.map((id) => track(id, beatId))}
              </div>
            </details>
          );
        case 'decision': {
          const tone = DECISIONS[beat.priority];
          const hasAutoGate = cutoffGates.has(beatId);
          const unchecked = !hasAutoGate ? beat.beforeIds?.filter((id) => !isChecked(id)) : undefined;
          const links = gateLinks.get(beatId);
          const decisionRecovery =
            beat.recovery ??
            beat.cutoff?.recovery ??
            (beat.priority === 'missable'
              ? 'permanent'
              : beat.priority === 'replay'
                ? 'gate-seal'
                : undefined);
          const isTipur = beat.priority === 'missable' && beat.rewardId === STEPPE_REWARD_ID;
          const tipurConfirmed =
            isTipur && (isChecked(STEPPE_REWARD_ID) || isPickupChecked(TIPUR_CHOICE_ID));

          return (
            <section className={`space-y-2 px-4 py-3.5 text-sm ${tone.calloutClass}`}>
              <p className="flex flex-wrap items-center gap-1.5">
                <span className={tone.stampClass}>
                  <CircleAlert size={12} aria-hidden="true" /> {tone.label}
                </span>
                {decisionRecovery && <RecoveryBadge status={decisionRecovery} earlyChapter={isEp1} />}
              </p>
              <h4 className="font-display text-base font-bold tracking-[0.02em] text-[var(--text-primary)] sm:text-lg">
                {clean(beat.title)}
              </h4>
              <p className="text-slate-800 dark:text-slate-200">{clean(beat.text)}</p>
              {isTipur && (isChecked(STEPPE_REWARD_ID) ? (
                <p className="font-semibold">Tipur’s cosmetic reward is recorded below.</p>
              ) : (
                <div className="flex items-center gap-2 rounded-[2px] border border-rose-700/35 bg-[var(--bg-surface)] px-2.5 py-1 dark:border-rose-400/35">
                  <CruxCheckbox
                    id={`check-${TIPUR_CHOICE_ID}`}
                    checked={tipurConfirmed}
                    onChange={() => onCheckPickup(TIPUR_CHOICE_ID, !tipurConfirmed)}
                    ariaLabel="Confirm Tipur’s Sunny Live Trigger choice completed"
                    accent="gold"
                  />
                  <label htmlFor={`check-${TIPUR_CHOICE_ID}`} className="cursor-pointer text-xs font-semibold">
                    I chose a reward in Tipur’s Sunny Live Trigger.
                  </label>
                </div>
              ))}
              {beat.rewardId && !isTipur && (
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
        case 'shop':
          return <InlineShopPanel shop={beat.shop} safe={safe} />;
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

    let routePickupsDone = 0;
    for (const pickup of visiblePickups) {
      if (isPickupChecked(pickup.id)) routePickupsDone += 1;
    }

    const route = (
      <div className="crux-reading space-y-3.5 text-[15px] leading-relaxed">
        {section.narrative.map((beat, index) => {
          const beatId = routeBeatId(section.id, index);
          const gateSpec = cutoffGates.get(beatId);
          const evaluatedGate = gateSpec
            ? evaluatePreCutoffGate(
                gateSpec,
                playstyle,
                platform,
                checkedState,
                pickupChecks,
              )
            : undefined;
          return (
            <div key={beatId} id={beatId} className="crux-anchor space-y-3">
              {evaluatedGate && (
                <PreCutoffGate
                  gate={evaluatedGate}
                  onPrerequisite={onPrerequisite}
                  earlyChapter={isEp1}
                />
              )}
              {body(beat, beatId)}
            </div>
          );
        })}

        {visiblePickups.length > 0 && (
          <details
            open={pickupsOpen}
            onToggle={(event) => setPickupsOpen(event.currentTarget.open)}
            className="crux-panel px-3.5 text-sm"
          >
            <summary className="min-h-11 cursor-pointer py-2.5 font-semibold text-[var(--text-primary)]">
              <Package
                size={16}
                className="mr-1.5 inline text-amber-700 dark:text-amber-300"
                aria-hidden="true"
              />
              Pickup Checklist{' '}
              <span className="ml-1 whitespace-nowrap font-mono text-xs font-medium tabular-nums text-[var(--text-muted)]">
                [{routePickupsDone}/{visiblePickups.length}]
              </span>
              {playstyle === '100%' && (
                <span className="crux-stamp crux-stamp-gold ml-2">
                  True 100% Gate
                </span>
              )}
            </summary>
            <div className="space-y-1.5 border-t border-[var(--border-subtle)] pb-3.5 pt-3">
              <p className="text-xs text-[var(--text-secondary)]">
                Field pickups save automatically in this browser. Only check items you picked up in-game.
              </p>
              {visiblePickups.map((pickup) => {
                const done = isPickupChecked(pickup.id);
                return (
                  <div
                    key={pickup.id}
                    id={pickup.anchorId}
                    className={`crux-anchor flex items-start gap-2 rounded-[2px] border border-[var(--border-subtle)] px-2.5 py-1.5 ${
                      done
                        ? 'bg-emerald-500/[0.07] dark:bg-emerald-400/[0.07]'
                        : 'bg-[var(--bg-surface-tint)]'
                    }`}
                  >
                    {(!done || !hideCompleted) && (
                      <CruxCheckbox
                        id={`check-${pickup.anchorId}`}
                        checked={done}
                        onChange={() => onCheckPickup(pickup.id, !done)}
                        ariaLabel={`Confirm route pickup ${clean(pickup.label)}`}
                        accent="gold"
                      />
                    )}
                    <div className="min-w-0 flex-1 py-0.5">
                      <div
                        className={`flex flex-wrap items-center gap-x-2 gap-y-1 font-semibold ${
                          done
                            ? 'text-slate-500 line-through dark:text-slate-400'
                            : 'text-[var(--text-primary)]'
                        }`}
                      >
                        <span>{clean(pickup.label)}</span>
                        {done && hideCompleted && (
                          <button
                            type="button"
                            className="crux-inline-btn px-1 text-xs font-semibold text-emerald-800 no-underline underline-offset-4 dark:text-emerald-300"
                            onClick={() => onCheckPickup(pickup.id, false)}
                          >
                            Completed · Undo
                          </button>
                        )}
                      </div>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {clean(pickup.location)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </details>
        )}
      </div>
    );

    return (
      <article
        id={section.id}
        data-current={active || undefined}
        className="crux-anchor crux-route-node crux-timeline-card relative min-w-0 p-4 sm:p-5"
      >
        <header className="mb-4 flex flex-wrap items-start justify-between gap-x-3 gap-y-2 border-b border-[var(--border-subtle)] pb-3">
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
                <span className="crux-stamp">Detour</span>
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
                ? 'border-amber-600/50 bg-amber-500/12 text-amber-950 dark:border-amber-400/50 dark:text-amber-200'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface-tint)] text-[var(--text-secondary)] hover:border-violet-600 hover:text-[var(--text-primary)] dark:hover:border-violet-400'
            }`}
          >
            <Bookmark size={13} aria-hidden="true" />
            {saved ? 'Bookmarked' : 'Bookmark'}
          </button>
        </header>

        {section.optional && !focused ? (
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
);
