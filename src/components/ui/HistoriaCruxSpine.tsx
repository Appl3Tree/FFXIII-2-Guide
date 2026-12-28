import {
  Compass,
  Dna,
  Download,
  Eye,
  EyeOff,
  GitBranch,
  Layers,
  Moon,
  Orbit,
  ShoppingBag,
  Sparkles,
  Sun,
  Trophy,
  X,
} from 'lucide-react';
import { STORY_EPISODES } from '../../data/episodes';
import type {
  ActiveView,
  GuidePlatform,
  StoryEpisode,
  TimelineEpisodeId,
} from '../../types/guide';
import { HistoriaCruxCrest } from '../svg/HistoriaCruxCrest';

export interface SpineProgressSummary {
  overallDone: number;
  overallTotal: number;
  overallPercent: number;
  stepsDone: number;
  stepsTotal: number;
  fragmentsDone: number;
  paradoxDone: number;
  bestiaryBaseDone: number;
  achievementsDone: number;
  achievementsTotal: number;
  ps3AchievementsDone: number;
  ps3AchievementsTotal: number;
}

export interface HistoriaCruxSpineProps {
  activeView: ActiveView;
  activeEpisodeId: TimelineEpisodeId;
  summary: SpineProgressSummary;
  checked: Record<string, true>;
  platform: GuidePlatform;
  spoilerSafe: boolean;
  theme: 'dark' | 'light';
  isDesktop?: boolean;
  onNavigate: (view: ActiveView) => void;
  onOpenEpisode: (episodeId: TimelineEpisodeId) => void;
  onToggleSpoiler: () => void;
  onToggleTheme: () => void;
  onOpenBackup: () => void;
  onCloseDrawer?: () => void;
}

const EPISODE_SHORT_CODE: Record<TimelineEpisodeId, string> = {
  'ep-01': 'Ep. 1',
  'ep-02': 'Ep. 2',
  'ep-03a': '3A',
  'ep-03b': '3B',
  'ep-04': 'Ep. 4',
  'ep-05': 'Ep. 5',
  'ep-06': 'Ep. 6',
  'ep-postgame': 'Postgame',
};

type TimeGateRailNode =
  | { kind: 'single'; episode: StoryEpisode }
  | { kind: 'branch'; episodes: StoryEpisode[] };

const TIME_GATE_RAIL: readonly TimeGateRailNode[] = (() => {
  const nodes: TimeGateRailNode[] = [];
  const branchPair: StoryEpisode[] = [];
  for (const ep of STORY_EPISODES) {
    if (ep.id === 'ep-03a' || ep.id === 'ep-03b') {
      branchPair.push(ep);
      if (branchPair.length === 2) {
        nodes.push({ kind: 'branch', episodes: [...branchPair] });
      }
    } else {
      nodes.push({ kind: 'single', episode: ep });
    }
  }
  return nodes;
})();

export function HistoriaCruxSpine({
  activeView,
  activeEpisodeId,
  summary,
  checked,
  platform,
  spoilerSafe,
  theme,
  isDesktop = false,
  onNavigate,
  onOpenEpisode,
  onToggleSpoiler,
  onToggleTheme,
  onOpenBackup,
  onCloseDrawer,
}: HistoriaCruxSpineProps) {
  const isPs3 = platform === 'ps3';
  const achDone = isPs3 ? summary.ps3AchievementsDone : summary.achievementsDone;
  const achTotal = isPs3 ? summary.ps3AchievementsTotal : summary.achievementsTotal;
  const overallPercentFloored = Math.floor(summary.overallPercent);
  const progressWidth = `${Math.min(100, Math.max(0, summary.overallPercent))}%`;

  const compendiumItems: readonly {
    id: ActiveView;
    label: string;
    icon: typeof Compass;
    badge?: string;
    active: boolean;
  }[] = [
    {
      id: 'crux',
      label: 'Historia Crux',
      icon: Orbit,
      active: activeView === 'crux',
    },
    {
      id: 'walkthrough',
      label: 'Timeline',
      icon: Compass,
      active: activeView === 'walkthrough',
    },
    {
      id: 'fragments',
      label: 'Fragments',
      icon: Sparkles,
      badge: `${summary.fragmentsDone}/160`,
      active: activeView === 'fragments',
    },
    {
      id: 'paradox',
      label: 'Paradox',
      icon: GitBranch,
      badge: `${summary.paradoxDone}/9`,
      active: activeView === 'paradox',
    },
    {
      id: 'crystarium',
      label: 'Crystarium',
      icon: Layers,
      active: activeView === 'crystarium',
    },
    {
      id: 'bestiary',
      label: 'Bestiary',
      icon: Dna,
      badge: `${summary.bestiaryBaseDone}/212`,
      active: activeView === 'bestiary',
    },
    {
      id: 'items',
      label: 'Items & Gear',
      icon: ShoppingBag,
      badge: '646',
      active: activeView === 'items',
    },
    {
      id: 'achievements',
      label: 'Trophies & DLC',
      icon: Trophy,
      badge: `${achDone}/${achTotal}`,
      active: activeView === 'achievements' || activeView === 'dlc',
    },
  ];

  const BrandHeading = isDesktop ? 'h1' : 'span';

  const renderEpisodeRow = (ep: StoryEpisode, isBranch: boolean) => {
    const total = ep.steps.length;
    let done = 0;
    for (const step of ep.steps) {
      if (Object.prototype.hasOwnProperty.call(checked, step.id)) done += 1;
    }
    const isComplete = total > 0 && done === total;
    const isActive = ep.id === activeEpisodeId;
    const title = spoilerSafe ? ep.safeTitle : ep.realTitle;
    const code = EPISODE_SHORT_CODE[ep.id];

    const dotClass = isActive
      ? 'bg-amber-500 ring-2 ring-amber-500/30 dark:bg-amber-400 dark:ring-amber-400/35'
      : isComplete
        ? 'bg-emerald-500 dark:bg-emerald-400'
        : 'bg-violet-400/50 dark:bg-violet-300/45';

    return (
      <li key={ep.id} className="relative">
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-1/2 h-[9px] w-[9px] -translate-y-1/2 rounded-full ${
            isBranch ? '-left-[17px]' : '-left-[19px]'
          } ${dotClass}`}
        />
        <button
          type="button"
          onClick={() => onOpenEpisode(ep.id)}
          aria-current={activeView === 'walkthrough' && isActive ? 'location' : undefined}
          title={`${ep.episodeCode}: ${title} (${done}/${total})`}
          className={`group flex w-full items-center justify-between gap-2 rounded-[2px] px-2 py-1.5 text-left transition-colors ${
            isActive
              ? 'bg-violet-700/[0.08] text-slate-950 dark:bg-amber-400/[0.09] dark:text-violet-50'
              : 'text-slate-700 hover:bg-violet-700/[0.05] hover:text-slate-950 dark:text-slate-300 dark:hover:bg-violet-300/[0.07] dark:hover:text-violet-50'
          }`}
        >
          <span className="min-w-0 flex-1">
            <span className="flex items-baseline gap-1.5">
              <span
                className={`shrink-0 font-era text-[10px] font-bold uppercase tracking-[0.08em] ${
                  isActive
                    ? 'text-violet-700 dark:text-amber-400'
                    : isComplete
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-slate-500 dark:text-violet-300/70'
                }`}
              >
                {code}
              </span>
              <span className="truncate text-xs font-medium leading-tight">{title}</span>
            </span>
          </span>
          <span
            className={`shrink-0 font-era text-[10px] font-semibold tabular-nums ${
              isComplete
                ? 'text-emerald-700 dark:text-emerald-400'
                : isActive
                  ? 'text-violet-800 dark:text-amber-300'
                  : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {done}/{total}
          </span>
        </button>
      </li>
    );
  };

  return (
    <div className="flex h-full min-h-0 flex-col bg-[var(--bg-spine)] text-[var(--text-primary)]">
      {/* Top 2px Historia Crux astrolabe hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full shrink-0 bg-gradient-to-r from-[var(--accent-gold)] via-[var(--accent-violet)] to-[var(--accent-magenta)]"
      />

      {/* Brand Block */}
      <div className="shrink-0 border-b border-[#ddd6eb] px-3.5 py-3.5 dark:border-violet-300/14">
        <div className="flex items-center justify-between gap-1.5">
          <BrandHeading
            className={`min-w-0 flex-1 font-display font-bold leading-tight tracking-[0.02em] text-slate-950 dark:text-violet-50 ${
              onCloseDrawer ? 'text-[14px]' : 'text-[16px]'
            }`}
          >
            <button
              type="button"
              onClick={() => onNavigate('crux')}
              className="group inline-flex max-w-full items-center gap-2 rounded-[3px] text-left transition-colors hover:text-violet-800 dark:hover:text-amber-200"
            >
              <HistoriaCruxCrest size={onCloseDrawer ? 30 : 36} />
              <span className="min-w-0">
                <span className="block whitespace-nowrap">FINAL FANTASY XIII-2</span>
                <span className="mt-0.5 block font-era text-[10px] font-bold uppercase tracking-[0.2em] text-violet-700 dark:text-amber-400/90">
                  HISTORIA CRUX
                </span>
              </span>
            </button>
          </BrandHeading>

          {onCloseDrawer && (
            <button
              type="button"
              data-drawer-initial-focus
              onClick={onCloseDrawer}
              aria-label="Close navigation menu"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] border border-[#ddd6eb] bg-white text-slate-600 transition-colors hover:border-violet-500/60 hover:text-slate-950 dark:border-violet-300/20 dark:bg-[#0e0b1f] dark:text-violet-200 dark:hover:border-amber-400/50 dark:hover:text-violet-50"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Overall 100% completion linear bar */}
        <div className="mt-3">
          <div className="flex items-center justify-between gap-2 font-era text-[10px] font-bold uppercase tracking-[0.12em]">
            <span className="tabular-nums text-slate-600 dark:text-violet-200/75">
              {summary.overallDone}/{summary.overallTotal} Complete
            </span>
            <span className="tabular-nums text-violet-800 dark:text-amber-400">
              {overallPercentFloored}%
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Overall FFXIII-2 100% completion"
            aria-valuenow={overallPercentFloored}
            aria-valuemin={0}
            aria-valuemax={100}
            className="mt-1.5 h-[3px] w-full overflow-hidden bg-violet-950/12 dark:bg-violet-300/15"
          >
            <div
              className="h-full bg-gradient-to-r from-[var(--accent-gold)] via-[var(--accent-violet)] to-[var(--accent-magenta)] transition-[width] duration-300"
              style={{ width: progressWidth }}
            />
          </div>
        </div>
      </div>

      {/* Scrollable Spine Interior: Compendium Nav + Live Time Gates Rail */}
      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
        <div>
          <p className="px-2 pb-1.5 font-era text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-violet-300/60">
            Compendium
          </p>
          <nav aria-label="Guide sections" className="space-y-0.5">
            {compendiumItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={item.active ? 'page' : undefined}
                  onClick={() => onNavigate(item.id)}
                  className={`flex w-full items-center justify-between gap-2 border-l-2 px-2.5 py-2 text-left font-era text-[12.5px] font-bold tracking-[0.02em] transition-colors focus-visible:outline-offset-[-2px] ${
                    item.active
                      ? 'border-violet-700 bg-violet-700/[0.08] text-slate-950 dark:border-amber-400 dark:bg-amber-400/[0.09] dark:text-violet-50'
                      : 'border-transparent text-slate-700 hover:border-violet-500/40 hover:bg-violet-700/[0.04] hover:text-slate-950 dark:text-slate-300 dark:hover:border-violet-300/35 dark:hover:bg-violet-300/[0.06] dark:hover:text-violet-50'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <Icon
                      className={`h-3.5 w-3.5 shrink-0 ${
                        item.active
                          ? 'text-violet-700 dark:text-amber-400'
                          : 'text-slate-500 dark:text-violet-300/65'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge && (
                    <span
                      className={`shrink-0 font-era text-[10.5px] font-semibold tabular-nums ${
                        item.active
                          ? 'text-violet-800 dark:text-amber-300'
                          : 'text-slate-500 dark:text-violet-300/65'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Live Vertical Time Gates Rail */}
        <div className="mt-4 border-t border-[#ddd6eb] pt-3.5 dark:border-violet-300/14">
          <div className="flex items-center justify-between gap-2 px-2 pb-2">
            <p className="font-era text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-violet-300/60">
              Time Gates
            </p>
            <span className="font-era text-[10px] font-semibold tabular-nums text-slate-500 dark:text-violet-300/65">
              {summary.stepsDone}/{summary.stepsTotal}
            </span>
          </div>

          <ol
            aria-label="Historia Crux Time Gates"
            className="relative ml-2 space-y-0.5 border-l border-violet-500/30 pl-3.5 dark:border-violet-300/25"
          >
            {TIME_GATE_RAIL.map((node) =>
              node.kind === 'single' ? (
                renderEpisodeRow(node.episode, false)
              ) : (
                <li key="branch-ep-03" className="relative py-0.5">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-[14px] top-1/2 h-px w-[24px] bg-violet-500/30 dark:bg-violet-300/25"
                  />
                  <ol
                    aria-label="Episode 3 branching gates"
                    className="relative ml-2.5 space-y-0.5 border-l border-violet-500/30 pl-3 dark:border-violet-300/25"
                  >
                    {node.episodes.map((ep) => renderEpisodeRow(ep, true))}
                  </ol>
                </li>
              ),
            )}
          </ol>
        </div>
      </div>

      {/* Pinned Bottom Utility Strip */}
      <div className="shrink-0 border-t border-[#ddd6eb] bg-[var(--bg-spine)] px-3 py-2.5 dark:border-violet-300/16">
        <button
          type="button"
          aria-pressed={spoilerSafe}
          onClick={onToggleSpoiler}
          title="Toggle story spoiler redaction"
          className={`flex h-8 w-full items-center justify-between gap-2 rounded-[3px] border px-2.5 font-era text-[11px] font-bold tracking-[0.04em] transition-colors ${
            spoilerSafe
              ? 'border-fuchsia-600/40 bg-fuchsia-500/10 text-fuchsia-950 hover:bg-fuchsia-500/15 dark:border-fuchsia-400/40 dark:text-fuchsia-200 dark:hover:bg-fuchsia-400/15'
              : 'border-amber-600/45 bg-amber-500/12 text-amber-950 hover:bg-amber-500/18 dark:border-amber-400/45 dark:text-amber-200 dark:hover:bg-amber-400/18'
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            {spoilerSafe ? (
              <EyeOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>{spoilerSafe ? 'Spoilers: Safe' : 'Spoilers: Shown'}</span>
          </span>
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${
              spoilerSafe ? 'bg-fuchsia-600 dark:bg-fuchsia-400' : 'bg-amber-600 dark:bg-amber-400'
            }`}
          />
        </button>

        <div className="mt-1.5 grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`${theme === 'dark' ? 'Cosmic Dark' : 'Astral Light'} — switch to ${theme === 'dark' ? 'Astral Light' : 'Cosmic Dark'} mode`}
            className="inline-flex h-8 items-center justify-center gap-1.5 rounded-[3px] border border-[#ddd6eb] bg-white px-2 font-era text-[11px] font-bold text-slate-800 transition-colors hover:border-violet-500/60 hover:bg-violet-50/70 dark:border-violet-300/20 dark:bg-[#0e0b1f] dark:text-violet-100 dark:hover:border-amber-400/50 dark:hover:bg-[#15112c]"
          >
            {theme === 'dark' ? (
              <Moon className="h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />
            ) : (
              <Sun className="h-3.5 w-3.5 shrink-0 text-violet-700" aria-hidden="true" />
            )}
            <span className="truncate">{theme === 'dark' ? 'Cosmic Dark' : 'Astral Light'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenBackup}
            aria-label="Backup and restore progress"
            className="inline-flex h-8 items-center justify-center gap-1.5 rounded-[3px] border border-[#ddd6eb] bg-white px-2 font-era text-[11px] font-bold text-slate-800 transition-colors hover:border-violet-500/60 hover:bg-violet-50/70 dark:border-violet-300/20 dark:bg-[#0e0b1f] dark:text-violet-100 dark:hover:border-amber-400/50 dark:hover:bg-[#15112c]"
          >
            <Download className="h-3.5 w-3.5 shrink-0 text-violet-700 dark:text-violet-300" aria-hidden="true" />
            <span>Backup</span>
          </button>
        </div>
      </div>
    </div>
  );
}
