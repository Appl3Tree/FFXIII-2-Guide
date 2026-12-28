import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search, ShoppingBag, X } from 'lucide-react';
import {
  FF132_ACCESSORIES,
  FF132_ITEMS,
  FF132_WEAPONS,
  type EnemyDropLink,
  type Ff132AccessoryEntry,
  type Ff132ItemEntry,
  type Ff132WeaponEntry,
  type ItemAvailability,
  type ShopOfferEntry,
} from '../../data/itemsCatalog';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { redactSpoilers, scrollElementIntoView } from '../../lib/spoiler';

export type ItemCatalogTab =
  | 'weapons'
  | 'accessories'
  | 'consumables'
  | 'materials'
  | 'components'
  | 'key-items'
  | 'adornments';

export interface ItemsJump {
  anchorId: string;
  category?: ItemCatalogTab;
  nonce: number;
}

interface ItemsViewProps {
  jumpRequest?: ItemsJump | null;
  onJumpHandled?: (nonce: number) => void;
  onJumpToEnemy?: (enemyId: string) => void;
}

type AvailabilityFilter = 'all' | 'stock-pc' | 'dlc-promo';
type SourceFilter = 'all' | 'shops' | 'drops';
type CharacterFilter = 'ALL' | 'Serah' | 'Noel';

type CatalogEntry = Ff132WeaponEntry | Ff132AccessoryEntry | Ff132ItemEntry;

const PAGE_SIZE = 60;
const INITIAL_DROP_CHIPS = 6;
const OPTION_CLASS = 'bg-white text-slate-900 dark:bg-[#130f26] dark:text-slate-100';

const CONSUMABLES_LIST = FF132_ITEMS.filter(
  (it) => it.type === 'Item' || it.type === 'Specialty Item',
);
const MATERIALS_LIST = FF132_ITEMS.filter((it) => it.type === 'Monster Material');
const COMPONENTS_LIST = FF132_ITEMS.filter((it) => it.type === 'Component');
const KEY_ITEMS_LIST = FF132_ITEMS.filter((it) => it.type === 'Key Item');
const ADORNMENTS_LIST = FF132_ITEMS.filter((it) => it.type === 'Adornment');

const TAB_LISTS: Record<ItemCatalogTab, readonly CatalogEntry[]> = {
  weapons: FF132_WEAPONS,
  accessories: FF132_ACCESSORIES,
  consumables: CONSUMABLES_LIST,
  materials: MATERIALS_LIST,
  components: COMPONENTS_LIST,
  'key-items': KEY_ITEMS_LIST,
  adornments: ADORNMENTS_LIST,
};

const TABS: readonly { id: ItemCatalogTab; label: string; count: number }[] = [
  { id: 'weapons', label: 'Weapons', count: FF132_WEAPONS.length },
  { id: 'accessories', label: 'Accessories', count: FF132_ACCESSORIES.length },
  { id: 'consumables', label: 'Battle & Specialty', count: CONSUMABLES_LIST.length },
  { id: 'materials', label: 'Monster Materials', count: MATERIALS_LIST.length },
  { id: 'components', label: 'Components', count: COMPONENTS_LIST.length },
  { id: 'key-items', label: 'Key Items', count: KEY_ITEMS_LIST.length },
  { id: 'adornments', label: 'Adornments', count: ADORNMENTS_LIST.length },
];

const TOTAL_CATALOG_COUNT =
  FF132_WEAPONS.length + FF132_ACCESSORIES.length + FF132_ITEMS.length;

const ITEM_TAB_BY_ID = new Map<string, ItemCatalogTab>();
const ITEM_INDEX_IN_TAB = new Map<string, number>();

for (const tab of TABS) {
  const list = TAB_LISTS[tab.id];
  for (let i = 0; i < list.length; i += 1) {
    const entry = list[i]!;
    ITEM_TAB_BY_ID.set(entry.id, tab.id);
    ITEM_INDEX_IN_TAB.set(entry.id, i);
  }
}

function foldText(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[‘’]/g, "'")
    .replace(/[‐‑–—]/g, '-')
    .toLowerCase();
}

function buildEntryHaystack(entry: CatalogEntry, spoilerSafe: boolean): string {
  const clean = (s: string) => redactSpoilers(s, spoilerSafe);
  const parts: string[] = [clean(entry.name), clean(entry.price), clean(entry.sellValue)];

  if ('character' in entry) {
    parts.push(
      entry.character,
      clean(entry.passiveAbility),
      clean(entry.bonusAbility),
      clean(entry.components),
    );
  } else if ('equipCost' in entry) {
    parts.push(
      entry.equipCost,
      ...entry.passiveAbilities.map(clean),
      clean(entry.bonusAbility),
      clean(entry.components),
    );
  } else {
    parts.push(
      entry.type,
      entry.effect ? clean(entry.effect) : '',
      entry.removedStatus ? clean(entry.removedStatus) : '',
      entry.grantedStatus ? clean(entry.grantedStatus) : '',
    );
  }

  if (entry.shopOffers) {
    for (const offer of entry.shopOffers) {
      parts.push(
        offer.category,
        clean(offer.triggerEra),
        offer.exclusiveEra ? clean(offer.exclusiveEra) : '',
      );
    }
  }
  if (entry.droppedBy) {
    for (const drop of entry.droppedBy) {
      parts.push(clean(drop.enemyName), drop.slot);
    }
  }
  if (entry.note) {
    parts.push(clean(entry.note));
  }
  return foldText(parts.join(' '));
}

function matchesAvailability(availability: ItemAvailability, filter: AvailabilityFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'stock-pc') {
    return availability === 'all' || availability === 'included-dlc';
  }
  return availability !== 'all';
}

function matchesSource(entry: CatalogEntry, filter: SourceFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'shops') {
    return Boolean(
      (entry.shopOffers && entry.shopOffers.length > 0) ||
        (entry.price && entry.price !== 'Not sold'),
    );
  }
  return Boolean(entry.droppedBy && entry.droppedBy.length > 0);
}

function formatSellValue(sellValue: string): string {
  if (!sellValue || sellValue === '—') return '—';
  if (sellValue === '0') return '0 gil';
  return sellValue;
}

function AvailabilityBadge({ availability }: { availability: ItemAvailability }) {
  if (availability === 'all') return null;

  const config: Record<
    Exclude<ItemAvailability, 'all'>,
    { label: string; className: string }
  > = {
    'included-dlc': {
      label: 'Included DLC',
      className:
        'border-fuchsia-500/40 bg-fuchsia-500/12 text-fuchsia-900 dark:border-fuchsia-400/45 dark:bg-fuchsia-500/16 dark:text-fuchsia-200',
    },
    'console-dlc': {
      label: 'Console DLC',
      className:
        'border-amber-600/40 bg-amber-500/12 text-amber-950 dark:border-amber-400/45 dark:bg-amber-500/16 dark:text-amber-200',
    },
    'xbox-exclusive': {
      label: 'Xbox 360 Only',
      className:
        'border-emerald-600/40 bg-emerald-500/10 text-emerald-900 dark:border-emerald-400/45 dark:bg-emerald-500/16 dark:text-emerald-200',
    },
    'jp-promo': {
      label: 'JP Promo',
      className:
        'border-sky-600/40 bg-sky-500/10 text-sky-900 dark:border-sky-400/45 dark:bg-sky-500/16 dark:text-sky-200',
    },
  };

  const badge = config[availability];
  return (
    <span
      className={`rounded-[2px] border px-2 py-0.5 font-era text-[10px] font-bold uppercase tracking-wider ${badge.className}`}
    >
      {badge.label}
    </span>
  );
}

function ShopOffersLine({
  offers,
  spoilerSafe,
}: {
  offers: ShopOfferEntry[] | undefined;
  spoilerSafe: boolean;
}) {
  if (!offers || offers.length === 0) return null;
  const clean = (s: string) => redactSpoilers(s, spoilerSafe);
  const allSameSpecial = offers.every(
    (o) => o.exclusiveEra && o.exclusiveEra === o.triggerEra,
  );

  if (allSameSpecial) {
    return (
      <p className="text-[11px] leading-relaxed text-slate-700 dark:text-slate-300">
        <strong>Chocolina Special Stock:</strong>{' '}
        {offers.map((o) => clean(o.exclusiveEra!)).join(' · ')}
      </p>
    );
  }

  return (
    <p className="text-[11px] leading-relaxed text-slate-700 dark:text-slate-300">
      <strong>Chocolina Shop:</strong>{' '}
      {offers
        .map((o) => {
          const trigger = clean(o.triggerEra);
          if (o.exclusiveEra && o.exclusiveEra !== o.triggerEra) {
            return `Special at ${clean(o.exclusiveEra)} (unlocks ${trigger})`;
          }
          if (o.exclusiveEra) {
            return `${clean(o.exclusiveEra)} (Special stock)`;
          }
          return `Unlocks ${trigger}`;
        })
        .join(' · ')}
    </p>
  );
}

function DroppedByList({
  drops,
  spoilerSafe,
  onJumpToEnemy,
}: {
  drops: EnemyDropLink[] | undefined;
  spoilerSafe: boolean;
  onJumpToEnemy?: (enemyId: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  if (!drops || drops.length === 0) return null;
  const hasOverflow = drops.length > INITIAL_DROP_CHIPS;
  const shown = expanded || !hasOverflow ? drops : drops.slice(0, INITIAL_DROP_CHIPS);

  return (
    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
      <span className="font-era text-[11px] font-bold text-slate-600 dark:text-slate-400">
        Dropped By:
      </span>
      {shown.map((d, idx) => {
        const enemyLabel = redactSpoilers(d.enemyName, spoilerSafe);
        const rateSuffix = d.rate ? ` ${d.rate}` : '';
        const text = `${enemyLabel} (${d.slot}${rateSuffix})`;
        if (!onJumpToEnemy) {
          return (
            <span
              key={`${d.enemyId}-${d.slot}-${idx}`}
              className="rounded-[2px] border border-[#ddd6eb] bg-[#faf8fe] px-2 py-0.5 text-[11px] font-medium text-slate-800 dark:border-violet-300/18 dark:bg-[#15112c] dark:text-violet-100"
            >
              {text}
            </span>
          );
        }
        return (
          <button
            key={`${d.enemyId}-${d.slot}-${idx}`}
            type="button"
            onClick={() => onJumpToEnemy(d.enemyId)}
            className="crux-inline-btn inline-flex min-h-7 items-center rounded-[3px] border border-violet-600/35 bg-violet-600/[0.07] px-2.5 py-1 text-[11px] font-semibold text-violet-900 hover:border-violet-600/60 hover:bg-violet-600/15 dark:border-violet-400/35 dark:bg-violet-400/10 dark:text-violet-200 dark:hover:border-amber-400/50 dark:hover:text-amber-200"
          >
            {text}
          </button>
        );
      })}
      {hasOverflow && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((v) => !v)}
          className="crux-inline-btn inline-flex min-h-7 items-center rounded-[3px] border border-[#ddd6eb] bg-white px-2.5 py-1 font-era text-[11px] font-semibold text-slate-700 hover:border-violet-500/50 hover:text-violet-900 dark:border-violet-300/20 dark:bg-[#15112c] dark:text-slate-300 dark:hover:border-amber-400/45 dark:hover:text-amber-200"
        >
          {expanded ? 'Show fewer' : `+${drops.length - INITIAL_DROP_CHIPS} more`}
        </button>
      )}
    </div>
  );
}

const WeaponRow = memo(function WeaponRow({
  entry,
  spoilerSafe,
  highlighted,
  onJumpToEnemy,
}: {
  entry: Ff132WeaponEntry;
  spoilerSafe: boolean;
  highlighted: boolean;
  onJumpToEnemy?: (enemyId: string) => void;
}) {
  const cleanName = redactSpoilers(entry.name, spoilerSafe);
  const cleanPassive = redactSpoilers(entry.passiveAbility, spoilerSafe);
  const cleanBonus = redactSpoilers(entry.bonusAbility, spoilerSafe);
  const cleanComponents = entry.components ? redactSpoilers(entry.components, spoilerSafe) : '';
  const cleanPrice = redactSpoilers(entry.price, spoilerSafe);
  const isSerah = entry.character === 'Serah';

  return (
    <li
      id={entry.id}
      className={`crux-anchor space-y-1.5 px-4 py-3.5 text-xs sm:px-5 ${
        highlighted ? 'bg-amber-500/[0.09] dark:bg-amber-400/[0.1]' : ''
      }`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-display text-lg font-bold leading-snug text-slate-950 dark:text-violet-50">
            {cleanName}
          </h3>
          <span
            className={`rounded-[2px] border px-2 py-0.5 font-era text-[10px] font-bold uppercase tracking-wider ${
              isSerah
                ? 'border-fuchsia-500/40 bg-fuchsia-500/10 text-fuchsia-900 dark:border-fuchsia-400/40 dark:bg-fuchsia-500/15 dark:text-fuchsia-200'
                : 'border-sky-600/40 bg-sky-500/10 text-sky-900 dark:border-sky-400/40 dark:bg-sky-500/15 dark:text-sky-200'
            }`}
          >
            {entry.character}
          </span>
          <AvailabilityBadge availability={entry.availability} />
        </div>
        <div className="flex flex-wrap items-center gap-x-3 font-era text-[11px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
          <span>Buy: {cleanPrice}</span>
          <span>Sell: {formatSellValue(entry.sellValue)}</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-x-3 gap-y-1 font-era text-[11px] tabular-nums text-slate-700 dark:text-slate-300">
        <span>
          <strong>STR:</strong> {entry.strength}
        </span>
        <span>
          <strong>MAG:</strong> {entry.magic}
        </span>
        {cleanPassive && cleanPassive !== '—' && (
          <span className="font-semibold text-violet-900 dark:text-violet-200">
            Passive: {cleanPassive}
          </span>
        )}
        {cleanBonus && cleanBonus !== '—' && (
          <span className="text-amber-900 dark:text-amber-300">
            Synthesis: {cleanBonus}
          </span>
        )}
      </div>

      {cleanComponents && (
        <p className="text-[11px] text-slate-700 dark:text-slate-300">
          <strong>Craft Components:</strong> {cleanComponents}
        </p>
      )}

      <ShopOffersLine offers={entry.shopOffers} spoilerSafe={spoilerSafe} />
      <DroppedByList
        drops={entry.droppedBy}
        spoilerSafe={spoilerSafe}
        onJumpToEnemy={onJumpToEnemy}
      />

      {entry.note && (
        <p className="callout-crystal px-3 py-1.5 text-[11px] leading-relaxed text-slate-800 dark:text-slate-200">
          {redactSpoilers(entry.note, spoilerSafe)}
        </p>
      )}
    </li>
  );
});

const AccessoryRow = memo(function AccessoryRow({
  entry,
  spoilerSafe,
  highlighted,
  onJumpToEnemy,
}: {
  entry: Ff132AccessoryEntry;
  spoilerSafe: boolean;
  highlighted: boolean;
  onJumpToEnemy?: (enemyId: string) => void;
}) {
  const cleanName = redactSpoilers(entry.name, spoilerSafe);
  const cleanPassives = entry.passiveAbilities
    .map((p) => redactSpoilers(p, spoilerSafe))
    .filter(Boolean)
    .join(' · ');
  const cleanBonus = redactSpoilers(entry.bonusAbility, spoilerSafe);
  const cleanComponents = entry.components ? redactSpoilers(entry.components, spoilerSafe) : '';
  const cleanPrice = redactSpoilers(entry.price, spoilerSafe);

  return (
    <li
      id={entry.id}
      className={`crux-anchor space-y-1.5 px-4 py-3.5 text-xs sm:px-5 ${
        highlighted ? 'bg-amber-500/[0.09] dark:bg-amber-400/[0.1]' : ''
      }`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-display text-lg font-bold leading-snug text-slate-950 dark:text-violet-50">
            {cleanName}
          </h3>
          <span className="rounded-[2px] border border-violet-500/35 bg-violet-500/10 px-2 py-0.5 font-era text-[10px] font-bold tabular-nums text-violet-900 dark:border-violet-400/40 dark:bg-violet-500/15 dark:text-violet-200">
            Capacity {entry.equipCost}
          </span>
          <AvailabilityBadge availability={entry.availability} />
        </div>
        <div className="flex flex-wrap items-center gap-x-3 font-era text-[11px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
          <span>Buy: {cleanPrice}</span>
          <span>Sell: {formatSellValue(entry.sellValue)}</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-800 dark:text-slate-200">
        {cleanPassives && (
          <span>
            <strong>Abilities:</strong> {cleanPassives}
          </span>
        )}
        {cleanBonus && cleanBonus !== '—' && (
          <span className="font-era text-[11px] font-semibold text-amber-900 dark:text-amber-300">
            Synthesis: {cleanBonus}
          </span>
        )}
      </div>

      {cleanComponents && (
        <p className="text-[11px] text-slate-700 dark:text-slate-300">
          <strong>Craft Components:</strong> {cleanComponents}
        </p>
      )}

      <ShopOffersLine offers={entry.shopOffers} spoilerSafe={spoilerSafe} />
      <DroppedByList
        drops={entry.droppedBy}
        spoilerSafe={spoilerSafe}
        onJumpToEnemy={onJumpToEnemy}
      />

      {entry.note && (
        <p className="callout-crystal px-3 py-1.5 text-[11px] leading-relaxed text-slate-800 dark:text-slate-200">
          {redactSpoilers(entry.note, spoilerSafe)}
        </p>
      )}
    </li>
  );
});

const CatalogItemRow = memo(function CatalogItemRow({
  entry,
  spoilerSafe,
  highlighted,
  onJumpToEnemy,
}: {
  entry: Ff132ItemEntry;
  spoilerSafe: boolean;
  highlighted: boolean;
  onJumpToEnemy?: (enemyId: string) => void;
}) {
  const cleanName = redactSpoilers(entry.name, spoilerSafe);
  const cleanPrice = redactSpoilers(entry.price, spoilerSafe);
  const cleanEffect = entry.effect ? redactSpoilers(entry.effect, spoilerSafe) : '';
  const cleanRemoved = entry.removedStatus ? redactSpoilers(entry.removedStatus, spoilerSafe) : '';
  const cleanGranted = entry.grantedStatus ? redactSpoilers(entry.grantedStatus, spoilerSafe) : '';

  return (
    <li
      id={entry.id}
      className={`crux-anchor space-y-1.5 px-4 py-3.5 text-xs sm:px-5 ${
        highlighted ? 'bg-amber-500/[0.09] dark:bg-amber-400/[0.1]' : ''
      }`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-display text-lg font-bold leading-snug text-slate-950 dark:text-violet-50">
            {cleanName}
          </h3>
          <span className="rounded-[2px] border border-[#ddd6eb] bg-[#faf8fe] px-2 py-0.5 font-era text-[10px] font-bold uppercase tracking-wider text-slate-700 dark:border-violet-300/20 dark:bg-[#15112c] dark:text-violet-200">
            {entry.type}
          </span>
          <AvailabilityBadge availability={entry.availability} />
        </div>
        <div className="flex flex-wrap items-center gap-x-3 font-era text-[11px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
          <span>Buy: {cleanPrice}</span>
          <span>Sell: {formatSellValue(entry.sellValue)}</span>
        </div>
      </div>

      {cleanEffect && (
        <p className="text-xs leading-relaxed text-slate-800 dark:text-slate-200">
          {cleanEffect}
        </p>
      )}

      {(cleanRemoved || cleanGranted) && (
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-700 dark:text-slate-300">
          {cleanRemoved && (
            <span>
              <strong>Removes:</strong> {cleanRemoved}
            </span>
          )}
          {cleanGranted && (
            <span>
              <strong>Grants:</strong> {cleanGranted}
            </span>
          )}
        </div>
      )}

      <ShopOffersLine offers={entry.shopOffers} spoilerSafe={spoilerSafe} />
      <DroppedByList
        drops={entry.droppedBy}
        spoilerSafe={spoilerSafe}
        onJumpToEnemy={onJumpToEnemy}
      />

      {entry.note && (
        <p className="callout-crystal px-3 py-1.5 text-[11px] leading-relaxed text-slate-800 dark:text-slate-200">
          {redactSpoilers(entry.note, spoilerSafe)}
        </p>
      )}
    </li>
  );
});

export function ItemsView({ jumpRequest, onJumpHandled, onJumpToEnemy }: ItemsViewProps) {
  const { state } = useGuideProgress();
  const spoilerSafe = state.preferences.spoilerSafe;

  const [activeTab, setActiveTab] = useState<ItemCatalogTab>('weapons');
  const [query, setQuery] = useState('');
  const [availabilityFilter, setAvailabilityFilter] = useState<AvailabilityFilter>('all');
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all');
  const [characterFilter, setCharacterFilter] = useState<CharacterFilter>('ALL');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!jumpRequest) return;
    const { anchorId, category, nonce } = jumpRequest;
    const resolvedTab = category ?? ITEM_TAB_BY_ID.get(anchorId);
    if (resolvedTab) {
      setActiveTab(resolvedTab);
    }
    setQuery('');
    setAvailabilityFilter('all');
    setSourceFilter('all');
    setCharacterFilter('ALL');

    const idx = ITEM_INDEX_IN_TAB.get(anchorId);
    if (idx !== undefined && idx >= PAGE_SIZE) {
      setVisibleCount(Math.ceil((idx + 1) / PAGE_SIZE) * PAGE_SIZE);
    } else {
      setVisibleCount(PAGE_SIZE);
    }
    setHighlightedId(anchorId);

    const timer = window.setTimeout(() => {
      scrollElementIntoView(document.getElementById(anchorId));
      onJumpHandled?.(nonce);
    }, 80);
    return () => window.clearTimeout(timer);
  }, [jumpRequest, onJumpHandled]);

  const haystacksByTab = useMemo(() => {
    const out = {} as Record<ItemCatalogTab, Map<string, string>>;
    for (const tab of TABS) {
      const map = new Map<string, string>();
      for (const entry of TAB_LISTS[tab.id]) {
        map.set(entry.id, buildEntryHaystack(entry, spoilerSafe));
      }
      out[tab.id] = map;
    }
    return out;
  }, [spoilerSafe]);

  const queryTokens = useMemo(
    () => foldText(query.trim()).split(/\s+/).filter(Boolean),
    [query],
  );

  const filtered = useMemo(() => {
    const list = TAB_LISTS[activeTab];
    const hay = haystacksByTab[activeTab];
    return list.filter((entry) => {
      if (!matchesAvailability(entry.availability, availabilityFilter)) return false;
      if (!matchesSource(entry, sourceFilter)) return false;
      if (
        activeTab === 'weapons' &&
        characterFilter !== 'ALL' &&
        'character' in entry &&
        entry.character !== characterFilter
      ) {
        return false;
      }
      if (queryTokens.length > 0) {
        const text = hay.get(entry.id) ?? '';
        if (!queryTokens.every((tok) => text.includes(tok))) return false;
      }
      return true;
    });
  }, [activeTab, haystacksByTab, availabilityFilter, sourceFilter, characterFilter, queryTokens]);

  const otherTabMatches = useMemo(() => {
    if (filtered.length > 0 || queryTokens.length === 0) return [];
    const hits: { id: ItemCatalogTab; label: string; count: number }[] = [];
    for (const tab of TABS) {
      if (tab.id === activeTab) continue;
      const hay = haystacksByTab[tab.id];
      let count = 0;
      for (const entry of TAB_LISTS[tab.id]) {
        if (!matchesAvailability(entry.availability, availabilityFilter)) continue;
        if (!matchesSource(entry, sourceFilter)) continue;
        const text = hay.get(entry.id) ?? '';
        if (queryTokens.every((tok) => text.includes(tok))) count += 1;
      }
      if (count > 0) hits.push({ id: tab.id, label: tab.label, count });
    }
    return hits;
  }, [filtered.length, queryTokens, activeTab, haystacksByTab, availabilityFilter, sourceFilter]);

  const visibleEntries = useMemo(
    () => filtered.slice(0, visibleCount),
    [filtered, visibleCount],
  );

  const selectTab = (next: ItemCatalogTab) => {
    setActiveTab(next);
    setVisibleCount(PAGE_SIZE);
    setHighlightedId(null);
    if (next !== 'weapons') setCharacterFilter('ALL');
  };

  const activeTabInfo = TABS.find((t) => t.id === activeTab)!;

  return (
    <div className="space-y-6">
      <section className="crux-frame space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="crux-eyebrow">Items &amp; Gear Encyclopedia</p>
            <h2 className="flex items-center gap-2 font-display text-3xl font-bold text-slate-950 dark:text-violet-50 sm:text-4xl">
              <ShoppingBag className="h-6 w-6 text-violet-700 dark:text-amber-400" aria-hidden="true" />
              Complete Equipment, Shop &amp; Drop Catalog ({TOTAL_CATALOG_COUNT})
            </h2>
            <p className="max-w-3xl text-sm text-slate-700 dark:text-slate-300">
              Every weapon, accessory, battle consumable, monster material, synthesis component,
              key item, and adornment — with Chocolina era unlocks, resale values, release notes,
              and direct Bestiary drop links.
            </p>
          </div>
          <div className="rounded-[3px] border border-violet-500/30 bg-violet-500/[0.06] px-4 py-2.5 text-right dark:border-amber-400/30 dark:bg-amber-400/[0.06]">
            <span className="font-era text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              {activeTabInfo.label}
            </span>
            <p className="font-display text-3xl font-bold tabular-nums leading-none text-violet-900 dark:text-amber-300">
              {filtered.length}
              <span className="text-lg font-semibold text-slate-500 dark:text-slate-400">
                /{activeTabInfo.count}
              </span>
            </p>
          </div>
        </div>

        {/* 7 Category Tabs */}
        <div
          role="group"
          aria-label="Filter items by category"
          className="flex flex-nowrap gap-1.5 overflow-x-auto border-t border-[#ebe6f4] pb-1 pt-4 dark:border-violet-300/12 sm:flex-wrap sm:overflow-visible sm:pb-0"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => selectTab(tab.id)}
                className={`min-h-9 shrink-0 rounded-[3px] border px-3 py-1.5 font-era text-xs font-semibold focus-visible:outline-offset-[-2px] ${
                  active
                    ? 'border-violet-700 bg-violet-700 text-white dark:border-amber-400 dark:bg-amber-500 dark:text-[#060510]'
                    : 'border-[#ddd6eb] bg-[#faf8fe] text-slate-700 hover:bg-violet-50/70 dark:border-violet-300/18 dark:bg-[#15112c] dark:text-slate-300 dark:hover:bg-[#1c163a]'
                }`}
              >
                {tab.label} · <span className="tabular-nums">{tab.count}</span>
              </button>
            );
          })}
        </div>

        {/* Search & Filter Toolbar */}
        <search className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[230px] flex-1 sm:max-w-md">
            <label htmlFor="items-search-input" className="sr-only">
              Search items, gear, effects, shops, or enemy drops
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-violet-700 dark:text-violet-400"
              aria-hidden="true"
            />
            <input
              id="items-search-input"
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
                setHighlightedId(null);
              }}
              placeholder="Search name, ability, effect, component, shop era, or enemy drop…"
              className="h-10 w-full rounded-[3px] border border-[#7c7295] bg-white pl-9 pr-11 text-base text-slate-900 placeholder:text-slate-500 focus:border-violet-600 dark:border-violet-300/55 dark:bg-[#130f26] dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-violet-400 sm:pr-10 sm:text-sm"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setVisibleCount(PAGE_SIZE);
                  setHighlightedId(null);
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
            <div className="inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <label htmlFor="items-availability-select">Release</label>
              <span className="relative inline-block">
                <select
                  id="items-availability-select"
                  value={availabilityFilter}
                  onChange={(e) => {
                    const v = e.target.value;
                    setAvailabilityFilter(
                      v === 'stock-pc' || v === 'dlc-promo' ? v : 'all',
                    );
                    setVisibleCount(PAGE_SIZE);
                    setHighlightedId(null);
                  }}
                  className="min-h-10 appearance-none rounded-[3px] border border-[#7c7295] bg-white py-1.5 pl-3 pr-8 text-base font-medium text-slate-900 focus:border-violet-600 dark:border-violet-300/55 dark:bg-[#130f26] dark:text-slate-100 dark:focus:border-violet-400 sm:text-sm"
                >
                  <option value="all" className={OPTION_CLASS}>
                    All releases
                  </option>
                  <option value="stock-pc" className={OPTION_CLASS}>
                    Included on Stock PC
                  </option>
                  <option value="dlc-promo" className={OPTION_CLASS}>
                    DLC &amp; Promo only
                  </option>
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 dark:text-violet-300"
                  aria-hidden="true"
                />
              </span>
            </div>

            <div className="inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <label htmlFor="items-source-select">Source</label>
              <span className="relative inline-block">
                <select
                  id="items-source-select"
                  value={sourceFilter}
                  onChange={(e) => {
                    const v = e.target.value;
                    setSourceFilter(v === 'shops' || v === 'drops' ? v : 'all');
                    setVisibleCount(PAGE_SIZE);
                    setHighlightedId(null);
                  }}
                  className="min-h-10 appearance-none rounded-[3px] border border-[#7c7295] bg-white py-1.5 pl-3 pr-8 text-base font-medium text-slate-900 focus:border-violet-600 dark:border-violet-300/55 dark:bg-[#130f26] dark:text-slate-100 dark:focus:border-violet-400 sm:text-sm"
                >
                  <option value="all" className={OPTION_CLASS}>
                    All sources
                  </option>
                  <option value="shops" className={OPTION_CLASS}>
                    Sold in Shops
                  </option>
                  <option value="drops" className={OPTION_CLASS}>
                    Monster Drops
                  </option>
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 dark:text-violet-300"
                  aria-hidden="true"
                />
              </span>
            </div>

            {activeTab === 'weapons' && (
              <div
                role="group"
                aria-label="Filter weapons by character"
                className="inline-flex items-center gap-1 rounded-[3px] border border-[#ddd6eb] bg-[#faf8fe] p-1 dark:border-violet-300/18 dark:bg-[#15112c]"
              >
                {(['ALL', 'Serah', 'Noel'] as const).map((char) => (
                  <button
                    key={char}
                    type="button"
                    aria-pressed={characterFilter === char}
                    onClick={() => {
                      setCharacterFilter(char);
                      setVisibleCount(PAGE_SIZE);
                      setHighlightedId(null);
                    }}
                    className={`rounded-[2px] border px-2.5 py-1 text-xs font-semibold ${
                      characterFilter === char
                        ? 'border-violet-700 bg-violet-700 text-white dark:border-violet-400 dark:bg-violet-400 dark:text-[#060510]'
                        : 'border-transparent text-slate-700 hover:bg-violet-500/10 dark:text-slate-300'
                    }`}
                  >
                    {char === 'ALL' ? 'All' : char}
                  </button>
                ))}
              </div>
            )}
          </div>
        </search>

        <p role="status" aria-live="polite" className="font-era text-xs font-medium text-slate-600 dark:text-slate-400">
          Showing {visibleEntries.length} of {filtered.length} matching {activeTabInfo.label.toLowerCase()}
        </p>
      </section>

      {/* Catalog List */}
      <section className="crux-panel overflow-hidden">
        {filtered.length === 0 ? (
          <div className="space-y-3 p-8 text-center">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              No {activeTabInfo.label.toLowerCase()} match your current filters.
            </p>
            {otherTabMatches.length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                <span className="font-era text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Matches in other tabs:
                </span>
                {otherTabMatches.map((hit) => (
                  <button
                    key={hit.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(hit.id);
                      setVisibleCount(PAGE_SIZE);
                      setHighlightedId(null);
                      if (hit.id !== 'weapons') setCharacterFilter('ALL');
                    }}
                    className="min-h-9 rounded-[3px] border border-violet-600/35 bg-violet-600/8 px-3 text-xs font-semibold text-violet-900 hover:bg-violet-600/15 dark:border-violet-400/35 dark:bg-violet-400/10 dark:text-violet-100"
                  >
                    {hit.label} ({hit.count})
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <>
            <ul className="divide-y divide-[#ebe6f4] dark:divide-violet-300/12">
              {visibleEntries.map((entry) => {
                const highlighted = highlightedId === entry.id;
                if (activeTab === 'weapons') {
                  return (
                    <WeaponRow
                      key={entry.id}
                      entry={entry as Ff132WeaponEntry}
                      spoilerSafe={spoilerSafe}
                      highlighted={highlighted}
                      onJumpToEnemy={onJumpToEnemy}
                    />
                  );
                }
                if (activeTab === 'accessories') {
                  return (
                    <AccessoryRow
                      key={entry.id}
                      entry={entry as Ff132AccessoryEntry}
                      spoilerSafe={spoilerSafe}
                      highlighted={highlighted}
                      onJumpToEnemy={onJumpToEnemy}
                    />
                  );
                }
                return (
                  <CatalogItemRow
                    key={entry.id}
                    entry={entry as Ff132ItemEntry}
                    spoilerSafe={spoilerSafe}
                    highlighted={highlighted}
                    onJumpToEnemy={onJumpToEnemy}
                  />
                );
              })}
            </ul>

            {filtered.length > visibleCount && (
              <div className="flex flex-wrap items-center justify-center gap-3 border-t border-[#ebe6f4] p-4 dark:border-violet-300/12">
                <button
                  type="button"
                  onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                  className="inline-flex min-h-10 items-center gap-2 rounded-[3px] bg-violet-700 px-5 text-xs font-semibold text-white hover:bg-violet-800 dark:bg-amber-500 dark:text-[#060510] dark:hover:bg-amber-400"
                >
                  Show more ({Math.min(PAGE_SIZE, filtered.length - visibleCount)} more ·{' '}
                  {filtered.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
