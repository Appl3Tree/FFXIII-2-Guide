import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search, X } from 'lucide-react';
import { FRAGMENTS, FRAGMENT_CATEGORIES } from '../../data/fragments';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { redactSpoilers, scrollElementIntoView } from '../../lib/spoiler';
import type { FragmentEntry } from '../../types/guide';
import { CruxCheckbox } from '../ui/CruxCheckbox';
import { FragmentCrystalIcon } from '../ui/GameIcons';
import { SpoilerText } from '../ui/SpoilerText';
import { TemporalProgressBar } from '../ui/TemporalProgressBar';

export interface FragmentJump {
  anchorId?: string;
  nonce: number;
}

interface FragmentsViewProps {
  jumpRequest?: FragmentJump | null;
  onJumpHandled?: (nonce: number) => void;
}

interface PreparedFragment extends FragmentEntry {
  padded: string;
  displayName: string;
  displayCat: string;
  displayEra: string;
  displayHow: string;
  haystack: string;
}

const OPTION_CLASS = 'bg-white text-slate-900 dark:bg-[#130f26] dark:text-slate-100';

const FRAGMENTS_BY_CATEGORY: Record<string, string[]> = Object.fromEntries(
  FRAGMENT_CATEGORIES.map((cat) => [
    cat,
    FRAGMENTS.filter((f) => f.category === cat).map((f) => f.id),
  ]),
);

const FragmentRow = memo(function FragmentRow({
  fragment,
  done,
  spoilerSafe,
  onToggle,
}: {
  fragment: PreparedFragment;
  done: boolean;
  spoilerSafe: boolean;
  onToggle: (id: string) => void;
}) {
  return (
    <article
      id={fragment.id}
      className={`crux-anchor flex items-start gap-2.5 px-4 py-3.5 sm:px-5 ${
        done ? 'bg-emerald-500/[0.05] dark:bg-emerald-400/[0.05]' : ''
      }`}
    >
      <CruxCheckbox
        id={`chk-${fragment.id}`}
        checked={done}
        onChange={() => onToggle(fragment.id)}
        ariaLabel={`Mark Fragment #${fragment.number} (${fragment.displayName}) collected`}
        accent="gold"
      />
      <div className="min-w-0 flex-1 space-y-1 pt-0.5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-medium tabular-nums text-fuchsia-800 dark:text-cyan-300">
              #{fragment.padded}
            </span>
            <h3
              className={`font-display text-[15px] font-bold leading-snug tracking-[0.02em] ${
                done
                  ? 'text-slate-500 line-through dark:text-slate-400'
                  : 'text-[var(--text-primary)]'
              }`}
            >
              <SpoilerText
                safe={fragment.displayName}
                real={fragment.name}
                spoilerSafe={spoilerSafe}
              />
            </h3>
          </div>
          <p className="crux-stamp crux-stamp-cyan text-[11px]">
            {fragment.displayCat} · {fragment.displayEra}
          </p>
        </div>
        <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-[13px]">
          {fragment.displayHow}
        </p>
      </div>
    </article>
  );
});

export function FragmentsView({ jumpRequest, onJumpHandled }: FragmentsViewProps) {
  const { state, isChecked, toggleChecked, setCheckedMany } = useGuideProgress();
  const [category, setCategory] = useState<string>('ALL');
  const [onlyRemaining, setOnlyRemaining] = useState(false);
  const [access, setAccess] = useState<'all' | 'preclear' | 'clear'>('all');
  const [query, setQuery] = useState('');
  const topSectionRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const remainingToggleRef = useRef<HTMLInputElement>(null);
  const pendingFocusRef = useRef<{ toggledId: string; nextId: string | null } | null>(null);

  const spoilerSafe = state.preferences.spoilerSafe;

  useEffect(() => {
    if (!jumpRequest) return;
    setCategory('ALL');
    setOnlyRemaining(false);
    setAccess('all');
    setQuery('');
    const { anchorId, nonce } = jumpRequest;
    const timer = window.setTimeout(() => {
      if (anchorId) {
        scrollElementIntoView(document.getElementById(anchorId));
      } else {
        scrollElementIntoView(topSectionRef.current);
      }
      onJumpHandled?.(nonce);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [jumpRequest, onJumpHandled]);

  const preparedFragments = useMemo<PreparedFragment[]>(() => {
    return FRAGMENTS.map((f) => {
      const padded = String(f.number).padStart(3, '0');
      const displayName =
        f.isParadox && spoilerSafe
          ? `Paradox Ending Transcript #${f.number - 152}`
          : redactSpoilers(f.name, spoilerSafe);
      const displayCat = redactSpoilers(f.category, spoilerSafe);
      const displayEra = redactSpoilers(f.era, spoilerSafe);
      const displayHow = redactSpoilers(f.howToObtain, spoilerSafe);
      const haystack =
        `#${f.number} #${padded} ${displayName} ${displayCat} ${displayEra} ${displayHow}`.toLowerCase();
      return {
        ...f,
        padded,
        displayName,
        displayCat,
        displayEra,
        displayHow,
        haystack,
      };
    });
  }, [spoilerSafe]);

  const collectedCount = useMemo(() => {
    let n = 0;
    for (const f of FRAGMENTS) {
      if (Object.prototype.hasOwnProperty.call(state.checked, f.id)) n += 1;
    }
    return n;
  }, [state.checked]);

  const checkedFilter = onlyRemaining ? state.checked : null;

  const filtered = useMemo(() => {
    const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return preparedFragments.filter((f) => {
      if (category !== 'ALL' && f.category !== category) return false;
      if (access !== 'all' && f.tags.includes('postgame') !== (access === 'clear')) return false;
      if (checkedFilter && Object.prototype.hasOwnProperty.call(checkedFilter, f.id)) return false;
      if (tokens.length > 0 && !tokens.every((tok) => f.haystack.includes(tok))) {
        return false;
      }
      return true;
    });
  }, [preparedFragments, category, access, checkedFilter, query]);

  const categoryIds = category === 'ALL' ? [] : (FRAGMENTS_BY_CATEGORY[category] ?? []);
  const categoryAllDone = categoryIds.length > 0 && categoryIds.every((id) => isChecked(id));

  useLayoutEffect(() => {
    const pending = pendingFocusRef.current;
    if (!pending) return;
    pendingFocusRef.current = null;
    if (!onlyRemaining || !isChecked(pending.toggledId)) return;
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
      (filtered[0] ? document.getElementById(`chk-${filtered[0].id}`) : null);
    (nextEl ?? remainingToggleRef.current)?.focus({ preventScroll: true });
  }, [filtered, onlyRemaining, isChecked]);

  const filteredRef = useRef(filtered);
  filteredRef.current = filtered;
  const onlyRemainingRef = useRef(onlyRemaining);
  onlyRemainingRef.current = onlyRemaining;
  const checkedRef = useRef(state.checked);
  checkedRef.current = state.checked;

  const handleToggleFragment = useCallback(
    (id: string) => {
      if (
        onlyRemainingRef.current &&
        !Object.prototype.hasOwnProperty.call(checkedRef.current, id) &&
        document.activeElement?.id === `chk-${id}`
      ) {
        const list = filteredRef.current;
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

  const pct = collectedCount === 160 ? 100 : Math.floor((collectedCount / 160) * 100);

  return (
    <div className="space-y-6">
      <section ref={topSectionRef} className="crux-panel crux-anchor space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="crux-eyebrow">Fragment Checklist</p>
            <h2 className="flex items-center gap-2 font-display text-xl font-bold tracking-[0.02em] text-[var(--text-primary)] sm:text-2xl">
              <FragmentCrystalIcon className="h-5 w-5 text-fuchsia-700 dark:text-cyan-400" />
              All 160 Fragments ({collectedCount}/160)
            </h2>
            <p className="max-w-3xl text-sm text-[var(--text-secondary)]">
              Grouped across all 13 in-game Fragment Categories. Collecting all 160 unlocks{' '}
              <strong>Defragmented</strong>, the <strong>Clock Master</strong> skill, and the
              post-credits Secret Ending.
            </p>
          </div>
          <div className="rounded-[2px] border border-[var(--border-crux)] bg-[var(--bg-surface-tint)] px-4 py-2.5 text-right">
            <span className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Defragmented
            </span>
            <p className="mt-0.5 font-mono text-2xl font-medium tabular-nums leading-none text-fuchsia-800 dark:text-cyan-300">
              {pct}%
            </p>
          </div>
        </div>
        <TemporalProgressBar
          percent={(collectedCount / 160) * 100}
          label="160 Fragments collected"
          size="md"
        />

        {/* Category Pills */}
        <div
          role="group"
          aria-label="Filter fragments by category"
          className="flex flex-nowrap gap-1.5 overflow-x-auto border-t border-[#ebe6f4] pb-1 pt-4 dark:border-violet-300/12 sm:flex-wrap sm:overflow-visible sm:pb-0"
        >
          <button
            type="button"
            aria-pressed={category === 'ALL'}
            onClick={() => setCategory('ALL')}
            className={`min-h-8 shrink-0 rounded-[3px] border px-2.5 py-1 text-xs font-semibold focus-visible:outline-offset-[-2px] ${
              category === 'ALL'
                ? 'border-violet-600 bg-violet-600/12 text-violet-950 dark:border-violet-400 dark:bg-violet-400/18 dark:text-violet-50'
                : 'border-[#ddd6eb] text-slate-700 hover:bg-violet-50/50 dark:border-violet-300/16 dark:text-slate-300 dark:hover:bg-[#15112c]'
            }`}
          >
            All 13 Categories (160)
          </button>
          {FRAGMENT_CATEGORIES.map((cat) => {
            const ids = FRAGMENTS_BY_CATEGORY[cat] ?? [];
            let doneInCat = 0;
            for (const id of ids) if (isChecked(id)) doneInCat += 1;
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(cat)}
                className={`min-h-8 shrink-0 rounded-[3px] border px-2.5 py-1 text-xs font-semibold focus-visible:outline-offset-[-2px] ${
                  active
                    ? 'border-violet-600 bg-violet-600/12 text-violet-950 dark:border-violet-400 dark:bg-violet-400/18 dark:text-violet-50'
                    : 'border-[#ddd6eb] text-slate-700 hover:bg-violet-50/50 dark:border-violet-300/16 dark:text-slate-300 dark:hover:bg-[#15112c]'
                }`}
              >
                {redactSpoilers(cat, spoilerSafe)}{' '}
                <span className="tabular-nums opacity-75">
                  ({doneInCat}/{ids.length})
                </span>
              </button>
            );
          })}
        </div>

        {/* Search & Filters */}
        <search className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative min-w-[230px] flex-1 sm:max-w-md">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-violet-700 dark:text-violet-400"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by name, #001, or era (e.g. Oerba 400, Serendipity)…"
              aria-label="Filter 160 Fragments"
              className="h-10 w-full rounded-[3px] border border-[#7c7295] bg-white pl-9 pr-11 text-base text-slate-900 placeholder:text-slate-500 focus:border-violet-600 dark:border-violet-300/55 dark:bg-[#130f26] dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-violet-400 sm:pr-10 sm:text-sm"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  searchInputRef.current?.focus();
                }}
                aria-label="Clear search"
                className="absolute right-0 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-[3px] text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-violet-100 sm:right-1 sm:size-8"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {category !== 'ALL' && (
              <button
                type="button"
                onClick={() => setCheckedMany(categoryIds, !categoryAllDone)}
                className="min-h-10 rounded-[3px] border border-violet-600/35 bg-violet-600/8 px-3 text-xs font-semibold text-violet-900 hover:bg-violet-600/15 dark:border-violet-400/35 dark:bg-violet-400/10 dark:text-violet-100"
              >
                {categoryAllDone ? 'Uncheck category' : 'Check entire category'}
              </button>
            )}

            <div className="inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <label htmlFor="fragments-access-select">Access</label>
              <span className="relative inline-block">
                <select
                  id="fragments-access-select"
                  value={access}
                  onChange={(event) =>
                    setAccess(
                      event.target.value === 'preclear'
                        ? 'preclear'
                        : event.target.value === 'clear'
                          ? 'clear'
                          : 'all',
                    )
                  }
                  className="min-h-10 appearance-none rounded-[3px] border border-[#7c7295] bg-white py-1.5 pl-3 pr-8 text-base font-medium text-slate-900 focus:border-violet-600 dark:border-violet-300/55 dark:bg-[#130f26] dark:text-slate-100 dark:focus:border-violet-400 sm:text-xs"
                >
                  <option value="all" className={OPTION_CLASS}>
                    Before and after clear
                  </option>
                  <option value="preclear" className={OPTION_CLASS}>
                    Available before clear
                  </option>
                  <option value="clear" className={OPTION_CLASS}>
                    Requires story clear
                  </option>
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 dark:text-violet-300"
                  aria-hidden="true"
                />
              </span>
            </div>

            <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
              <input
                ref={remainingToggleRef}
                type="checkbox"
                checked={onlyRemaining}
                onChange={(e) => setOnlyRemaining(e.target.checked)}
                className="h-4 w-4 rounded-[2px] accent-violet-600"
              />
              Remaining only ({filtered.length} shown)
            </label>
          </div>
        </search>
      </section>

      {/* Fragment Checklist Rows */}
      {filtered.length === 0 ? (
        <p role="status" className="crux-panel p-5 text-sm text-slate-700 dark:text-slate-300">
          No Fragments match these filters.{' '}
          <button
            type="button"
            className="crux-inline-btn font-semibold text-violet-800 underline underline-offset-4 dark:text-violet-300"
            onClick={() => {
              setCategory('ALL');
              setAccess('all');
              setOnlyRemaining(false);
              setQuery('');
            }}
          >
            Clear filters
          </button>
        </p>
      ) : (
        <section aria-label="Fragment checklist" className="crux-panel overflow-hidden">
          <div className="divide-y divide-[#ebe6f4] dark:divide-violet-300/12">
            {filtered.map((f) => (
              <FragmentRow
                key={f.id}
                fragment={f}
                done={isChecked(f.id)}
                spoilerSafe={spoilerSafe}
                onToggle={handleToggleFragment}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
