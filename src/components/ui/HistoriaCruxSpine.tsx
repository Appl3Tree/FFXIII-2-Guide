import {
  Download,
  Eye,
  EyeOff,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { STORY_EPISODES } from '../../data/episodes';
import type {
  ActiveView,
  GuidePlatform,
  StoryEpisode,
  TimelineEpisodeId,
} from '../../types/guide';
import { GameEmblemMark } from './GameEmblem';
import {
  EquipmentCrestIcon,
  FragmentCrystalIcon,
  HistoriaCruxGateIcon,
  LibraReticleIcon,
  MogClockDialIcon,
  MonsterCrystalIcon,
  ParadoxHourglassIcon,
  SerendipityStarIcon,
  TemporalDiamondCursor,
  type GameIconProps,
} from './GameIcons';
import { TemporalProgressBar } from './TemporalProgressBar';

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

  const compendiumItems: readonly {
    id: ActiveView;
    label: string;
    icon: ComponentType<GameIconProps>;
    badge?: string;
    active: boolean;
  }[] = [
    {
      id: 'crux',
      label: 'Historia Crux',
      icon: HistoriaCruxGateIcon,
      active: activeView === 'crux',
    },
    {
      id: 'walkthrough',
      label: 'Timeline',
      icon: MogClockDialIcon,
      active: activeView === 'walkthrough',
    },
    {
      id: 'fragments',
      label: 'Fragments',
      icon: FragmentCrystalIcon,
      badge: `${summary.fragmentsDone}/160`,
      active: activeView === 'fragments',
    },
    {
      id: 'paradox',
      label: 'Paradox',
      icon: ParadoxHourglassIcon,
      badge: `${summary.paradoxDone}/9`,
      active: activeView === 'paradox',
    },
    {
      id: 'crystarium',
      label: 'Crystarium',
      icon: MonsterCrystalIcon,
      active: activeView === 'crystarium',
    },
    {
      id: 'bestiary',
      label: 'Bestiary',
      icon: LibraReticleIcon,
      badge: `${summary.bestiaryBaseDone}/212`,
      active: activeView === 'bestiary',
    },
    {
      id: 'items',
      label: 'Items & Gear',
      icon: EquipmentCrestIcon,
      badge: '646',
      active: activeView === 'items',
    },
    {
      id: 'achievements',
      label: 'Trophies & DLC',
      icon: SerendipityStarIcon,
      badge: `${achDone}/${achTotal}`,
      active: activeView === 'achievements' || activeView === 'dlc',
    },
  ];

  const BrandHeading = isDesktop && activeView !== 'crux' ? 'h1' : 'span';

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
      ? 'bg-fuchsia-600 ring-2 ring-fuchsia-500/45 shadow-[0_0_8px_rgba(232,121,249,0.7)] dark:bg-cyan-300 dark:ring-fuchsia-400/65'
      : isComplete
        ? 'bg-emerald-600 ring-2 ring-emerald-500/25 dark:bg-emerald-400 dark:ring-emerald-400/30'
        : 'bg-violet-600/65 ring-1 ring-violet-500/35 dark:bg-violet-300/65 dark:ring-cyan-400/30';

    return (
      <li key={ep.id} className="relative">
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-1/2 h-[8px] w-[8px] -translate-y-1/2 rounded-full ${
            isBranch ? '-left-[16.5px]' : '-left-[18.5px]'
          } ${dotClass}`}
        />
        <button
          type="button"
          onClick={() => onOpenEpisode(ep.id)}
          aria-current={activeView === 'walkthrough' && isActive ? 'location' : undefined}
          title={`${ep.episodeCode}: ${title} (${done}/${total})`}
          data-active={isActive ? 'true' : undefined}
          className={`crux-menu-ribbon group flex w-full items-center justify-between gap-1.5 px-2 py-1.5 text-left ${
            isActive
              ? 'text-[var(--text-primary)] dark:text-violet-50'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] dark:hover:text-violet-50'
          }`}
        >
          <span className="flex min-w-0 flex-1 items-center gap-1.5">
            {isActive && <TemporalDiamondCursor className="h-3 w-3 shrink-0" />}
            <span className="flex min-w-0 flex-1 items-baseline gap-1.5">
              <span
                className={`shrink-0 font-mono text-[10px] font-medium uppercase tracking-[0.04em] ${
                  isActive
                    ? 'text-fuchsia-800 dark:text-cyan-300'
                    : isComplete
                      ? 'text-emerald-800 dark:text-emerald-400'
                      : 'text-[var(--text-muted)]'
                }`}
              >
                {code}
              </span>
              <span className="truncate text-xs font-medium leading-tight">{title}</span>
            </span>
          </span>
          <span
            className={`shrink-0 font-mono text-[10px] font-medium tabular-nums ${
              isComplete
                ? 'text-emerald-800 dark:text-emerald-400'
                : isActive
                  ? 'text-fuchsia-800 dark:text-fuchsia-300'
                  : 'text-[var(--text-muted)]'
            }`}
          >
            {done}/{total}
          </span>
        </button>
      </li>
    );
  };

  return (
    <div className="crux-spine-shell flex h-full min-h-0 flex-col text-[var(--text-primary)]">
      {/* Top 2px Historia Crux Temporal Rift Hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full shrink-0 bg-gradient-to-r from-[var(--accent-magenta)] via-[var(--accent-violet)] to-[var(--accent-cyan)]"
      />

      {/* Brand Block */}
      <div className="shrink-0 border-b border-[var(--border-crux-subtle)] px-3.5 py-3.5">
        <div className="flex items-center justify-between gap-1.5">
          <BrandHeading
            className={`min-w-0 flex-1 font-display font-bold leading-tight tracking-[0.04em] text-[var(--text-primary)] ${
              onCloseDrawer ? 'text-[12px]' : 'text-[12.5px]'
            }`}
          >
            <button
              type="button"
              onClick={() => onNavigate('crux')}
              className="group inline-flex max-w-full items-center gap-2 rounded-[2px] text-left transition-colors hover:text-violet-800 dark:hover:text-cyan-300"
            >
              <GameEmblemMark size={onCloseDrawer ? 34 : 38} />
              <span className="min-w-0">
                <span className="block whitespace-nowrap">FF XIII-2 GUIDE</span>
                <span className="mt-0.5 block font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-fuchsia-800 dark:text-cyan-400">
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
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border border-[var(--border-crux)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-fuchsia-600 hover:text-[var(--text-primary)] dark:hover:border-cyan-400"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Overall 100% completion luminous temporal segmented bar */}
        <div className="mt-3">
          <div className="mb-1.5 flex items-center justify-between gap-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.06em]">
            <span className="tabular-nums text-[var(--text-secondary)]">
              {summary.overallDone}/{summary.overallTotal} Synced
            </span>
            <span className="tabular-nums text-fuchsia-800 dark:text-cyan-300">
              {overallPercentFloored}%
            </span>
          </div>
          <TemporalProgressBar
            percent={summary.overallPercent}
            label="Overall FFXIII-2 100% completion"
            size="md"
          />
        </div>
      </div>

      {/* Scrollable Spine Interior: Translucent Bevelled FFXIII-2 Main Menu Ribbons + Live Time Gates Rail */}
      <div className="min-h-0 flex-1 overflow-y-auto px-2.5 py-3">
        <div>
          <div className="mb-2 px-1.5">
            <div className="flex items-center justify-between gap-2">
              <p className="font-display text-[9.5px] font-bold uppercase tracking-[0.2em] text-[var(--text-primary)]">
                Main Menu
              </p>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Crux
              </span>
            </div>
            <div aria-hidden="true" className="crux-hud-line-left mt-1 w-full" />
          </div>

          <nav aria-label="Guide sections" className="space-y-1">
            {compendiumItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-active={item.active ? 'true' : undefined}
                  aria-current={item.active ? 'page' : undefined}
                  onClick={() => onNavigate(item.id)}
                  className={`crux-menu-ribbon group flex w-full items-center justify-between gap-1.5 px-2 py-2 text-left font-display text-[11px] font-semibold uppercase tracking-[0.055em] focus-visible:outline-offset-[-2px] ${
                    item.active
                      ? 'text-[var(--text-primary)] dark:text-violet-50'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] dark:hover:text-violet-50'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-4 w-3.5 shrink-0 items-center justify-center transition-opacity ${
                        item.active
                          ? 'opacity-100'
                          : 'opacity-0 group-hover:opacity-65 group-focus-visible:opacity-75'
                      }`}
                    >
                      <TemporalDiamondCursor className="h-3.5 w-3.5" />
                    </span>

                    <span className="crux-orbital-badge shrink-0">
                      <Icon
                        className={`h-3.5 w-3.5 ${
                          item.active
                            ? 'text-fuchsia-700 dark:text-cyan-300'
                            : 'text-[var(--text-muted)] group-hover:text-violet-700 dark:group-hover:text-fuchsia-300'
                        }`}
                      />
                    </span>

                    <span className="truncate">{item.label}</span>
                  </span>

                  {item.badge && (
                    <span
                      className={`shrink-0 font-mono text-[10px] font-medium tabular-nums ${
                        item.active
                          ? 'text-fuchsia-800 dark:text-cyan-300'
                          : 'text-[var(--text-muted)]'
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
        <div className="mt-4 pt-2">
          <div className="mb-2 px-1.5">
            <div className="flex items-center justify-between gap-2">
              <p className="font-display text-[9.5px] font-bold uppercase tracking-[0.2em] text-[var(--text-primary)]">
                Time Gates
              </p>
              <span className="font-mono text-[10px] font-medium tabular-nums text-[var(--text-muted)]">
                {summary.stepsDone}/{summary.stepsTotal}
              </span>
            </div>
            <div aria-hidden="true" className="crux-hud-line-left mt-1 w-full" />
          </div>

          <ol
            aria-label="Historia Crux Time Gates"
            className="relative ml-2 space-y-0.5 border-l border-violet-600/45 pl-3.5 dark:border-cyan-400/35"
          >
            {TIME_GATE_RAIL.map((node) =>
              node.kind === 'single' ? (
                renderEpisodeRow(node.episode, false)
              ) : (
                <li key="branch-ep-03" className="relative py-0.5">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-[14px] top-1/2 h-px w-[24px] bg-violet-600/45 dark:bg-cyan-400/35"
                  />
                  <ol
                    aria-label="Episode 3 branching gates"
                    className="relative ml-2.5 space-y-0.5 border-l border-sky-700/50 pl-3 dark:border-cyan-400/45"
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
      <div className="shrink-0 border-t border-[var(--border-crux-subtle)] bg-[var(--bg-spine)] px-3 py-2.5">
        <button
          type="button"
          aria-pressed={spoilerSafe}
          onClick={onToggleSpoiler}
          title="Toggle story spoiler redaction"
          className={`flex h-9 w-full items-center justify-between gap-2 rounded-[2px] border px-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.04em] transition-colors ${
            spoilerSafe
              ? 'border-fuchsia-700/50 bg-fuchsia-600/10 text-fuchsia-950 hover:bg-fuchsia-600/16 dark:border-fuchsia-400/45 dark:text-fuchsia-200 dark:hover:bg-fuchsia-400/18'
              : 'border-amber-700/55 bg-amber-500/14 text-amber-950 hover:bg-amber-500/20 dark:border-amber-400/50 dark:text-amber-200 dark:hover:bg-amber-400/20'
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
            className={`h-2 w-2 rounded-full ${
              spoilerSafe ? 'bg-fuchsia-700 dark:bg-fuchsia-400' : 'bg-amber-700 dark:bg-amber-400'
            }`}
          />
        </button>

        <div className="mt-1.5 grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`${theme === 'dark' ? 'Cosmic Dark' : 'Astral Light'} — switch to ${theme === 'dark' ? 'Astral Light' : 'Cosmic Dark'} mode`}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-[2px] border border-[var(--border-crux)] bg-[var(--bg-surface)] px-2 font-mono text-[10.5px] font-medium text-[var(--text-primary)] transition-colors hover:border-fuchsia-600 hover:bg-violet-50/70 dark:hover:border-cyan-400 dark:hover:bg-[#18133a]"
          >
            {theme === 'dark' ? (
              <Moon className="h-3.5 w-3.5 shrink-0 text-cyan-400" aria-hidden="true" />
            ) : (
              <Sun className="h-3.5 w-3.5 shrink-0 text-fuchsia-700" aria-hidden="true" />
            )}
            <span className="truncate">{theme === 'dark' ? 'Void Dark' : 'Astral Light'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenBackup}
            aria-label="Backup and restore progress"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-[2px] border border-[var(--border-crux)] bg-[var(--bg-surface)] px-2 font-mono text-[10.5px] font-medium text-[var(--text-primary)] transition-colors hover:border-fuchsia-600 hover:bg-violet-50/70 dark:hover:border-cyan-400 dark:hover:bg-[#18133a]"
          >
            <Download className="h-3.5 w-3.5 shrink-0 text-violet-700 dark:text-fuchsia-300" aria-hidden="true" />
            <span>Backup</span>
          </button>
        </div>
      </div>
    </div>
  );
}
