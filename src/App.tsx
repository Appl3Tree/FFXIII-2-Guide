import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowUp,
  Cloud,
  CloudOff,
  Menu,
  Search,
  Swords,
  Trophy,
} from 'lucide-react';
import { HistoriaCruxSpine } from './components/ui/HistoriaCruxSpine';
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
import { STORY_EPISODES } from './data/episodes';
import { getProgressSummary } from './data/progressIds';
import { STEPPE_REWARD_ID } from './data/rewardChecks';
import { loadEpisodeSections } from './data/walkthrough/loader';
import { useGuideProgress } from './hooks/useGuideProgress';
import { routeBeatId } from './lib/timelineRoute';
import type {
  ActiveView,
  GuidePlatform,
  SearchResultItem,
  TimelineEpisodeId,
} from './types/guide';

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

const VIEW_BREADCRUMB: Record<ActiveView, string> = {
  crux: 'Overview',
  walkthrough: 'Timeline',
  fragments: 'Fragments',
  paradox: 'Paradox Endings',
  crystarium: 'Crystarium & Pack',
  bestiary: 'Bestiary',
  items: 'Items & Gear',
  achievements: 'Trophies & Achievements',
  dlc: 'DLC & Coliseum',
};

const DRAWER_FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), summary, [tabindex]';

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
      className="fixed bottom-5 right-5 z-30 inline-flex min-h-11 items-center gap-1.5 rounded-[2px] border border-[var(--border-crux)] bg-[var(--bg-surface-strong)] px-3.5 py-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--text-primary)] shadow-lg transition-colors hover:border-fuchsia-600 hover:bg-violet-50 dark:hover:border-cyan-400 dark:hover:bg-[#1c1642]"
    >
      <ArrowUp className="h-3.5 w-3.5 text-violet-700 dark:text-cyan-400" aria-hidden="true" />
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
  const [routeReturn, setRouteReturn] = useState<RouteReturnPoint>();
  const [routeScope, setRouteScope] = useState<RouteScope>('all');

  const [drawerOpen, setDrawerOpen] = useState(false);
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

  const headerRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const drawerFocusTargetRef = useRef<'menu' | 'main' | 'none'>('menu');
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
  const activeEpisodeId = state.preferences.activeEpisodeId;
  const selectedPlatform: GuidePlatform = state.preferences.platform ?? 'steam';
  const activeEpisodeCode = useMemo(
    () => STORY_EPISODES.find((ep) => ep.id === activeEpisodeId)?.episodeCode ?? 'Episode 1',
    [activeEpisodeId],
  );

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
      setDrawerOpen(false);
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
        setDrawerOpen(false);
        setAuthOpen(false);
        setBackupOpen(false);
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [conflict]);

  useEffect(() => {
    if (!drawerOpen) return;
    const mq = window.matchMedia?.('(min-width: 1024px)');
    if (!mq) return;
    const closeOnDesktop = () => {
      if (mq.matches) {
        drawerFocusTargetRef.current = 'none';
        setDrawerOpen(false);
      }
    };
    closeOnDesktop();
    mq.addEventListener?.('change', closeOnDesktop);
    return () => mq.removeEventListener?.('change', closeOnDesktop);
  }, [drawerOpen]);

  useLayoutEffect(() => {
    if (!drawerOpen) return;
    drawerFocusTargetRef.current = 'menu';
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const dialog = drawerRef.current;
    const initial =
      dialog?.querySelector<HTMLElement>('[data-drawer-initial-focus]') ??
      dialog?.querySelector<HTMLElement>(DRAWER_FOCUSABLE_SELECTOR) ??
      dialog;
    initial?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        setDrawerOpen(false);
        return;
      }
      if (e.key === 'Tab' && dialog) {
        const items = Array.from(
          dialog.querySelectorAll<HTMLElement | SVGElement>(DRAWER_FOCUSABLE_SELECTOR),
        ).filter(
          (item) =>
            item.tabIndex >= 0 && item.getClientRects().length > 0 && !item.closest('[inert]'),
        );
        if (items.length === 0) {
          e.preventDefault();
          dialog.focus();
          return;
        }
        const first = items[0]!;
        const last = items[items.length - 1]!;
        const active = document.activeElement;
        if (!dialog.contains(active) || active === dialog) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        } else if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const menuBtnEl = menuBtnRef.current;
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      const focusTarget = drawerFocusTargetRef.current;
      if (focusTarget === 'menu' && menuBtnEl?.isConnected) {
        menuBtnEl.focus({ preventScroll: true });
      } else if (focusTarget === 'main') {
        window.requestAnimationFrame(() => {
          document.getElementById('main-content')?.focus({ preventScroll: true });
        });
      }
    };
  }, [drawerOpen]);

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

  const handleSelectSearchResult = useCallback(
    (item: SearchResultItem) => {
      navGenRef.current += 1;
      clearAllJumps();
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
    ? 'border-rose-600/60 bg-rose-500/12 text-rose-900 dark:border-rose-400/55 dark:text-rose-200'
    : syncStatus === 'conflict' || syncStatus === 'loading-cloud'
      ? 'border-amber-600/60 bg-amber-500/12 text-amber-950 dark:border-amber-400/55 dark:text-amber-200'
      : user
        ? 'border-emerald-600/60 bg-emerald-500/12 text-emerald-950 dark:border-emerald-400/55 dark:text-emerald-200'
        : 'border-[var(--border-crux)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-fuchsia-600 hover:bg-violet-50/80 dark:hover:border-cyan-400 dark:hover:bg-[#18133a]';

  const handleSpineNavigate = useCallback(
    (next: ActiveView) => {
      drawerFocusTargetRef.current = 'main';
      setDrawerOpen(false);
      navigateToView(next);
    },
    [navigateToView],
  );

  const handleSpineOpenEpisode = useCallback(
    (episodeId: TimelineEpisodeId) => {
      drawerFocusTargetRef.current = 'main';
      setDrawerOpen(false);
      openEpisodeFromHub(episodeId);
    },
    [openEpisodeFromHub],
  );

  const handleToggleSpoiler = useCallback(
    () => updatePreferences({ spoilerSafe: !spoilerSafe }),
    [spoilerSafe, updatePreferences],
  );

  const handleToggleTheme = useCallback(
    () => updatePreferences({ theme: theme === 'dark' ? 'light' : 'dark' }),
    [theme, updatePreferences],
  );

  const handleOpenBackupFromSpine = useCallback(() => {
    drawerFocusTargetRef.current = 'none';
    setDrawerOpen(false);
    setBackupOpen(true);
  }, []);

  const breadcrumbLeaf =
    activeView === 'walkthrough'
      ? `${VIEW_BREADCRUMB.walkthrough} · ${activeEpisodeCode}`
      : VIEW_BREADCRUMB[activeView];

  const inDlcOrTrophies = activeView === 'achievements' || activeView === 'dlc';
  const inertProps = (activeModal || drawerOpen ? { inert: '' } : {}) as Record<string, string>;

  return (
    <div className="min-h-screen">
      <div
        {...inertProps}
        className="min-h-screen lg:grid lg:grid-cols-[268px_minmax(0,1fr)]"
      >
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {/* Persistent Left Historia Crux Navigation Spine (Desktop >= 1024px) */}
        <aside
          aria-label="Historia Crux navigation spine"
          className="hidden border-r border-[var(--border-crux)] bg-[var(--bg-spine)] lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col"
        >
          <HistoriaCruxSpine
            isDesktop
            activeView={activeView}
            activeEpisodeId={activeEpisodeId}
            summary={summary}
            checked={state.checked}
            platform={selectedPlatform}
            spoilerSafe={spoilerSafe}
            theme={theme}
            onNavigate={handleSpineNavigate}
            onOpenEpisode={handleSpineOpenEpisode}
            onToggleSpoiler={handleToggleSpoiler}
            onToggleTheme={handleToggleTheme}
            onOpenBackup={handleOpenBackupFromSpine}
          />
        </aside>

        {/* Right Workspace Column */}
        <div className="flex min-h-screen min-w-0 flex-col">
          {/* Persistent Sticky Historia Crux Telemetry Bar */}
          <header
            ref={headerRef}
            data-crux-sticky-nav
            className="sticky top-0 z-30 border-b border-[var(--border-crux)] bg-[var(--bg-header)]"
          >
            <div className="mx-auto flex min-h-[58px] w-full max-w-[1160px] items-center justify-between gap-2 px-3.5 py-1.5 sm:px-7">
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <button
                  ref={menuBtnRef}
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  aria-label="Open navigation menu"
                  aria-expanded={drawerOpen}
                  aria-controls="historia-crux-drawer"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] border border-[var(--border-crux)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-fuchsia-600 hover:bg-violet-50/70 dark:hover:border-cyan-400 dark:hover:bg-[#18133a] lg:hidden"
                >
                  <Menu className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href="https://appl3tree.github.io/FF-Guides/"
                  className="crux-hub-link group shrink-0 whitespace-nowrap"
                >
                  <span
                    aria-hidden="true"
                    className="text-sm leading-none text-fuchsia-700 transition-transform group-hover:-translate-x-0.5 dark:text-cyan-400"
                  >
                    ←
                  </span>
                  <span>All Guides</span>
                </a>

                <span
                  aria-hidden="true"
                  className="hidden h-5 w-px shrink-0 bg-[var(--border-crux-subtle)] sm:inline-block"
                />

                <div className="flex min-w-0 items-center gap-1.5 font-display text-[11px] font-bold tracking-[0.07em] sm:text-xs">
                  <span className="hidden shrink-0 text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)] md:inline">
                    HISTORIA CRUX
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden shrink-0 font-mono text-fuchsia-700/70 dark:text-cyan-400/70 md:inline"
                  >
                    //
                  </span>
                  <span className="truncate uppercase text-[var(--text-primary)]">
                    {breadcrumbLeaf}
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  className="inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-[2px] border border-[var(--border-crux)] bg-[var(--bg-surface)] px-2.5 text-xs text-[var(--text-secondary)] transition-colors hover:border-fuchsia-600 hover:bg-violet-50/60 dark:hover:border-cyan-400 dark:hover:bg-[#18133a] sm:w-56 sm:min-w-0 sm:justify-start sm:px-3 md:w-64 lg:w-72"
                >
                  <Search
                    className="h-3.5 w-3.5 shrink-0 text-violet-700 dark:text-cyan-400"
                    aria-hidden="true"
                  />
                  <span className="sr-only text-left sm:not-sr-only sm:inline sm:truncate">
                    Search eras, fragments, enemies…
                  </span>
                  <kbd className="ml-auto hidden shrink-0 rounded-[1px] border border-[var(--border-crux-subtle)] bg-[var(--bg-surface-tint)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--text-secondary)] md:inline">
                    Ctrl K
                  </kbd>
                </button>

                <button
                  type="button"
                  onClick={() => setAuthOpen(true)}
                  aria-label={`Save and sync (${syncLabel})`}
                  className={`inline-flex h-11 items-center gap-1.5 rounded-[2px] border px-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.04em] transition-colors ${syncBtnClass}`}
                >
                  {hasSyncIssue ? (
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  ) : firebaseEnabled && user ? (
                    <Cloud className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <CloudOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline">{syncLabel}</span>
                </button>
              </div>
            </div>
            <div
              aria-hidden="true"
              className="h-[1.5px] w-full bg-gradient-to-r from-[var(--accent-magenta)] via-[var(--accent-violet)] to-[var(--accent-cyan)] opacity-75"
            />
          </header>

          <main
            id="main-content"
            tabIndex={-1}
            className="crux-anchor mx-auto w-full max-w-[1160px] flex-1 px-4 py-6 sm:px-7"
          >
            {inDlcOrTrophies && (
              <div
                role="group"
                aria-label="DLC and Trophies section switcher"
                className="mb-5 inline-flex max-w-full flex-wrap gap-1 rounded-[2px] border border-[var(--border-crux)] bg-[var(--bg-surface)] p-1"
              >
                <button
                  type="button"
                  aria-pressed={activeView === 'achievements'}
                  onClick={() => switchDlcTrophiesSubTab('achievements')}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-[2px] border px-4 font-display text-[11px] font-bold uppercase tracking-[0.05em] sm:text-xs ${
                    activeView === 'achievements'
                      ? 'border-violet-800 bg-violet-700 text-white dark:border-cyan-400 dark:bg-cyan-400 dark:text-[#070614]'
                      : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                  Trophies &amp; Achievements
                </button>
                <button
                  type="button"
                  aria-pressed={activeView === 'dlc'}
                  onClick={() => switchDlcTrophiesSubTab('dlc')}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-[2px] border px-4 font-display text-[11px] font-bold uppercase tracking-[0.05em] sm:text-xs ${
                    activeView === 'dlc'
                      ? 'border-violet-800 bg-violet-700 text-white dark:border-cyan-400 dark:bg-cyan-400 dark:text-[#070614]'
                      : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Swords className="h-3.5 w-3.5" aria-hidden="true" />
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
                    <div className="crux-frame p-8 text-center font-era text-sm font-semibold text-slate-600 dark:text-violet-200">
                      Opening Historia Crux Time Gate…
                    </div>
                  }
                >
                  {activeView === 'walkthrough' && (
                    <WalkthroughView
                      jumpRequest={walkJump}
                      onJumpHandled={finishWalkJump}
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

          <footer className="border-t border-[var(--border-crux-subtle)] px-4 py-4 text-xs text-[var(--text-secondary)] sm:px-7">
            <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-2">
              <p>Final Fantasy XIII-2 100% Guide · Progress saves automatically in this browser.</p>
              <a
                href="https://github.com/Appl3Tree/FFXIII-2-Guide"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono font-medium text-violet-800 underline underline-offset-4 hover:text-fuchsia-800 dark:text-cyan-300 dark:hover:text-fuchsia-300"
              >
                GitHub
              </a>
            </div>
          </footer>
        </div>
      </div>

      {/* Accessible Mobile Slide-Over Navigation Drawer (< 1024px) */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-40 bg-crux-950/75 lg:hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div
            ref={drawerRef}
            id="historia-crux-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Historia Crux navigation"
            tabIndex={-1}
            className="fixed inset-y-0 left-0 z-50 flex w-[284px] max-w-[85vw] flex-col border-r border-[var(--border-crux)] bg-[var(--bg-spine)] shadow-2xl"
          >
            <HistoriaCruxSpine
              isDesktop={false}
              activeView={activeView}
              activeEpisodeId={activeEpisodeId}
              summary={summary}
              checked={state.checked}
              platform={selectedPlatform}
              spoilerSafe={spoilerSafe}
              theme={theme}
              onNavigate={handleSpineNavigate}
              onOpenEpisode={handleSpineOpenEpisode}
              onToggleSpoiler={handleToggleSpoiler}
              onToggleTheme={handleToggleTheme}
              onOpenBackup={handleOpenBackupFromSpine}
              onCloseDrawer={() => setDrawerOpen(false)}
            />
          </div>
        </div>
      )}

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
