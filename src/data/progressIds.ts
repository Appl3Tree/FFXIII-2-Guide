import type { GuidePlatform, PlaystyleMode } from '../types/guide';
import { REWARD_CHECKS, STEPPE_REWARD_ID } from './rewardChecks';
import { ALL_ROUTE_PICKUP_IDS } from './routePickups';

// Lightweight ID-only index for header progress telemetry & lean initial bundle splitting.
export const ALL_STEP_IDS: string[] = ["ep01-st-01","ep01-st-02","ep01-st-03","ep02-st-01","ep02-st-02","ep02-st-03","ep03a-st-01","ep03a-st-02","ep03a-st-03","ep03b-st-01","ep03b-st-02","ep03b-st-03","ep04-st-01","ep04-st-02","ep04-st-03","ep05-st-01","ep05-st-02","ep05-st-03","ep06-st-01","ep06-st-02","eppg-st-01","eppg-st-02","eppg-st-03","eppg-st-04"];
export const ALL_WILD_IDS: string[] = ["wild-01","wild-02","wild-03","wild-04","wild-05","wild-06","wild-07","wild-08","wild-09","wild-10"];
export const ALL_FRAGMENT_IDS: string[] = ["frag-001","frag-002","frag-003","frag-004","frag-005","frag-006","frag-007","frag-008","frag-009","frag-010","frag-011","frag-012","frag-013","frag-014","frag-015","frag-016","frag-017","frag-018","frag-019","frag-020","frag-021","frag-022","frag-023","frag-024","frag-025","frag-026","frag-027","frag-028","frag-029","frag-030","frag-031","frag-032","frag-033","frag-034","frag-035","frag-036","frag-037","frag-038","frag-039","frag-040","frag-041","frag-042","frag-043","frag-044","frag-045","frag-046","frag-047","frag-048","frag-049","frag-050","frag-051","frag-052","frag-053","frag-054","frag-055","frag-056","frag-057","frag-058","frag-059","frag-060","frag-061","frag-062","frag-063","frag-064","frag-065","frag-066","frag-067","frag-068","frag-069","frag-070","frag-071","frag-072","frag-073","frag-074","frag-075","frag-076","frag-077","frag-078","frag-079","frag-080","frag-081","frag-082","frag-083","frag-084","frag-085","frag-086","frag-087","frag-088","frag-089","frag-090","frag-091","frag-092","frag-093","frag-094","frag-095","frag-096","frag-097","frag-098","frag-099","frag-100","frag-101","frag-102","frag-103","frag-104","frag-105","frag-106","frag-107","frag-108","frag-109","frag-110","frag-111","frag-112","frag-113","frag-114","frag-115","frag-116","frag-117","frag-118","frag-119","frag-120","frag-121","frag-122","frag-123","frag-124","frag-125","frag-126","frag-127","frag-128","frag-129","frag-130","frag-131","frag-132","frag-133","frag-134","frag-135","frag-136","frag-137","frag-138","frag-139","frag-140","frag-141","frag-142","frag-143","frag-144","frag-145","frag-146","frag-147","frag-148","frag-149","frag-150","frag-151","frag-152","frag-153","frag-154","frag-155","frag-156","frag-157","frag-158","frag-159","frag-160"];
export const ALL_PARADOX_IDS: string[] = ["paradox-01","paradox-02","paradox-03","paradox-04","paradox-05","paradox-06","paradox-07","paradox-08","secret-ending"];
export const ALL_SKILL_IDS: string[] = ["skill-01","skill-02","skill-03","skill-04","skill-05","skill-06","skill-07","skill-08","skill-09","skill-10","skill-11","skill-12","skill-13","skill-14"];
export const BASE_BESTIARY_IDS_LIGHT: string[] = ["bestiary-001","bestiary-002","bestiary-003","bestiary-004","bestiary-005","bestiary-006","bestiary-007","bestiary-008","bestiary-009","bestiary-010","bestiary-011","bestiary-012","bestiary-013","bestiary-014","bestiary-015","bestiary-016","bestiary-017","bestiary-018","bestiary-019","bestiary-020","bestiary-021","bestiary-022","bestiary-023","bestiary-024","bestiary-025","bestiary-026","bestiary-027","bestiary-028","bestiary-029","bestiary-030","bestiary-031","bestiary-032","bestiary-033","bestiary-034","bestiary-035","bestiary-036","bestiary-037","bestiary-038","bestiary-039","bestiary-040","bestiary-041","bestiary-042","bestiary-043","bestiary-044","bestiary-045","bestiary-046","bestiary-047","bestiary-048","bestiary-049","bestiary-050","bestiary-051","bestiary-052","bestiary-053","bestiary-054","bestiary-055","bestiary-056","bestiary-057","bestiary-058","bestiary-059","bestiary-060","bestiary-061","bestiary-062","bestiary-063","bestiary-064","bestiary-065","bestiary-066","bestiary-067","bestiary-068","bestiary-069","bestiary-070","bestiary-071","bestiary-072","bestiary-073","bestiary-074","bestiary-075","bestiary-076","bestiary-077","bestiary-078","bestiary-079","bestiary-080","bestiary-081","bestiary-082","bestiary-083","bestiary-084","bestiary-085","bestiary-086","bestiary-087","bestiary-088","bestiary-089","bestiary-090","bestiary-091","bestiary-092","bestiary-093","bestiary-094","bestiary-095","bestiary-096","bestiary-097","bestiary-098","bestiary-099","bestiary-100","bestiary-101","bestiary-102","bestiary-103","bestiary-104","bestiary-105","bestiary-106","bestiary-107","bestiary-108","bestiary-109","bestiary-110","bestiary-111","bestiary-112","bestiary-113","bestiary-114","bestiary-115","bestiary-116","bestiary-117","bestiary-118","bestiary-119","bestiary-120","bestiary-121","bestiary-122","bestiary-123","bestiary-124","bestiary-125","bestiary-126","bestiary-127","bestiary-128","bestiary-129","bestiary-130","bestiary-131","bestiary-132","bestiary-133","bestiary-134","bestiary-135","bestiary-136","bestiary-137","bestiary-138","bestiary-139","bestiary-140","bestiary-141","bestiary-142","bestiary-143","bestiary-144","bestiary-145","bestiary-146","bestiary-147","bestiary-148","bestiary-149","bestiary-150","bestiary-151","bestiary-152","bestiary-153","bestiary-154","bestiary-155","bestiary-156","bestiary-157","bestiary-158","bestiary-159","bestiary-160","bestiary-161","bestiary-162","bestiary-163","bestiary-164","bestiary-165","bestiary-166","bestiary-167","bestiary-168","bestiary-169","bestiary-170","bestiary-171","bestiary-172","bestiary-173","bestiary-174","bestiary-175","bestiary-176","bestiary-177","bestiary-178","bestiary-179","bestiary-180","bestiary-181","bestiary-182","bestiary-183","bestiary-184","bestiary-185","bestiary-186","bestiary-187","bestiary-188","bestiary-189","bestiary-190","bestiary-191","bestiary-192","bestiary-193","bestiary-194","bestiary-195","bestiary-196","bestiary-197","bestiary-198","bestiary-199","bestiary-200","bestiary-201","bestiary-202","bestiary-203","bestiary-204","bestiary-205","bestiary-206","bestiary-207","bestiary-208","bestiary-209","bestiary-210","bestiary-211","bestiary-212"];
export const DLC_BESTIARY_IDS_LIGHT: string[] = ["bestiary-dlc-01","bestiary-dlc-02","bestiary-dlc-03","bestiary-dlc-04","bestiary-dlc-05","bestiary-dlc-06","bestiary-dlc-07","bestiary-dlc-08","bestiary-dlc-09","bestiary-dlc-10","bestiary-dlc-11","bestiary-dlc-12","bestiary-dlc-13","bestiary-dlc-14","bestiary-dlc-15","bestiary-dlc-16","bestiary-dlc-17","bestiary-dlc-18","bestiary-dlc-19","bestiary-dlc-20","bestiary-dlc-21","bestiary-dlc-22"];
export const SHARED_ACHIEVEMENT_IDS: string[] = ["ach-early-riser","ach-time-traveler","ach-future-espier","ach-past-gazer","ach-threat-facer","ach-sooth-seeker","ach-promise-keeper","ach-trigger-finger","ach-anomalous","ach-epic-finisher","ach-saddle-sore","ach-serendipitous","ach-choco-boco-holic","ach-clock-stopper","ach-fragmented","ach-defragmented","ach-scarlet-medal","ach-cerulean-medal","ach-obsidian-medal","ach-staggering","ach-quick-draw","ach-wild-thing","ach-no-retreat","ach-strategist","ach-budding-hunter","ach-supreme-being","ach-big-game-hunter","ach-giants-fist","ach-beast-tamer","ach-fair-fighter","ach-chronosavior"];
export const ALL_ACHIEVEMENT_IDS: string[] = ["ach-master-of-time","ach-early-riser","ach-time-traveler","ach-future-espier","ach-past-gazer","ach-threat-facer","ach-sooth-seeker","ach-promise-keeper","ach-trigger-finger","ach-anomalous","ach-epic-finisher","ach-saddle-sore","ach-serendipitous","ach-choco-boco-holic","ach-clock-stopper","ach-fragmented","ach-defragmented","ach-scarlet-medal","ach-cerulean-medal","ach-obsidian-medal","ach-staggering","ach-quick-draw","ach-wild-thing","ach-no-retreat","ach-strategist","ach-budding-hunter","ach-supreme-being","ach-big-game-hunter","ach-giants-fist","ach-beast-tamer","ach-fair-fighter","ach-chronosavior"];

export const DLC_CLEAR_IDS = ['dlc-sazh', 'dlc-lightning', 'dlc-snow', 'dlc-omega', 'dlc-op132', 'dlc-nabaat', 'dlc-ultros', 'dlc-pupu', 'dlc-gilgamesh', 'dlc-valfodr'];

export const STORY_STEP_IDS: readonly string[] = ALL_STEP_IDS.filter(
  (id) => !id.startsWith('eppg-'),
);

export const STORY_MANDATORY_WILD_IDS: readonly string[] = [
  'wild-01',
  'wild-02',
  'wild-03',
  'wild-04',
  'wild-05',
  'wild-06',
];

export const ALL_REWARD_CHECK_IDS: readonly string[] = Object.keys(REWARD_CHECKS);

export const PLAYSTYLE_META: Readonly<
  Record<
    PlaystyleMode,
    { label: string; shortLabel: string; description: string }
  >
> = {
  story: {
    label: 'Story / Casual · Zero Missables',
    shortLabel: 'Story / Casual',
    description:
      'Main storyline milestones (20) + key Wild Artefacts (6) + Tipur’s lone permanent cosmetic choice. Permanent missables and Points of No Return stay visible.',
  },
  platinum: {
    label: 'Platinum / Trophies',
    shortLabel: 'Platinum / Trophies',
    description:
      'All 160 Fragments, 10 Wild Artefacts, 9 Endings, 14 Skills, 212 Base Bestiary entries, 24 route milestones, and every platform Achievement/Trophy.',
  },
  '100%': {
    label: 'True 100%',
    shortLabel: 'True 100%',
    description:
      'Full Platinum/100% completion plus all 22 DLC Enemy Reports, 10 DLC clears, 27 Live Trigger & Cinematic adornments, and checkable route pickups.',
  },
};

export const ALL_TRACKABLE_IDS_LIGHT: string[] = [
  ...ALL_STEP_IDS,
  ...ALL_WILD_IDS,
  ...ALL_FRAGMENT_IDS,
  ...ALL_PARADOX_IDS,
  ...ALL_SKILL_IDS,
  ...BASE_BESTIARY_IDS_LIGHT,
  ...DLC_BESTIARY_IDS_LIGHT,
  ...ALL_ACHIEVEMENT_IDS,
  ...DLC_CLEAR_IDS,
  ...Object.keys(REWARD_CHECKS),
];

// Exclude PS3-only Platinum & optional DLC Bestiary from core 100% denominator so all platforms hit true 100%!
const CORE_100_TOTAL =
  ALL_STEP_IDS.length +
  ALL_WILD_IDS.length +
  ALL_FRAGMENT_IDS.length +
  ALL_PARADOX_IDS.length +
  ALL_SKILL_IDS.length +
  BASE_BESTIARY_IDS_LIGHT.length +
  SHARED_ACHIEVEMENT_IDS.length;

function countChecked(ids: readonly string[], checked: Readonly<Record<string, true>>): number {
  let n = 0;
  for (const id of ids) {
    if (Object.prototype.hasOwnProperty.call(checked, id)) n += 1;
  }
  return n;
}

export interface PlaystyleProgressSummary {
  playstyle: PlaystyleMode;
  done: number;
  total: number;
  percent: number;
  pickupsDone: number;
  pickupsTotal: number;
  cosmeticsDone: number;
  cosmeticsTotal: number;
  dlcClearsDone: number;
  dlcClearsTotal: number;
}

export function getPlaystyleProgressSummary(
  checked: Readonly<Record<string, true>>,
  playstyle: PlaystyleMode,
  platform: GuidePlatform = 'steam',
  companionPickups: Readonly<Record<string, true>> = {},
  base = getProgressSummary(checked),
): PlaystyleProgressSummary {
  const pickupsDone = countChecked(ALL_ROUTE_PICKUP_IDS, companionPickups);
  const pickupsTotal = ALL_ROUTE_PICKUP_IDS.length;
  const cosmeticsDone = countChecked(ALL_REWARD_CHECK_IDS, checked);
  const cosmeticsTotal = ALL_REWARD_CHECK_IDS.length;
  const dlcClearsDone = countChecked(DLC_CLEAR_IDS, checked);
  const dlcClearsTotal = DLC_CLEAR_IDS.length;

  if (playstyle === 'story') {
    const storyStepsDone = countChecked(STORY_STEP_IDS, checked);
    const storyWildDone = countChecked(STORY_MANDATORY_WILD_IDS, checked);
    const steppeDone = Object.prototype.hasOwnProperty.call(checked, STEPPE_REWARD_ID) ? 1 : 0;
    const done = storyStepsDone + storyWildDone + steppeDone;
    const total = STORY_STEP_IDS.length + STORY_MANDATORY_WILD_IDS.length + 1;
    return {
      playstyle,
      done,
      total,
      percent: total > 0 ? (done / total) * 100 : 0,
      pickupsDone,
      pickupsTotal,
      cosmeticsDone: steppeDone,
      cosmeticsTotal: 1,
      dlcClearsDone: 0,
      dlcClearsTotal: 0,
    };
  }

  const platBonusTotal = platform === 'ps3' ? 1 : 0;
  const platBonusDone =
    platform === 'ps3' && Object.prototype.hasOwnProperty.call(checked, 'ach-master-of-time')
      ? 1
      : 0;

  if (playstyle === 'platinum') {
    const done = base.overallDone + platBonusDone;
    const total = base.overallTotal + platBonusTotal;
    return {
      playstyle,
      done,
      total,
      percent: total > 0 ? (done / total) * 100 : 0,
      pickupsDone,
      pickupsTotal,
      cosmeticsDone,
      cosmeticsTotal,
      dlcClearsDone: 0,
      dlcClearsTotal: 0,
    };
  }

  // True 100%: Core + PS3 platinum (on PS3) + DLC Bestiary (22) + DLC Clears (10) + Cosmetics (27) + Route Pickups
  const done =
    base.overallDone +
    platBonusDone +
    base.bestiaryDlcDone +
    dlcClearsDone +
    cosmeticsDone +
    pickupsDone;
  const total =
    base.overallTotal +
    platBonusTotal +
    base.bestiaryDlcTotal +
    dlcClearsTotal +
    cosmeticsTotal +
    pickupsTotal;

  return {
    playstyle,
    done,
    total,
    percent: total > 0 ? (done / total) * 100 : 0,
    pickupsDone,
    pickupsTotal,
    cosmeticsDone,
    cosmeticsTotal,
    dlcClearsDone,
    dlcClearsTotal,
  };
}

const STORY_INCLUDED_BY_ID: Readonly<Record<string, true>> = Object.fromEntries(
  [...STORY_STEP_IDS, ...STORY_MANDATORY_WILD_IDS, STEPPE_REWARD_ID].map((id) => [id, true]),
);

const PLATINUM_EXCLUDED_BY_ID: Readonly<Record<string, true>> = Object.fromEntries(
  [...DLC_BESTIARY_IDS_LIGHT, ...DLC_CLEAR_IDS, ...ALL_REWARD_CHECK_IDS].map((id) => [id, true]),
);

export function isTrackableInPlaystyle(
  id: string,
  playstyle: PlaystyleMode,
  platform: GuidePlatform = 'steam',
): boolean {
  if (playstyle === 'story') {
    return STORY_INCLUDED_BY_ID[id] === true;
  }
  if (playstyle === 'platinum') {
    if (id === 'ach-master-of-time') return platform === 'ps3';
    if (id.startsWith('pickup-')) return false;
    return PLATINUM_EXCLUDED_BY_ID[id] !== true;
  }
  if (id === 'ach-master-of-time') return platform === 'ps3';
  return true;
}

export function getProgressSummary(checked: Readonly<Record<string, true>>) {
  const stepsDone = countChecked(ALL_STEP_IDS, checked);
  const fragmentsDone = countChecked(ALL_FRAGMENT_IDS, checked);
  const wildDone = countChecked(ALL_WILD_IDS, checked);
  const paradoxDone = countChecked(ALL_PARADOX_IDS, checked);
  const skillsDone = countChecked(ALL_SKILL_IDS, checked);
  const bestiaryBaseDone = countChecked(BASE_BESTIARY_IDS_LIGHT, checked);
  const bestiaryDlcDone = countChecked(DLC_BESTIARY_IDS_LIGHT, checked);
  const achievementsDone = countChecked(SHARED_ACHIEVEMENT_IDS, checked);
  const ps3AchievementsDone =
    achievementsDone + (Object.prototype.hasOwnProperty.call(checked, 'ach-master-of-time') ? 1 : 0);
  const overallDone =
    stepsDone +
    wildDone +
    fragmentsDone +
    paradoxDone +
    skillsDone +
    bestiaryBaseDone +
    achievementsDone;
  const overallTotal = CORE_100_TOTAL;
  return {
    overallDone,
    overallTotal,
    overallPercent: overallTotal > 0 ? (overallDone / overallTotal) * 100 : 0,
    stepsDone,
    stepsTotal: ALL_STEP_IDS.length,
    fragmentsDone,
    fragmentsTotal: ALL_FRAGMENT_IDS.length,
    wildDone,
    wildTotal: ALL_WILD_IDS.length,
    paradoxDone,
    paradoxTotal: ALL_PARADOX_IDS.length,
    skillsDone,
    skillsTotal: ALL_SKILL_IDS.length,
    bestiaryBaseDone,
    bestiaryBaseTotal: BASE_BESTIARY_IDS_LIGHT.length,
    bestiaryDlcDone,
    bestiaryDlcTotal: DLC_BESTIARY_IDS_LIGHT.length,
    achievementsDone,
    achievementsTotal: SHARED_ACHIEVEMENT_IDS.length,
    ps3AchievementsDone,
    ps3AchievementsTotal: ALL_ACHIEVEMENT_IDS.length,
  };
}
