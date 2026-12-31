import { build } from 'esbuild';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs/promises';
import os from 'node:os';

async function loadModule(entryPath) {
  const tmpFile = path.join(os.tmpdir(), `ff132-audit-miss-${Date.now()}-${Math.random().toString(36).slice(2)}.mjs`);
  await build({ entryPoints: [entryPath], bundle: true, platform: 'node', format: 'esm', outfile: tmpFile });
  try {
    return await import(pathToFileURL(tmpFile).href);
  } finally {
    await fs.unlink(tmpFile).catch(() => {});
  }
}

const [{ TIMELINE_SECTIONS }, { STEPPE_REWARD_ID, REWARD_CHECKS }, { ACHIEVEMENTS }, { PARADOX_ENDINGS, SECRET_ENDING }, progress] =
  await Promise.all(['walkthrough/index', 'rewardChecks', 'achievements', 'paradox', 'progressIds']
    .map((entry) => loadModule(path.join(process.cwd(), 'src', 'data', `${entry}.ts`))));

const errors = [];
function check(condition, message) {
  if (!condition) errors.push(message);
}

const sections = new Map(TIMELINE_SECTIONS.map((section) => [section.id, section]));
const rows = (id) => sections.get(id)?.narrative ?? [];
const normalize = (value) => value.replace(/[’‘]/g, "'").replace(/[–—]/g, '-');
const notes = (beats) => normalize(beats.flatMap((beat) => [beat.title, beat.text, beat.label, ...(beat.tips ?? []), ...(beat.tactics ?? [])]).filter(Boolean).join(' '));
const find = (section, predicate) => rows(section).findIndex(predicate);
const before = (section, index) => index >= 0 ? rows(section).slice(0, index) : [];
const at = (section, index) => index >= 0 ? rows(section).slice(index, index + 1) : [];
const report = (id) => (beat) => beat.kind === 'fight' && beat.enemyIds?.includes(id);
const collect = (id) => (beat) => beat.kind === 'collect' && beat.id === id;
const link = (id) => (beat) => beat.kind === 'route-link' && beat.targetId === id;
const replay = (beat) => beat.kind === 'decision' && beat.priority === 'replay';

function sequence(label, ...indices) {
  check(indices.every((index, i) => index >= 0 && (i === 0 || index > indices[i - 1])), `${label}: missing or out of order`);
}

function cues(label, text, ...patterns) {
  for (const pattern of patterns) check(pattern.test(text), `${label}: missing or incorrect instruction (${pattern})`);
}

const steppe = 'era-archylte-steppe-story';
const missableDecisions = TIMELINE_SECTIONS.flatMap((section) => section.narrative
  .filter((beat) => beat.kind === 'decision' && beat.priority === 'missable')
  .map((beat) => ({ section, beat })));
check(missableDecisions.length === 1, `Expected one permanent missable alert (Tipur's cosmetic choice), got ${missableDecisions.length}`);
check(missableDecisions[0]?.section.id === steppe && missableDecisions[0]?.beat.rewardId === STEPPE_REWARD_ID,
  'The one-time alert must use the shared Steppe cosmetic reward ID at the first Tipur hunt');
const alert = find(steppe, (beat) => beat.kind === 'decision' && beat.priority === 'missable' && beat.rewardId === STEPPE_REWARD_ID);
const faeryl = find(steppe, report('bestiary-125'));
const reward = find(steppe, collect(STEPPE_REWARD_ID));
const rewardCount = TIMELINE_SECTIONS.reduce((count, section) => count + section.narrative.filter(collect(STEPPE_REWARD_ID)).length, 0);
check(rewardCount === 1, `Expected one shared checkbox for the two mutually exclusive Steppe cosmetics, got ${rewardCount}`);
sequence('Tipur alert → Faeryl → Black Hole Gem → optional cosmetic cube', alert, faeryl, find(steppe, collect('frag-002')), reward);
check(!rows(steppe)[alert]?.beforeIds?.includes(STEPPE_REWARD_ID), 'The one-time prompt cannot require the cosmetic earned after it');
cues('Tipur choice', notes(at(steppe, alert)), /\bsave\b/i, /\bSunny\b/i, /\bTipur\b/i,
  /What do you think, Mog\?[\s\S]*?Mog's Clock/i,
  /(?:connected to the flan|kill it and find out|it's a paradox)[\s\S]*?Dragon Hide Backpack/i,
  /\bskip\b/i, /\b(?:not reliably|cannot rely|do not rely|don't rely|unreliable)\b/i);
cues('Steppe cosmetic cube', notes(at(steppe, reward)), /\bcube\b/i, /Mog's Clock/i, /Dragon Hide Backpack/i, /\b(?:not|instead)[^.]*\bPotion\b/i);
cues('Steppe cosmetic catalog', normalize(REWARD_CHECKS[STEPPE_REWARD_ID] ?? ''), /Mog's Clock/i, /Dragon Hide Backpack/i);
check(progress.getProgressSummary({ [STEPPE_REWARD_ID]: true }).overallDone === 0, 'Tipur’s one-time reward must not affect 100% completion');
check(!ACHIEVEMENTS.some((entry) => entry.isMissable), 'No achievements are permanently missable');

const reversal = 'era-historia-crux-replay-setup';
cues('Time Reversal mechanics', notes(rows(reversal)), /\bClose Gate\b/i, /\bGate Seal\b/i, /\bReopen Gate\b/i,
  /\b(?:temporarily|temporary)\b/i, /\b(?:not delete|retained|keep|keeps)\b[^.]*\b(?:rewards|collected)\b|\brewards retained\b/i);
const ngPlus = /\b(?:New Game\s*(?:\+|Plus\b)|NG\s*\+)/i;
for (const section of TIMELINE_SECTIONS) {
  const text = normalize(`${section.title} ${notes(section.narrative)}`);
  const mentions = text.split(/[.!?]/).filter((sentence) => ngPlus.test(sentence));
  check(mentions.every((sentence) => /\b(?:no|not|never|isn't|doesn't|without)\b[^.!?]*(?:New Game|NG\s*\+)/i.test(sentence)),
    `${section.id}: replays use Time Reversal or clear data, not a New Game+ route`);
}

// Check recovery against the actual fight reports and reward markers, not a global mention of a name.
const cinematics = [
  ['era-bresha-replay', 'bestiary-149', /\bScars\b/i, /Bresha Ruins 005 AF/i, /Silver Gear/i, 'adorn-silver-gear'],
  ['era-bresha-replay', 'bestiary-151', /\bScars\b/i, /Bresha Ruins 005 AF/i, /Fragment Crystal/i, 'adorn-fragment-crystal'],
  ['era-sunleth-replay', 'bestiary-082', /\bFarewells\b/i, /Sunleth Waterscape 300 AF/i, /Crystal Heart/i, 'adorn-crystal-heart'],
  ['era-academia-400-cinematic-replay', 'bestiary-184', /\bFlight\b/i, /Academia 400 AF/i, /Crystal Petal/i, 'adorn-crystal-petal'],
  ['era-augusta-tower-replay', 'bestiary-199', /\bFacts\b/i, /(?:Augusta Tower 200 AF|200 AF Tower)/i, /Crystal Apple/i, 'adorn-crystal-apple', 'era-augusta-tower-200-nucleus'],
];
for (const [section, enemyId, seal, era, bonus, rewardId, rewardSection = section] of cinematics) {
  const fight = find(section, report(enemyId));
  cues(`${section}/${enemyId} rollback`, notes(before(section, fight)), seal, era, /\b(?:close|reopen)\b/i);
  cues(`${section}/${enemyId} Cinematic Bonus`, notes(at(section, fight)), bonus, /\b(?:Cinematic|prompt|input)\w*\b/i);
  sequence(`${rewardId}: corresponding fight before optional reward marker`, find(rewardSection, report(enemyId)), find(rewardSection, collect(rewardId)));
}
const bresha = 'era-bresha-replay';
sequence('Scars: Paradox Alpha → Atlas → Scarlet Medal', find(bresha, report('bestiary-149')), find(bresha, report('bestiary-151')),
  find(bresha, collect('ach-scarlet-medal')));
const tower = 'era-augusta-tower-replay';
const towerEven = find(tower, report('bestiary-199'));
const towerOdd = find(tower, report('bestiary-202'));
const towerOddChoice = find(tower, (beat) => replay(beat) && /\bScream at Hope\b/i.test(beat.text));
sequence('Facts: ordinary round one → even round → Cerulean Medal → extra-fight choice → odd round → empowered branch',
  find(tower, report('bestiary-196')), towerEven, find(tower, collect('ach-cerulean-medal')),
  towerOddChoice, towerOdd, find(tower, report('bestiary-205')));
cues('Tower replay Scope branch', notes(before(tower, towerEven).filter(replay)), /\bScope OFF\b/i, /\bScope ON\b/i);
cues('Tower odd-round recovery', notes(at(tower, towerOddChoice)), /\bScream at Hope\b/i, /\bThrow Mog\b/i, /\b(?:round three|third (?:fight|round)|extra bout)\b/i);

const north = 'era-academia-500-af-north-platforms';
const squareChoice = find(north, (beat) => replay(beat) && /\bTezcatlipoca\b/i.test(beat.text));
const solo = find(north, report('bestiary-069'));
const pair = find(north, (beat) => report('bestiary-067')(beat) && report('bestiary-068')(beat));
sequence('Academia 500 AF: warn before either one-victory northeast encounter', squareChoice, Math.min(solo, pair));
cues('One-victory northeast square', notes(at(north, squareChoice)), /\bnortheast\b/i, /\bsave\b/i, /\bXolotl\b/i, /\bMiquiztli\b/i,
  /\b(?:exhausts?|one victory|only one (?:win|victory))\b/i, /\b(?:retreat|step off|leave the (?:square|platform))\b/i,
  /\bFinal Battle\b/i, /\bclose\b[^.]*\bAcademia 500 AF\b/i);

const stage = 'era-academia-500-medal-replay';
const cut = find(stage, replay);
const pacos = find(stage, (beat) => report('bestiary-011')(beat) && report('bestiary-012')(beat));
const trio = find(stage, (beat) => ['bestiary-210', 'bestiary-211', 'bestiary-212'].every((id) => report(id)(beat)));
sequence('Final rating recovery: reset choice → twins → Obsidian Medal → final trio → Chronosavior',
  cut, pacos, find(stage, collect('ach-obsidian-medal')), trio, find(stage, collect('ach-chronosavior')));
cues('Separate Final Episode replay entry points', notes(at(stage, cut)), /\bFinal Battle\b/i, /\bclose\b[^.]*\bObsidian Medal\b/i,
  /\bChronosavior\b[^.]*\b(?:leave (?:it|the gate) open|do not close|without closing)\b/i);
const fiveStars = /\b(?:five|5)[ -]star(?:s)?\b|5★/i;
for (const [section, id] of [[bresha, 'ach-scarlet-medal'], [tower, 'ach-cerulean-medal'], [stage, 'ach-obsidian-medal'], [stage, 'ach-chronosavior']]) {
  cues(`${id} results`, notes(at(section, find(section, collect(id)))), fiveStars);
}

const ordinary = 'era-a-dying-world-700-af';
const ordinaryChoice = find(ordinary, (beat) => replay(beat) && /5,?000/.test(beat.text));
sequence('The first 700 AF solo duel must be warned before the separate report fight', ordinaryChoice, find(ordinary, report('bestiary-190')));
cues('Ordinary Noel duel recovery', notes(at(ordinary, ordinaryChoice)), /\bwin\b/i, /\breload\b/i, /\bclosed Academia 4XX AF\b/i);

const fourXX = 'era-academia-4xx-replay';
const voidReplay = 'era-void-beyond-replay';
const noelReplay = 'era-dying-world-duel-replay';
const pier = 'era-hollow-seclusion';
const scopeOff = find(voidReplay, (beat) => replay(beat) && /\bscope off\b/i.test(beat.title));
const scopeOn = find(noelReplay, (beat) => replay(beat) && /\bscope on\b/i.test(beat.title));
const refuse = find(fourXX, (beat) => replay(beat) && /\bchoose No\b/i.test(beat.text));
sequence('4XX: fifth-core refusal → transcript → next replay branch', refuse, find(fourXX, collect('frag-157')), find(fourXX, link(voidReplay)));
cues('The 4XX refusal window', notes(at(fourXX, refuse)), /\bScope ON\b/i, /\b(?:do not skip|unskipped)\b/i, /\bVagabond Artefact\b/i);
sequence('Void Beyond: empowered duel → transcript → Scope OFF → ordinary duel → pier → 700 AF',
  find(voidReplay, report('bestiary-194')), find(voidReplay, collect('frag-158')), scopeOff,
  find(voidReplay, report('bestiary-189')), find(voidReplay, link(pier)), find(voidReplay, link(noelReplay)));
cues('Stay on the active 4XX replay', notes(at(voidReplay, scopeOff)), /\b(?:do not reopen|keep (?:it|the gate) closed)\b/i, /\b4XX\b/i);
cues('Dream pier branch', notes(rows(voidReplay).filter(link(pier))), /\bYes\b[^.]*\bTriangle\s*\/\s*Xbox Y\b[^.]*\bNo\b[^.]*\bCross\s*\/\s*Xbox A\b/i);
const ordinaryRecovery = rows(voidReplay).slice(find(voidReplay, link(pier)) + 1, find(voidReplay, link(noelReplay)));
cues('Ordinary Noel duel replay setting', notes(ordinaryRecovery), /5,?000[^.]*\bNoel\b[^.]*\bclosed Academia 4XX AF\b[^.]*\bScope OFF\b/i);
sequence('700 AF: Scope ON at arrival → empowered Noel duel → transcript', scopeOn, find(noelReplay, report('bestiary-195')), find(noelReplay, collect('frag-160')));
cues('Heir to Chaos replay entry', notes(at(noelReplay, scopeOn)), /\bBeaten Path\b/i, /\b4XX\b/i, /\b(?:not use|without using|not via)\b[^.]*\bDetermination\b/i);
const scopeEndings = PARADOX_ENDINGS.filter((entry) => entry.paradoxScopeRequired).map((entry) => entry.id);
check(scopeEndings.length === 5 && ['paradox-02', 'paradox-04', 'paradox-05', 'paradox-06', 'paradox-08'].every((id) => scopeEndings.includes(id)),
  'Wrong Scope requirements in the Paradox Ending catalog');
cues('Heir to Chaos catalog Scope order', PARADOX_ENDINGS.find((entry) => entry.id === 'paradox-08')?.triggerCondition ?? '', /\bOFF\b[\s\S]*\bON\b/i);

const ending = 'era-academia-500-secret-ending';
const endingChoice = find(ending, (beat) => beat.kind === 'decision' && /\bScope ON\b/i.test(beat.title));
sequence('Secret Ending: prepare on clear data → final battles → post-credits scene → Anomalous', endingChoice,
  find(ending, link('era-academia-500-af-final-battles')), find(ending, collect('secret-ending')), find(ending, collect('ach-anomalous')));
cues('Secret Ending is a clear-data rematch, not a reset', notes(at(ending, endingChoice)), /\b160\/160\b/i, /\bScope ON\b/i, /\bopen\b[^.]*\bAcademia 500 AF\b/i, /\bFinal Battle\b[^.]*\bReopen Gate\b/i);
cues('Secret Ending catalog', SECRET_ENDING.requirement, /\b160 Fragments\b/i, /\bScope ON\b/i, /\b(?:do not|don't|no need to)\b[^.]*\bclose\b/i, /\bFinal Battle\b[^.]*\bReopen Gate\b/i);

const award = (id) => ACHIEVEMENTS.find((entry) => entry.id === id);
cues('Fair Fighter catalog difficulty', award('ach-fair-fighter')?.guideTip ?? '', /\bNormal\b/i);
const fairBeat = TIMELINE_SECTIONS.flatMap((section) => section.narrative.filter(collect('ach-fair-fighter')));
cues('Fair Fighter route difficulty', notes(fairBeat), /\bNormal\b/i, /\bRaspatil\b/i);
cues('Serendipitous catalog net-coin rule', award('ach-serendipitous')?.conditionSafe ?? '', /\b(?:net|profit)\b/i, /\b10,?000\b/);
cues('Serendipitous route payout rule', notes(at('era-serendipity-casino', find('era-serendipity-casino', collect('ach-serendipitous')))),
  /\b(?:net|profit)\b/i, /\b10,?000\b/, /\bslots\b/i, /\b(?:races|racing)\b/i, /\b(?:minus|subtract|losses)\b/i, /\bSazh\b/i);

if (errors.length) {
  console.error(`AUDIT:MISSABLES FAILED\n${errors.map((message) => `- ${message}`).join('\n')}`);
  process.exit(1);
}
console.log('AUDIT:MISSABLES PASSED — Tipur’s pre-fight alert and post-fight optional reward; exact Gate Seal, report, rating and Scope replay windows; Normal difficulty and net coin rules.');
