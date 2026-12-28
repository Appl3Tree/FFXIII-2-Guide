import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Dna,
  Eye,
  EyeOff,
  GitBranch,
  Moon,
  Sparkles,
  Sun,
  Trophy,
  Wand2,
  X,
} from 'lucide-react';
import { STORY_EPISODES, WILD_ARTEFACTS } from '../../data/episodes';
import { STEPPE_REWARD_ID } from '../../data/rewardChecks';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { redactSpoilers } from '../../lib/spoiler';
import { parseRouteBookmark } from '../../lib/timelineRoute';
import type { ActiveView, GuidePlatform, StoryEpisode, TimelineEpisodeId } from '../../types/guide';
import { EraHorizonBanner } from '../svg/EraHorizonBanner';
import { CruxCheckbox } from '../ui/CruxCheckbox';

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
  const { state, isChecked, toggleChecked, updatePreferences } = useGuideProgress();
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
      ? 'bg-amber-600 dark:bg-amber-400'
      : meta.isComplete
        ? 'bg-emerald-600 dark:bg-emerald-400'
        : tone === 'branch'
          ? 'bg-sky-600 dark:bg-sky-400'
          : tone === 'postgame'
            ? 'bg-fuchsia-600 dark:bg-fuchsia-400'
            : 'bg-violet-600 dark:bg-violet-400';

    const codeColor = isActive
      ? 'text-amber-800 dark:text-amber-300'
      : meta.isComplete
        ? 'text-emerald-800 dark:text-emerald-300'
        : tone === 'branch'
          ? 'text-sky-800 dark:text-sky-300'
          : tone === 'postgame'
            ? 'text-fuchsia-800 dark:text-fuchsia-300'
            : 'text-violet-800 dark:text-violet-300';

    return (
      <button
        key={ep.id}
        type="button"
        onClick={() => onOpenEpisode(ep.id)}
        className={`group relative flex w-full flex-col justify-between overflow-hidden rounded-[3px] border py-3.5 pl-4 pr-3.5 text-left ${
          isActive
            ? 'border-amber-600/60 bg-amber-50/55 dark:border-amber-400/55 dark:bg-[#17122a]'
            : 'border-[#ddd6eb] bg-white hover:border-violet-500/55 hover:bg-violet-50/35 dark:border-violet-300/16 dark:bg-[#0e0b1f] dark:hover:border-violet-400/45 dark:hover:bg-[#15112c]'
        }`}
      >
        <span aria-hidden="true" className={`absolute inset-y-0 left-0 w-[2px] ${statusBar}`} />

        <div className="space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={`font-era text-[11px] font-bold uppercase tracking-[0.12em] ${codeColor}`}>
              {ep.episodeCode}
            </span>
            <div className="flex items-center gap-1.5">
              {hasBookmark && (
                <span
                  className="inline-flex items-center gap-1 rounded-[2px] border border-amber-600/40 bg-amber-500/10 px-1.5 py-0.5 font-era text-[10px] font-semibold uppercase tracking-wide text-amber-900 dark:border-amber-400/40 dark:text-amber-200"
                  title="Saved bookmark in this episode"
                >
                  <Bookmark className="h-3 w-3" aria-hidden="true" />
                  Saved
                </span>
              )}
              {isActive && (
                <span className="rounded-[2px] bg-amber-700 px-1.5 py-0.5 font-era text-[10px] font-bold uppercase tracking-wide text-white dark:bg-amber-400 dark:text-[#060510]">
                  Active
                </span>
              )}
            </div>
          </div>

          <h3 className="font-display text-xl font-bold leading-snug text-slate-950 group-hover:text-violet-900 dark:text-violet-50 dark:group-hover:text-amber-200">
            {meta.title}
          </h3>

          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {meta.erasVisited}
          </p>
        </div>

        <div className="mt-3.5 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-medium text-slate-600 dark:text-slate-300">
            <span className="tabular-nums">
              {meta.done}/{meta.total} milestones
            </span>
            <span className="inline-flex items-center gap-1 font-era font-semibold text-violet-800 dark:text-violet-300">
              {meta.isComplete ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  Cleared
                </>
              ) : (
                <>
                  Open
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </>
              )}
            </span>
          </div>
          <div className="h-1 w-full overflow-hidden bg-slate-200/85 dark:bg-violet-300/15">
            <div className={`h-full ${statusBar}`} style={{ width: `${meta.pct}%` }} />
          </div>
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
    <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_316px] xl:items-start xl:gap-5">
      {/* Left Main Column: Active Time Gate Hero + Telemetry + Branching Matrix */}
      <div className="min-w-0 space-y-5">
        {/* Signature Active Time Gate Hero + Attached 6-Cell Telemetry Bar */}
        <section className="crux-frame overflow-hidden">
          <EraHorizonBanner
            episodeId={activeEpisode.id}
            className="!rounded-none !border-x-0 !border-t-0"
          />

          <div className="space-y-4 p-4 sm:p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="crux-eyebrow">Historia Crux · Active Time Gate</p>
                  <span className="rounded-[2px] border border-amber-600/40 bg-amber-500/12 px-2 py-0.5 font-era text-[11px] font-bold uppercase tracking-wider text-amber-900 dark:border-amber-400/40 dark:text-amber-300">
                    {activeEpisode.episodeCode}
                  </span>
                </div>

                <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-slate-950 dark:text-violet-50 sm:text-4xl">
                  {spoilerSafe ? activeEpisode.safeTitle : activeEpisode.realTitle}
                </h2>

                <p className="max-w-2xl text-sm text-slate-700 dark:text-slate-300">
                  {redactSpoilers(activeEpisode.erasVisited, spoilerSafe)}
                </p>

                <div className="max-w-md pt-1">
                  <div className="mb-1.5 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                    <span className="font-medium">
                      Episode progress:{' '}
                      <strong className="tabular-nums text-slate-950 dark:text-violet-100">
                        {activeDone}/{activeTotal}
                      </strong>{' '}
                      milestones
                    </span>
                    <span className="font-era font-bold tabular-nums text-amber-800 dark:text-amber-300">
                      {activePct}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden bg-slate-200 dark:bg-violet-300/15">
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 via-violet-500 to-fuchsia-500"
                      style={{ width: `${activePct}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {bookmarkInActiveEpisode && bookmark ? (
                  <button
                    type="button"
                    onClick={() => onOpenEpisode(bookmark.episodeId, bookmark.anchorId)}
                    className="crux-chamfer-cta inline-flex min-h-11 items-center gap-2 border border-amber-800/30 bg-amber-700 px-5 py-2.5 font-era text-sm font-bold tracking-[0.02em] text-white shadow-sm hover:bg-amber-800 focus-visible:!outline-white dark:border-amber-300/40 dark:bg-amber-500 dark:text-[#060510] dark:hover:bg-amber-400 dark:focus-visible:!outline-[#060510]"
                  >
                    <Bookmark className="h-4 w-4" aria-hidden="true" />
                    Resume Saved Stop: {activeEpisode.episodeCode}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenEpisode(activeEpisode.id)}
                    className="crux-chamfer-cta inline-flex min-h-11 items-center gap-2 border border-amber-800/30 bg-amber-700 px-5 py-2.5 font-era text-sm font-bold tracking-[0.02em] text-white shadow-sm hover:bg-amber-800 focus-visible:!outline-white dark:border-amber-300/40 dark:bg-amber-500 dark:text-[#060510] dark:hover:bg-amber-400 dark:focus-visible:!outline-[#060510]"
                  >
                    Continue {activeEpisode.episodeCode}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}

                {bookmark && !bookmarkInActiveEpisode && bookmarkEpisode && (
                  <button
                    type="button"
                    onClick={() => onOpenEpisode(bookmark.episodeId, bookmark.anchorId)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-[3px] border border-violet-600/40 bg-violet-600/[0.08] px-4 py-2.5 text-sm font-semibold text-violet-900 hover:bg-violet-600/15 dark:border-violet-300/25 dark:bg-violet-400/10 dark:text-violet-100 dark:hover:bg-violet-400/20"
                  >
                    <Bookmark className="h-4 w-4 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                    Resume bookmark ({bookmarkEpisode.episodeCode})
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Attached 6-Cell Horizontal Telemetry Bar */}
          <div
            role="region"
            aria-label="Completion overview"
            className="border-t border-[#ddd6eb] dark:border-violet-300/16"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ebe6f4] bg-[#faf8fe] px-4 py-2 dark:border-violet-300/12 dark:bg-[#120e28] sm:px-6">
              <span className="font-era text-[11px] font-bold uppercase tracking-[0.12em] text-slate-700 dark:text-violet-200">
                Overall 100% Progress
              </span>
              <span className="font-era text-xs font-bold tabular-nums text-slate-950 dark:text-amber-200">
                {summary.overallDone}/{summary.overallTotal} ({overallDisplayPct}%)
              </span>
            </div>

            <div className="grid grid-cols-2 gap-px bg-[#ebe6f4] dark:bg-violet-300/12 sm:grid-cols-3 md:grid-cols-6">
              <button
                type="button"
                onClick={() => onNavigateView('fragments')}
                className="flex flex-col items-start justify-between gap-1 bg-white px-3 py-3 text-left hover:bg-violet-50/60 focus-visible:outline-offset-[-2px] dark:bg-[#0e0b1f] dark:hover:bg-[#15112c]"
              >
                <span className="inline-flex items-center gap-1 font-era text-[10px] font-bold uppercase tracking-[0.06em] text-amber-800 dark:text-amber-300">
                  <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
                  Fragments
                </span>
                <span className="font-display text-xl font-bold tabular-nums text-slate-950 dark:text-violet-50">
                  {summary.fragmentsDone}
                  <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                    /{summary.fragmentsTotal}
                  </span>
                </span>
              </button>

              <button
                type="button"
                aria-expanded={wildPanelOpen}
                aria-controls="hub-wild-artefacts-panel"
                onClick={() => setWildPanelOpen((open) => !open)}
                className={`flex flex-col items-start justify-between gap-1 px-3 py-3 text-left focus-visible:outline-offset-[-2px] ${
                  wildPanelOpen
                    ? 'bg-sky-50/85 dark:bg-[#161a36]'
                    : 'bg-white hover:bg-violet-50/60 dark:bg-[#0e0b1f] dark:hover:bg-[#15112c]'
                }`}
              >
                <span className="flex w-full items-start justify-between gap-1 font-era text-[10px] font-bold uppercase leading-tight tracking-[0.06em] text-sky-800 dark:text-sky-300">
                  <span className="inline-flex items-center gap-1">
                    <Compass className="h-3 w-3 shrink-0" aria-hidden="true" />
                    Wild Artefacts
                  </span>
                  {wildPanelOpen ? (
                    <ChevronUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  )}
                </span>
                <span className="font-display text-xl font-bold tabular-nums text-slate-950 dark:text-violet-50">
                  {summary.wildDone}
                  <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                    /{summary.wildTotal}
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateView('bestiary')}
                className="flex flex-col items-start justify-between gap-1 bg-white px-3 py-3 text-left hover:bg-violet-50/60 focus-visible:outline-offset-[-2px] dark:bg-[#0e0b1f] dark:hover:bg-[#15112c]"
              >
                <span className="inline-flex items-center gap-1 font-era text-[10px] font-bold uppercase tracking-[0.06em] text-violet-800 dark:text-violet-300">
                  <Dna className="h-3 w-3 shrink-0" aria-hidden="true" />
                  Bestiary
                </span>
                <span className="font-display text-xl font-bold tabular-nums text-slate-950 dark:text-violet-50">
                  {summary.bestiaryBaseDone}
                  <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                    /{summary.bestiaryBaseTotal}
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateView('paradox')}
                className="flex flex-col items-start justify-between gap-1 bg-white px-3 py-3 text-left hover:bg-violet-50/60 focus-visible:outline-offset-[-2px] dark:bg-[#0e0b1f] dark:hover:bg-[#15112c]"
              >
                <span className="inline-flex items-center gap-1 font-era text-[10px] font-bold uppercase tracking-[0.06em] text-fuchsia-800 dark:text-fuchsia-300">
                  <GitBranch className="h-3 w-3 shrink-0" aria-hidden="true" />
                  Endings
                </span>
                <span className="font-display text-xl font-bold tabular-nums text-slate-950 dark:text-violet-50">
                  {summary.paradoxDone}
                  <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                    /{summary.paradoxTotal}
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateView('paradox')}
                aria-label={`Fragment Skills: ${summary.skillsDone} of ${summary.skillsTotal}`}
                className="flex flex-col items-start justify-between gap-1 bg-white px-3 py-3 text-left hover:bg-violet-50/60 focus-visible:outline-offset-[-2px] dark:bg-[#0e0b1f] dark:hover:bg-[#15112c]"
              >
                <span className="inline-flex items-center gap-1 font-era text-[10px] font-bold uppercase tracking-[0.06em] text-violet-800 dark:text-violet-300">
                  <Wand2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                  Skills
                </span>
                <span className="font-display text-xl font-bold tabular-nums text-slate-950 dark:text-violet-50">
                  {summary.skillsDone}
                  <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                    /{summary.skillsTotal}
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateView('achievements')}
                className="flex flex-col items-start justify-between gap-1 bg-white px-3 py-3 text-left hover:bg-violet-50/60 focus-visible:outline-offset-[-2px] dark:bg-[#0e0b1f] dark:hover:bg-[#15112c]"
              >
                <span className="inline-flex items-center gap-1 font-era text-[10px] font-bold uppercase tracking-[0.05em] text-amber-800 dark:text-amber-300">
                  <Trophy className="h-3 w-3 shrink-0" aria-hidden="true" />
                  {achievementLabel}
                </span>
                <span className="font-display text-xl font-bold tabular-nums text-slate-950 dark:text-violet-50">
                  {achievementDone}
                  <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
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
                    <h3 className="font-display text-xl font-bold text-slate-950 dark:text-violet-50">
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

        {/* Branching Time-Gate Matrix */}
        <section aria-labelledby="crux-matrix-heading" className="crux-panel space-y-4 p-4 sm:p-5">
          <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#ebe6f4] pb-3.5 dark:border-violet-300/12">
            <div>
              <p className="crux-eyebrow">Time-Gate Matrix</p>
              <h2
                id="crux-matrix-heading"
                className="mt-1 font-display text-2xl font-bold text-slate-950 dark:text-violet-50 sm:text-3xl"
              >
                Branching Episodes &amp; Gates
              </h2>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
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
          <div className="space-y-2.5 rounded-[3px] border border-dashed border-sky-600/45 bg-sky-500/[0.04] p-3.5 dark:border-sky-400/35 dark:bg-sky-400/[0.04]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="inline-flex items-center gap-1.5 font-era text-[11px] font-bold uppercase tracking-[0.12em] text-sky-900 dark:text-sky-300">
                <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                Episode 3 Branching Fork · 3A &amp; 3B
              </p>
              <span className="text-xs text-slate-600 dark:text-slate-400">
                Complete both paths to converge at Episode 4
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
      </div>

      {/* Right 316px Watch & Rules Column */}
      <aside aria-label="Cutoff watch and guide rules" className="mt-5 space-y-5 xl:mt-0">
        {/* One-Time Cutoff Watch */}
        <section
          aria-labelledby="steppe-spotlight-heading"
          className="crux-frame space-y-3.5 border-amber-600/45 bg-amber-50/70 p-4 dark:border-amber-400/35 dark:bg-[#19121a] sm:p-5"
        >
          <div className="space-y-2">
            <p className="crux-eyebrow">One-Time Cutoff Watch</p>
            <div className="flex flex-wrap items-center gap-2">
              <h2
                id="steppe-spotlight-heading"
                className="font-display text-2xl font-bold leading-snug text-slate-950 dark:text-violet-50"
              >
                Archylte Steppe Choice
              </h2>
              {steppeRewardRecorded && (
                <span className="inline-flex items-center gap-1 rounded-[2px] border border-emerald-600/45 bg-emerald-500/14 px-2 py-0.5 font-era text-[11px] font-bold uppercase tracking-wide text-emerald-900 dark:border-emerald-400/45 dark:text-emerald-200">
                  <Check className="h-3 w-3" aria-hidden="true" />
                  Recorded
                </span>
              )}
            </div>

            <div className="callout-gold space-y-1.5 px-3.5 py-2.5 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
              <p className="flex items-center gap-1.5 font-era text-[11px] font-bold uppercase tracking-wide text-amber-900 dark:text-amber-300">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Tipur&apos;s Sunny Live Trigger (Ep. 3B)
              </p>
              <p>
                Every Fragment, Enemy Report, and Trophy can be recovered via Time Reversal —
                nothing locks 100% completion. Tipur&apos;s Sunny Archylte Steppe Live Trigger is
                the lone one-time conversation, setting his optional cosmetic cube (
                <em>Mog&apos;s Clock</em> vs. <em>Dragon Hide Backpack</em>). Save before speaking
                to Tipur.
              </p>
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
              className="mt-1 font-display text-2xl font-bold text-slate-950 dark:text-violet-50"
            >
              Edition &amp; Display
            </h2>
          </div>

          <div className="divide-y divide-[#ebe6f4] dark:divide-violet-300/12">
            {/* Platform Selector */}
            <div className="space-y-2 pb-3.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-violet-200">
                  Game Edition
                </span>
                <span className="text-[11px] text-slate-600 dark:text-slate-400">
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
                      className={`inline-flex min-h-9 items-center justify-between gap-1 rounded-[3px] border px-2.5 py-1.5 text-xs font-semibold ${
                        active
                          ? 'border-violet-700 bg-violet-700/12 text-violet-950 dark:border-amber-400/70 dark:bg-amber-400/14 dark:text-amber-100'
                          : 'border-[#ddd6eb] bg-white text-slate-700 hover:bg-violet-50/50 dark:border-violet-300/18 dark:bg-[#15112c] dark:text-slate-300 dark:hover:bg-[#1c163a]'
                      }`}
                    >
                      <span className="truncate">{opt.label}</span>
                      <span className="font-era text-[10px] opacity-80">{opt.count}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Spoiler Toggle */}
            <div className="space-y-2 py-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-violet-200">
                  Story Spoilers
                </span>
                <button
                  type="button"
                  aria-pressed={spoilerSafe}
                  onClick={() => updatePreferences({ spoilerSafe: !spoilerSafe })}
                  className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-[3px] border px-2.5 text-xs font-semibold ${
                    spoilerSafe
                      ? 'border-fuchsia-600/45 bg-fuchsia-500/12 text-fuchsia-950 dark:border-fuchsia-400/45 dark:text-fuchsia-200'
                      : 'border-amber-600/45 bg-amber-500/12 text-amber-950 dark:border-amber-400/45 dark:text-amber-200'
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
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {spoilerSafe
                  ? 'Late bosses, eras, and endings stay redacted.'
                  : 'All late-game names and endings are shown.'}
              </p>
            </div>

            {/* Theme Toggle (instant repaint — no transition class) */}
            <div className="space-y-2 pt-3.5">
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-violet-200">
                Appearance
              </span>
              <div
                role="group"
                aria-label="Select theme"
                className="grid grid-cols-2 gap-1 rounded-[3px] border border-[#ddd6eb] bg-[#faf8fe] p-1 dark:border-violet-300/20 dark:bg-[#120e28]"
              >
                <button
                  type="button"
                  aria-pressed={theme === 'dark'}
                  onClick={() => updatePreferences({ theme: 'dark' })}
                  className={`inline-flex min-h-9 items-center justify-center gap-1.5 rounded-[2px] border px-2 text-xs font-semibold ${
                    theme === 'dark'
                      ? 'border-violet-700 bg-violet-700 text-white dark:border-amber-400 dark:bg-amber-500 dark:text-[#060510]'
                      : 'border-transparent text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-violet-50'
                  }`}
                >
                  <Moon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Cosmic Dark
                </button>
                <button
                  type="button"
                  aria-pressed={theme === 'light'}
                  onClick={() => updatePreferences({ theme: 'light' })}
                  className={`inline-flex min-h-9 items-center justify-center gap-1.5 rounded-[2px] border px-2 text-xs font-semibold ${
                    theme === 'light'
                      ? 'border-violet-700 bg-violet-700 text-white'
                      : 'border-transparent text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-violet-50'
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
  );
}
