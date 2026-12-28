import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUp,
  Cloud,
  CloudOff,
  Compass,
  Dna,
  Download,
  Eye,
  EyeOff,
  GitBranch,
  Layers,
  Moon,
  Orbit,
  Search,
  ShoppingBag,
  Sparkles,
  Sun,
  Swords,
  Trophy,
} from 'lucide-react';
import { HistoriaCruxCrest } from './components/svg/HistoriaCruxCrest';
import { ProgressRing } from './components/ui/ProgressRing';
import { ViewBoundary } from './components/ui/ViewBoundary';
import type { BestiaryJump } from './components/views/BestiaryView';
import type { CrystariumJump } from './components/views/CrystariumPackView';
import type { DlcJump } from './components/views/DlcView';
import type { FragmentJump } from './components/views/FragmentsView';
import { HistoriaCruxHubView } from './components/views/HistoriaCruxHubView';
import type { ItemsJump } from './components/views/ItemsView';
import type { ParadoxJump } from './components/views/ParadoxView';
import type {
  RouteReturnPoint,
  RouteScope,
  WalkthroughJump,
} from './components/views/WalkthroughView';
import { getProgressSummary } from './data/progressIds';
import { STEPPE_REWARD_ID } from './data/rewardChecks';
import { loadEpisodeSections } from './data/walkthrough/loader';
import { useGuideProgress } from './hooks/useGuideProgress';
import { routeBeatId, type TimelinePosition, type TimelineReference } from './lib/timelineRoute';
import type { ActiveView, SearchResultItem, TimelineEpisodeId } from './types/guide';

const AuthSyncModal = lazy(() =>
  import('./components/ui/AuthSyncModal').then((m) => ({ default: m.AuthSyncModal })),
);
const BackupModal = lazy(() =>
  import('./components/ui/BackupModal').then((m) => ({ default: m.BackupModal })),
);
const CommandPalette = lazy(() =>
  import('./components/ui/CommandPalette').then((m) => ({ default: m.CommandPalette })),
);
const SyncConflictModal = lazy(() =>
  import('./components/ui/SyncConflictModal').then((m) => ({
    default: m.SyncConflictModal,
  })),
);

const WalkthroughView = lazy(() =>
  import('./components/views/WalkthroughView').then((m) => ({ default: m.WalkthroughView })),
);
const FragmentsView = lazy(() =>
  import('./components/views/FragmentsView').then((m) => ({ default: m.FragmentsView })),
);
const ParadoxView = lazy(() =>
  import('./components/views/ParadoxView').then((m) => ({ default: m.ParadoxView })),
);
const CrystariumPackView = lazy(() =>
  import('./components/views/CrystariumPackView').then((m) => ({
    default: m.CrystariumPackView,
  })),
);
const BestiaryView = lazy(() =>
  import('./components/views/BestiaryView').then((m) => ({ default: m.BestiaryView })),
);
const ItemsView = lazy(() =>
  import('./components/views/ItemsView').then((m) => ({ default: m.ItemsView })),
);
const DlcView = lazy(() =>
  import('./components/views/DlcView').then((m) => ({ default: m.DlcView })),
);
const AchievementsView = lazy(() =>
  import('./components/views/AchievementsView').then((m) => ({
    default: m.AchievementsView,
  })),
);

const NAV_TABS: readonly {
  id: ActiveView;
  label: string;
  shortLabel: string;
  icon: typeof Compass;
  matches: (view: ActiveView) => boolean;
}[] = [
  { id: 'crux', label: 'Historia Crux', shortLabel: 'Crux', icon: Orbit, matches: (v) => v === 'crux' },
  { id: 'walkthrough', label: 'Timeline', shortLabel: 'Timeline', icon: Compass, matches: (v) => v === 'walkthrough' },
  { id: 'fragments', label: 'Fragments', shortLabel: 'Fragments', icon: Sparkles, matches: (v) => v === 'fragments' },
  { id: 'paradox', label: 'Paradox', shortLabel: 'Paradox', icon: GitBranch, matches: (v) => v === 'paradox' },
  { id: 'crystarium', label: 'Crystarium', shortLabel: 'Crystarium', icon: Layers, matches: (v) => v === 'crystarium' },
  { id: 'bestiary', label: 'Bestiary', shortLabel: 'Bestiary', icon: Dna, matches: (v) => v === 'bestiary' },
  { id: 'items', label: 'Items', shortLabel: 'Items', icon: ShoppingBag, matches: (v) => v === 'items' },
  {
    id: 'achievements',
    label: 'DLC & Trophies',
    shortLabel: 'Trophies',
    icon: Trophy,
    matches: (v) => v === 'achievements' || v === 'dlc',
  },
];

function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => {
        const reduced = Boolean(
          window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
        );
        document.getElementById('main-content')?.focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      }}
      aria-label="Scroll back to top"
      className="fixed bottom-5 right-5 z-30 inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#ddd6eb] bg-white px-3.5 py-2 font-era text-xs font-bold text-slate-900 shadow-lg hover:border-violet-500/60 hover:bg-violet-50 dark:border-violet-300/25 dark:bg-[#15112c] dark:text-violet-100 dark:hover:border-amber-400/50"
    >
      <ArrowUp className="h-3.5 w-3.5 text-violet-700 dark:text-amber-400" aria-hidden="true" />
      Top
    </button>
  );
}

export function App() {
  const { state, user, firebaseEnabled, syncStatus, syncError, conflict, updatePreferences } =
    useGuideProgress();
  const [activeView, setActiveView] = useState<ActiveView>('crux');
  const [walkJump, setWalkJump] = useState<WalkthroughJump | null>(null);
  const [fragJump, setFragJump] = useState<FragmentJump | null>(null);
  const [paradoxJump, setParadoxJump] = useState<ParadoxJump | null>(null);
  const [crystariumJump, setCrystariumJump] = useState<CrystariumJump | null>(null);
  const [bestiaryJump, setBestiaryJump] = useState<BestiaryJump | null>(null);
  const [itemsJump, setItemsJump] = useState<ItemsJump | null>(null);
  const [dlcJump, setDlcJump] = useState<DlcJump | null>(null);
  const [achJump, setAchJump] = useState<{ achievementId: string; nonce: number } | null>(null);
  const [returnTarget, setReturnTarget] = useState<TimelinePosition | null>(null);
  const [routeReturn, setRouteReturn] = useState<RouteReturnPoint>();
  const [routeScope, setRouteScope] = useState<RouteScope>('all');

  const [searchOpen, setSearchOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [backupOpen, setBackupOpen] = useState(false);
  const activeModal = conflict
    ? 'conflict'
    : searchOpen
      ? 'search'
      : authOpen
        ? 'account'
        : backupOpen
          ? 'backup'
          : null;

  const headerRef = useRef<HTMLDivElement>(null);
  const nonceRef = useRef(0);
  const navGenRef = useRef(0);

  useLayoutEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    let lastHeight = -1;
    const applyHeight = (rawHeight: number) => {
      const next = Math.ceil(rawHeight);
      if (next === lastHeight) return;
      lastHeight = next;
      document.documentElement.style.setProperty('--crux-header-height', `${next}px`);
    };
    applyHeight(el.getBoundingClientRect().height);
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver((entries) => {
        const blockSize =
          entries[0]?.borderBoxSize?.[0]?.blockSize ?? el.getBoundingClientRect().height;
        applyHeight(blockSize);
      });
      ro.observe(el);
      return () => ro.disconnect();
    }
    const onResize = () => applyHeight(el.getBoundingClientRect().height);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const summary = useMemo(() => getProgressSummary(state.checked), [state.checked]);
  const spoilerSafe = state.preferences.spoilerSafe;
  const theme = state.preferences.theme;

  const nextNonce = useCallback(() => ++nonceRef.current, []);
  const finishWalkJump = useCallback(
    (nonce: number) => setWalkJump((prev) => (prev?.nonce === nonce ? null : prev)),
    [],
  );
  const finishFragJump = useCallback(
    (nonce: number) => setFragJump((prev) => (prev?.nonce === nonce ? null : prev)),
    [],
  );
  const finishParadoxJump = useCallback(
    (nonce: number) => setParadoxJump((prev) => (prev?.nonce === nonce ? null : prev)),
    [],
  );
  const finishCrystariumJump = useCallback(
    (nonce: number) => setCrystariumJump((prev) => (prev?.nonce === nonce ? null : prev)),
    [],
  );
  const finishBestiaryJump = useCallback(
    (nonce: number) => setBestiaryJump((prev) => (prev?.nonce === nonce ? null : prev)),
    [],
  );
  const finishItemsJump = useCallback(
    (nonce: number) => setItemsJump((prev) => (prev?.nonce === nonce ? null : prev)),
    [],
  );
  const finishDlcJump = useCallback(
    (nonce: number) => setDlcJump((prev) => (prev?.nonce === nonce ? null : prev)),
    [],
  );
  const finishAchJump = useCallback(
    (nonce: number) => setAchJump((prev) => (prev?.nonce === nonce ? null : prev)),
    [],
  );

  useEffect(() => {
    if (conflict) {
      setSearchOpen(false);
      setAuthOpen(false);
      setBackupOpen(false);
    }
  }, [conflict]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        if (conflict) return;
        e.preventDefault();
        setAuthOpen(false);
        setBackupOpen(false);
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [conflict]);

  const clearAllJumps = useCallback(() => {
    setWalkJump(null);
    setFragJump(null);
    setParadoxJump(null);
    setCrystariumJump(null);
    setBestiaryJump(null);
    setItemsJump(null);
    setDlcJump(null);
    setAchJump(null);
  }, []);

  const scrollToPageTop = useCallback(() => {
    const reduced = Boolean(
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
    );
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  }, []);

  const navigateToView = useCallback(
    (next: ActiveView) => {
      navGenRef.current += 1;
      clearAllJumps();
      if (activeView !== next) {
        setReturnTarget(null);
        setRouteReturn(undefined);
        setActiveView(next);
        window.requestAnimationFrame(scrollToPageTop);
      }
    },
    [activeView, clearAllJumps, scrollToPageTop],
  );

  const switchDlcTrophiesSubTab = useCallback(
    (next: 'achievements' | 'dlc') => {
      navGenRef.current += 1;
      clearAllJumps();
      if (activeView !== next) {
        setActiveView(next);
      }
    },
    [activeView, clearAllJumps],
  );

  const openCrystariumFromBestiary = useCallback(
    () => navigateToView('crystarium'),
    [navigateToView],
  );

  const openEnemyFromItems = useCallback(
    (enemyId: string) => {
      navGenRef.current += 1;
      clearAllJumps();
      setReturnTarget(null);
      setRouteReturn(undefined);
      setActiveView('bestiary');
      setBestiaryJump({ anchorId: enemyId, nonce: nextNonce() });
    },
    [clearAllJumps, nextNonce],
  );

  const openEpisodeFromHub = useCallback(
    (episodeId: TimelineEpisodeId, anchorId?: string) => {
      navGenRef.current += 1;
      clearAllJumps();
      setReturnTarget(null);
      setRouteReturn(undefined);
      setActiveView('walkthrough');
      setWalkJump({ episodeId, anchorId, nonce: nextNonce() });
    },
    [clearAllJumps, nextNonce],
  );

  const jumpToSteppeChoice = useCallback(() => {
    const gen = ++navGenRef.current;
    void loadEpisodeSections('ep-03b')
      .then((sections) => {
        if (gen !== navGenRef.current) return;
        for (const section of sections) {
          const idx = section.narrative.findIndex(
            (beat) => beat.kind === 'decision' && beat.rewardId === STEPPE_REWARD_ID,
          );
          if (idx >= 0) {
            openEpisodeFromHub('ep-03b', routeBeatId(section.id, idx));
            return;
          }
        }
        openEpisodeFromHub('ep-03b', 'era-archylte-steppe-story');
      })
      .catch(() => {
        if (gen !== navGenRef.current) return;
        openEpisodeFromHub('ep-03b', 'era-archylte-steppe-story');
      });
  }, [openEpisodeFromHub]);

  const openReferenceView = useCallback(
    (reference: TimelineReference, origin?: TimelinePosition) => {
      navGenRef.current += 1;
      clearAllJumps();
      const n = nextNonce();
      setReturnTarget(origin ?? null);
      setActiveView(reference.view);
      if (reference.view === 'fragments') setFragJump({ anchorId: reference.id, nonce: n });
      else if (reference.view === 'bestiary') setBestiaryJump({ anchorId: reference.id, nonce: n });
      else if (reference.view === 'paradox') setParadoxJump({ anchorId: reference.id, nonce: n });
      else if (reference.view === 'dlc') setDlcJump({ anchorId: reference.id, nonce: n });
      else if (reference.view === 'achievements') setAchJump({ achievementId: reference.id, nonce: n });
    },
    [clearAllJumps, nextNonce],
  );

  const returnToRoute = useCallback(() => {
    if (!returnTarget) return;
    navGenRef.current += 1;
    clearAllJumps();
    const target = returnTarget;
    setReturnTarget(null);
    setActiveView('walkthrough');
    setWalkJump({ ...target, nonce: nextNonce() });
  }, [clearAllJumps, nextNonce, returnTarget]);

  const handleSelectSearchResult = useCallback(
    (item: SearchResultItem) => {
      navGenRef.current += 1;
      clearAllJumps();
      setReturnTarget(null);
      setRouteReturn(undefined);
      const n = nextNonce();
      setActiveView(item.targetView);
      if (item.targetView === 'walkthrough') {
        setWalkJump({ episodeId: item.targetEpisodeId, anchorId: item.targetAnchorId, nonce: n });
      } else if (item.targetView === 'fragments') {
        setFragJump({ anchorId: item.targetAnchorId, nonce: n });
      } else if (item.targetView === 'paradox' && item.targetAnchorId) {
        setParadoxJump({ anchorId: item.targetAnchorId, nonce: n });
      } else if (item.targetView === 'crystarium' && item.targetAnchorId) {
        setCrystariumJump({ anchorId: item.targetAnchorId, nonce: n });
      } else if (item.targetView === 'bestiary' && item.targetAnchorId) {
        setBestiaryJump({ anchorId: item.targetAnchorId, nonce: n });
      } else if (item.targetView === 'items' && item.targetAnchorId) {
        setItemsJump({ anchorId: item.targetAnchorId, nonce: n });
      } else if (item.targetView === 'dlc' && item.targetAnchorId) {
        setDlcJump({ anchorId: item.targetAnchorId, nonce: n });
      } else if (item.targetView === 'achievements' && item.targetAnchorId) {
        setAchJump({ achievementId: item.targetAnchorId, nonce: n });
      }
    },
    [clearAllJumps, nextNonce],
  );

  const hasSyncIssue = syncStatus === 'error' || Boolean(syncError);
  const syncLabel = hasSyncIssue
    ? firebaseEnabled && user
      ? 'Sync error'
      : 'Save issue'
    : !firebaseEnabled
      ? 'Save & Sync'
      : !user
        ? 'Sign in'
        : syncStatus === 'saving'
          ? 'Saving…'
          : syncStatus === 'loading-cloud'
            ? 'Loading…'
            : syncStatus === 'conflict'
              ? 'Conflict'
              : 'Synced';

  const syncBtnClass = hasSyncIssue
    ? 'border-rose-500/45 bg-rose-500/12 text-rose-900 dark:text-rose-200'
    : syncStatus === 'conflict' || syncStatus === 'loading-cloud'
      ? 'border-amber-500/45 bg-amber-500/12 text-amber-900 dark:text-amber-200'
      : user
        ? 'border-emerald-500/45 bg-emerald-500/12 text-emerald-900 dark:text-emerald-200'
        : 'border-[#ddd6eb] bg-white text-slate-800 hover:bg-violet-50/70 dark:border-violet-300/20 dark:bg-[#0e0b1f] dark:text-violet-100 dark:hover:bg-[#15112c]';

  const inDlcOrTrophies = activeView === 'achievements' || activeView === 'dlc';
  const inertProps = (activeModal ? { inert: '' } : {}) as Record<string, string>;

  return (
    <div className="flex min-h-screen flex-col">
      <div {...inertProps} className="flex flex-1 flex-col">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Non-sticky top brand strip */}
      <header className="border-b border-[#ebe6f4] bg-white dark:border-violet-300/12 dark:bg-[#090716]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-3 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="min-w-0">
              <h1 className="font-display text-xl font-bold leading-none tracking-[0.04em] text-slate-950 dark:text-violet-50 sm:text-2xl">
                <button
                  type="button"
                  onClick={() => navigateToView('crux')}
                  className="group inline-flex max-w-full items-center gap-3 rounded-xl text-left hover:text-violet-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 dark:hover:text-amber-200 dark:focus-visible:ring-violet-400"
                >
                  <HistoriaCruxCrest size={42} />
                  <span className="truncate">FINAL FANTASY XIII-2</span>
                </button>
              </h1>
              <p className="mt-0.5 pl-[54px] font-era text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-600 dark:text-slate-400">
                <span className="hidden md:inline">
                  Historia Crux 100% Guide · {summary.fragmentsDone}/160 Fragments · {summary.bestiaryBaseDone}/212 Bestiary
                </span>
                <span className="md:hidden">
                  {Math.floor(summary.overallPercent)}% · {summary.fragmentsDone}/160 Fragments
                  <span className="hidden sm:inline"> · {summary.bestiaryBaseDone}/212 Bestiary</span>
                </span>
              </p>
            </div>

            <div className="hidden md:block">
              <ProgressRing
                percent={summary.overallPercent}
                size={42}
                strokeWidth={4}
                label="Overall FFXIII-2 100% completion"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden h-9 items-center gap-2 rounded-lg border border-[#ddd6eb] bg-white px-3 text-xs font-semibold text-slate-800 hover:bg-violet-50/70 dark:border-violet-300/20 dark:bg-[#0e0b1f] dark:text-violet-100 dark:hover:bg-[#15112c] sm:inline-flex"
              aria-label="Search guide (Ctrl+K)"
            >
              <Search className="h-3.5 w-3.5 text-violet-700 dark:text-violet-400" aria-hidden="true" />
              <span>Search</span>
              <kbd className="hidden rounded border border-[#ddd6eb] bg-[#f7f5fb] px-1.5 py-0.5 font-era text-[10px] font-semibold text-slate-600 dark:border-violet-300/18 dark:bg-[#15112c] dark:text-violet-200 md:inline">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              aria-pressed={spoilerSafe}
              onClick={() => updatePreferences({ spoilerSafe: !spoilerSafe })}
              className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold ${
                spoilerSafe
                  ? 'border-fuchsia-600/40 bg-fuchsia-500/10 text-fuchsia-950 dark:border-fuchsia-400/40 dark:text-fuchsia-200'
                  : 'border-amber-600/45 bg-amber-500/12 text-amber-950 dark:border-amber-400/45 dark:text-amber-200'
              }`}
              title="Toggle story spoiler redaction"
            >
              {spoilerSafe ? (
                <EyeOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              )}
              <span className="hidden md:inline">
                {spoilerSafe ? 'Spoilers: Hidden' : 'Spoilers: Shown'}
              </span>
              <span className="md:hidden">{spoilerSafe ? 'Safe' : 'Shown'}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                updatePreferences({ theme: theme === 'dark' ? 'light' : 'dark' })
              }
              aria-label={`Switch to ${theme === 'dark' ? 'Astral Light' : 'Cosmic Dark'} mode`}
              className="inline-flex size-9 items-center justify-center rounded-lg border border-[#ddd6eb] bg-white text-slate-800 hover:bg-violet-50/70 dark:border-violet-300/20 dark:bg-[#0e0b1f] dark:text-violet-200 dark:hover:bg-[#15112c]"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setBackupOpen(true)}
              aria-label="Backup and restore progress"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#ddd6eb] bg-white px-2.5 text-xs font-semibold text-slate-800 hover:bg-violet-50/70 dark:border-violet-300/20 dark:bg-[#0e0b1f] dark:text-violet-100 dark:hover:bg-[#15112c]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden lg:inline">Backup</span>
            </button>

            <button
              type="button"
              onClick={() => setAuthOpen(true)}
              aria-label={`Save and sync (${syncLabel})`}
              className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold ${syncBtnClass}`}
            >
              {hasSyncIssue ? (
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              ) : firebaseEnabled && user ? (
                <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <CloudOff className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{syncLabel}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Single slim sticky underline nav bar */}
      <div
        ref={headerRef}
        data-crux-sticky-nav
        className="sticky top-0 z-30 border-b border-[#ddd6eb] bg-[#f7f5fb] dark:border-violet-300/16 dark:bg-[#060510]"
      >
        <div className="mx-auto max-w-7xl px-3 sm:px-6">
          <div className="flex items-center justify-between gap-2">
            <nav
              aria-label="Guide sections"
              className="-mb-px flex min-w-0 flex-1 items-center gap-1 overflow-x-auto sm:gap-2"
            >
              {NAV_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = tab.matches(activeView);
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-current={active ? 'page' : undefined}
                    onClick={() => {
                      if (tab.id === 'walkthrough' && returnTarget) {
                        returnToRoute();
                        return;
                      }
                      navigateToView(tab.id);
                    }}
                    className={`inline-flex h-11 shrink-0 items-center gap-1.5 border-b-2 px-2.5 font-era text-xs font-bold tracking-wide focus-visible:outline-offset-[-2px] sm:px-3 sm:text-[13px] ${
                      active
                        ? 'border-violet-700 text-slate-950 dark:border-amber-400 dark:text-violet-50'
                        : 'border-transparent text-slate-600 hover:border-violet-500/40 hover:text-slate-950 dark:text-slate-400 dark:hover:border-violet-300/35 dark:hover:text-violet-100'
                    }`}
                  >
                    <Icon
                      className={`h-3.5 w-3.5 shrink-0 ${
                        active ? 'text-violet-700 dark:text-amber-400' : 'opacity-75'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="hidden sm:inline">{tab.label}</span>
                    <span className="sm:hidden">{tab.shortLabel}</span>
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search guide"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#ddd6eb] bg-white text-violet-800 dark:border-violet-300/20 dark:bg-[#0e0b1f] dark:text-violet-200 sm:hidden"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {activeView !== 'walkthrough' && returnTarget && (
            <div className="border-t border-[#ebe6f4] py-1.5 dark:border-violet-300/10">
              <button
                type="button"
                onClick={returnToRoute}
                className="inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-violet-600/35 bg-violet-600/8 px-2.5 text-xs font-semibold text-violet-900 hover:bg-violet-600/15 dark:border-violet-400/35 dark:bg-violet-400/10 dark:text-violet-100"
              >
                <ArrowLeft className="size-3.5" aria-hidden="true" /> Back to your route
              </button>
            </div>
          )}
        </div>
      </div>

      <main
        id="main-content"
        tabIndex={-1}
        className="crux-anchor mx-auto w-full max-w-7xl flex-1 px-3 py-5 sm:px-6 sm:py-7"
      >
        {inDlcOrTrophies && (
          <div
            role="group"
            aria-label="DLC and Trophies section switcher"
            className="mb-5 inline-flex max-w-full flex-wrap gap-1 rounded-xl border border-[#ddd6eb] bg-white p-1 dark:border-violet-300/18 dark:bg-[#0e0b1f]"
          >
            <button
              type="button"
              aria-pressed={activeView === 'achievements'}
              onClick={() => switchDlcTrophiesSubTab('achievements')}
              className={`inline-flex min-h-10 items-center gap-2 rounded-lg border px-4 text-xs font-semibold sm:text-sm ${
                activeView === 'achievements'
                  ? 'border-violet-700 bg-violet-700 text-white dark:border-amber-400 dark:bg-amber-500 dark:text-[#060510]'
                  : 'border-transparent text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-violet-50'
              }`}
            >
              <Trophy className="h-4 w-4" aria-hidden="true" />
              Trophies &amp; Achievements
            </button>
            <button
              type="button"
              aria-pressed={activeView === 'dlc'}
              onClick={() => switchDlcTrophiesSubTab('dlc')}
              className={`inline-flex min-h-10 items-center gap-2 rounded-lg border px-4 text-xs font-semibold sm:text-sm ${
                activeView === 'dlc'
                  ? 'border-violet-700 bg-violet-700 text-white dark:border-amber-400 dark:bg-amber-500 dark:text-[#060510]'
                  : 'border-transparent text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-violet-50'
              }`}
            >
              <Swords className="h-4 w-4" aria-hidden="true" />
              DLC &amp; Coliseum
            </button>
          </div>
        )}

        <ViewBoundary key={activeView}>
          {activeView === 'crux' ? (
            <HistoriaCruxHubView
              summary={summary}
              onOpenEpisode={openEpisodeFromHub}
              onNavigateView={navigateToView}
              onJumpSteppeChoice={jumpToSteppeChoice}
            />
          ) : (
            <Suspense
              fallback={
                <div className="crux-panel rounded-2xl p-8 text-center font-era text-sm font-semibold text-slate-600 dark:text-violet-200">
                  Opening Historia Crux Time Gate…
                </div>
              }
            >
              {activeView === 'walkthrough' && (
                <WalkthroughView
                  jumpRequest={walkJump}
                  onJumpHandled={finishWalkJump}
                  onReference={openReferenceView}
                  scope={routeScope}
                  setScope={setRouteScope}
                  returnPoint={routeReturn}
                  setReturnPoint={setRouteReturn}
                />
              )}
              {activeView === 'fragments' && (
                <FragmentsView
                  jumpRequest={fragJump}
                  onJumpHandled={finishFragJump}
                />
              )}
              {activeView === 'paradox' && (
                <ParadoxView
                  jumpRequest={paradoxJump}
                  onJumpHandled={finishParadoxJump}
                />
              )}
              {activeView === 'crystarium' && (
                <CrystariumPackView
                  jumpRequest={crystariumJump}
                  onJumpHandled={finishCrystariumJump}
                />
              )}
              {activeView === 'bestiary' && (
                <BestiaryView
                  jumpRequest={bestiaryJump}
                  onJumpHandled={finishBestiaryJump}
                  onOpenCrystarium={openCrystariumFromBestiary}
                />
              )}
              {activeView === 'items' && (
                <ItemsView
                  jumpRequest={itemsJump}
                  onJumpHandled={finishItemsJump}
                  onJumpToEnemy={openEnemyFromItems}
                />
              )}
              {activeView === 'dlc' && (
                <DlcView jumpRequest={dlcJump} onJumpHandled={finishDlcJump} />
              )}
              {activeView === 'achievements' && (
                <AchievementsView
                  jumpRequest={achJump}
                  onJumpHandled={finishAchJump}
                />
              )}
            </Suspense>
          )}
        </ViewBoundary>
      </main>

      <ScrollToTopButton />

      <footer className="border-t border-[#ebe6f4] bg-white px-4 py-5 text-xs text-slate-600 dark:border-violet-300/12 dark:bg-[#090716] dark:text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <p>Final Fantasy XIII-2 100% Guide · Progress saves automatically in this browser.</p>
          <a
            href="https://github.com/Appl3Tree/FFXIII-2-Guide"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-violet-800 underline underline-offset-4 hover:text-violet-950 dark:text-violet-300 dark:hover:text-violet-100"
          >
            GitHub
          </a>
        </div>
      </footer>
      </div>

      {activeModal && (
        <ViewBoundary
          floating
          key={activeModal}
          onDismiss={
            conflict
              ? undefined
              : () => {
                  setSearchOpen(false);
                  setAuthOpen(false);
                  setBackupOpen(false);
                }
          }
        >
          <Suspense fallback={<p role="status" className="sr-only">Opening dialog…</p>}>
            {activeModal === 'conflict' ? (
              <SyncConflictModal />
            ) : activeModal === 'search' ? (
              <CommandPalette
                open
                onClose={() => setSearchOpen(false)}
                spoilerSafe={spoilerSafe}
                onSelectResult={handleSelectSearchResult}
              />
            ) : activeModal === 'account' ? (
              <AuthSyncModal
                open
                onClose={() => setAuthOpen(false)}
                onOpenBackup={() => {
                  setAuthOpen(false);
                  setBackupOpen(true);
                }}
              />
            ) : (
              <BackupModal open onClose={() => setBackupOpen(false)} />
            )}
          </Suspense>
        </ViewBoundary>
      )}
    </div>
  );
}
