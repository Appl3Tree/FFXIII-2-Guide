import {
  lazy,
  memo,
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from 'react';
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Crosshair,
  Sun,
  SunMedium,
} from 'lucide-react';
import { HistoriaCruxGateIcon, MogClockDialIcon } from '../ui/GameIcons';
import { STORY_EPISODES } from '../../data/episodes';
import { ALL_STEP_IDS, PLAYSTYLE_META } from '../../data/progressIds';
import { STEPPE_REWARD_ID } from '../../data/rewardChecks';
import { loadEpisodeSections } from '../../data/walkthrough/loader';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { useWakeLock } from '../../hooks/useWakeLock';
import {
  computeNextCutoffCallout,
  getStopPlaystyleGoals,
  indexPreCutoffGates,
  type StopGoalCounts,
} from '../../lib/companionRoute';
import {
  TIPUR_CHOICE_ID,
  updateCompanion,
  useCompanionPickups,
  useCompanionState,
} from '../../lib/companionStorage';
import { redactSpoilers, scrollElementIntoView } from '../../lib/spoiler';
import {
  indexTimelineSections,
  parseRouteBookmark,
  routeBeatId,
  type TimelinePosition,
} from '../../lib/timelineRoute';
import type { EraWalkthroughSection, TimelineEpisodeId } from '../../types/guide';
import { RecoveryBadge } from '../ui/CompanionRoutePanels';
import { PlaystyleSelect } from '../ui/PlaystyleSelect';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import { TemporalProgressBar } from '../ui/TemporalProgressBar';
import { TimelineStop } from '../ui/TimelineStop';
import { ViewBoundary } from '../ui/ViewBoundary';

const CruxGraph = lazy(() =>
  import('../svg/HistoriaCruxGraphSvg').then((module) => ({
    default: module.HistoriaCruxGraphSvg,
  })),
);
const LABELS = () => import('../../lib/labels');

const ACTION =
  'inline-flex min-h-11 items-center gap-1.5 rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-left font-mono text-xs font-medium uppercase tracking-[0.04em] text-[var(--text-primary)] hover:border-violet-600 hover:bg-[var(--bg-surface-tint)] disabled:cursor-not-allowed disabled:opacity-60 dark:hover:border-violet-400';
const OPTION_CLASS = 'bg-white text-slate-900 dark:bg-[#130f26] dark:text-slate-100';
const EPISODES = STORY_EPISODES;

export interface WalkthroughJump {
  episodeId?: TimelineEpisodeId;
  anchorId?: string;
  origin?: TimelinePosition;
  nonce: number;
}

export type RouteScope = 'all' | 'story' | 'detours';
export interface RouteReturnPoint {
  position: TimelinePosition;
  label: string;
}

interface WalkthroughViewProps {
  jumpRequest: WalkthroughJump | null;
  onJumpHandled: (nonce: number) => void;
  scope: RouteScope;
  setScope: (scope: RouteScope) => void;
  returnPoint: RouteReturnPoint | undefined;
  setReturnPoint: Dispatch<SetStateAction<RouteReturnPoint | undefined>>;
}

function titleOf(section: EraWalkthroughSection, safe: boolean) {
  return safe && section.safeTitle ? section.safeTitle : redactSpoilers(section.title, safe);
}

function EpisodeRail({
  current,
  onSelect,
}: {
  current: TimelineEpisodeId;
  onSelect: (id: TimelineEpisodeId) => void;
}) {
  return (
    <nav aria-label="Episodes" className="flex gap-1.5 overflow-x-auto pb-1">
      {EPISODES.map((episode) => {
        const active = current === episode.id;
        return (
          <button
            type="button"
            key={episode.id}
            aria-current={active ? 'step' : undefined}
            onClick={() => onSelect(episode.id)}
            className={`min-h-10 shrink-0 rounded-[2px] border px-3 font-mono text-[11px] font-medium uppercase tracking-[0.06em] focus-visible:outline-offset-[-2px] ${
              active
                ? 'border-violet-700 bg-violet-600/12 text-violet-950 dark:border-sky-400 dark:bg-sky-400/16 dark:text-sky-200'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-violet-600 hover:text-[var(--text-primary)] dark:hover:border-violet-400'
            }`}
          >
            {episode.episodeCode}
          </button>
        );
      })}
    </nav>
  );
}

const RouteLedger = memo(function RouteLedger({
  stops,
  goalsByStop,
  spoilerSafe,
  activeStopId,
  onSelectStop,
}: {
  stops: EraWalkthroughSection[] | undefined;
  goalsByStop: ReadonlyMap<string, StopGoalCounts>;
  spoilerSafe: boolean;
  activeStopId: string | undefined;
  onSelectStop: (section: EraWalkthroughSection) => void;
}) {
  const entries = useMemo(() => stops?.map((item) => ({
    item,
    title: titleOf(item, spoilerSafe),
    done: goalsByStop.get(item.id)?.done ?? 0,
    total: goalsByStop.get(item.id)?.total ?? 0,
  })), [stops, goalsByStop, spoilerSafe]);

  if (!entries) return null;

  return (
    <nav aria-label="Timeline stops" className="divide-y divide-[#ebe6f4] dark:divide-violet-300/10">
      {entries.map(({ item, title, done, total }) => {
        const isCurrent = item.id === activeStopId;
        return (
          <button
            type="button"
            key={item.id}
            aria-current={isCurrent ? 'location' : undefined}
            onClick={() => onSelectStop(item)}
            className={`flex min-h-10 w-full items-center justify-between gap-2 border-l-2 px-2 py-2 text-left text-xs font-medium focus-visible:outline-offset-[-2px] ${
              isCurrent
                ? 'border-l-amber-600 bg-violet-600/10 font-semibold text-violet-950 dark:border-l-amber-400 dark:bg-amber-400/10 dark:text-amber-200'
                : 'border-l-transparent text-slate-700 hover:bg-violet-50/70 dark:text-slate-300 dark:hover:bg-[#15112c]'
            }`}
          >
            <span>
              {title}
              {item.optional ? (
                <span
                  className={`ml-1 text-[11px] font-normal ${
                    isCurrent
                      ? 'text-slate-600 dark:text-slate-300'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  · Detour
                </span>
              ) : null}
            </span>
            {total > 0 ? (
              <span
                className={`shrink-0 font-mono text-[11px] font-medium tabular-nums ${
                  isCurrent
                    ? 'text-violet-800 dark:text-sky-300'
                    : 'text-[var(--text-muted)]'
                }`}
              >
                {done}/{total}
              </span>
            ) : null}
          </button>
        );
      })}
    </nav>
  );
});

export function WalkthroughView({
  jumpRequest,
  onJumpHandled,
  scope,
  setScope,
  returnPoint,
  setReturnPoint,
}: WalkthroughViewProps) {
  const {
    state,
    user,
    isChecked,
    toggleChecked,
    setCheckedMany,
    setNote,
    getAuthGeneration,
    updatePreferences,
  } = useGuideProgress();
  const { playstyle, focusMode } = useCompanionState();
  const { checks: pickupChecks, setPickup } = useCompanionPickups(user?.uid ?? null);
  const wakeLock = useWakeLock();
  const generation = getAuthGeneration();
  const writeNote = useCallback(
    (key: string, value: string) => setNote(key, value, generation),
    [generation, setNote],
  );
  const { activeEpisodeId, spoilerSafe, hideCompleted, routeBookmark } = state.preferences;
  const selectedPlatform = state.preferences.platform ?? 'steam';
  const [loaded, setLoaded] = useState<{
    episode: TimelineEpisodeId;
    sections: EraWalkthroughSection[];
    label: (id: string, safe: boolean) => string;
  }>();
  const [failed, setFailed] = useState<TimelineEpisodeId>();
  const [retry, setRetry] = useState(0);
  const [pendingJump, setPendingJump] = useState<Omit<WalkthroughJump, 'nonce'>>();
  const [graphOpen, setGraphOpen] = useState(false);
  const [graphMessage, setGraphMessage] = useState('');
  const [dockOpen, setDockOpen] = useState(false);
  const [activeArea, setActiveArea] = useState<string>();
  const [focusSelection, setFocusSelection] = useState<{
    episode: TimelineEpisodeId;
    stopId: string;
  }>();
  const heading = useRef<HTMLElement>(null);
  const routeContent = useRef<HTMLDivElement>(null);
  const dock = useRef<HTMLButtonElement>(null);
  const dockContainer = useRef<HTMLDivElement>(null);
  const ledger = useRef<HTMLElement>(null);
  const readSequence = useRef(0);
  const targetEpisodeId = jumpRequest?.episodeId ?? activeEpisodeId;
  const route = loaded?.episode === activeEpisodeId ? loaded : undefined;
  const index = useMemo(() => route && indexTimelineSections(route.sections), [route]);
  const cutoffGates = useMemo(
    () => (route ? indexPreCutoffGates(route.sections, route.label, spoilerSafe) : undefined),
    [route, spoilerSafe],
  );
  const visibleStops = useMemo(() => {
    if (!route) return undefined;
    return scope === 'all'
      ? route.sections
      : route.sections.filter((section) =>
          Boolean(section.optional) === (scope === 'detours') ||
          section.narrative.some((beat) => beat.cutoff?.pointOfNoReturn || beat.cutoff?.recovery === 'permanent'),
        );
  }, [route, scope]);
  const episodeIndex = EPISODES.findIndex((entry) => entry.id === activeEpisodeId);
  const episode = EPISODES[episodeIndex]!;
  const bookmark = routeBookmark && parseRouteBookmark(routeBookmark);

  useEffect(() => {
    let stopped = false;
    void Promise.all([loadEpisodeSections(targetEpisodeId), LABELS()])
      .then(([sections, catalog]) => {
        if (!stopped) {
          setLoaded({
            episode: targetEpisodeId,
            sections,
            label: catalog.getProgressItemLabel,
          });
          setFailed(undefined);
        }
      })
      .catch(() => {
        if (!stopped) setFailed(targetEpisodeId);
      });
    return () => {
      stopped = true;
    };
  }, [targetEpisodeId, retry]);

  useLayoutEffect(() => {
    readSequence.current += 1;
  }, [activeEpisodeId, jumpRequest]);

  useEffect(() => {
    if (!dockOpen) return;
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !dockContainer.current?.contains(event.target)) {
        setDockOpen(false);
      }
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [dockOpen]);

  useEffect(() => {
    const request = jumpRequest ?? pendingJump;
    if (!request) return;
    if (request.episodeId && request.episodeId !== activeEpisodeId) {
      updatePreferences({ activeEpisodeId: request.episodeId });
      return;
    }
    setDockOpen(false);
    if (!route) return;
    const id = request.anchorId;
    const anchorSection = id
      ? route.sections.find(
          (section) =>
            section.id === id ||
            id.startsWith(`${section.id}-beat-`) ||
            id.startsWith(`${section.id}-pickup-`),
        )
      : undefined;
    if (anchorSection && !visibleStops?.includes(anchorSection)) {
      setScope('all');
      return;
    }
    if (anchorSection && focusMode && focusSelection?.stopId !== anchorSection.id) {
      setFocusSelection({ episode: activeEpisodeId, stopId: anchorSection.id });
      return;
    }
    const frame = window.requestAnimationFrame(() => {
      const target = id ? document.getElementById(id) : null;
      const childDetour = target?.querySelector<HTMLDetailsElement>(':scope > details');
      if (childDetour) childDetour.open = true;
      for (let parent = target?.parentElement; parent; parent = parent.parentElement) {
        if (parent instanceof HTMLDetailsElement) parent.open = true;
      }
      const area = target?.closest('article[id]')?.id;
      if (area) setActiveArea(area);
      if (request.origin) {
        const destination = id && index?.sectionById.get(id);
        const previous = request.origin;
        setReturnPoint(
          destination && destination.optional
            ? (current) => current ?? { position: previous, label: 'Back to route step' }
            : undefined,
        );
      }
      if (id && !target) {
        setGraphMessage(
          'That bookmarked stop moved. Bookmark any current stop to update it.',
        );
      }
      scrollElementIntoView(target ?? heading.current);
      if (jumpRequest) onJumpHandled(jumpRequest.nonce);
      setPendingJump(undefined);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [
    activeEpisodeId,
    focusMode,
    focusSelection?.stopId,
    index,
    jumpRequest,
    onJumpHandled,
    pendingJump,
    route,
    setReturnPoint,
    setScope,
    updatePreferences,
    visibleStops,
  ]);

  useEffect(() => {
    const content = routeContent.current;
    if (!route || !content || focusMode) return;
    const stops = content.querySelectorAll('article[id]');
    const masthead =
      document.querySelector('[data-crux-sticky-nav]') ??
      document.querySelector('body > #root header');
    let frame = 0;
    function update() {
      frame = 0;
      const line = (masthead?.clientHeight ?? 0) + (dockContainer.current?.offsetHeight ?? 0) + 24;
      let low = 0;
      let high = stops.length;
      while (low < high) {
        const mid = (low + high) >>> 1;
        if (stops[mid]!.getBoundingClientRect().top <= line) low = mid + 1;
        else high = mid;
      }
      setActiveArea(stops[Math.max(0, low - 1)]?.id);
    }
    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }
    const resize = new ResizeObserver(schedule);
    resize.observe(content);
    if (masthead) resize.observe(masthead);
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      window.removeEventListener('scroll', schedule);
      window.cancelAnimationFrame(frame);
      resize.disconnect();
    };
  }, [route, scope, focusMode]);

  useEffect(() => {
    const rail = ledger.current;
    const button = rail?.querySelector('[aria-current="location"]');
    if (!rail || !button || rail.offsetHeight === 0) return;
    const row = button.getBoundingClientRect();
    const bounds = rail.getBoundingClientRect();
    if (row.top < bounds.top) rail.scrollTop += row.top - bounds.top - 8;
    else if (row.bottom > bounds.bottom) rail.scrollTop += row.bottom - bounds.bottom + 8;
  }, [activeArea]);

  const { total, completed, goalsByStop } = useMemo(() => {
    const byStop = new Map<string, StopGoalCounts>();
    let total = 0;
    let completed = 0;
    if (route && index) {
      for (const section of route.sections) {
        const goals = getStopPlaystyleGoals(section, index.idsBySection.get(section.id)!, playstyle, selectedPlatform, state.checked, pickupChecks);
        byStop.set(section.id, goals);
        total += goals.total;
        completed += goals.done;
      }
    }
    return { total, completed, goalsByStop: byStop };
  }, [route, index, playstyle, selectedPlatform, state.checked, pickupChecks]);

  const nextUnchecked = visibleStops?.find((item) => !item.optional && goalsByStop.get(item.id)?.remaining.length)
    ?? visibleStops?.find((item) => goalsByStop.get(item.id)?.remaining.length);

  const focusedStop = useMemo(() => {
    if (!visibleStops?.length) return undefined;
    if (focusSelection?.episode === activeEpisodeId) {
      const chosen = visibleStops.find((item) => item.id === focusSelection.stopId);
      if (chosen) return chosen;
    }
    return nextUnchecked ?? visibleStops[0];
  }, [visibleStops, focusSelection, activeEpisodeId, nextUnchecked]);

  const activeSection = focusMode
    ? focusedStop
    : (visibleStops?.find((item) => item.id === activeArea) ?? visibleStops?.[0]);

  const focusedIndex =
    focusedStop && visibleStops
      ? visibleStops.findIndex((item) => item.id === focusedStop.id)
      : -1;

  const focusedRemaining = focusedStop ? goalsByStop.get(focusedStop.id)?.remaining : undefined;
  const focusedMilestones = focusedRemaining?.filter((id) => ALL_STEP_IDS.includes(id));
  const needsIndividualChecks = focusedRemaining?.length !== focusedMilestones?.length;
  const hasFollowingStop = focusedIndex + 1 < (visibleStops?.length ?? 0) || episodeIndex + 1 < EPISODES.length;
  const noteCutoff = useMemo(
    () => computeNextCutoffCallout(cutoffGates, visibleStops, activeSection?.id, playstyle, selectedPlatform, state.checked, pickupChecks),
    [cutoffGates, visibleStops, activeSection?.id, playstyle, selectedPlatform, state.checked, pickupChecks],
  );
  const tipurPending = !isChecked(STEPPE_REWARD_ID) && !pickupChecks[TIPUR_CHOICE_ID];
  const nextTitle = noteCutoff?.title ?? (tipurPending ? 'Tipur’s Sunny Live Trigger (Episode 3B)' : 'No unchecked cutoff ahead in this episode');

  useEffect(() => {
    if (!activeSection) return;
    updateCompanion({
      currentLabel: `${episode.episodeCode} · ${titleOf(activeSection, true)}`,
      nextCutoff: redactSpoilers(nextTitle, true),
    });
  }, [activeSection, episode.episodeCode, nextTitle]);

  const navigate = useCallback(
    (next: TimelineEpisodeId, anchorId?: string, origin?: TimelinePosition) => {
      readSequence.current += 1;
      if (jumpRequest) onJumpHandled(jumpRequest.nonce);
      setGraphMessage('');
      setDockOpen(false);
      setPendingJump({ episodeId: next, anchorId, origin });
    },
    [jumpRequest, onJumpHandled],
  );

  function selectEpisode(next: TimelineEpisodeId) {
    setReturnPoint(undefined);
    navigate(next);
  }

  const linkToStop = useCallback(
    (position: TimelinePosition, from: string) => {
      navigate(position.episodeId, position.anchorId, {
        episodeId: activeEpisodeId,
        anchorId: from,
      });
    },
    [activeEpisodeId, navigate],
  );

  const jumpToPrerequisite = useCallback(
    (position: TimelinePosition, from: string) => {
      setReturnPoint({
        position: { episodeId: activeEpisodeId, anchorId: from },
        label: 'Back to decision',
      });
      navigate(position.episodeId, position.anchorId);
    },
    [activeEpisodeId, navigate, setReturnPoint],
  );

  const toggleBookmark = useCallback(
    (id: string, saved: boolean) => {
      updatePreferences({ routeBookmark: saved ? undefined : `${activeEpisodeId}:${id}` });
    },
    [activeEpisodeId, updatePreferences],
  );

  function backToPoint() {
    if (!returnPoint) return;
    setReturnPoint(undefined);
    navigate(returnPoint.position.episodeId, returnPoint.position.anchorId);
  }

  function showChoice() {
    const sequence = ++readSequence.current;
    void loadEpisodeSections('ep-03b')
      .then((sections) => {
        if (sequence !== readSequence.current) return;
        for (const section of sections) {
          const choice = section.narrative.findIndex(
            (beat) => beat.kind === 'decision' && beat.rewardId === STEPPE_REWARD_ID,
          );
          if (choice < 0) continue;
          if (activeSection) {
            setReturnPoint({
              position: { episodeId: activeEpisodeId, anchorId: activeSection.id },
              label: 'Back to route step',
            });
          }
          navigate(section.episodeId, routeBeatId(section.id, choice));
          return;
        }
      })
      .catch(() => {
        if (sequence === readSequence.current) {
          setGraphMessage('Could not open that stop. Reload the guide and try again.');
        }
      });
  }

  function graphDestination(position: TimelinePosition) {
    setGraphOpen(false);
    setReturnPoint(undefined);
    navigate(position.episodeId, position.anchorId);
  }

  const selectLedgerStop = useCallback(
    (item: EraWalkthroughSection) => {
      if (!item.optional) setReturnPoint(undefined);
      if (focusMode) {
        setFocusSelection({ episode: activeEpisodeId, stopId: item.id });
      }
      navigate(activeEpisodeId, item.id);
    },
    [activeEpisodeId, focusMode, navigate, setReturnPoint],
  );

  function advanceFocusStop(complete: boolean) {
    if (!visibleStops || (complete && needsIndividualChecks)) return;
    if (complete && focusedMilestones?.length) setCheckedMany(focusedMilestones, true);
    setReturnPoint(undefined);
    const next = visibleStops[focusedIndex + 1];
    if (next) navigate(activeEpisodeId, next.id);
    else if (episodeIndex + 1 < EPISODES.length) selectEpisode(EPISODES[episodeIndex + 1]!.id);
  }

  const toggleFocusMode = useCallback(() => {
    if (!focusMode && activeSection) {
      setFocusSelection({ episode: activeEpisodeId, stopId: activeSection.id });
    }
    updateCompanion({ focusMode: !focusMode });
  }, [focusMode, activeSection, activeEpisodeId]);

  return (
    <div className="crux-timeline space-y-5 [&_.crux-anchor]:scroll-mt-[calc(var(--crux-header-height,4rem)+4rem)] xl:[&_.crux-anchor]:scroll-mt-[calc(var(--crux-header-height,4rem)+1rem)]">
      {/* Compact Episode & Stop Dock (< 1280px so 1024-1279px laptops keep a generous reading column) */}
      <div
        ref={dockContainer}
        className="crux-route-dock sticky top-[var(--crux-header-height,4rem)] z-20 flex min-h-12 items-center gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-1.5 xl:hidden"
        onBlur={(event) => {
          if (dockOpen && !event.currentTarget.contains(event.relatedTarget)) setDockOpen(false);
        }}
        onKeyDown={(event) => {
          if (dockOpen && event.key === 'Escape') {
            setDockOpen(false);
            dock.current?.focus();
          }
        }}
      >
        <button
          ref={dock}
          type="button"
          className={`${ACTION} min-w-0 flex-1 justify-between`}
          aria-controls="timeline-dock"
          aria-expanded={dockOpen}
          onClick={() => setDockOpen((open) => !open)}
        >
          <span className="truncate">
            {episode.episodeCode} ·{' '}
            {activeSection ? titleOf(activeSection, spoilerSafe) : episode.safeTitle}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 font-era text-xs">
            Timeline <ChevronDown size={15} aria-hidden="true" />
          </span>
        </button>
        {returnPoint && (
          <button
            type="button"
            className={`${ACTION} shrink-0`}
            aria-label={returnPoint.label}
            onClick={backToPoint}
          >
            <ArrowLeft size={15} aria-hidden="true" /> Back
          </button>
        )}
        <div
          id="timeline-dock"
          hidden={!dockOpen}
          className="crux-dock-menu crux-panel-strong absolute inset-x-0 top-full mt-1 max-h-[min(55dvh,calc(100dvh-var(--crux-header-height,4rem)-3.5rem))] overflow-auto p-2.5"
        >
          {dockOpen && (
            <div className="space-y-2">
              <EpisodeRail current={activeEpisodeId} onSelect={selectEpisode} />
              <RouteLedger
                stops={visibleStops}
                goalsByStop={goalsByStop}
                spoilerSafe={spoilerSafe}
                activeStopId={activeSection?.id}
                onSelectStop={selectLedgerStop}
              />
              {nextUnchecked && (
                <button
                  type="button"
                  className={`${ACTION} w-full justify-center`}
                  onClick={() => {
                    setReturnPoint(undefined);
                    navigate(activeEpisodeId, nextUnchecked.id);
                  }}
                >
                  <ArrowDownRight size={15} aria-hidden="true" /> Jump to next stop
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="grid min-w-0 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_15.5rem]">
        <div className="min-w-0 space-y-6">
          <header
            ref={heading}
            className="crux-anchor crux-panel overflow-hidden"
          >
            <div className="space-y-4 p-4 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="crux-eyebrow">Timeline Walkthrough</p>
                    <span className="crux-stamp crux-stamp-magenta">{episode.episodeCode}</span>
                  </div>
                  <h2 className="font-display text-2xl font-bold leading-tight tracking-[0.02em] text-[var(--text-primary)] sm:text-3xl">
                    {spoilerSafe ? episode.safeTitle : episode.realTitle}
                  </h2>
                  <p className="font-mono text-xs text-[var(--text-secondary)]">
                    {redactSpoilers(episode.erasVisited, spoilerSafe)}
                  </p>
                </div>

                <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 text-sm font-medium text-[var(--text-primary)]">
                  <input
                    type="checkbox"
                    className="size-4 accent-violet-700"
                    checked={hideCompleted}
                    onChange={(event) =>
                      updatePreferences({ hideCompleted: event.target.checked })
                    }
                  />
                  Hide completed
                </label>
              </div>

              <div className="space-y-1.5 text-sm">
                <p className="text-[var(--text-secondary)]">
                  <strong className="font-mono tabular-nums text-[var(--text-primary)]">
                    {completed}/{total}
                  </strong>{' '}
                  {PLAYSTYLE_META[playstyle].shortLabel} route checks
                  {total > 0 && ` (${Math.floor((completed / total) * 100)}%)`}
                </p>
                <TemporalProgressBar
                  percent={total ? (completed / total) * 100 : 0}
                  label={`${episode.episodeCode} ${PLAYSTYLE_META[playstyle].shortLabel} completion`}
                  size="sm"
                />
              </div>

              {/* Quick Reading Actions */}
              <div className="flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-3">
                <button
                  type="button"
                  aria-pressed={focusMode}
                  onClick={toggleFocusMode}
                  className={`${ACTION} ${
                    focusMode
                      ? '!border-violet-700 !bg-violet-600/12 !text-violet-950 dark:!border-sky-400 dark:!bg-sky-400/16 dark:!text-sky-100'
                      : ''
                  }`}
                >
                  <Crosshair size={15} aria-hidden="true" />
                  Focus / Current Step
                </button>

                <button
                  type="button"
                  aria-pressed={wakeLock.enabled}
                  disabled={!wakeLock.supported}
                  title={
                    wakeLock.supported
                      ? 'Keep phone or tablet screen awake while playing'
                      : 'Keeping the screen awake is not supported in this browser'
                  }
                  onClick={() => wakeLock.setEnabled((prev) => !prev)}
                  className={`${ACTION} disabled:cursor-not-allowed disabled:opacity-60 ${
                    wakeLock.status === 'active'
                      ? '!border-emerald-700 !bg-emerald-500/12 !text-emerald-950 dark:!border-emerald-400 dark:!text-emerald-200'
                      : ''
                  }`}
                >
                  {wakeLock.status === 'active' ? (
                    <Sun size={15} aria-hidden="true" />
                  ) : (
                    <SunMedium size={15} aria-hidden="true" />
                  )}
                  Keep Screen Awake
                </button>

                {bookmark && (
                  <button
                    type="button"
                    className={ACTION}
                    onClick={() => {
                      setReturnPoint(undefined);
                      navigate(bookmark.episodeId, bookmark.anchorId);
                    }}
                  >
                    <Bookmark size={15} className="text-amber-700 dark:text-amber-400" aria-hidden="true" />
                    Resume bookmark
                  </button>
                )}

                {activeEpisodeId !== 'ep-01' && (
                  <button
                    type="button"
                    className={ACTION}
                    aria-expanded={graphOpen}
                    aria-controls="crux-schematic"
                    onClick={() => setGraphOpen((open) => !open)}
                  >
                    <HistoriaCruxGateIcon size={15} /> Gate map
                  </button>
                )}

                {activeEpisodeId === 'ep-03b' && (
                  <button type="button" className={ACTION} onClick={showChoice}>
                    {isChecked(STEPPE_REWARD_ID)
                      ? 'One-time Steppe choice recorded'
                      : 'One-time Steppe choice'}
                  </button>
                )}
              </div>

              {(!wakeLock.supported || wakeLock.enabled) && (
                <p role="status" className="text-xs text-[var(--text-secondary)]">
                  {!wakeLock.supported
                    ? 'Keeping the screen awake is not available in this browser.'
                    : wakeLock.status === 'active'
                      ? 'Your screen will stay awake while this tab is open.'
                      : wakeLock.status === 'error'
                        ? 'Could not keep the screen awake. Turn this toggle off and on to try again.'
                        : 'Keeping your screen awake…'}
                </p>
              )}

              {activeEpisodeId !== 'ep-01' && (
                <div id="crux-schematic" hidden={!graphOpen}>
                  {graphOpen && (
                    <ViewBoundary onDismiss={() => setGraphOpen(false)}>
                      <Suspense fallback={<p role="status">Opening the gate map…</p>}>
                        <CruxGraph onSelectStop={graphDestination} spoilerSafe={spoilerSafe} />
                      </Suspense>
                    </ViewBoundary>
                  )}
                </div>
              )}

              {graphMessage && (
                <p role="status" className="callout-gold px-3 py-2 text-sm">
                  {graphMessage}
                </p>
              )}

              <details className="border-t border-[var(--border-subtle)] pt-2 text-sm">
                <summary className="min-h-11 w-fit cursor-pointer py-2.5 font-semibold text-violet-900 dark:text-violet-200">
                  Playstyle, filters &amp; episode notes · {PLAYSTYLE_META[playstyle].shortLabel}
                  {scope === 'story'
                    ? ' · main route only'
                    : scope === 'detours'
                      ? ' · detours only'
                      : ''}
                </summary>
                <div className="space-y-4 pb-1 pt-2">
                  <PlaystyleSelect playstyle={playstyle} />

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
                    <div className="inline-flex min-h-11 items-center gap-2 font-medium text-[var(--text-primary)]">
                      <label htmlFor="walkthrough-scope-select">Show stops</label>
                      <span className="relative inline-block">
                        <select
                          id="walkthrough-scope-select"
                          value={scope}
                          onChange={(event) =>
                            setScope(
                              event.target.value === 'story'
                                ? 'story'
                                : event.target.value === 'detours'
                                  ? 'detours'
                                  : 'all',
                            )
                          }
                          className="min-h-10 appearance-none rounded-[3px] border border-[var(--border-crux)] bg-[var(--bg-surface)] py-1.5 pl-3 pr-8 text-base font-medium text-[var(--text-primary)] focus:border-violet-600 dark:focus:border-violet-400 sm:text-sm"
                        >
                          <option value="all" className={OPTION_CLASS}>
                            All
                          </option>
                          <option value="story" className={OPTION_CLASS}>
                            Main route
                          </option>
                          <option value="detours" className={OPTION_CLASS}>
                            Optional detours
                          </option>
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>

                  <ScratchpadBox
                    key={`${generation}:${activeEpisodeId}`}
                    noteKey={activeEpisodeId}
                    title={`${episode.episodeCode} notes`}
                    value={state.notes[activeEpisodeId] ?? ''}
                    onChange={writeNote}
                  />
                </div>
              </details>
            </div>
          </header>

          {/* Active Cutoff Callout (Surface 3 Moment Card ONLY when an active permanent cutoff is pending) */}
          <section
            aria-label="Next Missable Cutoff"
            className={`space-y-2 px-4 py-3 text-xs ${
              (noteCutoff?.recovery ?? (tipurPending ? 'permanent' : undefined)) === 'permanent'
                ? 'crux-cutoff-card'
                : noteCutoff
                  ? 'callout-gold'
                  : 'crux-panel'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div aria-live="polite" className="min-w-0 space-y-1">
                <p className="crux-eyebrow flex items-center gap-1.5">
                  {noteCutoff || tipurPending ? (
                    <AlertTriangle size={14} aria-hidden="true" />
                  ) : (
                    <CheckCircle2 size={14} aria-hidden="true" />
                  )}
                  Next Missable Cutoff
                </p>
                <p className="font-semibold text-[var(--text-primary)]">
                  {nextTitle}
                  {noteCutoff && ` · ${noteCutoff.detail}`}
                </p>
                {(noteCutoff || tipurPending) && (
                  <RecoveryBadge
                    status={noteCutoff?.recovery ?? 'permanent'}
                    earlyChapter={activeEpisodeId === 'ep-01'}
                  />
                )}
              </div>
              {(noteCutoff || tipurPending) && (
                <button
                  type="button"
                  className={ACTION}
                  onClick={() => {
                    if (noteCutoff) navigate(noteCutoff.target.episodeId, noteCutoff.target.anchorId);
                    else showChoice();
                  }}
                >
                  Jump to cutoff <ChevronRight size={14} aria-hidden="true" />
                </button>
              )}
            </div>
            {tipurPending && noteCutoff && noteCutoff.recovery !== 'permanent' && (
              <button
                type="button"
                className="crux-inline-btn min-h-11 font-semibold text-rose-800 underline dark:text-rose-300"
                onClick={showChoice}
              >
                Permanent choice still unconfirmed: Tipur (Episode 3B)
              </button>
            )}
          </section>

          {route && index && cutoffGates && visibleStops ? (
            <div
              ref={routeContent}
              className={
                focusMode
                  ? 'space-y-4'
                  : 'ml-2.5 space-y-5 border-l-2 border-[var(--border-subtle)] pl-4 sm:pl-6'
              }
            >
              {visibleStops.length === 0 && (
                <p role="status" className="crux-panel p-4 text-sm">
                  No stops in this filter.{' '}
                  <button
                    type="button"
                    className="crux-inline-btn font-semibold text-violet-800 underline dark:text-violet-200"
                    onClick={() => setScope('all')}
                  >
                    Show all stops
                  </button>
                </p>
              )}
              {focusMode && focusedStop && (
                <p className="crux-eyebrow">Focus Mode · Step {focusedIndex + 1} of {visibleStops.length}</p>
              )}
              {(focusMode && focusedStop ? [focusedStop] : visibleStops).map((item) => (
                <TimelineStop
                  key={item.id}
                  section={item}
                  active={activeSection?.id === item.id}
                  focused={focusMode}
                  safe={spoilerSafe}
                  platform={selectedPlatform}
                  playstyle={playstyle}
                  hideCompleted={hideCompleted}
                  label={route.label}
                  checked={state.checked}
                  pickupChecks={pickupChecks}
                  onCheck={toggleChecked}
                  onCheckPickup={setPickup}
                  gateLinks={index.latestBeforeGate}
                  cutoffGates={cutoffGates}
                  saved={routeBookmark === `${activeEpisodeId}:${item.id}`}
                  onSave={toggleBookmark}
                  onRouteLink={linkToStop}
                  onPrerequisite={jumpToPrerequisite}
                />
              ))}
              {focusMode && focusedStop && (
                <nav aria-label="Focus mode step controls" className="crux-panel-strong sticky bottom-2 z-20 flex flex-wrap gap-2 px-3 py-2 text-xs shadow-lg">
                  {needsIndividualChecks && (
                    <p id="focus-checks-note" className="basis-full text-[var(--text-secondary)]">
                      Check the items and outcomes you earned, or move on without marking them.
                    </p>
                  )}
                  <button type="button" className={ACTION} disabled={focusedIndex <= 0} onClick={() => {
                    const previous = visibleStops[focusedIndex - 1];
                    if (previous) navigate(activeEpisodeId, previous.id);
                  }}>
                    ← Prev
                  </button>
                  {needsIndividualChecks && hasFollowingStop && (
                    <button type="button" className={ACTION} onClick={() => advanceFocusStop(false)}>
                      Next without marking →
                    </button>
                  )}
                  <button
                    type="button"
                    className="crux-chamfer-cta inline-flex min-h-11 flex-1 items-center justify-center border border-violet-900 bg-violet-700 px-4 py-2 text-center font-display text-xs font-bold text-white shadow-sm hover:bg-violet-800 disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none dark:border-sky-300 dark:bg-sky-400 dark:text-[#070614] dark:hover:bg-sky-300"
                    disabled={needsIndividualChecks || (!hasFollowingStop && !focusedMilestones?.length)}
                    aria-describedby={needsIndividualChecks ? 'focus-checks-note' : undefined}
                    onClick={() => advanceFocusStop(true)}
                  >
                    Complete Step &amp; Advance →
                  </button>
                </nav>
              )}
            </div>
          ) : failed === activeEpisodeId ? (
            <div role="alert" className="crux-panel space-y-2 p-5">
              <p>Could not open this episode. Your bookmark and progress are unchanged.</p>
              <button
                type="button"
                className={ACTION}
                onClick={() => {
                  setFailed(undefined);
                  setRetry((value) => value + 1);
                }}
              >
                Retry episode
              </button>
            </div>
          ) : (
            <p role="status" className="flex items-center gap-2 p-4 text-sm text-slate-600 dark:text-slate-300">
              <MogClockDialIcon size={16} /> Opening episode…
            </p>
          )}

          <nav aria-label="Continue walkthrough" className="flex flex-wrap justify-between gap-2 pt-2">
            {episodeIndex > 0 && (
              <button
                type="button"
                className={ACTION}
                onClick={() => selectEpisode(EPISODES[episodeIndex - 1]!.id)}
              >
                <ArrowLeft size={16} aria-hidden="true" /> Previous episode
              </button>
            )}
            {episodeIndex + 1 < EPISODES.length && (
              <button
                type="button"
                className={`${ACTION} ml-auto`}
                onClick={() => selectEpisode(EPISODES[episodeIndex + 1]!.id)}
              >
                Next: {EPISODES[episodeIndex + 1]!.episodeCode}{' '}
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            )}
          </nav>
        </div>

        {/* Sticky Desktop Episode Route Ledger (xl >= 1280px beside Left Spine) */}
        <aside
          ref={ledger}
          className="crux-route-ledger crux-panel sticky hidden min-w-0 space-y-3 p-4 xl:block"
          aria-label="Current episode route"
        >
          <div>
            <p className="crux-eyebrow">Route Checklist</p>
            <h3 className="mt-1 font-display text-base font-bold tracking-[0.02em] text-[var(--text-primary)]">
              Timeline Stops
            </h3>
          </div>
          {returnPoint && (
            <button type="button" className={`${ACTION} w-full`} onClick={backToPoint}>
              <ArrowLeft size={15} aria-hidden="true" /> {returnPoint.label}
            </button>
          )}
          <RouteLedger
            stops={visibleStops}
            goalsByStop={goalsByStop}
            spoilerSafe={spoilerSafe}
            activeStopId={activeSection?.id}
            onSelectStop={selectLedgerStop}
          />
          {nextUnchecked && (
            <button
              type="button"
              className={`${ACTION} w-full justify-center`}
              onClick={() => {
                setReturnPoint(undefined);
                navigate(activeEpisodeId, nextUnchecked.id);
              }}
            >
              <ArrowDownRight size={15} aria-hidden="true" /> Jump to next stop
            </button>
          )}
        </aside>
      </div>
    </div>
  );
}
