import { isDeepStrictEqual } from 'node:util';
import { build } from 'esbuild';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs/promises';
import os from 'node:os';

async function loadModule(entryPath) {
  const tmpFile = path.join(os.tmpdir(), `ff132-audit-data-${Date.now()}-${Math.random().toString(36).slice(2)}.mjs`);
  await build({ entryPoints: [entryPath], bundle: true, platform: 'node', format: 'esm', outfile: tmpFile });
  try {
    return await import(pathToFileURL(tmpFile).href);
  } finally {
    await fs.unlink(tmpFile).catch(() => {});
  }
}

const [episodes, fragments, paradox, bestiary, roster, achievements, dlc, rewards, progress, labels, timeline, loader, route, crux, crystarium] =
  await Promise.all([
    'data/episodes', 'data/fragments', 'data/paradox', 'data/bestiary', 'data/bestiaryRoster',
    'data/achievements', 'data/dlcAndPlatforms', 'data/rewardChecks', 'data/progressIds', 'lib/labels',
    'data/walkthrough/index', 'data/walkthrough/loader', 'lib/timelineRoute', 'data/cruxConnections', 'data/crystariumAndShops',
  ].map((entry) => loadModule(path.join(process.cwd(), 'src', `${entry}.ts`))));

const errors = [];
function check(condition, message) {
  if (!condition) errors.push(message);
}

function checkIds(label, expected, actual) {
  const expectedSet = new Set(expected);
  const actualSet = new Set(actual);
  const missing = expected.filter((id) => !actualSet.has(id));
  const extra = actual.filter((id) => !expectedSet.has(id));
  check(expectedSet.size === expected.length, `${label}: duplicate IDs in the canonical list`);
  check(!missing.length, `${label}: missing ${missing.join(', ')}`);
  check(!extra.length, `${label}: unexpected ${extra.join(', ')}`);
  check(actualSet.size === actual.length, `${label}: duplicate IDs in the actual list`);
}

const ids = (entries) => entries.map(({ id }) => id);
const numberedIds = (prefix, total, width) => Array.from({ length: total }, (_, i) => `${prefix}-${String(i + 1).padStart(width, '0')}`);
const steps = episodes.STORY_EPISODES.flatMap((ep) => ep.steps.map((step) => [step.id, ep.id]));
const episodeByStep = new Map(steps);
const baseRows = roster.BESTIARY_ROSTER.filter((row) => !row.isDlc);
const dlcRows = roster.BESTIARY_ROSTER.filter((row) => row.isDlc);
const endingIds = [...ids(paradox.PARADOX_ENDINGS), paradox.SECRET_ENDING.id];
const rewardIds = Object.keys(rewards.REWARD_CHECKS);
const episodeIds = ids(episodes.STORY_EPISODES);

checkIds('Episodes', ['ep-01', 'ep-02', 'ep-03a', 'ep-03b', 'ep-04', 'ep-05', 'ep-06', 'ep-postgame'], episodeIds);
checkIds('Canonical Fragment IDs', numberedIds('frag', 160, 3), ids(fragments.FRAGMENTS));
checkIds('Canonical Wild Artefact IDs', numberedIds('wild', 10, 2), ids(episodes.WILD_ARTEFACTS));
checkIds('Canonical Ending IDs', [...numberedIds('paradox', 8, 2), 'secret-ending'], endingIds);
checkIds('Canonical Skill IDs', numberedIds('skill', 14, 2), ids(paradox.FRAGMENT_SKILLS));
checkIds('Canonical base Enemy Report IDs', numberedIds('bestiary', 212, 3), ids(baseRows));
checkIds('Canonical DLC Enemy Report IDs', numberedIds('bestiary-dlc', 22, 2), ids(dlcRows));
check(steps.length === 24, `Expected 24 episode steps, got ${steps.length}`);
check(achievements.ACHIEVEMENTS.length === 32, `Expected 32 Trophies (31 shared + Platinum), got ${achievements.ACHIEVEMENTS.length}`);
check(!achievements.ACHIEVEMENTS.some((entry) => entry.isMissable), 'No achievements should be marked permanently missable');
check(rewardIds.includes(rewards.STEPPE_REWARD_ID), 'Missing Steppe cosmetic reward check');

const expectedCatCounts = {
  'Fragment Items': 8,
  'Monster Bits': 21,
  'Academic Reward': 15,
  'Great Mog Wisdom': 21,
  "Bounty Hunter's Prize": 8,
  'Crimson Memories': 10,
  'The Honor of Blitz Squad': 7,
  "Fate's Recollection": 18,
  'Quiz Mastery': 9,
  'Graviton Core': 7,
  'An Affectionate Message': 15,
  'Oracle of Etro': 13,
  'Paradox Ending': 8,
};
for (const [category, expected] of Object.entries(expectedCatCounts)) {
  const count = fragments.FRAGMENTS.filter((entry) => entry.category === category).length;
  check(count === expected, `Fragment category "${category}": expected ${expected}, got ${count}`);
}
check(!/\b(?:TODO|TBD|FIXME|Rhuthenium|Rolling in SF|Professor['’]s Rubrics|Chocobo Champion)\b/i.test(JSON.stringify(fragments.FRAGMENTS)),
  'Forbidden typo, myth or placeholder in the Fragment catalog');
check(bestiary.BESTIARY_BREAKDOWN.reduce((sum, row) => sum + row.count, 0) === 212, 'Enemy Report breakdown must total 212 base rows');
for (const row of roster.BESTIARY_ROSTER) {
  check(row.locations?.length > 0, `Missing Enemy Report locations for ${row.id}`);
  const expectedSlot = row.isDlc ? null : Number(row.id.slice('bestiary-'.length));
  check(row.baseSlot === expectedSlot, `${row.id}: incorrect base Enemy Report slot`);
}
checkIds('Base roster export', ids(baseRows), roster.BASE_BESTIARY_IDS);
checkIds('DLC roster export', ids(dlcRows), roster.DLC_BESTIARY_IDS);

// Compare the lightweight progress list against its authoritative content tables, by ID rather than count.
const catalogs = [
  ['Fragments', ids(fragments.FRAGMENTS), progress.ALL_FRAGMENT_IDS],
  ['Wild Artefacts', ids(episodes.WILD_ARTEFACTS), progress.ALL_WILD_IDS],
  ['Base Enemy Reports', ids(baseRows), progress.BASE_BESTIARY_IDS_LIGHT],
  ['DLC Enemy Reports', ids(dlcRows), progress.DLC_BESTIARY_IDS_LIGHT],
  ['Achievements', ids(achievements.ACHIEVEMENTS), progress.ALL_ACHIEVEMENT_IDS],
  ['Skills', ids(paradox.FRAGMENT_SKILLS), progress.ALL_SKILL_IDS],
  ['Endings', endingIds, progress.ALL_PARADOX_IDS],
  ['Episode steps', steps.map(([id]) => id), progress.ALL_STEP_IDS],
];
for (const [label, expected, actual] of catalogs) checkIds(`${label} progress index`, expected, actual);
const sharedIds = ids(achievements.ACHIEVEMENTS.filter((entry) => entry.id !== 'ach-master-of-time'));
checkIds('Shared achievements', sharedIds, progress.SHARED_ACHIEVEMENT_IDS);
const dlcClearIds = ids(dlc.DLC_INVENTORY.filter((entry) => entry.kind === 'Coliseum Opponent' || entry.kind === 'Story Scenario'));
checkIds('Optional playable DLC clears', dlcClearIds, progress.DLC_CLEAR_IDS);
const allTrackable = [...catalogs.flatMap(([, expected]) => expected), ...rewardIds, ...dlcClearIds];
checkIds('Lightweight aggregate tracker', allTrackable, progress.ALL_TRACKABLE_IDS_LIGHT);
checkIds('Public aggregate tracker', allTrackable, labels.ALL_TRACKABLE_IDS);
for (const id of allTrackable) {
  for (const spoilerSafe of [false, true]) {
    const label = labels.getProgressItemLabel(id, spoilerSafe);
    check(label && label !== id, `Unresolved ${spoilerSafe ? 'safe' : 'full'} label for ${id}`);
  }
}

// A report can occur more than once, but must stay in its actual encounter/variant, never a base route beat.
const dlcReportsByEntry = {
  'dlc-snow': [22, 1, 6],
  'dlc-omega': [15],
  'dlc-op132': [20, 21],
  'dlc-nabaat': [10, 11, 12, 19],
  'dlc-ultros': [13, 14],
  'dlc-pupu': [17, 18],
  'dlc-gilgamesh': [16],
  'dlc-valfodr': [2, 3, 4, 5, 7, 8, 9],
};
const dlcReportId = (n) => `bestiary-dlc-${String(n).padStart(2, '0')}`;
const reportEntryIds = new Set();
const playableDlc = new Set(dlcClearIds);
const placedDlcReports = new Set();
for (const entry of dlc.DLC_INVENTORY) {
  check(!reportEntryIds.has(entry.id), `Duplicate DLC entry ${entry.id}`);
  reportEntryIds.add(entry.id);
  const expected = (dlcReportsByEntry[entry.id] ?? []).map(dlcReportId);
  const tracked = new Set();
  check(!playableDlc.has(entry.id) || entry.beats?.length, `${entry.id}: playable DLC has no route beats`);
  for (const [i, beat] of (entry.beats ?? []).entries()) {
    check(typeof beat.text === 'string' && beat.text.trim(), `${entry.id}: empty DLC beat ${i + 1}`);
    const phaseReports = beat.enemyIds ?? [];
    check(new Set(phaseReports).size === phaseReports.length, `${entry.id}: duplicate report in beat ${i + 1}`);
    for (const id of phaseReports) {
      tracked.add(id);
      placedDlcReports.add(id);
    }
  }
  checkIds(`${entry.id} DLC beat reports`, expected, [...tracked]);
  if (entry.id === 'dlc-snow') {
    const phases = entry.beats.filter((beat) => beat.enemyIds?.length);
    checkIds('First Snow fight', [dlcReportId(22)], phases[0]?.enemyIds ?? []);
    checkIds('Immediate Valfodr Lv. 1 fight', [dlcReportId(1), dlcReportId(6)], phases[1]?.enemyIds ?? []);
  }
  if (entry.id === 'dlc-valfodr') {
    // Separate report-bearing beats must describe the five actual bouts, not pool all tiers into one checklist.
    const tiers = [[2, 9], [3, 8], [4, 7], [5]];
    const phases = (entry.beats ?? []).filter((beat) => beat.enemyIds?.length);
    const levels = [15, 45, 70, 99];
    check(phases.length === tiers.length, `Valfodr: expected four report phases after Snow, got ${phases.length}`);
    for (const [index, tier] of tiers.entries()) {
      const phase = phases[index];
      checkIds(`Valfodr Lv. ${levels[index]} reports`, tier.map(dlcReportId), phase?.enemyIds ?? []);
      check(new RegExp(`\\b(?:Lv\\.?|Level)\\s*${levels[index]}\\b`, 'i').test(`${phase?.title ?? ''} ${phase?.text ?? ''}`),
        `Valfodr report phase ${index + 1} must name its actual level ${levels[index]}`);
    }
  }
}
checkIds('All DLC beat reports', ids(dlcRows), [...placedDlcReports]);

const materialCounts = Object.entries(crystarium.MONSTER_GROWTH_RECIPES);
checkIds('Monster recipes', ['chichu', 'cloudburst', 'silver', 'golden'], materialCounts.map(([key]) => key));
for (const [key, recipe] of materialCounts) {
  const families = recipe.materials.map(([, family]) => family);
  check(recipe.materials.length && new Set(families).size === families.length && recipe.materials.every(([count]) => Number.isInteger(count) && count > 0),
    `${key}: expected non-empty material grades with positive counts`);
}
check(crystarium.MONSTER_INFUSION_DONORS.length > 0 && crystarium.MONSTER_INFUSION_DONORS.every(({ recipient, donor, payoff }) => recipient && donor && payoff),
  'Every infusion donor row needs a recipient, leveling instructions and an expected preview');

const { TIMELINE_SECTIONS: sections } = timeline;
const { sectionById, firstTrackPlacement, latestBeforeGate } = route.indexTimelineSections(sections);
const nodeIds = new Set(ids(crux.CRUX_NODES));
check(nodeIds.size === crux.CRUX_NODES.length, 'Crux schematic contains duplicate node IDs');
for (const node of crux.CRUX_NODES) {
  check(sectionById.get(node.anchorId)?.episodeId === node.episodeId,
    `Crux node ${node.id}: unresolved destination ${node.episodeId}:${node.anchorId}`);
}
for (const [from, to] of [...crux.STORY_GATE_EDGES, ...crux.STORY_TRANSITIONS, ...crux.WILD_GATE_EDGES]) {
  check(nodeIds.has(from) && nodeIds.has(to), `Crux edge ${from} → ${to} has no endpoint`);
}
checkIds('Exact Wild Artefact gate links',
  ['br005:br300', 'br300:ym110', 'ym01x:at300', 'at200:oe300', 'oe300:oe400', 'ac400:ym100', 'ac4xx:vp010', 'as:vp200', 'ym100:sw400', 'dw700:br100'],
  crux.WILD_GATE_EDGES.map(([from, to]) => `${from}:${to}`));
const episodeRank = new Map(episodeIds.map((id, i) => [id, i]));
const orderByEpisode = new Map();
const latestByEpisode = new Map();
const routeCounts = new Map();
const requiredOnce = new Set([...progress.ALL_FRAGMENT_IDS, ...progress.ALL_WILD_IDS, ...progress.ALL_STEP_IDS]);
const baseReportIds = new Set(ids(baseRows));
const validCollectIds = new Set([...requiredOnce, ...endingIds, ...ids(paradox.FRAGMENT_SKILLS), ...ids(achievements.ACHIEVEMENTS), ...rewardIds]);
const dlcRouteEntries = new Map(dlc.DLC_INVENTORY.filter((entry) => playableDlc.has(entry.id)).map((entry) => [`era-${entry.id}`, entry]));
check(sectionById.size === sections.length, 'Duplicate canonical section IDs');
let lastEpisode = -1;
for (const section of sections) {
  const rank = episodeRank.get(section.episodeId);
  check(rank !== undefined && rank >= lastEpisode, `${section.id}: out-of-order or unknown canonical episode ${section.episodeId}`);
  if (rank !== undefined) lastEpisode = rank;
  const previousOrder = orderByEpisode.get(section.episodeId);
  check(Number.isInteger(section.order) && (previousOrder === undefined || section.order > previousOrder),
    `${section.episodeId}/${section.id}: section order ${section.order} is invalid or not strictly after ${previousOrder}`);
  orderByEpisode.set(section.episodeId, section.order);
  if (!latestByEpisode.has(section.episodeId)) latestByEpisode.set(section.episodeId, new Map());
  const latest = latestByEpisode.get(section.episodeId);
  const dlcEntry = dlcRouteEntries.get(section.id);
  const optionalReports = dlcEntry && new Set((dlcReportsByEntry[dlcEntry.id] ?? []).map(dlcReportId));
  if (dlcEntry) {
    check(section.optional && section.episodeId === 'ep-postgame' && dlcEntry.tags.includes('dlc'), `${section.id}: DLC belongs in optional Cleanup`);
    checkIds(`${section.id} optional DLC route`, [dlcEntry.id, ...optionalReports], section.narrative.flatMap(route.trackedAt));
  }
  for (const [i, beat] of section.narrative.entries()) {
    const anchor = route.routeBeatId(section.id, i);
    if (beat.kind === 'route-link') check(sectionById.get(beat.targetId)?.episodeId === beat.targetEpisodeId, `${anchor}: unresolved route link ${beat.targetEpisodeId}:${beat.targetId}`);
    if (beat.kind === 'decision') {
      if (beat.rewardId !== undefined) {
        check(Object.hasOwn(rewards.REWARD_CHECKS, beat.rewardId), `${anchor}: unregistered decision reward ${beat.rewardId}`);
        check(!beat.beforeIds?.includes(beat.rewardId), `${anchor}: its earned reward ${beat.rewardId} is not a prerequisite`);
      }
      const beforeIds = beat.beforeIds ?? [];
      check(new Set(beforeIds).size === beforeIds.length, `${anchor}: duplicate decision prerequisite`);
      for (const id of beforeIds) {
        const placement = latest.get(id);
        check(placement, `${anchor}: prerequisite ${id} is not earned earlier in ${section.episodeId}`);
        if (placement) check(isDeepStrictEqual(latestBeforeGate.get(anchor)?.get(id), placement),
          `${anchor}: prerequisite ${id} must link to its latest earlier route anchor ${placement.anchorId}`);
      }
    }
    const tracked = route.trackedAt(beat);
    if (beat.kind === 'collect') {
      check(dlcEntry ? beat.id === dlcEntry.id : validCollectIds.has(beat.id), `${anchor}: invalid route collect ID ${beat.id}`);
      if (episodeByStep.has(beat.id)) check(episodeByStep.get(beat.id) === section.episodeId, `${anchor}: ${beat.id} belongs in ${episodeByStep.get(beat.id)}`);
      check(tracked.length === 1 && tracked[0] === beat.id, `${anchor}: collect marker must track ${beat.id}`);
    } else if ((beat.kind === 'fight' || beat.kind === 'sweep') && beat.enemyIds?.length) {
      for (const id of beat.enemyIds) check((optionalReports ?? baseReportIds).has(id), `${anchor}: invalid Enemy Report ID for this route: ${id}`);
      checkIds(`${anchor} rendered trackers`, beat.enemyIds, tracked);
    } else {
      check(!tracked.length, `${anchor}: unexpected ${beat.kind} tracker`);
    }
    for (const id of tracked) {
      const placement = { episodeId: section.episodeId, anchorId: route.routeItemId(anchor, id) };
      if (!routeCounts.has(id)) check(isDeepStrictEqual(firstTrackPlacement.get(id), placement),
        `${id}: incorrect first route anchor; expected ${section.episodeId}:${placement.anchorId}`);
      routeCounts.set(id, (routeCounts.get(id) ?? 0) + 1);
      latest.set(id, placement);
    }
  }
}
checkIds('Canonical route coverage', [...validCollectIds, ...baseReportIds, ...dlcClearIds, ...placedDlcReports], [...routeCounts.keys()]);
for (const id of [...requiredOnce, ...dlcClearIds, ...placedDlcReports]) check(routeCounts.get(id) === 1, `${id}: expected exactly one canonical placement, got ${routeCounts.get(id) ?? 0}`);

const loadedByEpisode = await Promise.allSettled(episodeIds.map((id) => loader.loadEpisodeSections(id)));
for (const [i, result] of loadedByEpisode.entries()) {
  const id = episodeIds[i];
  const canonical = sections.filter((section) => section.episodeId === id);
  check(canonical.length > 0, `${id}: empty canonical route`);
  if (result.status === 'rejected') {
    errors.push(`${id}: lazy route failed to load: ${result.reason}`);
  } else {
    const loaded = result.value;
    check(isDeepStrictEqual(loaded, canonical), `${id}: lazy route differs from canonical content/order (lazy: ${ids(loaded).join(', ')}; canonical: ${ids(canonical).join(', ')})`);
  }
}

// Use the public summary, not an internal denominator constant: optional checks may be persisted and labeled but never required.
const summaryFor = (list) => progress.getProgressSummary(Object.fromEntries(list.map((id) => [id, true])));
const optional = [...ids(dlcRows), ...dlcClearIds, ...rewardIds, 'ach-master-of-time'];
const optionalSet = new Set(optional);
const done = summaryFor(allTrackable.filter((id) => !optionalSet.has(id)));
const optionalOnly = summaryFor(optional);
check(done.overallTotal === 460 && done.overallDone === 460 && done.overallPercent === 100,
  `Core 100% without DLC/cosmetics/Platinum: expected 460/460, got ${done.overallDone}/${done.overallTotal} (${done.overallPercent}%)`);
check(optionalOnly.overallDone === 0 && optionalOnly.overallPercent === 0 && optionalOnly.bestiaryDlcDone === 22 && optionalOnly.bestiaryBaseDone === 0,
  'Optional-only progress must yield 22 DLC reports, no base reports and 0% core completion');
for (const [key, total] of Object.entries({ fragments: 160, wild: 10, paradox: 9, skills: 14, bestiaryBase: 212, achievements: 31 })) {
  check(done[`${key}Done`] === total && done[`${key}Total`] === total, `${key}: incorrect completed count or denominator`);
  check(optionalOnly[`${key}Done`] === 0, `${key}: included optional progress in a core category`);
}
check(done.bestiaryDlcTotal === 22 && done.bestiaryDlcDone === 0, 'DLC Enemy Reports must have a separate 22-entry counter');

if (errors.length) {
  console.error(`AUDIT:DATA FAILED\n${errors.map((message) => `- ${message}`).join('\n')}`);
  process.exit(1);
}
console.log(`AUDIT:DATA PASSED — exact catalog/progress/route parity; 460 core checks, 22 optional DLC reports, ${rewardIds.length} optional rewards; ${sections.length} ordered and linkable sections match the lazy loader.`);
