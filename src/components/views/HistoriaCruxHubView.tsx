import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { STORY_EPISODES, WILD_ARTEFACTS } from '../../data/episodes';
import { STEPPE_REWARD_ID } from '../../data/rewardChecks';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { TIPUR_CHOICE_ID, useCompanionPickups, useCompanionState } from '../../lib/companionStorage';
import { redactSpoilers } from '../../lib/spoiler';
import { parseRouteBookmark } from '../../lib/timelineRoute';
import type { ActiveView, GuidePlatform, StoryEpisode, TimelineEpisodeId } from '../../types/guide';
import { EraHorizonBanner } from '../svg/EraHorizonBanner';
import { CruxCheckbox } from '../ui/CruxCheckbox';
import { PlaystyleSelect } from '../ui/PlaystyleSelect';
import { GameEmblem } from '../ui/GameEmblem';
import {
  FragmentCrystalIcon,
  HistoriaCruxGateIcon,
  LibraReticleIcon,
  MogClockDialIcon,
  ParadoxHourglassIcon,
  SerendipityStarIcon,
  TemporalDiamondCursor,
  WildArtefactKeyIcon,
} from '../ui/GameIcons';
import { TemporalProgressBar, type TemporalProgressTone } from '../ui/TemporalProgressBar';

export interface GuideProgressSummary {
  overallDone: number;
  overallTotal: number;
  overallPercent: number;
  fragmentsDone: number;
  fragmentsTotal: number;
  wildDone: number;
  wildTotal: number;
  paradoxDone: number;
  paradoxTotal: number;
  skillsDone: number;
  skillsTotal: number;
  bestiaryBaseDone: number;
  bestiaryBaseTotal: number;
  achievementsDone: number;
  achievementsTotal: number;
  ps3AchievementsDone: number;
  ps3AchievementsTotal: number;
}

interface HistoriaCruxHubViewProps {
  summary: GuideProgressSummary;
  onOpenEpisode: (episodeId: TimelineEpisodeId, anchorId?: string) => void;
  onNavigateView: (view: ActiveView) => void;
  onJumpSteppeChoice: () => void;
}

const STEPPE_CUTOFF_KEY = 'steppe-live-trigger';

const PLATFORM_OPTIONS: readonly { id: GuidePlatform; label: string; count: string }[] = [
  { id: 'steam', label: 'Steam', count: '31' },
  { id: 'win-store', label: 'Windows Store', count: '31' },
  { id: 'ps3', label: 'PS3', count: '32' },
  { id: 'xbox', label: 'Xbox', count: '31' },
];

/* Coordinates for the authentic Historia Crux hexagonal Gate Matrix constellation */
const GATE_MATRIX_NODES: readonly {
  id: TimelineEpisodeId;
  short: string;
  x: number;
  y: number;
}[] = [
  { id: 'ep-01', short: '1', x: 18, y: 24 },
  { id: 'ep-02', short: '2', x: 52, y: 24 },
  { id: 'ep-03a', short: '3A', x: 86, y: 12 },
  { id: 'ep-03b', short: '3B', x: 86, y: 36 },
  { id: 'ep-04', short: '4', x: 120, y: 24 },
  { id: 'ep-05', short: '5', x: 154, y: 24 },
  { id: 'ep-06', short: '6', x: 188, y: 24 },
  { id: 'ep-postgame', short: 'P', x: 222, y: 24 },
];

function hexPoints(cx: number, cy: number, r: number): string {
  return Array.from({ length: 6 }, (_, i) => {
    const a = ((i * 60 - 30) * Math.PI) / 180;
    return `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`;
  }).join(' ');
}

export function HistoriaCruxHubView({
  summary,
  onOpenEpisode,
  onNavigateView,
  onJumpSteppeChoice,
}: HistoriaCruxHubViewProps) {
  const { state, user, isChecked, toggleChecked, updatePreferences } = useGuideProgress();
  const { playstyle, focusMode, currentLabel, nextCutoff } = useCompanionState();
  const { checks: pickupChecks } = useCompanionPickups(user?.uid ?? null);
  const { activeEpisodeId, spoilerSafe, theme, routeBookmark, reviewedCutoffs } = state.preferences;
  const selectedPlatform: GuidePlatform = state.preferences.platform ?? 'steam';
  const [wildPanelOpen, setWildPanelOpen] = useState(false);

  const episodeMap = useMemo(
    () => new Map<TimelineEpisodeId, StoryEpisode>(STORY_EPISODES.map((ep) => [ep.id, ep])),
    [],
  );

  const episodeCardMeta = useMemo(() => {
    const map = new Map<
      TimelineEpisodeId,
      {
        done: number;
        total: number;
        pct: number;
        isComplete: boolean;
        title: string;
        erasVisited: string;
      }
    >();
    for (const ep of STORY_EPISODES) {
      let done = 0;
      for (const s of ep.steps) {
        if (Object.prototype.hasOwnProperty.call(state.checked, s.id)) done += 1;
      }
      const total = ep.steps.length;
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      map.set(ep.id, {
        done,
        total,
        pct,
        isComplete: total > 0 && done === total,
        title: spoilerSafe ? ep.safeTitle : ep.realTitle,
        erasVisited: redactSpoilers(ep.erasVisited, spoilerSafe),
      });
    }
    return map;
  }, [spoilerSafe, state.checked]);

  const preparedWildArtefacts = useMemo(
    () =>
      WILD_ARTEFACTS.map((w) => ({
        id: w.id,
        number: w.number,
        location: redactSpoilers(w.location, spoilerSafe),
        requirement: redactSpoilers(w.requirement, spoilerSafe),
        recommendedGate: redactSpoilers(w.recommendedGate, spoilerSafe),
        notes: redactSpoilers(w.notes, spoilerSafe),
      })),
    [spoilerSafe],
  );

  const activeEpisode = episodeMap.get(activeEpisodeId) ?? STORY_EPISODES[0]!;
  const activeMeta = episodeCardMeta.get(activeEpisode.id)!;
  const bookmark = routeBookmark ? parseRouteBookmark(routeBookmark) : undefined;
  const bookmarkEpisode = bookmark ? episodeMap.get(bookmark.episodeId) : undefined;
  const bookmarkInActiveEpisode = Boolean(bookmark && bookmark.episodeId === activeEpisodeId);

  const activeDone = activeMeta.done;
  const activeTotal = activeMeta.total;
  const activePct = activeMeta.pct;

  const steppeReviewed = Boolean(reviewedCutoffs?.includes(STEPPE_CUTOFF_KEY));
  const steppeRewardRecorded = isChecked(STEPPE_REWARD_ID);

  const toggleSteppeReviewed = () => {
    const current = reviewedCutoffs ?? [];
    const next = steppeReviewed
      ? current.filter((key) => key !== STEPPE_CUTOFF_KEY)
      : [...current, STEPPE_CUTOFF_KEY];
    updatePreferences({ reviewedCutoffs: next });
  };

  const renderEpisodeGateCard = (ep: StoryEpisode, tone: 'story' | 'branch' | 'postgame') => {
    const meta = episodeCardMeta.get(ep.id)!;
    const isActive = ep.id === activeEpisodeId;
    const hasBookmark = bookmark?.episodeId === ep.id;

    const statusBar = isActive
      ? 'bg-fuchsia-600 dark:bg-cyan-400'
      : meta.isComplete
        ? 'bg-emerald-600 dark:bg-emerald-400'
        : tone === 'branch'
          ? 'bg-sky-600 dark:bg-cyan-400'
          : tone === 'postgame'
            ? 'bg-fuchsia-600 dark:bg-fuchsia-400'
            : 'bg-violet-700 dark:bg-violet-400';

    const stampTone = isActive
      ? 'crux-stamp-magenta'
      : meta.isComplete
        ? 'crux-stamp-emerald'
        : tone === 'branch'
          ? 'crux-stamp-cyan'
          : tone === 'postgame'
            ? 'crux-stamp-magenta'
            : '';

    const progressTone: TemporalProgressTone = meta.isComplete
      ? 'emerald'
      : tone === 'branch'
        ? 'cyan'
        : tone === 'postgame'
          ? 'magenta'
          : 'temporal';

    return (
      <button
        key={ep.id}
        type="button"
        data-active={isActive ? 'true' : undefined}
        onClick={() => onOpenEpisode(ep.id)}
        className="crux-gate-card group flex w-full flex-col justify-between overflow-hidden py-3.5 pl-4 pr-3.5 text-left"
      >
        <span aria-hidden="true" className={`absolute inset-y-0 left-0 w-[2.5px] ${statusBar}`} />

        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2 pr-2">
            <span className="inline-flex items-center gap-1.5">
              {isActive && <TemporalDiamondCursor className="h-3.5 w-3.5" />}
              <span className={`crux-stamp ${stampTone} text-[10px]`}>
                {ep.episodeCode}
              </span>
            </span>
            <div className="flex items-center gap-1.5">
              {hasBookmark && (
                <span
                  className="crux-stamp crux-stamp-gold text-[10px]"
                  title="Saved bookmark in this episode"
                >
                  <Bookmark className="h-3 w-3" aria-hidden="true" />
                  Saved
                </span>
              )}
              {isActive && (
                <span className="crux-stamp crux-stamp-cyan text-[10px]">
                  Active
                </span>
              )}
            </div>
          </div>

          <h3 className="font-display text-base font-bold leading-snug tracking-[0.02em] text-[var(--text-primary)] group-hover:text-violet-800 dark:group-hover:text-cyan-300">
            {meta.title}
          </h3>

          <p className="font-mono text-[11px] leading-relaxed text-[var(--text-secondary)]">
            {meta.erasVisited}
          </p>
        </div>

        <div className="mt-3.5 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-medium text-[var(--text-secondary)]">
            <span className="font-mono tabular-nums">
              {meta.done}/{meta.total} milestones
            </span>
            <span className="inline-flex items-center gap-1 font-display text-[10.5px] font-bold uppercase tracking-[0.05em] text-violet-800 dark:text-cyan-300">
              {meta.isComplete ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                  Cleared
                </>
              ) : (
                <>
                  <HistoriaCruxGateIcon className="h-3.5 w-3.5" />
                  Gate
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </>
              )}
            </span>
          </div>
          <TemporalProgressBar percent={meta.pct} size="sm" tone={progressTone} />
        </div>
      </button>
    );
  };

  const ep1 = episodeMap.get('ep-01')!;
  const ep2 = episodeMap.get('ep-02')!;
  const ep3a = episodeMap.get('ep-03a')!;
  const ep3b = episodeMap.get('ep-03b')!;
  const ep4 = episodeMap.get('ep-04')!;
  const ep5 = episodeMap.get('ep-05')!;
  const ep6 = episodeMap.get('ep-06')!;
  const epPost = episodeMap.get('ep-postgame')!;

  const achievementLabel = selectedPlatform === 'ps3' ? 'Trophies' : 'Achievements';
  const achievementDone =
    selectedPlatform === 'ps3' ? summary.ps3AchievementsDone : summary.achievementsDone;
  const achievementTotal =
    selectedPlatform === 'ps3' ? summary.ps3AchievementsTotal : summary.achievementsTotal;
  const overallDisplayPct =
    summary.overallPercent >= 100 ? 100 : Math.floor(summary.overallPercent);

  return (
    <div className="space-y-6">
      {/* OPEN, BORDERLESS COSMIC TIMELINE STAGE — Authentic FFXIII-2 Title Emblem & Historia Crux HUD */}
      <section aria-label="Final Fantasy XIII-2 Historia Crux stage" className="space-y-4">
        {/* Authentic FFXIII-2 Historia Crux Stepped Top HUD Rules (Left Sync · Right Gate Matrix Constellation) */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:items-end">
          <div className="min-w-0">
            <div className="flex items-baseline justify-between gap-2 pb-1">
              <span className="inline-flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--text-primary)]">
                <HistoriaCruxGateIcon className="h-3.5 w-3.5 text-fuchsia-700 dark:text-cyan-300" />
                Historia Crux
              </span>
              <span className="font-mono text-[10.5px] font-medium tabular-nums text-[var(--text-muted)]">
                {activeEpisode.episodeCode}
              </span>
            </div>
            <div aria-hidden="true" className="crux-hud-line-left w-full" />
            <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
              <span>
                Playstyle Sync{' '}
                <strong className="tabular-nums text-[var(--text-primary)]">
                  {summary.overallDone}/{summary.overallTotal}
                </strong>
              </span>
              <span className="tabular-nums font-semibold text-fuchsia-800 dark:text-cyan-300">
                {overallDisplayPct}%
              </span>
            </div>
          </div>

          <div className="min-w-0 sm:text-right">
            <div className="flex items-baseline justify-between gap-2 pb-1 sm:justify-end">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                8 Time Gates
              </span>
              <span className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--text-primary)]">
                Gate Matrix
              </span>
            </div>
            <div aria-hidden="true" className="crux-hud-line-right w-full" />
            {/* Mini Hexagonal Gate Matrix Constellation (echoing in-game Gate Matrix HUD) */}
            <div className="mt-1 flex items-center justify-end">
              <svg
                viewBox="0 0 240 48"
                className="h-10 w-full max-w-[240px]"
                role="img"
                aria-label="Historia Crux Gate Matrix constellation showing 8 episode gates"
              >
                {/* Constellation links */}
                <g
                  stroke="var(--border-crux)"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeOpacity="0.82"
                >
                  <line x1="18" y1="24" x2="52" y2="24" />
                  <line x1="52" y1="24" x2="86" y2="12" />
                  <line x1="52" y1="24" x2="86" y2="36" />
                  <line x1="86" y1="12" x2="120" y2="24" />
                  <line x1="86" y1="36" x2="120" y2="24" />
                  <line x1="120" y1="24" x2="154" y2="24" />
                  <line x1="154" y1="24" x2="188" y2="24" />
                  <line x1="188" y1="24" x2="222" y2="24" />
                </g>

                {GATE_MATRIX_NODES.map((node) => {
                  const meta = episodeCardMeta.get(node.id);
                  const isActive = node.id === activeEpisodeId;
                  const isDone = Boolean(meta?.isComplete);
                  return (
                    <g key={node.id}>
                      {isActive && (
                        <polygon
                          points={hexPoints(node.x, node.y, 11.2)}
                          fill="none"
                          stroke="var(--accent-magenta)"
                          strokeWidth="1.2"
                          strokeOpacity="0.8"
                        />
                      )}
                      <polygon
                        points={hexPoints(node.x, node.y, 7.6)}
                        fill={
                          isActive
                            ? 'var(--accent-magenta)'
                            : isDone
                              ? 'var(--accent-emerald)'
                              : 'var(--bg-surface-strong)'
                        }
                        stroke={
                          isActive
                            ? 'var(--accent-cyan)'
                            : isDone
                              ? 'var(--accent-emerald)'
                              : 'var(--border-crux)'
                        }
                        strokeWidth={isActive ? '1.8' : '1.25'}
                      />
                      <text
                        x={node.x}
                        y={node.y + 2.8}
                        textAnchor="middle"
                        className={`font-mono text-[7px] font-bold ${
                          isActive || isDone
                            ? 'fill-white dark:fill-[#070614]'
                            : 'fill-[var(--text-secondary)]'
                        }`}
                      >
                        {node.short}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>

        {/* Open Borderless Main-Menu Title Emblem Lockup */}
        <GameEmblem />

        <section aria-label="Playstyle and companion" className="crux-panel flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-5">
          <PlaystyleSelect playstyle={playstyle} />
          {focusMode && currentLabel && (
            <div className="space-y-1 text-xs text-[var(--text-secondary)]">
              <p><strong>Last focused stop:</strong> {redactSpoilers(currentLabel, true)}</p>
              {nextCutoff && <p><strong>Cutoff watch:</strong> {redactSpoilers(nextCutoff, true)}</p>}
            </div>
          )}
        </section>

        {/* Floating Translucent Bevelled Active Historia Crux Era Strip */}
        <div className="crux-era-strip overflow-hidden">
          <EraHorizonBanner
            episodeId={activeEpisode.id}
            compact
            className="!rounded-none !border-x-0 !border-t-0 opacity-90"
          />

          <div className="flex flex-col gap-4 px-4 py-4 sm:px-6 md:flex-row md:items-end md:justify-between">
            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 font-display text-[10px] font-bold uppercase tracking-[0.16em] text-violet-800 dark:text-cyan-300">
                  <TemporalDiamondCursor className="h-3.5 w-3.5" />
                  Active Time Gate
                </span>
                <span className="crux-stamp crux-stamp-magenta">
                  {activeEpisode.episodeCode}
                </span>
              </div>

              <h2 className="font-display text-xl font-bold leading-tight tracking-[0.02em] text-[var(--text-primary)] sm:text-2xl">
                {spoilerSafe ? activeEpisode.safeTitle : activeEpisode.realTitle}
              </h2>

              <p className="max-w-2xl font-mono text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
                {redactSpoilers(activeEpisode.erasVisited, spoilerSafe)}
              </p>

              <div className="max-w-md pt-0.5">
                <div className="mb-1.5 flex items-center justify-between text-xs text-[var(--text-secondary)]">
                  <span className="font-medium">
                    Gate synchronization:{' '}
                    <strong className="font-mono tabular-nums text-[var(--text-primary)]">
                      {activeDone}/{activeTotal}
                    </strong>{' '}
                    milestones
                  </span>
                  <span className="font-mono font-medium tabular-nums text-fuchsia-800 dark:text-cyan-300">
                    {activePct}%
                  </span>
                </div>
                <TemporalProgressBar
                  percent={activePct}
                  label={`${activeEpisode.episodeCode} milestone progress`}
                  size="lg"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {bookmarkInActiveEpisode && bookmark ? (
                <button
                  type="button"
                  onClick={() => onOpenEpisode(bookmark.episodeId, bookmark.anchorId)}
                  className="crux-chamfer-cta inline-flex min-h-11 items-center gap-2 border border-fuchsia-900/50 bg-gradient-to-r from-fuchsia-800 via-violet-800 to-sky-800 px-5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.06em] text-white shadow-md hover:brightness-110 focus-visible:!outline-white dark:border-cyan-300/60 dark:from-fuchsia-400 dark:via-violet-300 dark:to-cyan-300 dark:text-[#070614] dark:focus-visible:!outline-[#070614]"
                >
                  <Bookmark className="h-4 w-4" aria-hidden="true" />
                  Resume Saved Stop: {activeEpisode.episodeCode}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenEpisode(activeEpisode.id)}
                  className="crux-chamfer-cta inline-flex min-h-11 items-center gap-2 border border-fuchsia-900/50 bg-gradient-to-r from-fuchsia-800 via-violet-800 to-sky-800 px-5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.06em] text-white shadow-md hover:brightness-110 focus-visible:!outline-white dark:border-cyan-300/60 dark:from-fuchsia-400 dark:via-violet-300 dark:to-cyan-300 dark:text-[#070614] dark:focus-visible:!outline-[#070614]"
                >
                  <HistoriaCruxGateIcon className="h-4 w-4" />
                  Enter {activeEpisode.episodeCode}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}

              {bookmark && !bookmarkInActiveEpisode && bookmarkEpisode && (
                <button
                  type="button"
                  onClick={() => onOpenEpisode(bookmark.episodeId, bookmark.anchorId)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-[2px] border border-[var(--border-crux)] bg-[var(--bg-surface-tint)] px-4 py-2.5 font-mono text-xs font-medium uppercase text-[var(--text-primary)] hover:border-fuchsia-600 dark:hover:border-cyan-400"
                >
                  <Bookmark className="h-4 w-4 text-fuchsia-700 dark:text-cyan-400" aria-hidden="true" />
                  Resume bookmark ({bookmarkEpisode.episodeCode})
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Floating Translucent Chamfered 6-Cell Completion Telemetry Strip */}
        <div
          role="region"
          aria-label="Catalog totals (all playstyles)"
          className="crux-telemetry-strip overflow-hidden"
        >
          <div className="grid grid-cols-2 gap-px bg-[var(--border-crux-subtle)] sm:grid-cols-3 xl:grid-cols-6">
            <button
              type="button"
              onClick={() => onNavigateView('fragments')}
              className="flex min-w-0 flex-col items-start justify-between gap-1 bg-[var(--bg-surface)] px-3.5 py-3 text-left transition-colors hover:bg-[var(--bg-surface-tint)] focus-visible:outline-offset-[-2px]"
            >
              <span className="inline-flex items-center gap-1.5 font-display text-[9.5px] font-bold uppercase tracking-[0.08em] text-amber-800 dark:text-amber-300">
                <FragmentCrystalIcon className="h-3.5 w-3.5" />
                Fragments
              </span>
              <span className="font-mono text-lg font-medium tabular-nums text-[var(--text-primary)]">
                {summary.fragmentsDone}
                <span className="text-xs text-[var(--text-muted)]">
                  /{summary.fragmentsTotal}
                </span>
              </span>
            </button>

            <button
              type="button"
              aria-expanded={wildPanelOpen}
              aria-controls="hub-wild-artefacts-panel"
              onClick={() => setWildPanelOpen((open) => !open)}
              className={`flex min-w-0 flex-col items-start justify-between gap-1 px-3.5 py-3 text-left transition-colors focus-visible:outline-offset-[-2px] ${
                wildPanelOpen
                  ? 'bg-sky-50/90 dark:bg-[#141d3c]'
                  : 'bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-tint)]'
              }`}
            >
              <span className="flex w-full items-start justify-between gap-1 font-display text-[9.5px] font-bold uppercase leading-tight tracking-[0.06em] text-sky-800 dark:text-cyan-300">
                <span className="inline-flex items-center gap-1.5">
                  <WildArtefactKeyIcon className="h-3.5 w-3.5" />
                  Artefacts
                </span>
                {wildPanelOpen ? (
                  <ChevronUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                )}
              </span>
              <span className="font-mono text-lg font-medium tabular-nums text-[var(--text-primary)]">
                {summary.wildDone}
                <span className="text-xs text-[var(--text-muted)]">
                  /{summary.wildTotal}
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateView('bestiary')}
              className="flex min-w-0 flex-col items-start justify-between gap-1 bg-[var(--bg-surface)] px-3.5 py-3 text-left transition-colors hover:bg-[var(--bg-surface-tint)] focus-visible:outline-offset-[-2px]"
            >
              <span className="inline-flex items-center gap-1.5 font-display text-[9.5px] font-bold uppercase tracking-[0.08em] text-violet-800 dark:text-violet-300">
                <LibraReticleIcon className="h-3.5 w-3.5" />
                Bestiary
              </span>
              <span className="font-mono text-lg font-medium tabular-nums text-[var(--text-primary)]">
                {summary.bestiaryBaseDone}
                <span className="text-xs text-[var(--text-muted)]">
                  /{summary.bestiaryBaseTotal}
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateView('paradox')}
              className="flex min-w-0 flex-col items-start justify-between gap-1 bg-[var(--bg-surface)] px-3.5 py-3 text-left transition-colors hover:bg-[var(--bg-surface-tint)] focus-visible:outline-offset-[-2px]"
            >
              <span className="inline-flex items-center gap-1.5 font-display text-[9.5px] font-bold uppercase tracking-[0.08em] text-fuchsia-800 dark:text-fuchsia-300">
                <ParadoxHourglassIcon className="h-3.5 w-3.5" />
                Endings
              </span>
              <span className="font-mono text-lg font-medium tabular-nums text-[var(--text-primary)]">
                {summary.paradoxDone}
                <span className="text-xs text-[var(--text-muted)]">
                  /{summary.paradoxTotal}
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateView('paradox')}
              aria-label={`Fragment Skills: ${summary.skillsDone} of ${summary.skillsTotal}`}
              className="flex min-w-0 flex-col items-start justify-between gap-1 bg-[var(--bg-surface)] px-3.5 py-3 text-left transition-colors hover:bg-[var(--bg-surface-tint)] focus-visible:outline-offset-[-2px]"
            >
              <span className="inline-flex items-center gap-1.5 font-display text-[9.5px] font-bold uppercase tracking-[0.08em] text-violet-800 dark:text-violet-300">
                <MogClockDialIcon className="h-3.5 w-3.5" />
                Skills
              </span>
              <span className="font-mono text-lg font-medium tabular-nums text-[var(--text-primary)]">
                {summary.skillsDone}
                <span className="text-xs text-[var(--text-muted)]">
                  /{summary.skillsTotal}
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateView('achievements')}
              className="flex min-w-0 flex-col items-start justify-between gap-1 bg-[var(--bg-surface)] px-3.5 py-3 text-left transition-colors hover:bg-[var(--bg-surface-tint)] focus-visible:outline-offset-[-2px]"
            >
              <span className="inline-flex items-center gap-1.5 font-display text-[9.5px] font-bold uppercase tracking-[0.06em] text-amber-800 dark:text-amber-300">
                <SerendipityStarIcon className="h-3.5 w-3.5" />
                {achievementLabel}
              </span>
              <span className="font-mono text-lg font-medium tabular-nums text-[var(--text-primary)]">
                {achievementDone}
                <span className="text-xs text-[var(--text-muted)]">
                  /{achievementTotal}
                </span>
              </span>
            </button>
          </div>

          {wildPanelOpen && (
            <div
              id="hub-wild-artefacts-panel"
              className="border-t border-[#ddd6eb] bg-[#faf8fe] p-4 dark:border-violet-300/18 dark:bg-[#120e28] sm:p-5"
            >
              <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-950 dark:text-violet-50 sm:text-xl">
                    <WildArtefactKeyIcon className="h-5 w-5 text-sky-700 dark:text-cyan-300" />
                    All 10 Wild Artefacts &amp; Recommended Crystal Gates ({summary.wildDone}/
                    {summary.wildTotal})
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                    All ten Wild Artefacts are interchangeable across the ten blue Crystal Gates.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setWildPanelOpen(false)}
                  aria-label="Hide Wild Artefacts checklist"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-[3px] border border-[#ddd6eb] bg-white text-slate-700 hover:bg-violet-50/70 dark:border-violet-300/20 dark:bg-[#0e0b1f] dark:text-violet-200 dark:hover:bg-[#1b153a]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <ul className="divide-y divide-[#ebe6f4] overflow-hidden rounded-[3px] border border-[#ddd6eb] bg-white dark:divide-violet-300/12 dark:border-violet-300/16 dark:bg-[#0e0b1f]">
                {preparedWildArtefacts.map((w) => {
                  const done = isChecked(w.id);
                  return (
                    <li
                      key={w.id}
                      className={`flex items-start gap-2.5 px-3.5 py-3 text-xs ${
                        done ? 'bg-emerald-500/[0.05] dark:bg-emerald-400/[0.05]' : ''
                      }`}
                    >
                      <CruxCheckbox
                        id={`hub-chk-${w.id}`}
                        checked={done}
                        onChange={() => toggleChecked(w.id)}
                        ariaLabel={`Mark Wild Artefact #${w.number} (${w.location}) collected`}
                        accent="cyan"
                      />
                      <div className="min-w-0 flex-1 space-y-1 pt-0.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span
                            className={`text-sm font-bold ${
                              done
                                ? 'text-slate-500 line-through dark:text-slate-400'
                                : 'text-slate-950 dark:text-violet-50'
                            }`}
                          >
                            #{String(w.number).padStart(2, '0')} · {w.location}
                          </span>
                          <span className="font-era text-[11px] font-semibold text-sky-800 dark:text-sky-300">
                            {w.requirement}
                          </span>
                        </div>
                        <p className="text-slate-800 dark:text-slate-200">
                          <strong>Recommended gate:</strong> {w.recommendedGate}
                        </p>
                        <p className="text-slate-600 dark:text-slate-400">{w.notes}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Main 2-Column Workspace Below Stage: Branching Time-Gate Matrix + Watch & Rules */}
      <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_316px] xl:items-start xl:gap-5">
        {/* Branching Time-Gate Matrix */}
        <section aria-labelledby="crux-matrix-heading" className="crux-panel min-w-0 space-y-4 p-4 sm:p-5">
          <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[var(--border-crux-subtle)] pb-3.5">
            <div>
              <p className="crux-eyebrow">Time-Gate Matrix</p>
              <h2
                id="crux-matrix-heading"
                className="mt-1 flex items-center gap-2 font-display text-xl font-bold tracking-[0.02em] text-[var(--text-primary)] sm:text-2xl"
              >
                <HistoriaCruxGateIcon className="h-5 w-5 text-fuchsia-700 dark:text-cyan-300" />
                Branching Episodes &amp; Gates
              </h2>
            </div>
            <p className="font-mono text-[11px] text-[var(--text-secondary)]">
              Ep. 1 → Ep. 2 → 3A / 3B → Ep. 4–6 → Postgame
            </p>
          </div>

          {/* Opening Sequence: Ep 1 -> Ep 2 */}
          <div className="space-y-2">
            <p className="font-era text-[11px] font-bold uppercase tracking-[0.12em] text-slate-600 dark:text-slate-400">
              Opening Gates · Ep. 1 → Ep. 2
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {renderEpisodeGateCard(ep1, 'story')}
              {renderEpisodeGateCard(ep2, 'story')}
            </div>
          </div>

          {/* Episode 3 Split Branch */}
          <div className="space-y-2.5 rounded-[2px] border border-dashed border-sky-700/55 bg-sky-600/[0.05] p-3.5 dark:border-cyan-400/45 dark:bg-cyan-400/[0.06]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="crux-stamp crux-stamp-cyan text-[10px]">
                <ParadoxHourglassIcon className="h-3 w-3" />
                Episode 3 Branching Fork · 3A &amp; 3B
              </p>
              <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                Complete both paths to converge at Ep. 4
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {renderEpisodeGateCard(ep3a, 'branch')}
              {renderEpisodeGateCard(ep3b, 'branch')}
            </div>
          </div>

          {/* Converged Timeline & Postgame */}
          <div className="space-y-2">
            <p className="font-era text-[11px] font-bold uppercase tracking-[0.12em] text-slate-600 dark:text-slate-400">
              Converged Timeline &amp; Cleanup · Ep. 4 → Ep. 5 → Ep. 6 → Postgame
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {renderEpisodeGateCard(ep4, 'story')}
              {renderEpisodeGateCard(ep5, 'story')}
              {renderEpisodeGateCard(ep6, 'story')}
              {renderEpisodeGateCard(epPost, 'postgame')}
            </div>
          </div>
        </section>

        {/* Right 316px Watch & Rules Column */}
        <aside aria-label="Cutoff watch and guide rules" className="mt-5 space-y-5 xl:mt-0">
          {/* One-Time Cutoff Watch */}
          <section
            aria-labelledby="steppe-spotlight-heading"
            className="crux-frame space-y-3.5 p-4 sm:p-5"
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="crux-eyebrow">One-Time Cutoff Watch</p>
                <span className="crux-stamp crux-stamp-rose text-[10px]">AF ???</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <h2
                  id="steppe-spotlight-heading"
                  className="font-display text-lg font-bold leading-snug tracking-[0.02em] text-[var(--text-primary)] sm:text-xl"
                >
                  Archylte Steppe Choice
                </h2>
                {steppeRewardRecorded && (
                  <span className="crux-stamp crux-stamp-emerald text-[10px]">
                    <Check className="h-3 w-3" aria-hidden="true" />
                    Recorded
                  </span>
                )}
              </div>

              <div className="callout-gold space-y-1.5 px-3.5 py-2.5 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                <p className="flex items-center gap-1.5 font-era text-[11px] font-bold uppercase tracking-wide text-amber-900 dark:text-amber-300">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Permanent — Gone Forever
                </p>
                <p>
                  No Fragment, Enemy Report, or Trophy is permanently lost. Tipur&apos;s Sunny Live Trigger
                  (Ep. 3B) is the one-time conversation for <em>Mog&apos;s Clock</em> or{' '}
                  <em>Dragon Hide Backpack</em>. Save before speaking to Tipur.
                </p>
                {pickupChecks[TIPUR_CHOICE_ID] && !steppeRewardRecorded && (
                  <p className="font-semibold">Choice confirmed on this device; record the cube after Faeryl.</p>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2 border-t border-amber-700/20 pt-3.5 dark:border-amber-400/20">
              <button
                type="button"
                aria-pressed={steppeReviewed}
                onClick={toggleSteppeReviewed}
                className={`inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-[3px] border px-3.5 py-2 text-xs font-semibold ${
                  steppeReviewed
                    ? 'border-emerald-600/50 bg-emerald-500/15 text-emerald-950 dark:border-emerald-400/50 dark:text-emerald-200'
                    : 'border-[#c8bddf] bg-white text-slate-900 hover:border-violet-600/55 hover:bg-violet-50/60 dark:border-violet-300/25 dark:bg-[#141024] dark:text-slate-100 dark:hover:bg-[#1e1836]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                {steppeReviewed ? 'Warning reviewed' : 'Mark warning reviewed'}
              </button>

              <button
                type="button"
                onClick={onJumpSteppeChoice}
                className="inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-[3px] border border-amber-700/45 bg-amber-600/14 px-3.5 py-2 text-xs font-semibold text-amber-950 hover:bg-amber-600/22 dark:border-amber-400/45 dark:bg-amber-500/14 dark:text-amber-200 dark:hover:bg-amber-500/22"
              >
                Jump to Steppe choice
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </section>

          {/* Edition & Display Rules */}
          <section
            aria-labelledby="edition-display-heading"
            className="crux-panel space-y-3.5 p-4 sm:p-5"
          >
            <div>
              <p className="crux-eyebrow">Workspace Rules</p>
              <h2
                id="edition-display-heading"
                className="mt-1 font-display text-lg font-bold tracking-[0.02em] text-[var(--text-primary)] sm:text-xl"
              >
                Edition &amp; Display
              </h2>
            </div>

            <div className="divide-y divide-[var(--border-crux-subtle)]">
              {/* Platform Selector */}
              <div className="space-y-2 pb-3.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-[10.5px] font-bold uppercase tracking-[0.1em] text-[var(--text-primary)]">
                    Game Edition
                  </span>
                  <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
                    Trophy list scope
                  </span>
                </div>
                <div
                  role="group"
                  aria-label="Select game edition"
                  className="grid grid-cols-2 gap-1.5"
                >
                  {PLATFORM_OPTIONS.map((opt) => {
                    const active = selectedPlatform === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => updatePreferences({ platform: opt.id })}
                        className={`inline-flex min-h-9 items-center justify-between gap-1 rounded-[2px] border px-2.5 py-1.5 text-xs font-semibold ${
                          active
                            ? 'border-fuchsia-700 bg-fuchsia-600/12 text-fuchsia-950 dark:border-cyan-400/75 dark:bg-cyan-400/14 dark:text-cyan-100'
                            : 'border-[var(--border-crux-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-crux)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <span className="truncate">{opt.label}</span>
                        <span className="font-mono text-[10px] font-medium opacity-85">{opt.count}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Spoiler Toggle */}
              <div className="space-y-2 py-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-[10.5px] font-bold uppercase tracking-[0.1em] text-[var(--text-primary)]">
                    Story Spoilers
                  </span>
                  <button
                    type="button"
                    aria-pressed={spoilerSafe}
                    onClick={() => updatePreferences({ spoilerSafe: !spoilerSafe })}
                    className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-[2px] border px-2.5 font-mono text-[11px] font-medium uppercase ${
                      spoilerSafe
                        ? 'border-fuchsia-700/55 bg-fuchsia-600/12 text-fuchsia-950 dark:border-fuchsia-400/55 dark:text-fuchsia-200'
                        : 'border-amber-700/55 bg-amber-500/14 text-amber-950 dark:border-amber-400/55 dark:text-amber-200'
                    }`}
                  >
                    {spoilerSafe ? (
                      <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {spoilerSafe ? 'Hidden' : 'Shown'}
                  </button>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  {spoilerSafe
                    ? 'Late bosses, eras, and endings stay redacted.'
                    : 'All late-game names and endings are shown.'}
                </p>
              </div>

              {/* Theme Toggle (instant repaint — no transition class) */}
              <div className="space-y-2 pt-3.5">
                <span className="block font-display text-[10.5px] font-bold uppercase tracking-[0.1em] text-[var(--text-primary)]">
                  Appearance
                </span>
                <div
                  role="group"
                  aria-label="Select theme"
                  className="grid grid-cols-2 gap-1 rounded-[2px] border border-[var(--border-crux)] bg-[var(--bg-surface-tint)] p-1"
                >
                  <button
                    type="button"
                    aria-pressed={theme === 'dark'}
                    onClick={() => updatePreferences({ theme: 'dark' })}
                    className={`inline-flex min-h-9 items-center justify-center gap-1.5 rounded-[2px] border px-2 font-mono text-[11px] font-medium ${
                      theme === 'dark'
                        ? 'border-violet-800 bg-violet-700 text-white dark:border-cyan-400 dark:bg-cyan-400 dark:text-[#070614]'
                        : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Void Dark
                  </button>
                  <button
                    type="button"
                    aria-pressed={theme === 'light'}
                    onClick={() => updatePreferences({ theme: 'light' })}
                    className={`inline-flex min-h-9 items-center justify-center gap-1.5 rounded-[2px] border px-2 font-mono text-[11px] font-medium ${
                      theme === 'light'
                        ? 'border-violet-800 bg-violet-700 text-white'
                        : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Astral Light
                  </button>
                </div>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
