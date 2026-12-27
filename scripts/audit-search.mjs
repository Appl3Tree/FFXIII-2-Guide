import { build } from 'esbuild';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs/promises';
import os from 'node:os';

async function loadModule(entryPath) {
  const tmpFile = path.join(os.tmpdir(), `ff132-audit-search-${Date.now()}-${Math.random().toString(36).slice(2)}.mjs`);
  await build({ entryPoints: [entryPath], bundle: true, platform: 'node', format: 'esm', outfile: tmpFile });
  try {
    return await import(pathToFileURL(tmpFile).href);
  } finally {
    await fs.unlink(tmpFile).catch(() => {});
  }
}

const [{ buildSearchIndex, runSearch }, { TIMELINE_SECTIONS }, { routeBeatId, routeItemId }, { PARADOX_ENDINGS }, { DLC_INVENTORY }, { STEPPE_REWARD_ID }] =
  await Promise.all(['lib/search', 'data/walkthrough/index', 'lib/timelineRoute', 'data/paradox', 'data/dlcAndPlatforms', 'data/rewardChecks']
    .map((entry) => loadModule(path.join(process.cwd(), 'src', `${entry}.ts`))));
const safe = buildSearchIndex(true);
const full = buildSearchIndex(false);
const errors = [];
function check(condition, message) {
  if (!condition) errors.push(message);
}

const normalize = (text) => text.normalize('NFC').replace(/[‘’]/g, "'").replace(/[‐‑–—]/g, '-');
const literal = (text) => normalize(text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Independent release fixture: cover both existing protected vocabulary and the real alternate ending titles.
const protectedNames = [
  'Caius', 'Chaos Bahamut', 'Jet Bahamut', 'Amber Bahamut', 'Garnet Bahamut',
  "Proto fal'Cie Adam", 'Goddess is Dead', 'Valhalla', 'Yeul', 'Yeuls', 'Etro', 'Dying World',
  'Hollow Seclusion', 'Twilight Odin',
  ...PARADOX_ENDINGS.map((ending) => ending.title.real),
];
const protectedName = new RegExp(`\\b(?:${protectedNames.map(literal).join('|')})\\b`, 'i');
for (const item of safe) {
  for (const field of ['title', 'subtitle', 'keywords']) {
    const match = protectedName.exec(normalize(item[field] ?? ''));
    check(!match, `${item.id}.${field}: spoiler-safe search leaked ${JSON.stringify(match?.[0])}`);
  }
}

const sections = new Map(TIMELINE_SECTIONS.map((section) => [section.id, section]));
const collect = (id) => (beat) => beat.kind === 'collect' && beat.id === id;
const report = (id) => (beat) => (beat.kind === 'fight' || beat.kind === 'sweep') && beat.enemyIds?.includes(id);
const walk = (episode, anchor) => ({ targetView: 'walkthrough', targetEpisodeId: episode, targetAnchorId: anchor });
const dlc = (anchor) => ({ targetView: 'dlc', targetAnchorId: anchor });
function beatTarget(sectionId, predicate, trackId) {
  const section = sections.get(sectionId);
  const index = section?.narrative.findIndex(predicate) ?? -1;
  if (index < 0) {
    errors.push(`Search fixture ${sectionId}: missing ${trackId ?? 'decision'} beat`);
    return walk(undefined, undefined);
  }
  const anchor = routeBeatId(sectionId, index);
  return walk(section.episodeId, trackId ? routeItemId(anchor, trackId) : anchor);
}
const collectTarget = (section, id) => beatTarget(section, collect(id), id);
const reportTarget = (section, id) => beatTarget(section, report(id), id);
const northeast = 'era-academia-500-af-north-platforms';
const northeastDecision = beatTarget(northeast, (beat) => beat.kind === 'decision' && beat.priority === 'replay' && /Tezcatlipoca/i.test(beat.text));
const steppe = 'era-archylte-steppe-story';
const tipurChoice = beatTarget(steppe, (beat) => beat.kind === 'decision' && beat.rewardId === STEPPE_REWARD_ID);

const cases = [
  ['Episode 3B', 'ep-ep-03b', { targetView: 'walkthrough', targetEpisodeId: 'ep-03b' }],
  ['Chaos Blocks', northeast, walk('ep-06', northeast)],
  ['far northeast square', northeastDecision.targetAnchorId, northeastDecision],
  ['Lucky Coin', 'f-frag-133', collectTarget('era-serendipity-casino', 'frag-133')],
  ['Monster Professor', 'f-frag-030', collectTarget('era-academia-4xx-monster-report', 'frag-030')],
  ['Ruthenium Ring', 'f-frag-066', collectTarget('era-bresha-100', 'frag-066')],
  ['Rolling in CP', 'sk-skill-08', collectTarget('era-serendipity-regional-skills', 'skill-08')],
  ['Wild Artefact #7', 'wild-wild-07', collectTarget('era-a-dying-world-700-af-return', 'wild-07')],
  ['Choose the cosmetic', tipurChoice.targetAnchorId, { ...tipurChoice, isMissable: true }],
  ['Mog’s Clock', STEPPE_REWARD_ID, collectTarget(steppe, STEPPE_REWARD_ID)],
  ["Mog's Clock", STEPPE_REWARD_ID, collectTarget(steppe, STEPPE_REWARD_ID)],
  ['Crystal Apple', 'adorn-crystal-apple', collectTarget('era-augusta-tower-200-nucleus', 'adorn-crystal-apple')],
  ['Fair Fighter', 'ach-ach-fair-fighter', collectTarget('era-oerba-400-raspatil', 'ach-fair-fighter')],
  ['Chichu', 'mon-mon-chichu', { targetView: 'bestiary', targetAnchorId: 'mon-chichu' }],
  ['Silver Chocobo', 'mon-mon-silver-chocobo', { targetView: 'bestiary', targetAnchorId: 'mon-silver-chocobo' }],
  ['Tezcatlipoca', 'bst-bestiary-069', reportTarget(northeast, 'bestiary-069')],
  ['Don Tonberry', 'bst-bestiary-113', reportTarget('era-bresha-100-don-tonberry', 'bestiary-113')],
  ['Metallicactuar', 'bst-bestiary-107', reportTarget('era-a-dying-world-700-af-return', 'bestiary-107')],
  ['Gogmagog first battle', 'bst-bestiary-007', reportTarget('era-new-bodhum-003-night', 'bestiary-007')],
  ['Gogmagog second battle', 'bst-bestiary-008', reportTarget('era-new-bodhum-003-gate', 'bestiary-008')],
  ['Atlas full power', 'bst-bestiary-150', reportTarget('era-bresha-replay', 'bestiary-150')],
  ['Atlas weakened', 'bst-bestiary-151', reportTarget('era-bresha-005-atlas', 'bestiary-151')],
  ['No Mercy for the Judged', 'dlc-dlc-valfodr', dlc('dlc-valfodr')],
  ['Snow: Perpetual Battlefield', 'dlc-dlc-snow', dlc('dlc-snow')],
  ['Valfodr Lv. 1', 'bst-bestiary-dlc-01', dlc('bestiary-dlc-01')],
  ['Valfodr Lv. 99', 'bst-bestiary-dlc-05', dlc('bestiary-dlc-05')],
  ['Nightblade Puma', 'bst-bestiary-dlc-10', dlc('bestiary-dlc-10')],
  ['Heir to Chaos', 'px-paradox-08', collectTarget('era-dying-world-duel-replay', 'paradox-08'), full],
];

function checkTarget(item, target, label) {
  if (!item) return;
  for (const [field, expected] of Object.entries(target)) {
    check(item[field] === expected, `${label}: expected ${field}=${expected}, got ${item[field]}`);
  }
}

for (const [query, id, target, index = safe] of cases) {
  const results = runSearch(query, index, 5);
  const hit = results.find((item) => item.id === id);
  check(hit, `Search ${JSON.stringify(query)}: expected ${id} in top five, got ${results.map((item) => item.id).join(', ')}`);
  checkTarget(hit, target, `Search ${JSON.stringify(query)} / ${id}`);
}

for (const [id, name] of [['f-frag-066', 'Ruthenium Ring'], ['sk-skill-08', 'Rolling in CP'], ['wild-wild-07', 'Wild Artefact #7']]) {
  check(safe.find((item) => item.id === id)?.title.includes(name), `${id}: incorrect spelling in displayed result (expected ${name})`);
}
check(runSearch('Wild Artefact', safe, 5).some((item) => item.kind === 'artefact'), 'Wild Artefact category search missed its collectables');

// Unqualified searches must leave same-name report variants individually distinguishable and actionable.
for (const [query, ids] of [['Gogmagog', ['bst-bestiary-007', 'bst-bestiary-008']], ['Atlas', ['bst-bestiary-150', 'bst-bestiary-151']]]) {
  const matches = runSearch(query, safe, 8).filter((item) => ids.includes(item.id));
  check(matches.length === ids.length, `${query}: same-name reports must have separate results`);
  check(new Set(matches.map((item) => item.targetAnchorId)).size === ids.length, `${query}: report variants must not share a route anchor`);
  // The #NNN slot alone should not be necessary to tell two variants apart.
  check(new Set(matches.map((item) => item.title.split(/\s+[—–-]\s+Bestiary\b/i, 1)[0])).size === ids.length,
    `${query}: report variants must have distinct display names`);
}

// Each DLC report links to its own checkbox inside the phase, not to a challenge summary or base Bestiary card.
const phaseReports = new Set(DLC_INVENTORY.flatMap((entry) => (entry.beats ?? []).flatMap((beat) => beat.enemyIds ?? [])));
check(phaseReports.size === 22, `Expected 22 unique DLC phase anchors, got ${phaseReports.size}`);
for (const [mode, index] of [['safe', safe], ['full', full]]) {
  const byId = new Map(index.map((item) => [item.id, item]));
  check(byId.size === index.length, `Duplicate result IDs in the ${mode} search index`);
  for (const id of phaseReports) {
    const item = byId.get(`bst-${id}`);
    check(item, `${mode} search: missing DLC phase report ${id}`);
    checkTarget(item, dlc(id), `${mode} search DLC phase ${id}`);
  }
}

const realHeir = full.find((item) => item.id === 'px-paradox-08');
check(/\bHeir to Chaos\b/i.test(realHeir?.title ?? ''), 'Full search must show the real Heir to Chaos ending title');
check(full.some((item) => protectedName.test(normalize(item.title))), 'Full search must retain protected content');

if (errors.length) {
  console.error(`AUDIT:SEARCH FAILED\n${errors.map((message) => `- ${message}`).join('\n')}`);
  process.exit(1);
}
console.log(`AUDIT:SEARCH PASSED — ${cases.length} relevance and exact-target queries, separate report variants, 22 DLC phase anchors, zero protected spoilers in safe search text.`);
