import { useMemo, useRef, useState } from 'react';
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
  const wildToggleRef = useRef<HTMLButtonElement>(null);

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
      ? 'bg-violet-700 dark:bg-sky-400'
      : meta.isComplete
        ? 'bg-emerald-600 dark:bg-emerald-400'
        : tone === 'branch'
          ? 'bg-sky-700/70 dark:bg-sky-400/70'
          : 'bg-violet-600/55 dark:bg-violet-400/55';

    const stampTone = meta.isComplete
      ? 'crux-stamp-emerald'
      : isActive
        ? 'crux-stamp-magenta'
        : tone === 'branch'
          ? 'crux-stamp-cyan'
          : '';

    const progressTone: TemporalProgressTone = meta.isComplete
      ? 'emerald'
      : tone === 'branch'
        ? 'cyan'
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
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5">
              {isActive && <TemporalDiamondCursor className="h-3.5 w-3.5" />}
              <span className={`crux-stamp ${stampTone}`}>
                {ep.episodeCode}
              </span>
            </span>
            <div className="flex items-center gap-1.5">
              {hasBookmark && (
                <span
                  className="crux-stamp crux-stamp-gold"
                  title="Saved bookmark in this episode"
                >
                  <Bookmark className="h-3 w-3" aria-hidden="true" />
                  Saved
                </span>
              )}
              {isActive && (
                <span className="crux-stamp crux-stamp-cyan">
                  Active
                </span>
              )}
            </div>
          </div>

          <h3 className="font-display text-base font-bold leading-snug tracking-[0.02em] text-[var(--text-primary)] group-hover:text-violet-800 dark:group-hover:text-sky-300">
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
            <span className="inline-flex items-center gap-1 font-display text-[11px] font-bold uppercase tracking-[0.05em] text-violet-800 dark:text-sky-300">
              {meta.isComplete ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                  Cleared
                </>
              ) : (
                <>
                  <HistoriaCruxGateIcon className="h-3.5 w-3.5" />
                  Open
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
  return (
    <div className="space-y-6">
      {/* Open Main-Menu Title Stage & Active Time Gate Hero */}
      <section aria-label="Final Fantasy XIII-2 Historia Crux overview" className="space-y-4">
        <GameEmblem />

        {/* Surface 3 (Moment Card) — Active Historia Crux Time Gate Hero */}
        <div className="crux-era-strip overflow-hidden">
          <EraHorizonBanner
            episodeId={activeEpisode.id}
            compact
            className="!rounded-none !border-x-0 !border-t-0 opacity-90"
          />

          <div className="space-y-4 px-4 py-5 sm:px-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-violet-800 dark:text-sky-300">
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
                      Episode progress:{' '}
                      <strong className="font-mono tabular-nums text-[var(--text-primary)]">
                        {activeDone}/{activeTotal}
                      </strong>{' '}
                      milestones
                    </span>
                    <span className="font-mono font-medium tabular-nums text-violet-800 dark:text-sky-300">
                      {activePct}%
                    </span>
                  </div>
                  <TemporalProgressBar
                    percent={activePct}
                    label={`${activeEpisode.episodeCode} milestone progress`}
                    size="md"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {bookmarkInActiveEpisode && bookmark ? (
                  <button
                    type="button"
                    onClick={() => onOpenEpisode(bookmark.episodeId, bookmark.anchorId)}
                    className="crux-chamfer-cta inline-flex min-h-11 items-center gap-2 border border-violet-900 bg-violet-700 px-5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.06em] text-white shadow-sm hover:bg-violet-800 focus-visible:!outline-white dark:border-sky-300 dark:bg-sky-400 dark:text-[#070614] dark:hover:bg-sky-300 dark:focus-visible:!outline-[#070614]"
                  >
                    <Bookmark className="h-4 w-4" aria-hidden="true" />
                    Resume Saved Stop: {activeEpisode.episodeCode}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenEpisode(activeEpisode.id)}
                    className="crux-chamfer-cta inline-flex min-h-11 items-center gap-2 border border-violet-900 bg-violet-700 px-5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.06em] text-white shadow-sm hover:bg-violet-800 focus-visible:!outline-white dark:border-sky-300 dark:bg-sky-400 dark:text-[#070614] dark:hover:bg-sky-300 dark:focus-visible:!outline-[#070614]"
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
                    className="inline-flex min-h-11 items-center gap-2 rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-xs font-medium uppercase text-[var(--text-primary)] hover:border-violet-600 dark:hover:border-violet-400"
                  >
                    <Bookmark className="h-4 w-4 text-violet-700 dark:text-sky-300" aria-hidden="true" />
                    Resume bookmark ({bookmarkEpisode.episodeCode})
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3.5">
              <PlaystyleSelect playstyle={playstyle} />
              {focusMode && currentLabel && (
                <div className="space-y-1 text-xs text-[var(--text-secondary)]">
                  <p>
                    <strong>Current step:</strong> {redactSpoilers(currentLabel, true)}
                  </p>
                  {nextCutoff && (
                    <p>
                      <strong>Next cutoff:</strong> {redactSpoilers(nextCutoff, true)}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Calm Collection Totals Strip */}
        <div
          role="region"
          aria-label="Collection totals"
          className="crux-panel overflow-hidden"
        >
          <div className="grid grid-cols-2 gap-px bg-[var(--border-subtle)] sm:grid-cols-3 xl:grid-cols-6">
            <button
              type="button"
              onClick={() => onNavigateView('fragments')}
              className="flex min-w-0 flex-col items-start justify-between gap-1 bg-[var(--bg-surface)] px-3.5 py-3 text-left transition-colors hover:bg-[var(--bg-surface-tint)] focus-visible:outline-offset-[-2px]"
            >
              <span className="inline-flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--text-secondary)]">
                <FragmentCrystalIcon className="h-3.5 w-3.5 text-violet-700 dark:text-violet-300" />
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
              ref={wildToggleRef}
              type="button"
              aria-expanded={wildPanelOpen}
              aria-controls="hub-wild-artefacts-panel"
              onClick={() => setWildPanelOpen((open) => !open)}
              className={`flex min-w-0 flex-col items-start justify-between gap-1 px-3.5 py-3 text-left transition-colors focus-visible:outline-offset-[-2px] ${
                wildPanelOpen
                  ? 'bg-[var(--bg-surface-tint)]'
                  : 'bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-tint)]'
              }`}
            >
              <span className="flex w-full items-center justify-between gap-1 font-display text-[11px] font-bold uppercase leading-tight tracking-[0.05em] text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1.5">
                  <WildArtefactKeyIcon className="h-3.5 w-3.5 text-sky-700 dark:text-sky-300" />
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
              <span className="inline-flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--text-secondary)]">
                <LibraReticleIcon className="h-3.5 w-3.5 text-violet-700 dark:text-violet-300" />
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
              <span className="inline-flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--text-secondary)]">
                <ParadoxHourglassIcon className="h-3.5 w-3.5 text-violet-700 dark:text-violet-300" />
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
              <span className="inline-flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--text-secondary)]">
                <MogClockDialIcon className="h-3.5 w-3.5 text-sky-700 dark:text-sky-300" />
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
              <span className="inline-flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.05em] text-[var(--text-secondary)]">
                <SerendipityStarIcon className="h-3.5 w-3.5 text-amber-700 dark:text-amber-300" />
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

          <div
            id="hub-wild-artefacts-panel"
            hidden={!wildPanelOpen}
            className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface-tint)] p-4 sm:p-5"
          >
            {wildPanelOpen && (
              <>
              <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="flex items-center gap-2 font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                    <WildArtefactKeyIcon className="h-5 w-5 text-sky-700 dark:text-sky-300" />
                    All 10 Wild Artefacts &amp; Recommended Crystal Gates ({summary.wildDone}/
                    {summary.wildTotal})
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                    All ten Wild Artefacts are interchangeable across the ten blue Crystal Gates.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setWildPanelOpen(false);
                    wildToggleRef.current?.focus();
                  }}
                  aria-label="Hide Wild Artefacts checklist"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-violet-600 hover:text-[var(--text-primary)] dark:hover:border-violet-400"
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
              </>
            )}
          </div>
        </div>
      </section>

      {/* Main 2-Column Workspace Below Stage: Branching Time-Gate Matrix + Watch & Rules */}
      <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_316px] xl:items-start xl:gap-5">
        {/* Branching Time-Gate Matrix */}
        <section aria-labelledby="crux-matrix-heading" className="crux-panel min-w-0 space-y-4 p-4 sm:p-5">
          <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[var(--border-subtle)] pb-3.5">
            <div>
              <p className="crux-eyebrow">Historia Crux</p>
              <h2
                id="crux-matrix-heading"
                className="mt-1 flex items-center gap-2 font-display text-xl font-bold tracking-[0.02em] text-[var(--text-primary)] sm:text-2xl"
              >
                <HistoriaCruxGateIcon className="h-5 w-5 text-violet-700 dark:text-sky-300" />
                Episodes &amp; Time Gates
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
          <div className="space-y-2.5 rounded-[3px] border border-dashed border-[var(--border-crux)] bg-[var(--bg-surface-tint)] p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="crux-stamp crux-stamp-cyan">
                <ParadoxHourglassIcon className="h-3 w-3" />
                Episode 3 Split · 3A &amp; 3B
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

        {/* Right 316px Cutoff & Display Column */}
        <aside aria-label="One-time choice and display settings" className="mt-5 space-y-5 xl:mt-0">
          {/* Surface 3 (Moment Card) — One-Time Permanent Missable Callout */}
          <section
            aria-labelledby="steppe-spotlight-heading"
            className={`${steppeRewardRecorded ? 'crux-panel' : 'crux-cutoff-card'} space-y-3.5 p-4 sm:p-5`}
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="crux-eyebrow">One-Time Choice</p>
                {steppeRewardRecorded ? (
                  <span className="crux-stamp crux-stamp-emerald">
                    <Check className="h-3 w-3" aria-hidden="true" />
                    Recorded
                  </span>
                ) : (
                  <span className="crux-stamp crux-stamp-rose">Missable</span>
                )}
              </div>
              <h2
                id="steppe-spotlight-heading"
                className="font-display text-lg font-bold leading-snug tracking-[0.02em] text-[var(--text-primary)] sm:text-xl"
              >
                Archylte Steppe Choice
              </h2>

              <div className={`${steppeRewardRecorded ? 'callout-crystal' : 'callout-missable'} space-y-1.5 px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-primary)]`}>
                <p className={`flex items-center gap-1.5 font-era text-[11px] font-bold uppercase tracking-wide ${steppeRewardRecorded ? 'text-sky-900 dark:text-sky-300' : 'text-rose-900 dark:text-rose-200'}`}>
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Permanent — Gone Forever
                </p>
                <p className="text-[var(--text-secondary)]">
                  No Fragment, Enemy Report, or Trophy is permanently lost. Tipur&apos;s Sunny Live Trigger
                  (Ep. 3B) is the one-time conversation for <em>Mog&apos;s Clock</em> or{' '}
                  <em>Dragon Hide Backpack</em>. Save before speaking to Tipur.
                </p>
                {pickupChecks[TIPUR_CHOICE_ID] && !steppeRewardRecorded && (
                  <p className="font-semibold">Choice confirmed; record the reward cube after Faeryl.</p>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2 border-t border-[var(--border-subtle)] pt-3.5">
              <button
                type="button"
                aria-pressed={steppeReviewed}
                onClick={toggleSteppeReviewed}
                className={`inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-[3px] border px-3.5 py-2 text-xs font-semibold ${
                  steppeReviewed
                    ? 'border-emerald-600/45 bg-emerald-500/12 text-emerald-950 dark:border-emerald-400/45 dark:text-emerald-200'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-violet-600 hover:bg-[var(--bg-surface-tint)] dark:hover:border-violet-400'
                }`}
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                {steppeReviewed ? 'Warning reviewed' : 'Mark warning reviewed'}
              </button>

              <button
                type="button"
                onClick={onJumpSteppeChoice}
                className="inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-[3px] border border-[var(--border-crux)] bg-[var(--bg-surface-tint)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-violet-600 dark:hover:border-violet-400"
              >
                Jump to Steppe choice
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </section>

          {/* Edition & Display Settings */}
          <section
            aria-labelledby="edition-display-heading"
            className="crux-panel space-y-3.5 p-4 sm:p-5"
          >
            <div>
              <p className="crux-eyebrow">Guide Settings</p>
              <h2
                id="edition-display-heading"
                className="mt-1 font-display text-lg font-bold tracking-[0.02em] text-[var(--text-primary)] sm:text-xl"
              >
                Edition &amp; Display
              </h2>
            </div>

            <div className="divide-y divide-[var(--border-subtle)]">
              {/* Platform Selector */}
              <div className="space-y-2 pb-3.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--text-primary)]">
                    Game Edition
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    Trophies / Achievements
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
                            ? 'border-violet-700 bg-violet-600/12 text-violet-950 dark:border-sky-400/75 dark:bg-sky-400/14 dark:text-sky-100'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-crux)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <span className="truncate">{opt.label}</span>
                        <span className="font-mono text-[11px] font-medium opacity-85">{opt.count}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Spoiler Toggle */}
              <div className="space-y-2 py-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--text-primary)]">
                    Story Spoilers
                  </span>
                  <button
                    type="button"
                    aria-pressed={spoilerSafe}
                    onClick={() => updatePreferences({ spoilerSafe: !spoilerSafe })}
                    className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-[2px] border px-2.5 font-mono text-[11px] font-medium uppercase ${
                      spoilerSafe
                        ? 'border-[var(--border-subtle)] bg-[var(--bg-surface-tint)] text-[var(--text-primary)] hover:border-violet-600 dark:hover:border-violet-400'
                        : 'border-amber-700/45 bg-amber-500/12 text-amber-950 dark:border-amber-400/45 dark:text-amber-200'
                    }`}
                  >
                    {spoilerSafe ? (
                      <EyeOff className="h-3.5 w-3.5 text-violet-700 dark:text-violet-300" aria-hidden="true" />
                    ) : (
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {spoilerSafe ? 'Hidden' : 'Shown'}
                  </button>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  {spoilerSafe
                    ? 'Late-game bosses, eras, and endings stay hidden until revealed.'
                    : 'All late-game names and endings are shown.'}
                </p>
              </div>

              {/* Theme Toggle (instant repaint — no transition class) */}
              <div className="space-y-2 pt-3.5">
                <span className="block font-display text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--text-primary)]">
                  Appearance
                </span>
                <div
                  role="group"
                  aria-label="Select theme"
                  className="grid grid-cols-2 gap-1 rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-surface-tint)] p-1"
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
