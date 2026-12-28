import type { BestiaryCombatProfile, ExtraEncounterEntry } from '../data/bestiaryProfiles';
import type {
  Ff132AccessoryEntry,
  Ff132ItemEntry,
  Ff132WeaponEntry,
} from '../data/itemsCatalog';
import type {
  AchievementEntry,
  BestiaryEntry,
  DlcEntry,
  FragmentEntry,
  FragmentSkillEntry,
  MonsterBuildEntry,
  ParadoxEndingEntry,
  WildArtefactEntry,
} from '../types/guide';

export type DossierKind =
  | 'enemy'
  | 'fragment'
  | 'wild'
  | 'paradox'
  | 'skill'
  | 'achievement'
  | 'dlc'
  | 'monster'
  | 'item';

export interface RareEncounterTip {
  era: string;
  targets: string;
  tip: string;
}

export interface SecretEndingDossier {
  id: string;
  titleSafe: string;
  titleReal: string;
  requirement: string;
  rewardNote: string;
}

export type WalkthroughDossierData =
  | {
      kind: 'enemy';
      entry: BestiaryEntry;
      profile?: BestiaryCombatProfile;
      monsterBuild?: MonsterBuildEntry;
      relatedExtras: readonly ExtraEncounterEntry[];
      rareAlert?: RareEncounterTip;
    }
  | { kind: 'extra-enemy'; entry: ExtraEncounterEntry }
  | { kind: 'fragment'; entry: FragmentEntry; linkedParadox?: ParadoxEndingEntry }
  | { kind: 'wild'; entry: WildArtefactEntry }
  | { kind: 'paradox'; entry: ParadoxEndingEntry }
  | { kind: 'secret-ending'; entry: SecretEndingDossier }
  | { kind: 'skill'; entry: FragmentSkillEntry }
  | { kind: 'achievement'; entry: AchievementEntry }
  | { kind: 'dlc'; entry: DlcEntry }
  | { kind: 'monster'; entry: MonsterBuildEntry }
  | { kind: 'weapon'; entry: Ff132WeaponEntry }
  | { kind: 'accessory'; entry: Ff132AccessoryEntry }
  | { kind: 'item'; entry: Ff132ItemEntry };

export function dossierKindFor(id: string): DossierKind | undefined {
  if (id.startsWith('bestiary-') || id.startsWith('extra-')) return 'enemy';
  if (id.startsWith('frag-')) return 'fragment';
  if (id.startsWith('wild-')) return 'wild';
  if (id.startsWith('paradox-') || id === 'secret-ending') return 'paradox';
  if (id.startsWith('skill-')) return 'skill';
  if (id.startsWith('ach-')) return 'achievement';
  if (id.startsWith('dlc-')) return 'dlc';
  if (id.startsWith('mon-')) return 'monster';
  if (id.startsWith('wpn-') || id.startsWith('acc-') || id.startsWith('itm-')) return 'item';
  return undefined;
}

const MONSTER_BUILD_ID_BY_ENEMY: Readonly<Record<string, string>> = {
  'bestiary-041': 'mon-yakshini',
  'bestiary-123': 'mon-green-chocobo',
  'bestiary-124': 'mon-purple-chocobo',
  'bestiary-163': 'mon-cloudburst',
  'bestiary-dlc-01': 'mon-valfodr',
  'bestiary-dlc-02': 'mon-valfodr',
  'bestiary-dlc-03': 'mon-valfodr',
  'bestiary-dlc-04': 'mon-valfodr',
  'bestiary-dlc-05': 'mon-valfodr',
  'bestiary-dlc-07': 'mon-chichu',
  'bestiary-dlc-09': 'mon-golden-chocobo',
  'bestiary-dlc-21': 'mon-lightning-rav',
};

const RELATED_EXTRA_IDS_BY_ENEMY: Readonly<Record<string, readonly string[]>> = {
  'bestiary-070': ['extra-left-foreleg', 'extra-right-foreleg'],
  'bestiary-150': ['extra-giant-fist'],
  'bestiary-151': ['extra-giant-fist'],
  'bestiary-173': ['extra-geiserics-fist'],
  'bestiary-209': ['extra-twilight-odin-2'],
  'bestiary-210': ['extra-ebon-seed'],
  'bestiary-dlc-16': ['extra-gilgamesh-1'],
  'bestiary-dlc-21': ['extra-lightning-1'],
};

const RARE_ALERT_ENEMY_GROUPS: readonly (readonly string[])[] = [
  ['bestiary-067', 'bestiary-068', 'bestiary-069'],
  [
    'bestiary-196',
    'bestiary-197',
    'bestiary-198',
    'bestiary-199',
    'bestiary-200',
    'bestiary-201',
    'bestiary-202',
    'bestiary-203',
    'bestiary-204',
    'bestiary-205',
    'bestiary-206',
    'bestiary-207',
  ],
  ['bestiary-129', 'bestiary-173', 'bestiary-180', 'bestiary-184', 'bestiary-185'],
  ['bestiary-018', 'bestiary-037', 'bestiary-038', 'bestiary-062'],
  ['bestiary-113'],
  ['bestiary-112', 'bestiary-124'],
  ['bestiary-053', 'bestiary-064', 'bestiary-065', 'bestiary-088', 'bestiary-123'],
  [
    'bestiary-056',
    'bestiary-066',
    'bestiary-076',
    'bestiary-077',
    'bestiary-078',
    'bestiary-079',
    'bestiary-080',
    'bestiary-102',
  ],
  ['bestiary-105', 'bestiary-106', 'bestiary-110', 'bestiary-111'],
  [
    'bestiary-044',
    'bestiary-047',
    'bestiary-120',
    'bestiary-127',
    'bestiary-131',
    'bestiary-137',
    'bestiary-138',
    'bestiary-146',
    'bestiary-167',
  ],
  ['bestiary-039', 'bestiary-075', 'bestiary-107', 'bestiary-190'],
  ['bestiary-187'],
];

interface EnemyCatalogMaps {
  bestiaryById: ReadonlyMap<string, BestiaryEntry>;
  profileById: ReadonlyMap<string, BestiaryCombatProfile>;
  extraById: ReadonlyMap<string, ExtraEncounterEntry>;
  buildByEnemyId: ReadonlyMap<string, MonsterBuildEntry>;
  relatedExtrasByEnemyId: ReadonlyMap<string, readonly ExtraEncounterEntry[]>;
  rareAlertByEnemyId: ReadonlyMap<string, RareEncounterTip>;
}

interface ParadoxCatalogMaps {
  paradoxById: ReadonlyMap<string, ParadoxEndingEntry>;
  paradoxByFragmentName: ReadonlyMap<string, ParadoxEndingEntry>;
  secretEnding: SecretEndingDossier;
  skillById: ReadonlyMap<string, FragmentSkillEntry>;
}

interface FragmentCatalogMaps {
  fragmentById: ReadonlyMap<string, FragmentEntry>;
  paradoxByFragmentName: ReadonlyMap<string, ParadoxEndingEntry>;
}

interface ItemCatalogMaps {
  weaponById: ReadonlyMap<string, Ff132WeaponEntry>;
  accessoryById: ReadonlyMap<string, Ff132AccessoryEntry>;
  itemById: ReadonlyMap<string, Ff132ItemEntry>;
}

let enemyMaps: EnemyCatalogMaps | null = null;
let enemyPromise: Promise<EnemyCatalogMaps> | null = null;

let paradoxMaps: ParadoxCatalogMaps | null = null;
let paradoxPromise: Promise<ParadoxCatalogMaps> | null = null;

let fragmentMaps: FragmentCatalogMaps | null = null;
let fragmentPromise: Promise<FragmentCatalogMaps> | null = null;

let wildByIdCache: ReadonlyMap<string, WildArtefactEntry> | null = null;
let wildPromise: Promise<ReadonlyMap<string, WildArtefactEntry>> | null = null;

let achievementByIdCache: ReadonlyMap<string, AchievementEntry> | null = null;
let achievementPromise: Promise<ReadonlyMap<string, AchievementEntry>> | null = null;

let dlcByIdCache: ReadonlyMap<string, DlcEntry> | null = null;
let dlcPromise: Promise<ReadonlyMap<string, DlcEntry>> | null = null;

let monsterByIdCache: ReadonlyMap<string, MonsterBuildEntry> | null = null;
let monsterPromise: Promise<ReadonlyMap<string, MonsterBuildEntry>> | null = null;

let itemMaps: ItemCatalogMaps | null = null;
let itemPromise: Promise<ItemCatalogMaps> | null = null;

function loadEnemyMaps(): Promise<EnemyCatalogMaps> {
  if (enemyMaps) return Promise.resolve(enemyMaps);
  if (!enemyPromise) {
    enemyPromise = Promise.all([
      import('../data/bestiaryRoster'),
      import('../data/bestiaryProfiles'),
      import('../data/bestiary'),
    ])
      .then(([rosterMod, profileMod, bestiaryMod]) => {
        const bestiaryById = new Map<string, BestiaryEntry>(
          rosterMod.BESTIARY_ROSTER.map((entry) => [entry.id, entry]),
        );
        const profileById = new Map<string, BestiaryCombatProfile>(
          Object.entries(profileMod.BESTIARY_PROFILES),
        );
        const extraById = new Map<string, ExtraEncounterEntry>(
          profileMod.EXTRA_ENCOUNTERS.map((entry) => [entry.id, entry]),
        );
        const buildsById = new Map<string, MonsterBuildEntry>(
          bestiaryMod.MONSTER_BUILDS.map((entry) => [entry.id, entry]),
        );
        if (!monsterByIdCache) {
          monsterByIdCache = buildsById;
        }
        const buildByEnemyId = new Map<string, MonsterBuildEntry>();
        for (const [enemyId, buildId] of Object.entries(MONSTER_BUILD_ID_BY_ENEMY)) {
          const build = buildsById.get(buildId);
          if (build) buildByEnemyId.set(enemyId, build);
        }
        const relatedExtrasByEnemyId = new Map<string, readonly ExtraEncounterEntry[]>();
        for (const [enemyId, extraIds] of Object.entries(RELATED_EXTRA_IDS_BY_ENEMY)) {
          const extras = extraIds
            .map((extraId) => extraById.get(extraId))
            .filter((entry): entry is ExtraEncounterEntry => Boolean(entry));
          if (extras.length > 0) relatedExtrasByEnemyId.set(enemyId, extras);
        }
        const rareAlertByEnemyId = new Map<string, RareEncounterTip>();
        for (const [index, ids] of RARE_ALERT_ENEMY_GROUPS.entries()) {
          const alert = bestiaryMod.RARE_BESTIARY_ALERTS[index];
          if (!alert) continue;
          for (const enemyId of ids) {
            rareAlertByEnemyId.set(enemyId, alert);
          }
        }
        enemyMaps = {
          bestiaryById,
          profileById,
          extraById,
          buildByEnemyId,
          relatedExtrasByEnemyId,
          rareAlertByEnemyId,
        };
        return enemyMaps;
      })
      .catch((error: unknown) => {
        enemyPromise = null;
        throw error;
      });
  }
  return enemyPromise;
}

function loadParadoxMaps(): Promise<ParadoxCatalogMaps> {
  if (paradoxMaps) return Promise.resolve(paradoxMaps);
  if (!paradoxPromise) {
    paradoxPromise = import('../data/paradox')
      .then((mod) => {
        const paradoxById = new Map<string, ParadoxEndingEntry>(
          mod.PARADOX_ENDINGS.map((entry) => [entry.id, entry]),
        );
        const paradoxByFragmentName = new Map<string, ParadoxEndingEntry>(
          mod.PARADOX_ENDINGS.map((entry) => [entry.fragmentName, entry]),
        );
        const skillById = new Map<string, FragmentSkillEntry>(
          mod.FRAGMENT_SKILLS.map((entry) => [entry.id, entry]),
        );
        paradoxMaps = {
          paradoxById,
          paradoxByFragmentName,
          secretEnding: mod.SECRET_ENDING,
          skillById,
        };
        return paradoxMaps;
      })
      .catch((error: unknown) => {
        paradoxPromise = null;
        throw error;
      });
  }
  return paradoxPromise;
}

function loadFragmentMaps(): Promise<FragmentCatalogMaps> {
  if (fragmentMaps) return Promise.resolve(fragmentMaps);
  if (!fragmentPromise) {
    fragmentPromise = Promise.all([import('../data/fragments'), loadParadoxMaps()])
      .then(([fragMod, pMaps]) => {
        fragmentMaps = {
          fragmentById: new Map<string, FragmentEntry>(
            fragMod.FRAGMENTS.map((entry) => [entry.id, entry]),
          ),
          paradoxByFragmentName: pMaps.paradoxByFragmentName,
        };
        return fragmentMaps;
      })
      .catch((error: unknown) => {
        fragmentPromise = null;
        throw error;
      });
  }
  return fragmentPromise;
}

function loadWildMaps(): Promise<ReadonlyMap<string, WildArtefactEntry>> {
  if (wildByIdCache) return Promise.resolve(wildByIdCache);
  if (!wildPromise) {
    wildPromise = import('../data/episodes')
      .then((mod) => {
        wildByIdCache = new Map<string, WildArtefactEntry>(
          mod.WILD_ARTEFACTS.map((entry) => [entry.id, entry]),
        );
        return wildByIdCache;
      })
      .catch((error: unknown) => {
        wildPromise = null;
        throw error;
      });
  }
  return wildPromise;
}

function loadAchievementMaps(): Promise<ReadonlyMap<string, AchievementEntry>> {
  if (achievementByIdCache) return Promise.resolve(achievementByIdCache);
  if (!achievementPromise) {
    achievementPromise = import('../data/achievements')
      .then((mod) => {
        achievementByIdCache = new Map<string, AchievementEntry>(
          mod.ACHIEVEMENTS.map((entry) => [entry.id, entry]),
        );
        return achievementByIdCache;
      })
      .catch((error: unknown) => {
        achievementPromise = null;
        throw error;
      });
  }
  return achievementPromise;
}

function loadDlcMaps(): Promise<ReadonlyMap<string, DlcEntry>> {
  if (dlcByIdCache) return Promise.resolve(dlcByIdCache);
  if (!dlcPromise) {
    dlcPromise = import('../data/dlcAndPlatforms')
      .then((mod) => {
        dlcByIdCache = new Map<string, DlcEntry>(
          mod.DLC_INVENTORY.map((entry) => [entry.id, entry]),
        );
        return dlcByIdCache;
      })
      .catch((error: unknown) => {
        dlcPromise = null;
        throw error;
      });
  }
  return dlcPromise;
}

function loadMonsterBuildMaps(): Promise<ReadonlyMap<string, MonsterBuildEntry>> {
  if (monsterByIdCache) return Promise.resolve(monsterByIdCache);
  if (!monsterPromise) {
    monsterPromise = import('../data/bestiary')
      .then((mod) => {
        monsterByIdCache = new Map<string, MonsterBuildEntry>(
          mod.MONSTER_BUILDS.map((entry) => [entry.id, entry]),
        );
        return monsterByIdCache;
      })
      .catch((error: unknown) => {
        monsterPromise = null;
        throw error;
      });
  }
  return monsterPromise;
}

function loadItemMaps(): Promise<ItemCatalogMaps> {
  if (itemMaps) return Promise.resolve(itemMaps);
  if (!itemPromise) {
    itemPromise = import('../data/itemsCatalog')
      .then((mod) => {
        itemMaps = {
          weaponById: new Map(mod.FF132_WEAPONS.map((entry) => [entry.id, entry])),
          accessoryById: new Map(mod.FF132_ACCESSORIES.map((entry) => [entry.id, entry])),
          itemById: new Map(mod.FF132_ITEMS.map((entry) => [entry.id, entry])),
        };
        return itemMaps;
      })
      .catch((error: unknown) => {
        itemPromise = null;
        throw error;
      });
  }
  return itemPromise;
}

const NO_EXTRAS: readonly ExtraEncounterEntry[] = [];

function lookupEnemy(id: string, maps: EnemyCatalogMaps): WalkthroughDossierData | null {
  if (id.startsWith('extra-')) {
    const entry = maps.extraById.get(id);
    return entry ? { kind: 'extra-enemy', entry } : null;
  }
  const entry = maps.bestiaryById.get(id);
  if (!entry) return null;
  return {
    kind: 'enemy',
    entry,
    profile: maps.profileById.get(id),
    monsterBuild: maps.buildByEnemyId.get(id),
    relatedExtras: maps.relatedExtrasByEnemyId.get(id) ?? NO_EXTRAS,
    rareAlert: maps.rareAlertByEnemyId.get(id),
  };
}

function lookupItem(id: string, maps: ItemCatalogMaps): WalkthroughDossierData | null {
  const weapon = maps.weaponById.get(id);
  if (weapon) return { kind: 'weapon', entry: weapon };
  const accessory = maps.accessoryById.get(id);
  if (accessory) return { kind: 'accessory', entry: accessory };
  const item = maps.itemById.get(id);
  if (item) return { kind: 'item', entry: item };
  return null;
}

/**
 * Synchronous O(1) cache peek so re-opening any previously loaded dossier kind
 * renders immediately without an intermediate loading state.
 */
export function peekDossier(id: string): WalkthroughDossierData | undefined {
  const kind = dossierKindFor(id);
  if (!kind) return undefined;
  switch (kind) {
    case 'enemy':
      return enemyMaps ? (lookupEnemy(id, enemyMaps) ?? undefined) : undefined;
    case 'fragment': {
      if (!fragmentMaps) return undefined;
      const entry = fragmentMaps.fragmentById.get(id);
      if (!entry) return undefined;
      return {
        kind: 'fragment',
        entry,
        linkedParadox: entry.isParadox
          ? fragmentMaps.paradoxByFragmentName.get(entry.name)
          : undefined,
      };
    }
    case 'wild': {
      const entry = wildByIdCache?.get(id);
      return entry ? { kind: 'wild', entry } : undefined;
    }
    case 'paradox': {
      if (!paradoxMaps) return undefined;
      if (id === paradoxMaps.secretEnding.id) {
        return { kind: 'secret-ending', entry: paradoxMaps.secretEnding };
      }
      const entry = paradoxMaps.paradoxById.get(id);
      return entry ? { kind: 'paradox', entry } : undefined;
    }
    case 'skill': {
      const entry = paradoxMaps?.skillById.get(id);
      return entry ? { kind: 'skill', entry } : undefined;
    }
    case 'achievement': {
      const entry = achievementByIdCache?.get(id);
      return entry ? { kind: 'achievement', entry } : undefined;
    }
    case 'dlc': {
      const entry = dlcByIdCache?.get(id);
      return entry ? { kind: 'dlc', entry } : undefined;
    }
    case 'monster': {
      const entry = monsterByIdCache?.get(id);
      return entry ? { kind: 'monster', entry } : undefined;
    }
    case 'item':
      return itemMaps ? (lookupItem(id, itemMaps) ?? undefined) : undefined;
  }
}

export async function resolveDossier(id: string): Promise<WalkthroughDossierData | null> {
  const cached = peekDossier(id);
  if (cached) return cached;
  const kind = dossierKindFor(id);
  if (!kind) return null;

  switch (kind) {
    case 'enemy':
      return lookupEnemy(id, await loadEnemyMaps());
    case 'fragment': {
      const maps = await loadFragmentMaps();
      const entry = maps.fragmentById.get(id);
      if (!entry) return null;
      return {
        kind: 'fragment',
        entry,
        linkedParadox: entry.isParadox ? maps.paradoxByFragmentName.get(entry.name) : undefined,
      };
    }
    case 'wild': {
      const entry = (await loadWildMaps()).get(id);
      return entry ? { kind: 'wild', entry } : null;
    }
    case 'paradox': {
      const maps = await loadParadoxMaps();
      if (id === maps.secretEnding.id) {
        return { kind: 'secret-ending', entry: maps.secretEnding };
      }
      const entry = maps.paradoxById.get(id);
      return entry ? { kind: 'paradox', entry } : null;
    }
    case 'skill': {
      const entry = (await loadParadoxMaps()).skillById.get(id);
      return entry ? { kind: 'skill', entry } : null;
    }
    case 'achievement': {
      const entry = (await loadAchievementMaps()).get(id);
      return entry ? { kind: 'achievement', entry } : null;
    }
    case 'dlc': {
      const entry = (await loadDlcMaps()).get(id);
      return entry ? { kind: 'dlc', entry } : null;
    }
    case 'monster': {
      const entry = (await loadMonsterBuildMaps()).get(id);
      return entry ? { kind: 'monster', entry } : null;
    }
    case 'item':
      return lookupItem(id, await loadItemMaps());
  }
}
