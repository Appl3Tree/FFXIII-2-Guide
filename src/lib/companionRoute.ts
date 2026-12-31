import { isTrackableInPlaystyle } from '../data/progressIds';
import { STEPPE_REWARD_ID } from '../data/rewardChecks';
import { routePickupId, routePickupsFor } from '../data/routePickups';
import type { EraWalkthroughSection, GuidePlatform, PlaystyleMode, RecoveryStatus, TimelineEpisodeId } from '../types/guide';
import { TIPUR_CHOICE_ID } from './companionStorage';
import { redactSpoilers } from './spoiler';
import { routeBeatId, routeItemId, trackedAt, type TimelinePosition } from './timelineRoute';

export const RECOVERY_BADGE_META = {
  permanent: { label: 'Permanent — Gone Forever', stampClass: 'crux-stamp-rose' },
  'gate-seal': { label: 'Recoverable via Gate Seal Replay', stampClass: 'crux-stamp-gold' },
  'clear-save': { label: 'Recoverable via Clear Save / Postgame', stampClass: 'crux-stamp-cyan' },
  revisit: { label: 'Recoverable via Open-Gate Revisit', stampClass: 'crux-stamp-cyan' },
} satisfies Record<RecoveryStatus, { label: string; stampClass: string }>;

const ADORNMENT_PAIRS = [
  ['adorn-lebreau-tattoo', 'adorn-golden-flower'],
  ['adorn-aqua-ribbon', 'adorn-summery-parasol'],
  ['adorn-lucky-clover', 'adorn-chocobo-figurine'],
  ['adorn-blue-butterfly', 'adorn-white-chick'],
  ['adorn-whimsical-headdress', 'adorn-yellow-propeller'],
  ['adorn-academics-hat', 'adorn-red-silk-hat'],
  ['adorn-blue-flower', 'adorn-pumpkin-head'],
  ['adorn-sky-blue-cap', 'adorn-light-bulb'],
  ['adorn-nora-symbol', 'adorn-afro'],
] as const;

const PARTNER_BY_ID: Readonly<Record<string, string>> = Object.fromEntries(
  ADORNMENT_PAIRS.flatMap(([a, b]) => [[a, b], [b, a]]),
);

const RECOVERY_BY_ID: Readonly<Record<string, RecoveryStatus>> = {
  [STEPPE_REWARD_ID]: 'permanent',
  'ach-chronosavior': 'clear-save',
  'ach-anomalous': 'clear-save',
  'secret-ending': 'clear-save',
  'adorn-duelists-sword': 'gate-seal',
  'adorn-silver-gear': 'gate-seal',
  'adorn-fragment-crystal': 'gate-seal',
  'adorn-crystal-heart': 'gate-seal',
  'adorn-crystal-petal': 'gate-seal',
  'adorn-crystal-apple': 'gate-seal',
  'ach-scarlet-medal': 'gate-seal',
  'ach-cerulean-medal': 'gate-seal',
  'ach-obsidian-medal': 'gate-seal',
  'ach-trigger-finger': 'gate-seal',
  'bestiary-190': 'gate-seal',
  'bestiary-067': 'gate-seal',
  'bestiary-068': 'gate-seal',
  'bestiary-069': 'gate-seal',
  'bestiary-202': 'gate-seal',
  'bestiary-203': 'gate-seal',
  'bestiary-204': 'gate-seal',
};

export function recoveryForTrackable(id: string): RecoveryStatus | undefined {
  return RECOVERY_BY_ID[id] ?? (
    PARTNER_BY_ID[id] || id.startsWith('paradox-') || /^frag-(?:15[3-9]|160)$/.test(id)
      ? 'gate-seal' : undefined
  );
}

const EPISODE_ORDER: readonly TimelineEpisodeId[] = ['ep-01', 'ep-02', 'ep-03a', 'ep-03b', 'ep-04', 'ep-05', 'ep-06', 'ep-postgame'];

export interface RoutePickupItem {
  id: string;
  label: string;
  location: string;
  afterId?: string;
  requiresId?: string;
  anchorId: string;
}

const pickupsBySection = new Map<string, readonly RoutePickupItem[]>();
const NO_PICKUPS: readonly RoutePickupItem[] = [];
export function getSectionPickups(section: EraWalkthroughSection): readonly RoutePickupItem[] {
  const specs = routePickupsFor(section.id);
  if (!specs) return NO_PICKUPS;
  let pickups = pickupsBySection.get(section.id);
  if (!pickups) {
    pickups = specs.map(([key, label, location, afterId, requiresId]) => {
      const id = routePickupId(section.id, key);
      return { id, label, location, afterId, requiresId, anchorId: `${section.id}-${id}` };
    });
    pickupsBySection.set(section.id, pickups);
  }
  return pickups;
}

type Checks = Readonly<Record<string, true>>;

export function isPickupAvailable(
  requiresId: string | undefined,
  sectionId: string,
  episode: TimelineEpisodeId,
  checked: Checks,
) {
  if (!requiresId || checked[requiresId] === true) return true;
  if (requiresId === 'skill-01') {
    if (sectionId === 'era-serendipity-mystic') return true;
    const rank = EPISODE_ORDER.indexOf(episode);
    return rank > EPISODE_ORDER.indexOf('ep-03b') && episode !== 'ep-postgame';
  }
  return false;
}

interface GateRequirement {
  id: string;
  kind: 'trackable' | 'pickup' | 'tipur-choice' | 'any-group';
  anyGroups?: readonly (readonly string[])[];
  label: string;
  detail?: string;
  recovery?: RecoveryStatus;
  requiresId?: string;
  pickupSectionId?: string;
  target: TimelinePosition;
}

export interface PreCutoffGateSpec {
  beatId: string;
  sectionId: string;
  episodeId: TimelineEpisodeId;
  title: string;
  recovery: RecoveryStatus;
  requirements: readonly GateRequirement[];
}

export interface EvaluatedGate {
  spec: PreCutoffGateSpec;
  remaining: readonly GateRequirement[];
  safeToAdvance: boolean;
}

interface StopChecks {
  section: EraWalkthroughSection;
  era: string;
  tracked: Map<string, number>;
}

/** Index only the current visit: enterable detours or replay targets are opted in by the cutoff. */
export function indexPreCutoffGates(
  sections: readonly EraWalkthroughSection[],
  label: (id: string, safe: boolean) => string,
  safe: boolean,
): ReadonlyMap<string, PreCutoffGateSpec> {
  const gates = new Map<string, PreCutoffGateSpec>();
  const records: StopChecks[] = sections.map((section) => {
    const tracked = new Map<string, number>();
    for (const [index, beat] of section.narrative.entries()) {
      for (const id of trackedAt(beat)) if (!tracked.has(id)) tracked.set(id, index);
    }
    const era = section.era.toLowerCase().replace(/(?:\byear unknown\b|\?\?\?\s*af\b)/g, 'unknown')
      .replace(/[—–-]/g, ' ').replace(/^the\s+/, '').replace(/\s+/g, ' ').trim();
    return { section, era, tracked };
  });
  const byId = new Map(records.map((record) => [record.section.id, record]));

  for (const [sectionIndex, current] of records.entries()) {
    const { section } = current;
    for (const [beatIndex, beat] of section.narrative.entries()) {
      const cutoff = beat.cutoff;
      if (!cutoff) continue;
      const beatId = routeBeatId(section.id, beatIndex);
      const requirements = new Map<string, GateRequirement>();
      const anyOfIds = new Set<string>(cutoff.replayAnyOf?.flat() ?? []);
      const addTrackable = (record: StopChecks, i: number, id: string) => {
        const partner = PARTNER_BY_ID[id];
        const existing = partner && requirements.get(partner);
        if (existing) {
          existing.label = `${label(partner, safe)} or ${label(id, safe)} (either this visit)`;
        } else if (!requirements.has(id)) {
          requirements.set(id, {
            id, kind: 'trackable', label: label(id, safe), recovery: recoveryForTrackable(id),
            target: { episodeId: record.section.episodeId, anchorId: routeItemId(routeBeatId(record.section.id, i), id) },
          });
        }
      };
      const addVisit = (record: StopChecks, until: number) => {
        for (const [id, i] of record.tracked) {
          if (i >= until || anyOfIds.has(id)) continue;
          const entryKind = record.section.narrative[i]?.kind;
          if (
            (entryKind === 'collect' &&
              (id.startsWith('frag-') ||
                id.startsWith('wild-') ||
                id.startsWith('skill-') ||
                id.startsWith('adorn-') ||
                id.startsWith('ep') ||
                Boolean(recoveryForTrackable(id)))) ||
            (entryKind === 'fight' && Boolean(recoveryForTrackable(id)))
          ) {
            addTrackable(record, i, id);
          }
        }
        for (const pickup of getSectionPickups(record.section)) {
          if (pickup.afterId && (record.tracked.get(pickup.afterId) ?? Infinity) >= until) continue;
          requirements.set(pickup.id, {
            id: pickup.id,
            kind: 'pickup',
            label: redactSpoilers(pickup.label, safe),
            detail: redactSpoilers(pickup.location, safe),
            requiresId: pickup.requiresId,
            pickupSectionId: record.section.id,
            target: { episodeId: record.section.episodeId, anchorId: pickup.anchorId },
          });
        }
      };
      if (beat.kind === 'decision' && beat.rewardId === STEPPE_REWARD_ID) {
        requirements.set(TIPUR_CHOICE_ID, {
          id: TIPUR_CHOICE_ID,
          kind: 'tipur-choice',
          label: 'Tipur’s Sunny Live Trigger choice',
          recovery: 'permanent',
          target: { episodeId: section.episodeId, anchorId: beatId },
        });
      }
      for (let i = 0; i < sectionIndex; i += 1) {
        const prior = records[i]!;
        if (prior.section.episodeId === section.episodeId && prior.era === current.era && (!prior.section.optional || section.optional)) {
          addVisit(prior, prior.section.narrative.length);
        }
      }
      addVisit(current, beatIndex);
      for (const id of cutoff.includeStops ?? []) {
        const stop = byId.get(id);
        if (stop) addVisit(stop, stop.section.narrative.length);
      }
      const addExplicit = (id: string, beforeOnly: boolean) => {
        for (let i = beforeOnly ? sectionIndex : records.length - 1; i >= 0; i -= 1) {
          const record = records[i]!;
          const placement = record.tracked.get(id);
          if (placement !== undefined && (!beforeOnly || i < sectionIndex || placement < beatIndex)) {
            addTrackable(record, placement, id);
            return;
          }
        }
      };
      if (beat.kind === 'decision') for (const id of beat.beforeIds ?? []) addExplicit(id, true);
      for (const id of cutoff.replayChecks ?? []) addExplicit(id, false);
      if (cutoff.replayAnyOf?.length) {
        const firstId = cutoff.replayAnyOf[0]?.[0];
        let groupTarget: TimelinePosition = { episodeId: section.episodeId, anchorId: beatId };
        if (firstId) {
          for (let i = records.length - 1; i >= 0; i -= 1) {
            const record = records[i]!;
            const placement = record.tracked.get(firstId);
            if (placement !== undefined) {
              groupTarget = {
                episodeId: record.section.episodeId,
                anchorId: routeItemId(routeBeatId(record.section.id, placement), firstId),
              };
              break;
            }
          }
        }
        const groupLabel = cutoff.replayAnyOf
          .map((group) => group.map((id) => label(id, safe)).join(' + '))
          .join(' or ');
        const groupKey = `any-group:${cutoff.replayAnyOf.map((g) => g.join('+')).join('|')}`;
        requirements.set(groupKey, {
          id: groupKey,
          kind: 'any-group',
          anyGroups: cutoff.replayAnyOf,
          label: `${groupLabel} (win either encounter this run)`,
          recovery: cutoff.recovery,
          target: groupTarget,
        });
      }

      gates.set(beatId, {
        beatId, sectionId: section.id, episodeId: section.episodeId,
        title: redactSpoilers(cutoff.title, safe), recovery: cutoff.recovery,
        requirements: [...requirements.values()],
      });
    }
  }
  return gates;
}

export function evaluatePreCutoffGate(
  spec: PreCutoffGateSpec,
  playstyle: PlaystyleMode,
  platform: GuidePlatform,
  checked: Checks,
  pickupChecks: Checks,
): EvaluatedGate {
  const remaining = spec.requirements.filter((item) => {
    if (item.kind === 'tipur-choice') return !checked[STEPPE_REWARD_ID] && !pickupChecks[item.id];
    if (item.kind === 'pickup') {
      return (
        playstyle === '100%' &&
        !pickupChecks[item.id] &&
        isPickupAvailable(item.requiresId, item.pickupSectionId ?? spec.sectionId, spec.episodeId, checked)
      );
    }
    if (item.kind === 'any-group') {
      const groups = item.anyGroups ?? [];
      const relevant = groups.some((group) =>
        group.some((id) => isTrackableInPlaystyle(id, playstyle, platform)),
      );
      if (!relevant) return false;
      return !groups.some((group) => group.every((id) => checked[id] === true));
    }
    if (item.recovery !== 'permanent' && !isTrackableInPlaystyle(item.id, playstyle, platform)) return false;
    const partner = PARTNER_BY_ID[item.id];
    return !checked[item.id] && !(partner && checked[partner]);
  });
  return { spec, remaining, safeToAdvance: remaining.length === 0 };
}

export interface StopGoalCounts {
  done: number;
  total: number;
  remaining: string[];
}

export function getStopPlaystyleGoals(
  section: EraWalkthroughSection,
  trackIds: ReadonlySet<string>,
  playstyle: PlaystyleMode,
  platform: GuidePlatform,
  checked: Checks,
  pickupChecks: Checks,
): StopGoalCounts {
  const remaining: string[] = [];
  let total = 0;
  for (const id of trackIds) {
    if (!isTrackableInPlaystyle(id, playstyle, platform)) continue;
    total += 1;
    if (!checked[id]) remaining.push(id);
  }
  if (playstyle === '100%') {
    for (const pickup of getSectionPickups(section)) {
      if (!isPickupAvailable(pickup.requiresId, section.id, section.episodeId, checked)) continue;
      total += 1;
      if (!pickupChecks[pickup.id]) remaining.push(pickup.id);
    }
  }
  return { done: total - remaining.length, total, remaining };
}

export interface NextCutoffCallout {
  title: string;
  detail: string;
  recovery: RecoveryStatus;
  target: TimelinePosition;
}

export function computeNextCutoffCallout(
  gates: ReadonlyMap<string, PreCutoffGateSpec> | undefined,
  sections: readonly EraWalkthroughSection[] | undefined,
  currentSectionId: string | undefined,
  playstyle: PlaystyleMode,
  platform: GuidePlatform,
  checked: Checks,
  pickupChecks: Checks,
): NextCutoffCallout | undefined {
  if (!gates || !sections) return;
  const orderById = new Map(sections.map((section) => [section.id, section.order]));
  const currentOrder = currentSectionId ? orderById.get(currentSectionId) ?? 0 : 0;
  let first: NextCutoffCallout | undefined;
  for (const spec of gates.values()) {
    if (!orderById.has(spec.sectionId)) continue;
    if (spec.recovery !== 'permanent' && orderById.get(spec.sectionId)! < currentOrder) continue;
    const gate = evaluatePreCutoffGate(spec, playstyle, platform, checked, pickupChecks);
    if (gate.safeToAdvance) continue;
    const callout = {
      title: spec.title,
      detail: `${gate.remaining.length} unchecked`,
      recovery: spec.recovery,
      target: { episodeId: spec.episodeId, anchorId: spec.beatId },
    };
    if (spec.recovery === 'permanent') return callout;
    first ??= callout;
  }
  return first;
}
