import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  CloudLightning,
  Coins,
  Dna,
  Flame,
  Search,
  X,
} from 'lucide-react';
import {
  ARCHYLTE_WEATHER_MATRIX,
  BESTIARY_BREAKDOWN,
  MONSTER_BUILDS,
  RARE_BESTIARY_ALERTS,
  SERENDIPITY_GUIDE,
  TOTAL_BASE_BESTIARY,
} from '../../data/bestiary';
import { BASE_BESTIARY_IDS_LIGHT, DLC_BESTIARY_IDS_LIGHT } from '../../data/progressIds';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { redactSpoilers, scrollElementIntoView } from '../../lib/spoiler';
import type { BestiaryEntry } from '../../types/guide';
import { ArchylteWeatherSvg } from '../svg/ArchylteWeatherSvg';
import { CruxCheckbox } from '../ui/CruxCheckbox';
import { SpoilerText } from '../ui/SpoilerText';

export interface BestiaryJump {
  anchorId: string;
  nonce: number;
}

interface BestiaryViewProps {
  jumpRequest?: BestiaryJump | null;
  onJumpHandled?: (nonce: number) => void;
  onOpenCrystarium?: () => void;
}

interface RosterDisplayInfo {
  safeDisplay: string;
  safeVariant: string | undefined;
  locations: string;
  commonDrop: string;
  rareDrop: string;
}

interface LoadedBestiaryRoster {
  roster: BestiaryEntry[];
  categories: readonly string[];
  haystackSafe: Map<string, string>;
  haystackFull: Map<string, string>;
  countsBase: Record<string, number>;
  countsDlc: Record<string, number>;
  countsAll: Record<string, number>;
}

let cachedRosterData: LoadedBestiaryRoster | null = null;

function buildLoadedRoster(
  roster: BestiaryEntry[],
  categories: readonly string[],
): LoadedBestiaryRoster {
  const haystackSafe = new Map<string, string>();
  const haystackFull = new Map<string, string>();
  const countsBase: Record<string, number> = {};
  const countsDlc: Record<string, number> = {};
  const countsAll: Record<string, number> = {};
  for (const cat of categories) {
    countsBase[cat] = 0;
    countsDlc[cat] = 0;
    countsAll[cat] = 0;
  }
  for (const e of roster) {
    const safeName = redactSpoilers(e.spoilerSafeName ?? e.name, true);
    const safeVar = e.variantLabel ? redactSpoilers(e.variantLabel, true) : '';
    const safeLocs = e.locations.map((l) => redactSpoilers(l, true)).join(' ');
    haystackSafe.set(
      e.id,
      `#${e.baseSlot ?? e.slot} ${safeName} ${safeVar} ${e.category} ${e.subcategory} ${e.tamedRole} ${safeLocs} ${e.commonDrop} ${e.rareDrop} ${e.weakness}`.toLowerCase(),
    );
    haystackFull.set(
      e.id,
      `#${e.baseSlot ?? e.slot} ${e.name} ${e.variantLabel ?? ''} ${e.category} ${e.subcategory} ${e.tamedRole} ${e.locations.join(' ')} ${e.commonDrop} ${e.rareDrop} ${e.weakness}`.toLowerCase(),
    );
    countsAll[e.category] = (countsAll[e.category] ?? 0) + 1;
    if (e.isDlc) countsDlc[e.category] = (countsDlc[e.category] ?? 0) + 1;
    else countsBase[e.category] = (countsBase[e.category] ?? 0) + 1;
  }
  return { roster, categories, haystackSafe, haystackFull, countsBase, countsDlc, countsAll };
}

const BestiaryRow = memo(function BestiaryRow({
  entry,
  display,
  done,
  spoilerSafe,
  onToggle,
}: {
  entry: BestiaryEntry;
  display: RosterDisplayInfo;
  done: boolean;
  spoilerSafe: boolean;
  onToggle: (id: string) => void;
}) {
  const { safeDisplay, safeVariant, locations, commonDrop, rareDrop } = display;
  const isSpoiler = safeDisplay !== entry.name;
  const ariaLabelName = spoilerSafe ? safeDisplay : entry.name;
  const numBadge = entry.isDlc ? 'DLC' : `#${String(entry.baseSlot).padStart(3, '0')}`;

  return (
    <li
      id={entry.id}
      className={`crux-anchor flex items-start gap-2.5 px-3.5 py-3 ${
        done
          ? 'bg-emerald-500/[0.05] dark:bg-emerald-400/[0.05]'
          : entry.isDlc
            ? 'bg-fuchsia-500/[0.04]'
            : ''
      }`}
    >
      <CruxCheckbox
        id={`chk-${entry.id}`}
        checked={done}
        onChange={() => onToggle(entry.id)}
        ariaLabel={`Mark Bestiary ${numBadge} ${ariaLabelName}${safeVariant ? ` (${safeVariant})` : ''} defeated`}
        accent={entry.isDlc ? 'gold' : 'violet'}
      />
      <div className="min-w-0 flex-1 space-y-1 pt-0.5 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`font-era text-[11px] font-bold tabular-nums ${
              entry.isDlc
                ? 'text-fuchsia-800 dark:text-fuchsia-300'
                : 'text-violet-800 dark:text-violet-300'
            }`}
          >
            {numBadge}
          </span>
          <span
            className={`text-sm font-bold ${
              done
                ? 'text-slate-500 line-through dark:text-slate-400'
                : 'text-slate-950 dark:text-slate-100'
            }`}
          >
            {isSpoiler ? (
              <SpoilerText safe={safeDisplay} real={entry.name} spoilerSafe={spoilerSafe} />
            ) : (
              entry.name
            )}
          </span>
          {safeVariant && (
            <span className="rounded-full border border-amber-500/35 bg-amber-500/10 px-2 py-0.5 font-era text-[10px] font-semibold text-amber-900 dark:text-amber-200">
              {safeVariant}
            </span>
          )}
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            {entry.category} · {entry.subcategory}
          </span>
        </div>
        <div className="flex flex-wrap gap-x-3 gap-y-0.5 font-era text-[11px] text-slate-600 dark:text-slate-400">
          <span>HP: {entry.hp}</span>
          <span>Stagger: {entry.staggerPoint}</span>
          {entry.tamedRole !== 'Untameable' && (
            <span className="font-semibold text-amber-800 dark:text-amber-300">
              Tame: {entry.tamedRole}
              {entry.tameChance && entry.tameChance !== '—' ? ` (${entry.tameChance})` : ''}
            </span>
          )}
        </div>
        <p className="text-slate-700 dark:text-slate-300">
          <strong>Eras:</strong> {locations}
        </p>
        <p className="text-[11px] text-slate-600 dark:text-slate-400">
          Drops: {commonDrop} / Rare: {rareDrop}
          {entry.weakness && entry.weakness !== '—' ? ` · Weak: ${entry.weakness}` : ''}
        </p>
      </div>
    </li>
  );
});

function SteppeWeatherPanel() {
  const [selectedWeather, setSelectedWeather] = useState('sunny');
  const activeWeatherRow = ARCHYLTE_WEATHER_MATRIX.find(
    (choice) => choice.id === selectedWeather,
  )!;
  return (
    <div className="space-y-4">
      <ArchylteWeatherSvg
        selectedWeather={selectedWeather}
        onSelectWeather={setSelectedWeather}
      />

      <div aria-live="polite" className="callout-gold space-y-1.5 px-4 py-3 text-xs leading-relaxed">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-bold text-slate-950 dark:text-amber-200">
            {activeWeatherRow.weather} Weather (Left {activeWeatherRow.leftLever} / Right{' '}
            {activeWeatherRow.rightLever})
          </h3>
          <span className="font-era text-[11px] font-semibold text-violet-900 dark:text-violet-300">
            3 Statues: Stonestump (Any) · Clearwater NE (Sunny) · Clearwater Central (Rainy)
          </span>
        </div>
        <p className="text-slate-800 dark:text-slate-200">
          <strong>Fixed Superboss:</strong> {activeWeatherRow.fixedBoss}
        </p>
        <p className="text-slate-700 dark:text-slate-300">
          <strong>Notable Spawns:</strong> {activeWeatherRow.keySpawns} ·{' '}
          <strong>Statue &amp; Waystone:</strong> {activeWeatherRow.statueNote}
        </p>
      </div>
    </div>
  );
}

export function BestiaryView({
  jumpRequest,
  onJumpHandled,
  onOpenCrystarium,
}: BestiaryViewProps) {
  const { state, isChecked, toggleChecked } = useGuideProgress();
  const [weatherOpen, setWeatherOpen] = useState(false);
  const [rosterOpen, setRosterOpen] = useState(false);
  const [loadedRoster, setLoadedRoster] = useState<LoadedBestiaryRoster | null>(
    () => cachedRosterData,
  );
  const [rosterError, setRosterError] = useState(false);
  const [rosterRetry, setRosterRetry] = useState(0);
  const [rosterScope, setRosterScope] = useState<'base' | 'dlc' | 'all'>('base');
  const [category, setCategory] = useState<string>('ALL');
  const [tameableOnly, setTameableOnly] = useState(false);
  const [uncheckedOnly, setUncheckedOnly] = useState(false);
  const [query, setQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const uncheckedToggleRef = useRef<HTMLButtonElement>(null);
  const pendingFocusRef = useRef<{ toggledId: string; nextId: string | null } | null>(null);

  const spoilerSafe = state.preferences.spoilerSafe;
  const needsRoster = rosterOpen || Boolean(jumpRequest?.anchorId.startsWith('bestiary-'));

  useEffect(() => {
    if (!needsRoster || loadedRoster) return;
    let cancelled = false;
    setRosterError(false);
    void import('../../data/bestiaryRoster')
      .then((mod) => {
        const built = buildLoadedRoster(mod.BESTIARY_ROSTER, mod.BESTIARY_ROSTER_CATEGORIES);
        cachedRosterData = built;
        if (!cancelled) setLoadedRoster(built);
      })
      .catch(() => {
        if (!cancelled) setRosterError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [needsRoster, loadedRoster, rosterRetry]);

  useEffect(() => {
    if (!jumpRequest) return;
    const { anchorId, nonce } = jumpRequest;
    const isRosterAnchor = anchorId.startsWith('bestiary-');
    if (isRosterAnchor) {
      setRosterOpen(true);
      setRosterScope(anchorId.startsWith('bestiary-dlc-') ? 'dlc' : 'all');
      setCategory('ALL');
      setTameableOnly(false);
      setUncheckedOnly(false);
      setQuery('');
      if (!loadedRoster) return;
    }
    const timer = window.setTimeout(() => {
      scrollElementIntoView(document.getElementById(anchorId));
      onJumpHandled?.(nonce);
    }, 80);
    return () => window.clearTimeout(timer);
  }, [jumpRequest, loadedRoster, onJumpHandled]);

  const rosterDisplay = useMemo(() => {
    if (!rosterOpen || !loadedRoster) return null;
    return new Map<string, RosterDisplayInfo>(
      loadedRoster.roster.map((entry) => [
        entry.id,
        {
          safeDisplay: redactSpoilers(entry.spoilerSafeName ?? entry.name, true),
          safeVariant: entry.variantLabel ? redactSpoilers(entry.variantLabel, spoilerSafe) : undefined,
          locations: entry.locations
            .map((location) => redactSpoilers(location, spoilerSafe))
            .join(' · '),
          commonDrop: redactSpoilers(entry.commonDrop, spoilerSafe),
          rareDrop: redactSpoilers(entry.rareDrop, spoilerSafe),
        },
      ]),
    );
  }, [rosterOpen, loadedRoster, spoilerSafe]);

  const baseDone = useMemo(() => {
    let n = 0;
    for (const id of BASE_BESTIARY_IDS_LIGHT) {
      if (Object.prototype.hasOwnProperty.call(state.checked, id)) n += 1;
    }
    return n;
  }, [state.checked]);

  const dlcDone = useMemo(() => {
    let n = 0;
    for (const id of DLC_BESTIARY_IDS_LIGHT) {
      if (Object.prototype.hasOwnProperty.call(state.checked, id)) n += 1;
    }
    return n;
  }, [state.checked]);

  const checkedFilter = uncheckedOnly ? state.checked : null;

  const filteredRoster = useMemo(() => {
    if (!loadedRoster) return [];
    const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const hay = spoilerSafe ? loadedRoster.haystackSafe : loadedRoster.haystackFull;
    return loadedRoster.roster.filter((e) => {
      if (rosterScope === 'base' && e.isDlc) return false;
      if (rosterScope === 'dlc' && !e.isDlc) return false;
      if (category !== 'ALL' && e.category !== category) return false;
      if (tameableOnly && e.tamedRole === 'Untameable') return false;
      if (checkedFilter && Object.prototype.hasOwnProperty.call(checkedFilter, e.id)) {
        return false;
      }
      if (tokens.length > 0) {
        const text = hay.get(e.id) ?? '';
        if (!tokens.every((tok) => text.includes(tok))) return false;
      }
      return true;
    });
  }, [loadedRoster, rosterScope, category, tameableOnly, checkedFilter, query, spoilerSafe]);

  useLayoutEffect(() => {
    const pending = pendingFocusRef.current;
    if (!pending) return;
    pendingFocusRef.current = null;
    if (!rosterOpen || !uncheckedOnly || !isChecked(pending.toggledId)) return;
    if (document.getElementById(`chk-${pending.toggledId}`)) return;
    if (
      document.activeElement &&
      document.activeElement !== document.body &&
      document.activeElement !== document.documentElement
    ) {
      return;
    }
    const nextEl =
      (pending.nextId ? document.getElementById(`chk-${pending.nextId}`) : null) ??
      (filteredRoster[0] ? document.getElementById(`chk-${filteredRoster[0].id}`) : null);
    (nextEl ?? uncheckedToggleRef.current)?.focus({ preventScroll: true });
  }, [filteredRoster, rosterOpen, uncheckedOnly, isChecked]);

  const filteredRosterRef = useRef(filteredRoster);
  filteredRosterRef.current = filteredRoster;
  const uncheckedOnlyRef = useRef(uncheckedOnly);
  uncheckedOnlyRef.current = uncheckedOnly;
  const checkedRef = useRef(state.checked);
  checkedRef.current = state.checked;

  const handleToggleEntry = useCallback(
    (id: string) => {
      if (
        uncheckedOnlyRef.current &&
        !Object.prototype.hasOwnProperty.call(checkedRef.current, id) &&
        document.activeElement?.id === `chk-${id}`
      ) {
        const list = filteredRosterRef.current;
        const idx = list.findIndex((item) => item.id === id);
        pendingFocusRef.current = {
          toggledId: id,
          nextId: list[idx + 1]?.id ?? list[idx - 1]?.id ?? null,
        };
      }
      toggleChecked(id);
    },
    [toggleChecked],
  );

  const basePct = Math.floor((baseDone / TOTAL_BASE_BESTIARY) * 100);

  return (
    <div className="space-y-6">
      {/* Collapsible Archylte Steppe Weather Lever Schematic */}
      <details
        className="crux-panel group rounded-2xl"
        onToggle={(event) => setWeatherOpen(event.currentTarget.open)}
      >
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-5 py-3.5 text-sm font-semibold text-slate-900 dark:text-violet-100 [&::-webkit-details-marker]:hidden">
          <span className="flex items-center gap-2">
            <CloudLightning className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            Archylte Steppe Weather Lever Guide &amp; 4-Boss Matrix
          </span>
          <ChevronDown
            className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-open:rotate-180 dark:text-violet-300"
            aria-hidden="true"
          />
        </summary>
        <div className="border-t border-[#ebe6f4] p-4 dark:border-violet-300/12 sm:p-5">
          {weatherOpen && <SteppeWeatherPanel />}
        </div>
      </details>

      {/* Complete Interactive Enemy Report Checklist (212 Base + 22 DLC) */}
      <section className="crux-panel overflow-hidden rounded-2xl">
        <div className="space-y-4 p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 flex-1 space-y-1.5">
              <p className="crux-eyebrow">Enemy Reports</p>
              <h2 className="flex items-center gap-2 font-display text-3xl font-bold text-slate-950 dark:text-violet-50">
                <BookOpen className="h-6 w-6 text-violet-700 dark:text-violet-400" aria-hidden="true" />
                Academic Rank: Monster Professor ({baseDone}/{TOTAL_BASE_BESTIARY} · {basePct}%)
              </h2>
              <p className="max-w-3xl text-sm text-slate-600 dark:text-slate-400">
                Turned in to Dr. M in Academia 4XX AF. Requires defeating every{' '}
                <strong>non-DLC</strong> enemy once — taming, checkmarks, and DLC Coliseum bosses (
                {dlcDone}/22 tracked separately) are not required.
              </p>
            </div>
            <button
              type="button"
              aria-expanded={rosterOpen}
              aria-controls="bestiary-roster-panel"
              onClick={() => setRosterOpen((v) => !v)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-violet-700 px-4 text-xs font-semibold text-white hover:bg-violet-800 dark:bg-amber-500 dark:text-[#060510] dark:hover:bg-amber-400"
            >
              {rosterOpen ? (
                <>
                  Hide Enemy Report Checklist
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  Show Enemy Report Checklist
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>

          {/* Official 7-Category Breakdown */}
          <div className="flex flex-wrap gap-1.5">
            {BESTIARY_BREAKDOWN.map((b) => (
              <span
                key={b.category}
                className="rounded-lg border border-[#ddd6eb] bg-[#faf8fe] px-2.5 py-1 font-era text-[11px] font-medium text-slate-700 dark:border-violet-300/15 dark:bg-[#15112c] dark:text-violet-200"
              >
                {b.category}: <strong className="tabular-nums">{b.count}</strong>
              </span>
            ))}
          </div>

          {/* Interactive 212 Base + 22 DLC Trackable Roster */}
          {rosterOpen && (
            <div
              id="bestiary-roster-panel"
              className="space-y-3.5 border-t border-[#ebe6f4] pt-4 dark:border-violet-300/12"
            >
              {rosterError ? (
                <div
                  role="alert"
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200"
                >
                  <span>Could not load the Enemy Report checklist. Try again or reload the guide.</span>
                  <button
                    type="button"
                    onClick={() => setRosterRetry((n) => n + 1)}
                    className="min-h-9 rounded-lg bg-violet-700 px-3 text-xs font-semibold text-white hover:bg-violet-800 dark:bg-violet-600 dark:hover:bg-violet-500"
                  >
                    Retry
                  </button>
                </div>
              ) : !loadedRoster || !rosterDisplay ? (
                <p role="status" className="rounded-xl border border-dashed border-[#ddd6eb] p-6 text-center text-sm text-slate-600 dark:border-violet-300/20 dark:text-slate-400">
                  Loading Enemy Report checklist…
                </p>
              ) : (
                <>
                  <div className="flex flex-wrap items-center gap-2">
                    <search className="relative min-w-[220px] flex-1">
                      <Search
                        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 dark:text-violet-300/80"
                        aria-hidden="true"
                      />
                      <input
                        ref={searchInputRef}
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search monsters by name, era, role, drop, or weakness…"
                        aria-label="Filter Bestiary roster"
                        className="h-10 w-full rounded-xl border border-[#7c7295] bg-white pl-9 pr-11 text-base text-slate-900 placeholder:text-slate-500 focus:border-violet-600 dark:border-violet-300/55 dark:bg-[#130f26] dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-violet-400 sm:pr-10 sm:text-xs"
                      />
                      {query.length > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            setQuery('');
                            searchInputRef.current?.focus();
                          }}
                          aria-label="Clear search"
                          className="absolute right-0 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-violet-100 sm:right-1 sm:size-8"
                        >
                          <X className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                    </search>

                    <div
                      role="group"
                      aria-label="Filter Bestiary scope"
                      className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#ddd6eb] bg-[#faf8fe] p-1 dark:border-violet-300/18 dark:bg-[#15112c]"
                    >
                      {(
                        [
                          { id: 'base', label: 'Base (212)' },
                          { id: 'dlc', label: 'DLC (22)' },
                          { id: 'all', label: 'All (234)' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={rosterScope === opt.id}
                          onClick={() => setRosterScope(opt.id)}
                          className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                            rosterScope === opt.id
                              ? 'border-violet-700 bg-violet-700 text-white dark:border-violet-400 dark:bg-violet-400 dark:text-[#060510]'
                              : 'border-transparent text-slate-700 hover:bg-violet-500/10 dark:text-slate-300'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      aria-pressed={tameableOnly}
                      onClick={() => setTameableOnly((v) => !v)}
                      className={`h-10 rounded-xl border px-3 text-xs font-semibold ${
                        tameableOnly
                          ? 'border-amber-600/60 bg-amber-500/14 text-amber-950 dark:border-amber-400/60 dark:text-amber-200'
                          : 'border-[#ddd6eb] bg-white text-slate-700 dark:border-violet-300/18 dark:bg-[#15112c] dark:text-slate-300'
                      }`}
                    >
                      Tameable only
                    </button>

                    <button
                      ref={uncheckedToggleRef}
                      type="button"
                      aria-pressed={uncheckedOnly}
                      onClick={() => setUncheckedOnly((v) => !v)}
                      className={`h-10 rounded-xl border px-3 text-xs font-semibold ${
                        uncheckedOnly
                          ? 'border-violet-600 bg-violet-600/12 text-violet-950 dark:border-violet-400 dark:bg-violet-400/18 dark:text-violet-50'
                          : 'border-[#ddd6eb] bg-white text-slate-700 dark:border-violet-300/18 dark:bg-[#15112c] dark:text-slate-300'
                      }`}
                    >
                      Remaining only
                    </button>
                  </div>

                  <div
                    role="group"
                    aria-label="Filter Bestiary category"
                    className="flex flex-wrap gap-1.5"
                  >
                    <button
                      type="button"
                      aria-pressed={category === 'ALL'}
                      onClick={() => setCategory('ALL')}
                      className={`min-h-8 rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                        category === 'ALL'
                          ? 'border-violet-600 bg-violet-600/12 text-violet-950 dark:border-violet-400 dark:bg-violet-400/18 dark:text-violet-50'
                          : 'border-[#ddd6eb] text-slate-600 dark:border-violet-300/15 dark:text-slate-400'
                      }`}
                    >
                      All Categories
                    </button>
                    {loadedRoster.categories.map((cat) => {
                      const cnt =
                        rosterScope === 'base'
                          ? loadedRoster.countsBase[cat] ?? 0
                          : rosterScope === 'dlc'
                            ? loadedRoster.countsDlc[cat] ?? 0
                            : loadedRoster.countsAll[cat] ?? 0;
                      return (
                        <button
                          key={cat}
                          type="button"
                          aria-pressed={category === cat}
                          onClick={() => setCategory(cat)}
                          className={`min-h-8 rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                            category === cat
                              ? 'border-violet-600 bg-violet-600/12 text-violet-950 dark:border-violet-400 dark:bg-violet-400/18 dark:text-violet-50'
                              : 'border-[#ddd6eb] text-slate-600 dark:border-violet-300/15 dark:text-slate-400'
                          }`}
                        >
                          {cat} ({cnt})
                        </button>
                      );
                    })}
                  </div>

                  <p className="font-era text-xs font-medium text-slate-600 dark:text-slate-400">
                    Showing {filteredRoster.length} of{' '}
                    {rosterScope === 'base' ? 212 : rosterScope === 'dlc' ? 22 : 234} Bestiary entries
                  </p>

                  {filteredRoster.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-[#ddd6eb] p-6 text-center text-sm text-slate-600 dark:border-violet-300/20 dark:text-slate-400">
                      No Enemy Report entries match your current filters.
                    </p>
                  ) : (
                    <ul className="divide-y divide-[#ebe6f4] overflow-hidden rounded-xl border border-[#ddd6eb] dark:divide-violet-300/12 dark:border-violet-300/16">
                      {filteredRoster.map((entry) => (
                        <BestiaryRow
                          key={entry.id}
                          entry={entry}
                          display={rosterDisplay.get(entry.id)!}
                          done={isChecked(entry.id)}
                          spoilerSafe={spoilerSafe}
                          onToggle={handleToggleEntry}
                        />
                      ))}
                    </ul>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        {/* Rare & Tricky Bestiary Alerts */}
        <div className="border-t border-[#ebe6f4] dark:border-violet-300/12">
          <div className="px-5 pb-2 pt-4 sm:px-6">
            <p className="font-era text-[11px] font-bold uppercase tracking-[0.12em] text-violet-800 dark:text-amber-300">
              Rare &amp; Tricky Spawn Notes
            </p>
          </div>
          <div className="divide-y divide-[#ebe6f4] dark:divide-violet-300/10">
            {RARE_BESTIARY_ALERTS.map((r) => (
              <div key={r.era} className="space-y-1 px-5 py-3.5 text-xs leading-relaxed sm:px-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-era font-bold uppercase tracking-wide text-violet-900 dark:text-amber-300">
                    {redactSpoilers(r.era, spoilerSafe)}
                  </p>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">
                    {redactSpoilers(r.targets, spoilerSafe)}
                  </p>
                </div>
                <p className="text-slate-600 dark:text-slate-400">
                  {redactSpoilers(r.tip, spoilerSafe)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Serendipity Slots & Silver Chocobo Racing */}
      <section className="crux-panel overflow-hidden rounded-2xl">
        <div className="grid grid-cols-1 divide-y divide-[#ebe6f4] dark:divide-violet-300/12 md:grid-cols-2 md:divide-x md:divide-y-0">
          <div className="space-y-2.5 p-5 text-xs leading-relaxed sm:p-6">
            <p className="crux-eyebrow">Serendipity Casino</p>
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-slate-950 dark:text-amber-200">
              <Coins className="h-5 w-5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              Slots &amp; Net +10,000 Serendipitous Rule
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-slate-700 dark:text-slate-300">
              {SERENDIPITY_GUIDE.slots.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5 p-5 text-xs leading-relaxed sm:p-6">
            <p className="crux-eyebrow">Chocobo Racing</p>
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-slate-950 dark:text-sky-200">
              <Flame className="h-5 w-5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              Silver Chocobo Racing Blueprint
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-slate-700 dark:text-slate-300">
              {SERENDIPITY_GUIDE.chocoboRacing.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Compact Veteran Monster Reference (links to Crystarium & Pack for full infusion rules) */}
      <section className="crux-panel overflow-hidden rounded-2xl">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#ebe6f4] p-5 dark:border-violet-300/12 sm:p-6">
          <div className="space-y-1">
            <p className="crux-eyebrow">Paradigm Pack Quick Reference</p>
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-slate-950 dark:text-violet-50 sm:text-3xl">
              <Dna className="h-5 w-5 text-fuchsia-600 dark:text-fuchsia-400" aria-hidden="true" />
              Notable Endgame Ally Sources
            </h2>
          </div>
          {onOpenCrystarium && (
            <button
              type="button"
              onClick={onOpenCrystarium}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-violet-600/35 bg-violet-600/8 px-3.5 text-xs font-semibold text-violet-900 hover:bg-violet-600/15 dark:border-violet-400/35 dark:bg-violet-400/10 dark:text-violet-100"
            >
              Open Crystarium &amp; Pack for infusion rules
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[660px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#ddd6eb] font-era text-[11px] uppercase tracking-wider text-slate-600 dark:border-violet-300/18 dark:text-slate-400">
                <th className="px-5 py-3 font-bold">Ally &amp; Role</th>
                <th className="px-4 py-3 font-bold">Location &amp; Tame Note</th>
                <th className="px-5 py-3 font-bold">Growth Build</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ebe6f4] leading-relaxed dark:divide-violet-300/10">
              {MONSTER_BUILDS.map((m) => (
                <tr key={m.id} id={m.id} className="crux-anchor">
                  <td className="whitespace-nowrap px-5 py-3.5">
                    <div className="font-display text-lg font-bold text-slate-950 dark:text-violet-100">
                      <SpoilerText
                        safe={redactSpoilers(m.name, spoilerSafe)}
                        real={m.name}
                        spoilerSafe={spoilerSafe}
                      />
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full border border-violet-500/35 bg-violet-500/12 px-2 py-0.5 font-era text-[10px] font-bold uppercase tracking-wider text-violet-900 dark:text-violet-200">
                        {m.role}
                      </span>
                      {m.isDlc && (
                        <span className="rounded-full border border-fuchsia-500/40 bg-fuchsia-500/12 px-2 py-0.5 font-era text-[10px] font-bold uppercase tracking-wider text-fuchsia-900 dark:text-fuchsia-300">
                          Optional DLC
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-slate-700 dark:text-slate-300">
                    <p>{redactSpoilers(m.location, spoilerSafe)}</p>
                    <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                      {redactSpoilers(m.tameRateNote, spoilerSafe)}
                    </p>
                  </td>
                  <td className="px-5 py-3.5 font-era font-semibold text-amber-900 dark:text-amber-300">
                    {redactSpoilers(m.growthBuild, spoilerSafe)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
