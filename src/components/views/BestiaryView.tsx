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
  Shield,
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
import type { BestiaryCombatProfile, ExtraEncounterEntry } from '../../data/bestiaryProfiles';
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

type RosterScope = 'base' | 'dlc' | 'all' | 'extra';

const ELEMENT_ORDER = ['Fire', 'Ice', 'Lightning', 'Wind', 'Physical', 'Magic'] as const;

const AFFINITY_GROUP_ORDER = [
  { value: 'Weakness', prefix: 'Weak' },
  { value: 'Absorbed', prefix: 'Absorbs' },
  { value: 'Immune', prefix: 'Immune' },
  { value: 'Halved', prefix: 'Halves' },
  { value: 'Resistant', prefix: 'Resists' },
] as const;

interface AffinityChip {
  value: string;
  prefix: string;
  elements: string[];
  className: string;
}

interface RosterDisplayInfo {
  safeDisplay: string;
  safeVariant: string | undefined;
  locations: string;
  commonDrop: string;
  rareDrop: string;
  affinityChips: AffinityChip[];
}

interface LoadedBestiaryRoster {
  roster: BestiaryEntry[];
  categories: readonly string[];
  profiles: Record<string, BestiaryCombatProfile>;
  extraEncounters: ExtraEncounterEntry[];
  haystackSafe: Map<string, string>;
  haystackFull: Map<string, string>;
  extraHaystackSafe: Map<string, string>;
  extraHaystackFull: Map<string, string>;
  countsBase: Record<string, number>;
  countsDlc: Record<string, number>;
  countsAll: Record<string, number>;
}

let cachedRosterData: LoadedBestiaryRoster | null = null;

function foldText(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[‘’]/g, "'")
    .replace(/[‐‑–—]/g, '-')
    .toLowerCase();
}

function affinityBadgeClass(value: string): string {
  switch (value) {
    case 'Weakness':
      return 'border-rose-500/40 bg-rose-500/10 text-rose-900 dark:border-rose-400/45 dark:bg-rose-500/15 dark:text-rose-200';
    case 'Absorbed':
      return 'border-emerald-600/40 bg-emerald-500/10 text-emerald-900 dark:border-emerald-400/45 dark:bg-emerald-500/15 dark:text-emerald-200';
    case 'Immune':
      return 'border-sky-600/40 bg-sky-500/10 text-sky-900 dark:border-sky-400/45 dark:bg-sky-500/15 dark:text-sky-200';
    case 'Resistant':
      return 'border-violet-600/40 bg-violet-500/10 text-violet-900 dark:border-violet-400/45 dark:bg-violet-500/15 dark:text-violet-200';
    case 'Halved':
      return 'border-amber-600/40 bg-amber-500/10 text-amber-950 dark:border-amber-400/45 dark:bg-amber-500/15 dark:text-amber-200';
    default:
      return 'border-[#ddd6eb] bg-[#faf8fe] text-slate-700 dark:border-violet-300/18 dark:bg-[#15112c] dark:text-slate-300';
  }
}

function summarizeAffinities(affinities?: Record<string, string>): AffinityChip[] {
  if (!affinities) return [];
  const chips: AffinityChip[] = [];
  for (const group of AFFINITY_GROUP_ORDER) {
    const matched = ELEMENT_ORDER.filter((el) => affinities[el] === group.value);
    if (matched.length > 0) {
      chips.push({
        value: group.value,
        prefix: group.prefix,
        elements: matched,
        className: affinityBadgeClass(group.value),
      });
    }
  }
  return chips;
}

function buildAffinitySearchTokens(affinities?: Record<string, string>): string {
  if (!affinities) return '';
  const parts: string[] = [];
  for (const el of ELEMENT_ORDER) {
    const val = affinities[el];
    if (!val || val === 'Normal') continue;
    const alias =
      val === 'Weakness'
        ? 'weak'
        : val === 'Absorbed'
          ? 'absorbs absorb'
          : val === 'Halved'
            ? 'halves half'
            : val === 'Resistant'
              ? 'resists resist'
              : 'immune';
    parts.push(`${el} ${val} ${alias}`);
  }
  return parts.join(' ');
}

function formatDrop(drop: string | undefined, rate: string | undefined, spoilerSafe: boolean): string {
  if (!drop || drop === '—' || drop === 'None') return '—';
  const clean = redactSpoilers(drop, spoilerSafe);
  return rate && rate !== '—' ? `${clean} (${rate})` : clean;
}

function buildLoadedRoster(
  roster: BestiaryEntry[],
  categories: readonly string[],
  profiles: Record<string, BestiaryCombatProfile>,
  extraEncounters: ExtraEncounterEntry[],
): LoadedBestiaryRoster {
  const haystackSafe = new Map<string, string>();
  const haystackFull = new Map<string, string>();
  const extraHaystackSafe = new Map<string, string>();
  const extraHaystackFull = new Map<string, string>();
  const countsBase: Record<string, number> = {};
  const countsDlc: Record<string, number> = {};
  const countsAll: Record<string, number> = {};

  for (const cat of categories) {
    countsBase[cat] = 0;
    countsDlc[cat] = 0;
    countsAll[cat] = 0;
  }

  for (const e of roster) {
    const profile = profiles[e.id];
    const safeName = redactSpoilers(e.spoilerSafeName ?? e.name, true);
    const safeVar = e.variantLabel ? redactSpoilers(e.variantLabel, true) : '';
    const safeLocs = e.locations.map((l) => redactSpoilers(l, true)).join(' ');
    const safeCommon = redactSpoilers(e.commonDrop, true);
    const safeRare = redactSpoilers(e.rareDrop, true);
    const affinityTokens = buildAffinitySearchTokens(profile?.affinities);
    const statusTokens = profile
      ? `${profile.statusVulnerable.join(' ')} ${profile.statusImmune.join(' ')}`
      : '';
    const safeNote = profile?.note ? redactSpoilers(profile.note, true) : '';
    const fullNote = profile?.note ?? '';

    haystackSafe.set(
      e.id,
      foldText(
        `#${e.baseSlot ?? e.slot} ${safeName} ${safeVar} ${e.category} ${e.subcategory} ${e.tamedRole} ${safeLocs} ${safeCommon} ${safeRare} ${e.weakness} ${affinityTokens} ${statusTokens} ${safeNote}`,
      ),
    );
    haystackFull.set(
      e.id,
      foldText(
        `#${e.baseSlot ?? e.slot} ${e.name} ${e.variantLabel ?? ''} ${e.category} ${e.subcategory} ${e.tamedRole} ${e.locations.join(' ')} ${e.commonDrop} ${e.rareDrop} ${e.weakness} ${affinityTokens} ${statusTokens} ${fullNote}`,
      ),
    );

    countsAll[e.category] = (countsAll[e.category] ?? 0) + 1;
    if (e.isDlc) countsDlc[e.category] = (countsDlc[e.category] ?? 0) + 1;
    else countsBase[e.category] = (countsBase[e.category] ?? 0) + 1;
  }

  for (const ex of extraEncounters) {
    const safeName = redactSpoilers(ex.spoilerSafeName, true);
    const safeEra = redactSpoilers(ex.era, true);
    const safeCommon = ex.commonDrop ? redactSpoilers(ex.commonDrop, true) : '';
    const safeRare = ex.rareDrop ? redactSpoilers(ex.rareDrop, true) : '';
    const affinityTokens = buildAffinitySearchTokens(ex.affinities);
    const statusTokens = `${ex.statusVulnerable.join(' ')} ${ex.statusImmune.join(' ')}`;
    const safeNote = ex.note ? redactSpoilers(ex.note, true) : '';
    const fullNote = ex.note ?? '';

    extraHaystackSafe.set(
      ex.id,
      foldText(
        `${safeName} ${ex.category} ${ex.subcategory} ${safeEra} ${safeCommon} ${safeRare} ${affinityTokens} ${statusTokens} ${safeNote}`,
      ),
    );
    extraHaystackFull.set(
      ex.id,
      foldText(
        `${ex.name} ${ex.spoilerSafeName} ${ex.category} ${ex.subcategory} ${ex.era} ${ex.commonDrop ?? ''} ${ex.rareDrop ?? ''} ${affinityTokens} ${statusTokens} ${fullNote}`,
      ),
    );
  }

  return {
    roster,
    categories,
    profiles,
    extraEncounters,
    haystackSafe,
    haystackFull,
    extraHaystackSafe,
    extraHaystackFull,
    countsBase,
    countsDlc,
    countsAll,
  };
}

function CombatMatrixDetails({
  profile,
  spoilerSafe,
  showNote,
}: {
  profile: BestiaryCombatProfile;
  spoilerSafe: boolean;
  showNote: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <details
      className="group/matrix mt-2 rounded-[3px] border border-[#e3ddf0] bg-[#faf8fe] dark:border-violet-300/14 dark:bg-[#130f26]/80"
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-3 py-1.5 font-era text-[11px] font-semibold text-violet-900 hover:text-violet-950 dark:text-violet-200 dark:hover:text-amber-200 [&::-webkit-details-marker]:hidden">
        <span className="inline-flex items-center gap-1.5">
          <Shield className="h-3.5 w-3.5 shrink-0 text-violet-700 dark:text-violet-400" aria-hidden="true" />
          Stats, Affinities &amp; Status Matrix
        </span>
        <ChevronDown
          className="h-3.5 w-3.5 shrink-0 text-slate-500 transition-transform group-open/matrix:rotate-180 dark:text-violet-300"
          aria-hidden="true"
        />
      </summary>

      {open && (
        <div className="space-y-2.5 border-t border-[#e3ddf0] px-3 py-2.5 text-xs dark:border-violet-300/12">
          {/* 6-Element Damage Affinity Grid */}
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-6">
            {ELEMENT_ORDER.map((element) => {
              const rawVal = profile.affinities[element] ?? 'Normal';
              return (
                <div
                  key={element}
                  className="flex items-center justify-between gap-1.5 rounded-[2px] border border-[#e3ddf0] bg-white px-2 py-1 dark:border-violet-300/12 dark:bg-[#0e0b1f]"
                >
                  <span className="font-era text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                    {element}
                  </span>
                  <span
                    className={`rounded-[2px] border px-1.5 py-0.5 font-era text-[10px] font-bold ${affinityBadgeClass(rawVal)}`}
                  >
                    {rawVal === 'Absorbed' ? 'Absorbs' : rawVal}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Chain Resistance & Launch */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-era text-[11px] text-slate-700 dark:text-slate-300">
            <span>
              <strong className="text-slate-900 dark:text-slate-100">Chain Resistance:</strong>{' '}
              {profile.chainResistance ?? '—'}
            </span>
            <span>
              <strong className="text-slate-900 dark:text-slate-100">Launch:</strong>{' '}
              {profile.launch ?? '—'}
            </span>
          </div>

          {/* Separated Status Immunities & Vulnerabilities */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="rounded-[2px] border border-[#e3ddf0] bg-white px-2.5 py-2 dark:border-violet-300/12 dark:bg-[#0e0b1f]">
              <p className="font-era text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Status Immunities
              </p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-slate-800 dark:text-slate-200">
                {profile.statusImmune.length > 0 ? profile.statusImmune.join(', ') : 'None'}
              </p>
            </div>
            <div className="rounded-[2px] border border-[#e3ddf0] bg-white px-2.5 py-2 dark:border-violet-300/12 dark:bg-[#0e0b1f]">
              <p className="font-era text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Status Vulnerabilities
              </p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-slate-800 dark:text-slate-200">
                {profile.statusVulnerable.length > 0 ? profile.statusVulnerable.join(', ') : 'None'}
              </p>
            </div>
          </div>

          {showNote && profile.note && (
            <p className="callout-crystal px-3 py-2 text-[11px] leading-relaxed text-slate-800 dark:text-slate-200">
              {redactSpoilers(profile.note, spoilerSafe)}
            </p>
          )}
        </div>
      )}
    </details>
  );
}

const BestiaryRow = memo(function BestiaryRow({
  entry,
  profile,
  display,
  done,
  spoilerSafe,
  onToggle,
}: {
  entry: BestiaryEntry;
  profile: BestiaryCombatProfile | undefined;
  display: RosterDisplayInfo;
  done: boolean;
  spoilerSafe: boolean;
  onToggle: (id: string) => void;
}) {
  const { safeDisplay, safeVariant, locations, commonDrop, rareDrop, affinityChips } = display;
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
      <div className="min-w-0 flex-1 space-y-1.5 pt-0.5 text-xs">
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
            <span className="rounded-[2px] border border-amber-500/35 bg-amber-500/10 px-2 py-0.5 font-era text-[10px] font-semibold text-amber-900 dark:text-amber-200">
              {safeVariant}
            </span>
          )}
          <span className="text-[11px] text-slate-600 dark:text-slate-400">
            {entry.category} · {entry.subcategory}
          </span>
        </div>

        {/* Inline Combat Telemetry */}
        <div className="flex flex-wrap gap-x-3 gap-y-0.5 font-era text-[11px] tabular-nums text-slate-700 dark:text-slate-300">
          <span>
            <strong>HP:</strong> {entry.hp}
          </span>
          <span>
            <strong>Stagger:</strong> {entry.staggerPoint}
          </span>
          {profile?.strength && (
            <span>
              <strong>STR:</strong> {profile.strength}
            </span>
          )}
          {profile?.magic && (
            <span>
              <strong>MAG:</strong> {profile.magic}
            </span>
          )}
          {profile?.cp && (
            <span>
              <strong>CP:</strong> {profile.cp}
            </span>
          )}
          {profile?.gil && (
            <span>
              <strong>Gil:</strong> {profile.gil}
            </span>
          )}
          {profile?.launch && (
            <span>
              <strong>Launch:</strong> {profile.launch}
            </span>
          )}
          {entry.tamedRole !== 'Untameable' && (
            <span className="font-semibold text-amber-800 dark:text-amber-300">
              Tame: {entry.tamedRole}
              {entry.tameChance && entry.tameChance !== '—' ? ` (${entry.tameChance})` : ''}
            </span>
          )}
        </div>

        {/* Inline Damage Affinity Chips */}
        {affinityChips.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {affinityChips.map((chip) => (
              <span
                key={chip.value}
                className={`rounded-[2px] border px-2 py-0.5 font-era text-[11px] font-semibold ${chip.className}`}
              >
                {chip.prefix}: {chip.elements.join(', ')}
              </span>
            ))}
          </div>
        )}

        <p className="text-slate-700 dark:text-slate-300">
          <strong>Eras:</strong> {locations}
        </p>
        <p className="text-[11px] text-slate-600 dark:text-slate-400">
          <strong>Common Drop:</strong> {commonDrop} · <strong>Rare Drop:</strong> {rareDrop}
        </p>

        {profile && (
          <CombatMatrixDetails profile={profile} spoilerSafe={spoilerSafe} showNote />
        )}
      </div>
    </li>
  );
});

const ExtraEncounterRow = memo(function ExtraEncounterRow({
  entry,
  spoilerSafe,
}: {
  entry: ExtraEncounterEntry;
  spoilerSafe: boolean;
}) {
  const safeDisplay = redactSpoilers(entry.spoilerSafeName, true);
  const isSpoiler = safeDisplay !== entry.name;
  const affinityChips = useMemo(() => summarizeAffinities(entry.affinities), [entry.affinities]);
  const commonDrop = formatDrop(entry.commonDrop, entry.commonDropRate, spoilerSafe);
  const rareDrop = formatDrop(entry.rareDrop, entry.rareDropRate, spoilerSafe);
  const hasDrops = commonDrop !== '—' || rareDrop !== '—';

  return (
    <li
      id={entry.id}
      className={`crux-anchor space-y-1.5 px-4 py-3.5 text-xs ${
        entry.isDlc ? 'bg-fuchsia-500/[0.04]' : ''
      }`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-[2px] border border-sky-600/40 bg-sky-500/10 px-2 py-0.5 font-era text-[10px] font-bold uppercase tracking-wider text-sky-900 dark:border-sky-400/45 dark:bg-sky-500/15 dark:text-sky-200">
          Lookup Only
        </span>
        {entry.isDlc && (
          <span className="rounded-[2px] border border-fuchsia-500/40 bg-fuchsia-500/12 px-2 py-0.5 font-era text-[10px] font-bold uppercase tracking-wider text-fuchsia-900 dark:text-fuchsia-300">
            DLC
          </span>
        )}
        <span className="text-sm font-bold text-slate-950 dark:text-slate-100">
          {isSpoiler ? (
            <SpoilerText safe={safeDisplay} real={entry.name} spoilerSafe={spoilerSafe} />
          ) : (
            entry.name
          )}
        </span>
        <span className="text-[11px] text-slate-600 dark:text-slate-400">
          {entry.category} · {entry.subcategory}
        </span>
      </div>

      {/* Inline Combat Telemetry */}
      <div className="flex flex-wrap gap-x-3 gap-y-0.5 font-era text-[11px] tabular-nums text-slate-700 dark:text-slate-300">
        <span>
          <strong>HP:</strong> {entry.hp}
        </span>
        <span>
          <strong>Stagger:</strong> {entry.staggerPoint}
        </span>
        {entry.strength && (
          <span>
            <strong>STR:</strong> {entry.strength}
          </span>
        )}
        {entry.magic && (
          <span>
            <strong>MAG:</strong> {entry.magic}
          </span>
        )}
        {entry.chainResistance && (
          <span>
            <strong>Chain Res:</strong> {entry.chainResistance}
          </span>
        )}
        {entry.cp && (
          <span>
            <strong>CP:</strong> {entry.cp}
          </span>
        )}
        {entry.gil && (
          <span>
            <strong>Gil:</strong> {entry.gil}
          </span>
        )}
        {entry.launch && (
          <span>
            <strong>Launch:</strong> {entry.launch}
          </span>
        )}
      </div>

      {affinityChips.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {affinityChips.map((chip) => (
            <span
              key={chip.value}
              className={`rounded-[2px] border px-2 py-0.5 font-era text-[11px] font-semibold ${chip.className}`}
            >
              {chip.prefix}: {chip.elements.join(', ')}
            </span>
          ))}
        </div>
      )}

      <p className="text-slate-700 dark:text-slate-300">
        <strong>Era:</strong> {redactSpoilers(entry.era, spoilerSafe)}
      </p>

      {hasDrops && (
        <p className="text-[11px] text-slate-600 dark:text-slate-400">
          <strong>Common Drop:</strong> {commonDrop} · <strong>Rare Drop:</strong> {rareDrop}
        </p>
      )}

      {entry.note && (
        <p className="callout-crystal px-3 py-1.5 text-[11px] leading-relaxed text-slate-800 dark:text-slate-200">
          {redactSpoilers(entry.note, spoilerSafe)}
        </p>
      )}

      <CombatMatrixDetails profile={entry} spoilerSafe={spoilerSafe} showNote={false} />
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
  const [rosterOpen, setRosterOpen] = useState(true);
  const [loadedRoster, setLoadedRoster] = useState<LoadedBestiaryRoster | null>(
    () => cachedRosterData,
  );
  const [rosterError, setRosterError] = useState(false);
  const [rosterRetry, setRosterRetry] = useState(0);
  const [rosterScope, setRosterScope] = useState<RosterScope>('base');
  const [category, setCategory] = useState<string>('ALL');
  const [tameableOnly, setTameableOnly] = useState(false);
  const [uncheckedOnly, setUncheckedOnly] = useState(false);
  const [query, setQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const uncheckedToggleRef = useRef<HTMLButtonElement>(null);
  const pendingFocusRef = useRef<{ toggledId: string; nextId: string | null } | null>(null);

  const spoilerSafe = state.preferences.spoilerSafe;
  const needsRoster =
    rosterOpen ||
    Boolean(jumpRequest?.anchorId.startsWith('bestiary-')) ||
    Boolean(jumpRequest?.anchorId.startsWith('extra-'));

  useEffect(() => {
    if (!needsRoster || loadedRoster) return;
    let cancelled = false;
    setRosterError(false);
    void Promise.all([
      import('../../data/bestiaryRoster'),
      import('../../data/bestiaryProfiles'),
    ])
      .then(([rosterMod, profileMod]) => {
        const built = buildLoadedRoster(
          rosterMod.BESTIARY_ROSTER,
          rosterMod.BESTIARY_ROSTER_CATEGORIES,
          profileMod.BESTIARY_PROFILES,
          profileMod.EXTRA_ENCOUNTERS,
        );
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
    const isExtraAnchor = anchorId.startsWith('extra-');
    const isBestiaryAnchor = anchorId.startsWith('bestiary-');
    if (isExtraAnchor) {
      setRosterOpen(true);
      setRosterScope('extra');
      setCategory('ALL');
      setTameableOnly(false);
      setUncheckedOnly(false);
      setQuery('');
      if (!loadedRoster) return;
    } else if (isBestiaryAnchor) {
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
      loadedRoster.roster.map((entry) => {
        const profile = loadedRoster.profiles[entry.id];
        return [
          entry.id,
          {
            safeDisplay: redactSpoilers(entry.spoilerSafeName ?? entry.name, true),
            safeVariant: entry.variantLabel
              ? redactSpoilers(entry.variantLabel, spoilerSafe)
              : undefined,
            locations: entry.locations
              .map((location) => redactSpoilers(location, spoilerSafe))
              .join(' · '),
            commonDrop: formatDrop(entry.commonDrop, profile?.commonDropRate, spoilerSafe),
            rareDrop: formatDrop(entry.rareDrop, profile?.rareDropRate, spoilerSafe),
            affinityChips: summarizeAffinities(profile?.affinities),
          },
        ];
      }),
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
    if (!loadedRoster || rosterScope === 'extra') return [];
    const tokens = foldText(query.trim()).split(/\s+/).filter(Boolean);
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

  const filteredExtra = useMemo(() => {
    if (!loadedRoster || rosterScope !== 'extra') return [];
    const tokens = foldText(query.trim()).split(/\s+/).filter(Boolean);
    const hay = spoilerSafe ? loadedRoster.extraHaystackSafe : loadedRoster.extraHaystackFull;
    if (tokens.length === 0) return loadedRoster.extraEncounters;
    return loadedRoster.extraEncounters.filter((ex) => {
      const text = hay.get(ex.id) ?? '';
      return tokens.every((tok) => text.includes(tok));
    });
  }, [loadedRoster, rosterScope, query, spoilerSafe]);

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
  const extraCount = loadedRoster?.extraEncounters.length ?? 11;

  return (
    <div className="space-y-6">
      {/* Primary Full Bestiary Encyclopedia & Trackable Enemy Reports */}
      <section className="crux-frame overflow-hidden">
        <div className="space-y-4 p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 flex-1 space-y-1.5">
              <p className="crux-eyebrow">Bestiary Encyclopedia &amp; Enemy Reports</p>
              <h2 className="flex items-center gap-2 font-display text-3xl font-bold text-slate-950 dark:text-violet-50">
                <BookOpen className="h-6 w-6 text-violet-700 dark:text-violet-400" aria-hidden="true" />
                Academic Rank: Monster Professor ({baseDone}/{TOTAL_BASE_BESTIARY} · {basePct}%)
              </h2>
              <p className="max-w-3xl text-sm text-slate-600 dark:text-slate-400">
                Full combat lookup and Enemy Report tracker turned in to Dr. M in Academia 4XX AF.
                Requires defeating all <strong>212 non-DLC</strong> report entries once — taming,
                DLC Coliseum bosses ({dlcDone}/22 tracked separately), and the {extraCount}{' '}
                non-report playable encounters are not required.
              </p>
            </div>
            <button
              type="button"
              aria-expanded={rosterOpen}
              aria-controls="bestiary-roster-panel"
              onClick={() => setRosterOpen((v) => !v)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-[3px] bg-violet-700 px-4 text-xs font-semibold text-white hover:bg-violet-800 dark:bg-amber-500 dark:text-[#060510] dark:hover:bg-amber-400"
            >
              {rosterOpen ? (
                <>
                  Collapse Bestiary
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  Expand Bestiary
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
                className="rounded-[2px] border border-[#ddd6eb] bg-[#faf8fe] px-2.5 py-1 font-era text-[11px] font-medium text-slate-700 dark:border-violet-300/15 dark:bg-[#15112c] dark:text-violet-200"
              >
                {b.category}: <strong className="tabular-nums">{b.count}</strong>
              </span>
            ))}
          </div>

          {/* Interactive 212 Base + 22 DLC + 11 Non-Report Encyclopedia */}
          {rosterOpen && (
            <div
              id="bestiary-roster-panel"
              className="space-y-3.5 border-t border-[#ebe6f4] pt-4 dark:border-violet-300/12"
            >
              {rosterError ? (
                <div
                  role="alert"
                  className="flex flex-wrap items-center justify-between gap-2 rounded-[3px] border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200"
                >
                  <span>Could not load the Bestiary Encyclopedia. Try again or reload the guide.</span>
                  <button
                    type="button"
                    onClick={() => setRosterRetry((n) => n + 1)}
                    className="min-h-9 rounded-[3px] bg-violet-700 px-3 text-xs font-semibold text-white hover:bg-violet-800 dark:bg-violet-600 dark:hover:bg-violet-500"
                  >
                    Retry
                  </button>
                </div>
              ) : !loadedRoster || !rosterDisplay ? (
                <p
                  role="status"
                  className="rounded-[3px] border border-dashed border-[#ddd6eb] p-6 text-center text-sm text-slate-600 dark:border-violet-300/20 dark:text-slate-400"
                >
                  Loading Bestiary Encyclopedia…
                </p>
              ) : (
                <>
                  <div className="flex flex-wrap items-center gap-2">
                    <search className="relative min-w-[220px] flex-1">
                      <label htmlFor="bestiary-search-input" className="sr-only">
                        Filter Bestiary encyclopedia
                      </label>
                      <Search
                        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 dark:text-violet-300/80"
                        aria-hidden="true"
                      />
                      <input
                        id="bestiary-search-input"
                        ref={searchInputRef}
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search by enemy, era, element (e.g. Fire), drop (e.g. Trapezohedron), or role…"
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
                    </search>

                    <div
                      role="group"
                      aria-label="Filter Bestiary scope"
                      className="inline-flex flex-wrap items-center gap-1 rounded-[3px] border border-[#ddd6eb] bg-[#faf8fe] p-1 dark:border-violet-300/18 dark:bg-[#15112c]"
                    >
                      {(
                        [
                          { id: 'base', label: 'Base 212' },
                          { id: 'dlc', label: 'DLC 22' },
                          { id: 'all', label: 'All Reports 234' },
                          { id: 'extra', label: `Non-Report ${extraCount}` },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={rosterScope === opt.id}
                          onClick={() => setRosterScope(opt.id)}
                          className={`rounded-[2px] border px-2.5 py-1 text-xs font-semibold ${
                            rosterScope === opt.id
                              ? 'border-violet-700 bg-violet-700 text-white dark:border-violet-400 dark:bg-violet-400 dark:text-[#060510]'
                              : 'border-transparent text-slate-700 hover:bg-violet-500/10 dark:text-slate-300'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>

                    {rosterScope !== 'extra' && (
                      <>
                        <button
                          type="button"
                          aria-pressed={tameableOnly}
                          onClick={() => setTameableOnly((v) => !v)}
                          className={`h-10 rounded-[3px] border px-3 text-xs font-semibold ${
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
                          className={`h-10 rounded-[3px] border px-3 text-xs font-semibold ${
                            uncheckedOnly
                              ? 'border-violet-600 bg-violet-600/12 text-violet-950 dark:border-violet-400 dark:bg-violet-400/18 dark:text-violet-50'
                              : 'border-[#ddd6eb] bg-white text-slate-700 dark:border-violet-300/18 dark:bg-[#15112c] dark:text-slate-300'
                          }`}
                        >
                          Remaining only
                        </button>
                      </>
                    )}
                  </div>

                  {rosterScope !== 'extra' && (
                    <div
                      role="group"
                      aria-label="Filter Bestiary category"
                      className="flex flex-wrap gap-1.5"
                    >
                      <button
                        type="button"
                        aria-pressed={category === 'ALL'}
                        onClick={() => setCategory('ALL')}
                        className={`min-h-8 rounded-[3px] border px-2.5 py-1 text-xs font-semibold ${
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
                            className={`min-h-8 rounded-[3px] border px-2.5 py-1 text-xs font-semibold ${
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
                  )}

                  {rosterScope === 'extra' ? (
                    <>
                      <p className="font-era text-xs font-medium text-slate-600 dark:text-slate-400">
                        Showing {filteredExtra.length} of {extraCount} non-report playable
                        encounters (lookup only — excluded from Monster Professor completion)
                      </p>

                      {filteredExtra.length === 0 ? (
                        <p className="rounded-[3px] border border-dashed border-[#ddd6eb] p-6 text-center text-sm text-slate-600 dark:border-violet-300/20 dark:text-slate-400">
                          No non-report encounters match your search.
                        </p>
                      ) : (
                        <ul className="divide-y divide-[#ebe6f4] overflow-hidden rounded-[3px] border border-[#ddd6eb] dark:divide-violet-300/12 dark:border-violet-300/16">
                          {filteredExtra.map((entry) => (
                            <ExtraEncounterRow
                              key={entry.id}
                              entry={entry}
                              spoilerSafe={spoilerSafe}
                            />
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <>
                      <p className="font-era text-xs font-medium text-slate-600 dark:text-slate-400">
                        Showing {filteredRoster.length} of{' '}
                        {rosterScope === 'base' ? 212 : rosterScope === 'dlc' ? 22 : 234} Enemy
                        Report entries
                      </p>

                      {filteredRoster.length === 0 ? (
                        <p className="rounded-[3px] border border-dashed border-[#ddd6eb] p-6 text-center text-sm text-slate-600 dark:border-violet-300/20 dark:text-slate-400">
                          No Enemy Report entries match your current filters.
                        </p>
                      ) : (
                        <ul className="divide-y divide-[#ebe6f4] overflow-hidden rounded-[3px] border border-[#ddd6eb] dark:divide-violet-300/12 dark:border-violet-300/16">
                          {filteredRoster.map((entry) => (
                            <BestiaryRow
                              key={entry.id}
                              entry={entry}
                              profile={loadedRoster.profiles[entry.id]}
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
                </>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Collapsible Archylte Steppe Weather Lever Schematic */}
      <details
        className="crux-panel group"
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

      {/* Collapsible Rare & Tricky Spawn Notes */}
      <details className="crux-panel group">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-5 py-3.5 text-sm font-semibold text-slate-900 dark:text-violet-100 [&::-webkit-details-marker]:hidden">
          <span className="font-era text-xs font-bold uppercase tracking-[0.1em] text-violet-800 dark:text-amber-300">
            Rare &amp; Tricky Spawn Notes ({RARE_BESTIARY_ALERTS.length} Eras)
          </span>
          <ChevronDown
            className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-open:rotate-180 dark:text-violet-300"
            aria-hidden="true"
          />
        </summary>
        <div className="divide-y divide-[#ebe6f4] border-t border-[#ebe6f4] dark:divide-violet-300/10 dark:border-violet-300/12">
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
      </details>

      {/* Serendipity Slots & Silver Chocobo Racing */}
      <section className="crux-panel overflow-hidden">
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
      <section className="crux-panel overflow-hidden">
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
              className="inline-flex min-h-10 items-center gap-1.5 rounded-[3px] border border-violet-600/35 bg-violet-600/8 px-3.5 text-xs font-semibold text-violet-900 hover:bg-violet-600/15 dark:border-violet-400/35 dark:bg-violet-400/10 dark:text-violet-100"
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
                      <span className="rounded-[2px] border border-violet-500/35 bg-violet-500/12 px-2 py-0.5 font-era text-[10px] font-bold uppercase tracking-wider text-violet-900 dark:text-violet-200">
                        {m.role}
                      </span>
                      {m.isDlc && (
                        <span className="rounded-[2px] border border-fuchsia-500/40 bg-fuchsia-500/12 px-2 py-0.5 font-era text-[10px] font-bold uppercase tracking-wider text-fuchsia-900 dark:text-fuchsia-300">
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
