import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, CornerDownLeft, Search, X } from 'lucide-react';
import type * as SearchLib from '../../lib/search';
import type { SearchResultItem } from '../../types/guide';
import { ModalShell } from './ModalShell';

type SearchModule = typeof SearchLib;

let cachedSearchModule: SearchModule | null = null;

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  spoilerSafe: boolean;
  onSelectResult: (item: SearchResultItem) => void;
}

const KIND_LABELS: Record<SearchResultItem['kind'], string> = {
  episode: 'Episode',
  step: 'Step',
  fragment: 'Fragment',
  paradox: 'Paradox',
  artefact: 'Wild Artefact',
  monster: 'Monster',
  item: 'Item & Gear',
  dlc: 'DLC',
  achievement: 'Trophy',
};

export function CommandPalette({
  open,
  onClose,
  spoilerSafe,
  onSelectResult,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [searchMod, setSearchMod] = useState<SearchModule | null>(() => cachedSearchModule);
  const [loadFailed, setLoadFailed] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open || searchMod) return;
    let cancelled = false;
    setLoadFailed(false);
    void import('../../lib/search')
      .then((mod) => {
        cachedSearchModule = mod;
        if (!cancelled) setSearchMod(mod);
      })
      .catch(() => {
        if (!cancelled) setLoadFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [open, searchMod]);

  const results = useMemo(
    () => (open && searchMod ? searchMod.runSearch(query, searchMod.getSearchIndex(spoilerSafe), 24) : []),
    [open, query, searchMod, spoilerSafe],
  );

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIndex(0);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open || results.length === 0) return;
    const active = results[activeIndex];
    if (active) {
      document.getElementById(`cmd-res-${active.id}`)?.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex, open, results]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing || e.nativeEvent.keyCode === 229) return;
    if (e.key === 'Escape' && query.length > 0) {
      e.preventDefault();
      e.stopPropagation();
      e.nativeEvent.stopPropagation();
      setQuery('');
      return;
    }
    if (results.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const picked = results[activeIndex];
      if (picked) {
        onSelectResult(picked);
        onClose();
      }
    }
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      titleId="command-palette-title"
      title="Search Guide"
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-3">
        <search className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 dark:text-violet-300/80"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            data-dialog-initial-focus
            type="search"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-autocomplete="list"
            maxLength={120}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search episodes, Fragments, items, weapons, shops, Paradox Endings, monsters, trophies…"
            aria-label="Search guide"
            aria-controls={results.length > 0 ? 'command-palette-results' : undefined}
            aria-activedescendant={
              results[activeIndex] ? `cmd-res-${results[activeIndex]!.id}` : undefined
            }
            className="h-11 w-full rounded-[3px] border border-[#7c7295] bg-slate-50/80 pl-10 pr-11 text-base text-slate-900 placeholder:text-slate-500 focus:border-violet-600 focus:bg-white dark:border-violet-300/55 dark:bg-crux-950/70 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-violet-400 dark:focus:bg-crux-950 sm:pr-10 sm:text-sm"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="absolute right-0 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-[3px] text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-violet-100 sm:right-1.5 sm:size-8"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </search>

        {loadFailed ? (
          <p
            role="alert"
            className="rounded-[3px] border border-rose-200 bg-rose-50 p-4 text-center text-sm text-rose-900 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200"
          >
            Could not load search right now. Reload the guide and try again.
          </p>
        ) : !searchMod ? (
          <p className="rounded-[3px] border border-dashed border-slate-200 p-6 text-center text-sm text-slate-600 dark:border-violet-300/18 dark:text-slate-400">
            Loading search…
          </p>
        ) : results.length === 0 ? (
          <p className="rounded-[3px] border border-dashed border-slate-200 p-6 text-center text-sm text-slate-600 dark:border-violet-300/18 dark:text-slate-400">
            No matching entries for &ldquo;{query}&rdquo;.
          </p>
        ) : (
          <ul
            id="command-palette-results"
            role="listbox"
            aria-label="Search results"
            className="max-h-80 space-y-1 overflow-y-auto pr-1"
          >
            {results.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <li
                  key={item.id}
                  id={`cmd-res-${item.id}`}
                  role="option"
                  aria-selected={selected}
                  onMouseMove={() => {
                    if (activeIndex !== idx) setActiveIndex(idx);
                  }}
                  onClick={() => {
                    onSelectResult(item);
                    onClose();
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-[3px] border px-3 py-2.5 text-left ${
                    selected
                      ? 'border-violet-500/65 bg-violet-50 text-slate-950 dark:border-violet-400/50 dark:bg-violet-500/15 dark:text-violet-50'
                      : 'border-transparent text-slate-800 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-crux-800/70'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-[2px] bg-slate-100 px-2 py-0.5 font-era text-[11px] font-semibold text-slate-700 dark:bg-crux-800 dark:text-violet-200">
                        {KIND_LABELS[item.kind]}
                      </span>
                      {item.isMissable && (
                        <span className="inline-flex items-center gap-1 rounded-[2px] bg-rose-50 px-2 py-0.5 font-era text-[11px] font-semibold text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
                          <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                          Missable
                        </span>
                      )}
                      <span className="truncate text-sm font-medium">{item.title}</span>
                    </div>
                    <p
                      className={`mt-0.5 truncate text-xs ${
                        selected
                          ? 'text-slate-600 dark:text-slate-300'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {item.subtitle}
                    </p>
                  </div>
                  {selected && (
                    <CornerDownLeft
                      className="h-4 w-4 shrink-0 text-violet-700 dark:text-violet-300"
                      aria-hidden="true"
                    />
                  )}
                </li>
              );
            })}
          </ul>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-2.5 text-xs text-slate-600 dark:border-violet-300/18 dark:text-slate-400">
          <span>↑↓ Move · Enter Open · Esc {query ? 'Clear' : 'Close'}</span>
          <span role="status" aria-live="polite" className="tabular-nums">
            {!searchMod && !loadFailed
              ? 'Loading search…'
              : `${results.length} ${results.length === 1 ? 'result' : 'results'}`}
          </span>
        </div>
      </div>
    </ModalShell>
  );
}
