import { memo, useEffect, useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  EquipmentCrestIcon,
  FragmentCrystalIcon,
  HistoriaCruxGateIcon,
  LibraReticleIcon,
  MogClockDialIcon,
  MonsterCrystalIcon,
  ParadoxHourglassIcon,
  SerendipityStarIcon,
  WildArtefactKeyIcon,
} from './GameIcons';
import type { BestiaryCombatProfile, ExtraEncounterEntry } from '../../data/bestiaryProfiles';
import type { EnemyDropLink, ShopOfferEntry } from '../../data/itemsCatalog';
import {
  affinityBadgeClass,
  ELEMENT_ORDER,
  formatDrop,
  summarizeAffinities,
} from '../../lib/bestiaryFormat';
import { redactSpoilers } from '../../lib/spoiler';
import {
  dossierKindFor,
  peekDossier,
  resolveDossier,
  type DossierKind,
  type WalkthroughDossierData,
} from '../../lib/walkthroughDossier';
import type { GuidePlatform, MonsterBuildEntry, ParadoxEndingEntry } from '../../types/guide';
import { SpoilerText } from './SpoilerText';

interface WalkthroughDossierProps {
  id: string;
  anchorId: string;
  title: string;
  safe: boolean;
  platform: GuidePlatform;
  showTaming?: boolean;
  showScope?: boolean;
  header?: ReactNode;
}

function playerEnemyNote(
  enemyId: string,
  note: string | undefined,
  hasInlineRematch: boolean,
  safe: boolean,
): string | undefined {
  if (!note) return undefined;
  if (enemyId === 'bestiary-209' && hasInlineRematch) {
    return 'Vile Peaks 010 AF encounter (does not grant ally crystal). The 200 AF rematch stats that award the guaranteed crystal are included below.';
  }
  return redactSpoilers(note, safe);
}

function toggleLabelFor(kind: DossierKind, platform: GuidePlatform): string {
  switch (kind) {
    case 'enemy':
      return 'Enemy details';
    case 'fragment':
      return 'Fragment details';
    case 'wild':
      return 'Gate & pickup guide';
    case 'paradox':
      return 'Ending guide';
    case 'skill':
      return 'Skill details';
    case 'achievement':
      return platform === 'ps3' ? 'Trophy details' : 'Achievement details';
    case 'dlc':
      return 'DLC route details';
    case 'monster':
      return 'Monster build';
    case 'item':
      return 'Item details';
  }
}

function paradoxScopeBadge(entry: ParadoxEndingEntry): string {
  if (entry.id === 'paradox-08') return 'Scope: OFF, then ON';
  if (entry.id === 'paradox-07') return 'Scope off on replay';
  return entry.paradoxScopeRequired ? 'Scope: ON' : 'Scope optional';
}

function achievementBadge(
  grade: 'Platinum' | 'Gold' | 'Silver' | 'Bronze',
  gamerscore: number | undefined,
  platform: GuidePlatform,
): string {
  if (platform === 'xbox' || platform === 'win-store') {
    return gamerscore ? `${gamerscore}G` : 'Achievement';
  }
  if (platform === 'steam') return 'Achievement';
  return grade;
}

function AffinityMatrix({
  affinities,
}: {
  affinities: Record<string, string>;
}) {
  const chips = summarizeAffinities(affinities);
  return (
    <div className="space-y-2">
      {chips.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {chips.map((chip) => (
            <span
              key={chip.value}
              className={`rounded-[2px] border px-2 py-0.5 font-era text-[11px] font-semibold ${chip.className}`}
            >
              {chip.prefix}: {chip.elements.join(', ')}
            </span>
          ))}
        </div>
      )}
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-6">
        {ELEMENT_ORDER.map((element) => {
          const rawVal = affinities[element] ?? 'Normal';
          return (
            <div
              key={element}
              className="flex items-center justify-between gap-1.5 rounded-[2px] border border-[#e3ddf0] bg-white px-2 py-1 dark:border-violet-300/14 dark:bg-[#0e0b1f]"
            >
              <span className="font-era text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                {element}
              </span>
              <span
                className={`rounded-[2px] border px-1.5 py-0.5 font-era text-[11px] font-bold ${affinityBadgeClass(rawVal)}`}
              >
                {rawVal === 'Absorbed' ? 'Absorbs' : rawVal}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StatusGrid({
  profile,
}: {
  profile: Pick<BestiaryCombatProfile, 'statusVulnerable' | 'statusImmune'>;
}) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      <div className="rounded-[2px] border border-[#e3ddf0] bg-white px-2.5 py-2 dark:border-violet-300/14 dark:bg-[#0e0b1f]">
        <p className="font-era text-[11px] font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300">
          Status Vulnerabilities
        </p>
        <p className="mt-0.5 text-[11px] leading-relaxed text-slate-800 dark:text-slate-200">
          {profile.statusVulnerable.length > 0 ? profile.statusVulnerable.join(', ') : 'None'}
        </p>
      </div>
      <div className="rounded-[2px] border border-[#e3ddf0] bg-white px-2.5 py-2 dark:border-violet-300/14 dark:bg-[#0e0b1f]">
        <p className="font-era text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
          Status Immunities
        </p>
        <p className="mt-0.5 text-[11px] leading-relaxed text-slate-800 dark:text-slate-200">
          {profile.statusImmune.length > 0 ? profile.statusImmune.join(', ') : 'None'}
        </p>
      </div>
    </div>
  );
}

function ExtraEncounterBlock({
  entry,
  safe,
  standalone,
}: {
  entry: ExtraEncounterEntry;
  safe: boolean;
  standalone?: boolean;
}) {
  const clean = (value: string) => redactSpoilers(value, safe);
  const safeName = redactSpoilers(entry.spoilerSafeName, true);
  const isSpoiler = safeName !== entry.name;
  const commonDrop = formatDrop(entry.commonDrop, entry.commonDropRate, safe);
  const rareDrop = formatDrop(entry.rareDrop, entry.rareDropRate, safe);
  const hasDrops = commonDrop !== '—' || rareDrop !== '—';

  return (
    <div
      className={
        standalone
          ? 'space-y-2.5'
          : 'space-y-2 rounded-[2px] border border-[#ddd6eb] bg-white/80 p-3 dark:border-violet-300/16 dark:bg-[#0e0b1f]/80'
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="crux-stamp crux-stamp-cyan text-[11px]">
            {standalone ? 'Encounter Profile' : 'Related Target'}
          </span>
          <span className="text-sm font-bold text-[var(--text-primary)]">
            {isSpoiler ? (
              <SpoilerText safe={safeName} real={entry.name} spoilerSafe={safe} />
            ) : (
              entry.name
            )}
          </span>
        </div>
        <span className="font-mono text-[11px] font-medium text-[var(--text-muted)]">
          {entry.category} · {entry.subcategory}
        </span>
      </div>

      <div className="flex flex-wrap gap-x-3.5 gap-y-1 font-mono text-[11px] tabular-nums text-[var(--text-primary)]">
        <span>
          <strong>HP:</strong> {entry.hp}
        </span>
        <span>
          <strong>Stagger:</strong> {entry.staggerPoint}
        </span>
        {entry.chainResistance && (
          <span>
            <strong>Chain Res:</strong> {entry.chainResistance}
          </span>
        )}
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
        {entry.launch && (
          <span>
            <strong>Launch:</strong> {entry.launch}
          </span>
        )}
      </div>

      <AffinityMatrix affinities={entry.affinities} />
      <StatusGrid profile={entry} />

      <div className="space-y-1 text-[11px] text-slate-700 dark:text-slate-300">
        <p>
          <strong className="text-slate-900 dark:text-slate-100">Location:</strong>{' '}
          {clean(entry.era)}
        </p>
        {hasDrops && (
          <p>
            <strong className="text-slate-900 dark:text-slate-100">Drops:</strong> Common{' '}
            {commonDrop} · Rare {rareDrop}
          </p>
        )}
      </div>

      {entry.note && (
        <p className="callout-crystal px-3 py-2 text-[11px] leading-relaxed text-slate-800 dark:text-slate-200">
          {clean(entry.note)}
        </p>
      )}
    </div>
  );
}

function MonsterBuildBlock({
  build,
  safe,
  nested,
}: {
  build: MonsterBuildEntry;
  safe: boolean;
  nested?: boolean;
}) {
  const clean = (value: string) => redactSpoilers(value, safe);
  return (
    <div
      className={
        nested
          ? 'space-y-1.5 rounded-[2px] border border-amber-500/35 bg-amber-500/[0.06] p-3 dark:border-amber-400/30 dark:bg-amber-400/[0.07]'
          : 'space-y-2'
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 font-era text-[11px] font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300">
          <MonsterCrystalIcon size={13} />
          {nested ? 'Featured Paradigm Pack Build' : clean(build.name)}
        </p>
        <span className="crux-stamp crux-stamp-gold text-[11px]">
          {build.role}
          {build.isDlc ? ' · DLC' : ''}
        </span>
      </div>
      {!nested && (
        <p className="text-slate-700 dark:text-slate-300">
          <strong className="text-slate-900 dark:text-slate-100">Location:</strong>{' '}
          {clean(build.location)}
        </p>
      )}
      <p className="text-slate-700 dark:text-slate-300">
        <strong className="text-slate-900 dark:text-slate-100">Recruitment:</strong>{' '}
        {clean(build.tameRateNote)}
      </p>
      <p className="text-slate-800 dark:text-slate-200">
        <strong className="text-slate-900 dark:text-slate-100">Growth Build:</strong>{' '}
        {clean(build.growthBuild)}
      </p>
      <p className="leading-relaxed text-slate-700 dark:text-slate-300">
        <strong className="text-slate-900 dark:text-slate-100">Key Infusions:</strong>{' '}
        {clean(build.keyInfusions)}
      </p>
    </div>
  );
}

function ParadoxEndingBlock({
  entry,
  safe,
  nested,
  showScope = true,
}: {
  entry: ParadoxEndingEntry;
  safe: boolean;
  nested?: boolean;
  showScope?: boolean;
}) {
  const clean = (value: string) => redactSpoilers(value, safe);
  const scopeLabel = paradoxScopeBadge(entry);
  const safeFragmentLabel = safe ? `Paradox Ending Transcript #${entry.number}` : entry.fragmentName;

  return (
    <div
      className={
        nested
          ? 'space-y-1.5 border-t border-[#e3ddf0] pt-2.5 dark:border-violet-300/14'
          : 'space-y-2'
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 font-era text-[11px] font-bold uppercase tracking-wider text-fuchsia-900 dark:text-fuchsia-300">
          <ParadoxHourglassIcon size={13} />
          <SpoilerText
            safe={entry.title.safe}
            real={`Paradox Ending #${entry.number}: ${entry.title.real}`}
            spoilerSafe={safe}
          />
        </p>
        {showScope && (
          <span
            className={`rounded-[2px] border px-2 py-0.5 font-era text-[11px] font-bold uppercase tracking-wider ${
              entry.paradoxScopeRequired
                ? 'border-amber-500/45 bg-amber-500/12 text-amber-950 dark:border-amber-400/45 dark:text-amber-200'
                : 'border-sky-600/40 bg-sky-500/10 text-sky-900 dark:border-sky-400/45 dark:text-sky-200'
            }`}
          >
            {scopeLabel}
          </span>
        )}
      </div>
      <p className="font-era text-[11px] font-semibold text-violet-900 dark:text-violet-300">
        Gate to close: {clean(entry.gateToClose)}
      </p>
      {!nested && (
        <p className="text-slate-700 dark:text-slate-300">
          <strong className="text-slate-900 dark:text-slate-100">Fragment awarded:</strong>{' '}
          {safeFragmentLabel}
        </p>
      )}
      <p className="leading-relaxed text-slate-800 dark:text-slate-200">
        <strong className="text-slate-900 dark:text-slate-100">Trigger:</strong>{' '}
        {clean(entry.triggerCondition)}
      </p>
      <p className="callout-paradox px-3 py-2 leading-relaxed text-slate-800 dark:text-slate-200">
        <strong className="text-slate-900 dark:text-slate-100">Strategy tip:</strong>{' '}
        {clean(entry.combatOrChoiceTip)}
      </p>
    </div>
  );
}

function ItemSources({
  shopOffers,
  droppedBy,
  safe,
}: {
  shopOffers?: ShopOfferEntry[];
  droppedBy?: EnemyDropLink[];
  safe: boolean;
}) {
  return (
    <>
      {shopOffers && shopOffers.length > 0 && (
        <p className="text-slate-700 dark:text-slate-300">
          <strong className="text-slate-900 dark:text-slate-100">Chocolina stock:</strong>{' '}
          {shopOffers
            .map((offer) =>
              offer.exclusiveEra
                ? `${offer.category} (${redactSpoilers(offer.exclusiveEra, safe)} only)`
                : `${offer.category} from ${redactSpoilers(offer.triggerEra, safe)}`,
            )
            .join(' · ')}
        </p>
      )}
      {droppedBy && droppedBy.length > 0 && (
        <p className="text-slate-700 dark:text-slate-300">
          <strong className="text-slate-900 dark:text-slate-100">Dropped by:</strong>{' '}
          {droppedBy
            .map(
              (drop) =>
                `${redactSpoilers(drop.enemyName, safe)} (${drop.slot}${drop.rate ? `, ${drop.rate}` : ''})`,
            )
            .join(' · ')}
        </p>
      )}
    </>
  );
}

function DossierBody({
  data,
  safe,
  platform,
  showTaming = true,
  showScope = true,
}: {
  data: WalkthroughDossierData;
  safe: boolean;
  platform: GuidePlatform;
  showTaming?: boolean;
  showScope?: boolean;
}) {
  const clean = (value: string) => redactSpoilers(value, safe);

  switch (data.kind) {
    case 'enemy': {
      const { entry, profile, monsterBuild, relatedExtras, rareAlert } = data;
      const safeName = redactSpoilers(entry.spoilerSafeName ?? entry.name, true);
      const isSpoiler = safeName !== entry.name;
      const safeVariant = entry.variantLabel ? clean(entry.variantLabel) : undefined;
      const numBadge = entry.isDlc ? 'DLC' : `#${String(entry.baseSlot).padStart(3, '0')}`;
      const commonDrop = formatDrop(entry.commonDrop, profile?.commonDropRate, safe);
      const rareDrop = formatDrop(entry.rareDrop, profile?.rareDropRate, safe);
      const note = playerEnemyNote(entry.id, profile?.note, relatedExtras.length > 0, safe);
      const isTameable = entry.tamedRole !== 'Untameable';

      return (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-[2px] border px-1.5 py-0.5 font-era text-[11px] font-bold tabular-nums uppercase ${
                  entry.isDlc
                    ? 'border-violet-500/35 bg-violet-500/10 text-violet-900 dark:text-violet-200'
                    : 'border-violet-600/35 bg-violet-600/10 text-violet-900 dark:border-violet-400/40 dark:bg-violet-400/14 dark:text-violet-200'
                }`}
              >
                {numBadge}
              </span>
              <span className="text-sm font-bold text-slate-950 dark:text-violet-50">
                {isSpoiler ? (
                  <SpoilerText safe={safeName} real={entry.name} spoilerSafe={safe} />
                ) : (
                  entry.name
                )}
              </span>
              {safeVariant && (
                <span className="rounded-[2px] border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 font-era text-[11px] font-semibold text-amber-950 dark:border-amber-400/40 dark:text-amber-200">
                  {safeVariant}
                </span>
              )}
            </div>
            <span className="font-era text-[11px] font-medium text-slate-600 dark:text-slate-400">
              {entry.category} · {entry.subcategory}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 font-era text-[11px] tabular-nums text-slate-800 dark:text-slate-200">
            <span>
              <strong>HP:</strong> {entry.hp}
            </span>
            <span>
              <strong>Stagger:</strong> {entry.staggerPoint}
            </span>
            {profile?.chainResistance && (
              <span>
                <strong>Chain Res:</strong> {profile.chainResistance}
              </span>
            )}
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
            {profile?.launch && (
              <span>
                <strong>Launch:</strong> {profile.launch}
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
            {showTaming &&
              (isTameable ? (
                <span className="rounded-[2px] border border-amber-600/35 bg-amber-500/10 px-1.5 py-0.5 font-semibold text-amber-950 dark:border-amber-400/40 dark:bg-amber-400/12 dark:text-amber-200">
                  Tameable: {entry.tamedRole}
                  {entry.tameChance && entry.tameChance !== '—' ? ` (${entry.tameChance})` : ''}
                </span>
              ) : (
                <span className="text-slate-600 dark:text-slate-400">Untameable</span>
              ))}
          </div>

          {profile ? (
            <>
              <AffinityMatrix affinities={profile.affinities} />
              <StatusGrid profile={profile} />
            </>
          ) : (
            <p className="text-slate-700 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-slate-100">Weaknesses:</strong>{' '}
              {entry.weakness}
            </p>
          )}

          <div className="space-y-1 text-[11px] leading-relaxed text-slate-700 dark:text-slate-300">
            <p>
              <strong className="text-slate-900 dark:text-slate-100">Common Drop:</strong>{' '}
              {commonDrop} ·{' '}
              <strong className="text-slate-900 dark:text-slate-100">Rare Drop:</strong> {rareDrop}
            </p>
            <p>
              <strong className="text-slate-900 dark:text-slate-100">Locations:</strong>{' '}
              {entry.locations.map((loc) => clean(loc)).join(' · ')}
            </p>
          </div>

          {note && (
            <p className="callout-crystal px-3 py-2 text-[11px] leading-relaxed text-slate-800 dark:text-slate-200">
              {note}
            </p>
          )}

          {rareAlert && (
            <div className="callout-gold space-y-1 px-3 py-2 text-[11px] leading-relaxed text-slate-800 dark:text-slate-200">
              <p className="font-era text-[11px] font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300">
                Encounter &amp; Spawn Note · {clean(rareAlert.era)}
              </p>
              <p>{clean(rareAlert.tip)}</p>
            </div>
          )}

          {monsterBuild && <MonsterBuildBlock build={monsterBuild} safe={safe} nested />}

          {relatedExtras.length > 0 && (
            <div className="space-y-2">
              {relatedExtras.map((extra) => (
                <ExtraEncounterBlock key={extra.id} entry={extra} safe={safe} />
              ))}
            </div>
          )}
        </div>
      );
    }

    case 'extra-enemy':
      return <ExtraEncounterBlock entry={data.entry} safe={safe} standalone />;

    case 'fragment': {
      const { entry, linkedParadox } = data;
      const padded = String(entry.number).padStart(3, '0');
      const displayName =
        entry.isParadox && safe
          ? `Paradox Ending Transcript #${entry.number - 152}`
          : clean(entry.name);
      const isPostgame = entry.tags.includes('postgame');

      return (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-[2px] border border-violet-600/35 bg-violet-600/10 px-1.5 py-0.5 font-era text-[11px] font-bold tabular-nums text-violet-900 dark:border-violet-400/40 dark:bg-violet-400/14 dark:text-violet-200">
                <FragmentCrystalIcon size={11} /> #{padded}
              </span>
              <span className="text-sm font-bold text-slate-950 dark:text-violet-50">
                <SpoilerText safe={displayName} real={entry.name} spoilerSafe={safe} />
              </span>
              {isPostgame && (
                <span className="rounded-[2px] border border-amber-500/45 bg-amber-500/12 px-1.5 py-0.5 font-era text-[11px] font-bold uppercase tracking-wider text-amber-950 dark:border-amber-400/45 dark:text-amber-200">
                  Postgame
                </span>
              )}
            </div>
            <span className="font-era text-[11px] font-semibold uppercase tracking-wide text-amber-900 dark:text-amber-300">
              {clean(entry.category)} · {clean(entry.era)}
            </span>
          </div>
          <p className="leading-relaxed text-slate-800 dark:text-slate-200">
            <strong className="text-slate-900 dark:text-slate-100">How to obtain:</strong>{' '}
            {clean(entry.howToObtain)}
          </p>
          {linkedParadox && (
            <ParadoxEndingBlock entry={linkedParadox} safe={safe} nested showScope={showScope} />
          )}
        </div>
      );
    }

    case 'wild': {
      const { entry } = data;
      return (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="flex items-center gap-1.5 font-era text-[11px] font-bold uppercase tracking-wider text-sky-900 dark:text-sky-300">
              <WildArtefactKeyIcon size={13} /> Wild Artefact #{entry.number}
            </p>
            <span className="font-era text-[11px] font-semibold text-slate-700 dark:text-slate-300">
              {clean(entry.location)}
            </span>
          </div>
          <p className="text-slate-800 dark:text-slate-200">
            <strong className="text-slate-900 dark:text-slate-100">Requirement:</strong>{' '}
            {clean(entry.requirement)}
          </p>
          <p className="callout-crystal px-3 py-2 text-slate-800 dark:text-slate-200">
            <strong className="text-slate-900 dark:text-slate-100">Recommended gate:</strong>{' '}
            {clean(entry.recommendedGate)}
          </p>
          <p className="leading-relaxed text-slate-700 dark:text-slate-300">{clean(entry.notes)}</p>
        </div>
      );
    }

    case 'paradox':
      return <ParadoxEndingBlock entry={data.entry} safe={safe} showScope={showScope} />;

    case 'secret-ending': {
      const { entry } = data;
      return (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="flex items-center gap-1.5 font-era text-[11px] font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300">
              <FragmentCrystalIcon size={13} />
              <SpoilerText safe={entry.titleSafe} real={entry.titleReal} spoilerSafe={safe} />
            </p>
            <span className="rounded-[2px] border border-amber-500/45 bg-amber-500/12 px-2 py-0.5 font-era text-[11px] font-bold uppercase tracking-wider text-amber-950 dark:border-amber-400/45 dark:text-amber-200">
              160 Fragments · Scope: ON
            </span>
          </div>
          <p className="leading-relaxed text-slate-800 dark:text-slate-200">
            <strong className="text-slate-900 dark:text-slate-100">Requirement:</strong>{' '}
            {clean(entry.requirement)}
          </p>
          <p className="callout-gold px-3 py-2 leading-relaxed text-slate-800 dark:text-slate-200">
            {clean(entry.rewardNote)}
          </p>
        </div>
      );
    }

    case 'skill': {
      const { entry } = data;
      return (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="flex items-center gap-1.5 text-sm font-bold text-slate-950 dark:text-violet-50">
              <MogClockDialIcon size={14} className="text-violet-700 dark:text-violet-300" />
              {clean(entry.name)}
            </p>
            <span className="rounded-[2px] border border-violet-600/35 bg-violet-600/10 px-2 py-0.5 font-era text-[11px] font-bold uppercase tracking-wider text-violet-900 dark:border-violet-400/40 dark:bg-violet-400/14 dark:text-violet-200">
              Best for: {clean(entry.mustHaveFor)}
            </span>
          </div>
          <p className="text-slate-800 dark:text-slate-200">
            <strong className="text-slate-900 dark:text-slate-100">Unlock requirement:</strong>{' '}
            {clean(entry.unlockRequirement)}
          </p>
          <p className="leading-relaxed text-slate-700 dark:text-slate-300">
            <strong className="text-slate-900 dark:text-slate-100">Effect:</strong>{' '}
            {clean(entry.effect)}
          </p>
        </div>
      );
    }

    case 'achievement': {
      const { entry } = data;
      const badge = achievementBadge(entry.grade, entry.xboxGamerscore, platform);
      const isPs3Only = entry.platforms.length === 1 && entry.platforms[0] === 'PS3';
      return (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-[2px] border border-amber-500/45 bg-amber-500/12 px-2 py-0.5 font-era text-[11px] font-bold uppercase tracking-wider text-amber-950 dark:border-amber-400/45 dark:text-amber-200">
                <SerendipityStarIcon size={11} /> {badge}
              </span>
              <span className="text-sm font-bold text-slate-950 dark:text-violet-50">
                {entry.name}
              </span>
              {isPs3Only && (
                <span className="rounded-[2px] border border-violet-600/35 bg-violet-600/10 px-1.5 py-0.5 font-era text-[11px] font-semibold text-violet-900 dark:text-violet-200">
                  PS3 only
                </span>
              )}
            </div>
            <span className="font-era text-[11px] font-semibold text-slate-600 dark:text-slate-400">
              {entry.category} · Not missable
            </span>
          </div>
          <p className="leading-relaxed text-slate-800 dark:text-slate-200">
            <strong className="text-slate-900 dark:text-slate-100">Unlock condition:</strong>{' '}
            {entry.conditionReal ? (
              <SpoilerText
                safe={entry.conditionSafe}
                real={entry.conditionReal}
                spoilerSafe={safe}
              />
            ) : (
              clean(entry.conditionSafe)
            )}
          </p>
          <p className="callout-crystal px-3 py-2 leading-relaxed text-slate-800 dark:text-slate-200">
            <strong className="text-slate-900 dark:text-slate-100">Guide tip:</strong>{' '}
            {clean(entry.guideTip)}
          </p>
        </div>
      );
    }

    case 'dlc': {
      const { entry } = data;
      const safeTitle = clean(entry.title);
      return (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="flex items-center gap-1.5 text-sm font-bold text-slate-950 dark:text-violet-50">
              <EquipmentCrestIcon size={14} className="text-fuchsia-700 dark:text-fuchsia-300" />
              <SpoilerText safe={safeTitle} real={entry.title} spoilerSafe={safe} />
            </p>
            <span className="font-era text-[11px] font-bold uppercase tracking-wider text-violet-900 dark:text-amber-300">
              {entry.kind} · {entry.pcIncluded ? 'Included on PC' : 'Console-only DLC'}
            </span>
          </div>
          <p className="leading-relaxed text-slate-800 dark:text-slate-200">
            <strong className="text-slate-900 dark:text-slate-100">How to access:</strong>{' '}
            {clean(entry.unlockAccess)}
          </p>
          <p className="text-slate-700 dark:text-slate-300">
            <strong className="text-slate-900 dark:text-slate-100">Console availability:</strong>{' '}
            {clean(entry.consoleAvailability)}
          </p>
          {entry.warning && (
            <p className="callout-gold px-3 py-2 leading-relaxed text-slate-900 dark:text-amber-100">
              <strong>Before you commit:</strong> {clean(entry.warning)}
            </p>
          )}
          <div className="space-y-2 border-t border-[#e3ddf0] pt-2 dark:border-violet-300/14">
            {entry.beats.map((beat) => (
              <div key={beat.title ?? beat.text} className="space-y-0.5">
                {beat.title && (
                  <p className="font-semibold text-slate-950 dark:text-violet-100">
                    {clean(beat.title)}
                  </p>
                )}
                <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                  {clean(beat.text)}
                </p>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'monster':
      return <MonsterBuildBlock build={data.entry} safe={safe} />;

    case 'weapon': {
      const { entry } = data;
      return (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="flex items-center gap-1.5 text-sm font-bold text-slate-950 dark:text-violet-50">
              <EquipmentCrestIcon size={14} className="text-violet-700 dark:text-violet-300" />
              {clean(entry.name)}
            </p>
            <span className="font-era text-[11px] font-semibold text-violet-900 dark:text-amber-300">
              Weapon · {entry.character}
            </span>
          </div>
          <div className="flex flex-wrap gap-x-3.5 gap-y-1 font-era text-[11px] tabular-nums text-slate-800 dark:text-slate-200">
            <span>
              <strong>STR:</strong> {entry.strength}
            </span>
            <span>
              <strong>MAG:</strong> {entry.magic}
            </span>
            <span>
              <strong>Price:</strong> {entry.price}
            </span>
            <span>
              <strong>Sell:</strong> {entry.sellValue}
            </span>
          </div>
          {entry.passiveAbility !== '—' && (
            <p className="text-slate-800 dark:text-slate-200">
              <strong className="text-slate-900 dark:text-slate-100">Passive:</strong>{' '}
              {clean(entry.passiveAbility)}
            </p>
          )}
          {entry.bonusAbility && entry.bonusAbility !== '—' && (
            <p className="text-slate-800 dark:text-slate-200">
              <strong className="text-slate-900 dark:text-slate-100">Bonus ability:</strong>{' '}
              {clean(entry.bonusAbility)}
            </p>
          )}
          {entry.components && (
            <p className="text-slate-700 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-slate-100">Trade components:</strong>{' '}
              {clean(entry.components)}
            </p>
          )}
          <ItemSources shopOffers={entry.shopOffers} droppedBy={entry.droppedBy} safe={safe} />
          {entry.note && (
            <p className="callout-crystal px-3 py-2 text-slate-800 dark:text-slate-200">
              {clean(entry.note)}
            </p>
          )}
        </div>
      );
    }

    case 'accessory': {
      const { entry } = data;
      return (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="flex items-center gap-1.5 text-sm font-bold text-slate-950 dark:text-violet-50">
              <EquipmentCrestIcon size={14} className="text-violet-700 dark:text-violet-300" />
              {clean(entry.name)}
            </p>
            <span className="font-era text-[11px] font-semibold text-violet-900 dark:text-amber-300">
              Accessory · Cost {entry.equipCost}
            </span>
          </div>
          <div className="flex flex-wrap gap-x-3.5 gap-y-1 font-era text-[11px] tabular-nums text-slate-800 dark:text-slate-200">
            <span>
              <strong>Price:</strong> {entry.price}
            </span>
            <span>
              <strong>Sell:</strong> {entry.sellValue}
            </span>
          </div>
          {entry.passiveAbilities.length > 0 && (
            <p className="text-slate-800 dark:text-slate-200">
              <strong className="text-slate-900 dark:text-slate-100">Passives:</strong>{' '}
              {entry.passiveAbilities.map((passive) => clean(passive)).join(', ')}
            </p>
          )}
          {entry.bonusAbility && entry.bonusAbility !== '—' && (
            <p className="text-slate-800 dark:text-slate-200">
              <strong className="text-slate-900 dark:text-slate-100">Synthesis bonus:</strong>{' '}
              {clean(entry.bonusAbility)}
            </p>
          )}
          {entry.components && (
            <p className="text-slate-700 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-slate-100">Trade components:</strong>{' '}
              {clean(entry.components)}
            </p>
          )}
          <ItemSources shopOffers={entry.shopOffers} droppedBy={entry.droppedBy} safe={safe} />
          {entry.note && (
            <p className="callout-crystal px-3 py-2 text-slate-800 dark:text-slate-200">
              {clean(entry.note)}
            </p>
          )}
        </div>
      );
    }

    case 'item': {
      const { entry } = data;
      return (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="flex items-center gap-1.5 text-sm font-bold text-slate-950 dark:text-violet-50">
              <EquipmentCrestIcon size={14} className="text-violet-700 dark:text-violet-300" />
              {clean(entry.name)}
            </p>
            <span className="font-era text-[11px] font-semibold text-violet-900 dark:text-amber-300">
              {entry.type}
            </span>
          </div>
          <div className="flex flex-wrap gap-x-3.5 gap-y-1 font-era text-[11px] tabular-nums text-slate-800 dark:text-slate-200">
            <span>
              <strong>Price:</strong> {entry.price}
            </span>
            <span>
              <strong>Sell:</strong> {entry.sellValue}
            </span>
          </div>
          {entry.effect && (
            <p className="text-slate-800 dark:text-slate-200">
              <strong className="text-slate-900 dark:text-slate-100">Effect:</strong>{' '}
              {clean(entry.effect)}
            </p>
          )}
          {entry.removedStatus && (
            <p className="text-slate-700 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-slate-100">Removes:</strong>{' '}
              {clean(entry.removedStatus)}
            </p>
          )}
          {entry.grantedStatus && (
            <p className="text-slate-700 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-slate-100">Grants:</strong>{' '}
              {clean(entry.grantedStatus)}
            </p>
          )}
          <ItemSources shopOffers={entry.shopOffers} droppedBy={entry.droppedBy} safe={safe} />
          {entry.note && (
            <p className="callout-crystal px-3 py-2 text-slate-800 dark:text-slate-200">
              {clean(entry.note)}
            </p>
          )}
        </div>
      );
    }
  }
}

export const WalkthroughDossier = memo(function WalkthroughDossier({
  id,
  anchorId,
  title,
  safe,
  platform,
  showTaming = true,
  showScope = true,
  header,
}: WalkthroughDossierProps) {
  const kind = dossierKindFor(id);
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<WalkthroughDossierData | null>(() => peekDossier(id) ?? null);
  const [failed, setFailed] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const cached = peekDossier(id);
    setData(cached ?? null);
    setFailed(false);
  }, [id]);

  useEffect(() => {
    if (!open || data || !kind) return;
    let cancelled = false;
    setFailed(false);
    void resolveDossier(id)
      .then((resolved) => {
        if (!cancelled) {
          if (resolved) setData(resolved);
          else setFailed(true);
        }
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [open, data, id, kind, retryCount]);

  if (!kind) {
    return header ? <>{header}</> : null;
  }

  const labelText = toggleLabelFor(kind, platform);
  const panelId = `${anchorId}-details`;
  const button = (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={panelId}
      aria-label={open ? `Hide ${labelText.toLowerCase()}: ${title}` : `Show ${labelText.toLowerCase()}: ${title}`}
      onClick={() => setOpen((current) => !current)}
      className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-[3px] border px-3 py-1 font-era text-xs font-semibold transition-colors sm:min-h-8 sm:px-2.5 ${
        open
          ? 'border-violet-600/55 bg-violet-600/12 text-violet-950 dark:border-amber-400/55 dark:bg-amber-400/14 dark:text-amber-100'
          : 'border-[#ddd6eb] bg-[#faf8fe] text-violet-900 hover:border-violet-500/60 hover:bg-violet-50 dark:border-violet-300/22 dark:bg-[#15112c] dark:text-violet-200 dark:hover:border-amber-400/50 dark:hover:bg-[#1d173d] dark:hover:text-amber-200'
      }`}
    >
      {kind === 'enemy' ? (
        <LibraReticleIcon size={13} className="shrink-0 text-violet-700 dark:text-amber-400" />
      ) : null}
      <span>{open ? 'Hide details' : labelText}</span>
      <ChevronDown
        size={14}
        className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
        aria-hidden="true"
      />
    </button>
  );

  return (
    <>
      {header ? (
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
          <div className="min-w-0 flex-1">{header}</div>
          {button}
        </div>
      ) : (
        <div className="mt-2">{button}</div>
      )}

      {open && (
        <div
          id={panelId}
          role="region"
          aria-label={`${labelText}: ${title}`}
          className="mt-2.5 rounded-[3px] border border-[#ddd6eb] bg-[#faf8fe] p-3.5 text-xs shadow-sm dark:border-violet-300/20 dark:bg-[#130f26]"
        >
          {data ? (
            <DossierBody
              data={data}
              safe={safe}
              platform={platform}
              showTaming={showTaming}
              showScope={showScope}
            />
          ) : failed ? (
            <div role="alert" className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-slate-700 dark:text-slate-300">
                Could not load these details right now.
              </p>
              <button
                type="button"
                onClick={() => setRetryCount((n) => n + 1)}
                className="inline-flex min-h-11 items-center rounded-[3px] border border-violet-600/40 bg-white px-3 font-era text-xs font-semibold text-violet-900 hover:bg-violet-50 dark:border-amber-400/45 dark:bg-[#15112c] dark:text-amber-200 sm:min-h-8"
              >
                Retry
              </button>
            </div>
          ) : (
            <p
              role="status"
              className="flex items-center gap-2 font-era text-xs text-slate-600 dark:text-slate-300"
            >
              <HistoriaCruxGateIcon size={14} className="shrink-0" />
              Loading {labelText.toLowerCase()}…
            </p>
          )}
        </div>
      )}
    </>
  );
});
