export type ScopeTag =
  | 'base'
  | 'missable'
  | 'postgame'
  | 'dlc'
  | 'ng-plus'
  | 'platform-specific';

export type GuidePlatform = 'steam' | 'win-store' | 'ps3' | 'xbox';

export type PlaystyleMode = 'story' | 'platinum' | '100%';

export type RecoveryStatus = 'permanent' | 'gate-seal' | 'clear-save' | 'revisit';

export interface BossQuickCard {
  weakness: string;
  immuneAbsorb: string;
  keyDropReward: string;
  staggerTrigger: string;
  killMoveWarning: string;
  safe?: Partial<Record<'weakness' | 'immuneAbsorb' | 'keyDropReward' | 'staggerTrigger' | 'killMoveWarning', string>>;
}

export interface InlineShopUnlock {
  milestoneId: string;
  heading?: string;
  note?: string;
  firstVisit?: boolean;
}

export interface ReferenceTable {
  title: string;
  caption?: string;
  headers: readonly string[];
  rows: readonly (readonly string[])[];
}

interface RouteCutoff {
  title: string;
  recovery: RecoveryStatus;
  pointOfNoReturn?: true;
  /** Same-visit pickups documented in a later detour stop. */
  includeStops?: readonly string[];
  /** Outcomes at risk when leaving a choice or combat loop. */
  replayChecks?: readonly string[];
  /** Alternative outcome groups where completing any one group satisfies this run's gate. */
  replayAnyOf?: readonly (readonly string[])[];
}

export type ActiveView =
  | 'crux'
  | 'walkthrough'
  | 'fragments'
  | 'paradox'
  | 'crystarium'
  | 'bestiary'
  | 'items'
  | 'dlc'
  | 'achievements';

export interface SpoilerString {
  safe: string;
  real: string;
  isSpoiler?: boolean;
}

export interface StoryEpisode {
  id: TimelineEpisodeId;
  episodeCode: string;
  safeTitle: string;
  realTitle: string;
  erasVisited: string;
  steps: { id: string; label: string }[];
}

export type TimelineEpisodeId = 'ep-01' | 'ep-02' | 'ep-03a' | 'ep-03b' | 'ep-04' | 'ep-05' | 'ep-06' | 'ep-postgame';

export type EraWalkthroughBlock = { cutoff?: RouteCutoff } & (
  | { kind: 'prose'; text: string; spoilerText?: string }
  | { kind: 'collect'; id: string; text: string }
  | {
      kind: 'fight';
      title: string;
      realTitle?: string;
      text: string;
      tactics: string[];
      enemyIds?: string[];
      quickCard?: BossQuickCard;
    }
  | { kind: 'sweep'; title: string; text: string; enemyIds: string[] }
  | {
      kind: 'decision';
      title: string;
      text: string;
      priority: 'missable' | 'replay' | 'route';
      beforeIds?: string[];
      rewardId?: string;
      recovery?: RecoveryStatus;
    }
  | { kind: 'setup'; title: string; text: string; tips: string[]; table?: ReferenceTable; lookup?: { label: string; href: `https://${string}` } }
  | { kind: 'route-link'; targetId: string; targetEpisodeId: TimelineEpisodeId; label: string }
  | { kind: 'shop'; shop: InlineShopUnlock }
);

export interface EraWalkthroughSection {
  id: string;
  episodeId: TimelineEpisodeId;
  order: number;
  era: string;
  title: string;
  safeTitle?: string;
  optional?: boolean;
  narrative: EraWalkthroughBlock[];
}

export interface WildArtefactEntry {
  id: string;
  number: number;
  location: string;
  requirement: string;
  recommendedGate: string;
  notes: string;
}

export interface FragmentEntry {
  id: string;
  number: number;
  name: string;
  category: string;
  era: string;
  howToObtain: string;
  tags: ScopeTag[];
  isParadox?: boolean;
}

export interface ParadoxEndingEntry {
  id: string;
  number: number;
  title: SpoilerString;
  fragmentName: string;
  gateToClose: string;
  paradoxScopeRequired: boolean;
  triggerCondition: string;
  combatOrChoiceTip: string;
}

export interface FragmentSkillEntry {
  id: string;
  name: string;
  unlockRequirement: string;
  effect: string;
  mustHaveFor: string;
}

export interface BestiaryEntry {
  id: string;
  slot: number;
  baseSlot: number | null;
  category:
    | 'Rift Beast'
    | 'Feral Creature'
    | 'Militarized Unit'
    | 'Ancient Automata'
    | "Cie'th"
    | 'Soldier'
    | 'Special';
  subcategory: string;
  name: string;
  variantLabel?: string;
  spoilerSafeName?: string;
  isDlc: boolean;
  hp: string;
  staggerPoint: string;
  tamedRole: string;
  tameChance: string;
  commonDrop: string;
  rareDrop: string;
  weakness: string;
  locations: string[];
}

export interface MonsterBuildEntry {
  id: string;
  name: string;
  role: 'COM' | 'RAV' | 'SEN' | 'SAB' | 'SYN' | 'MED' | 'RACING';
  location: string;
  tameRateNote: string;
  growthBuild: string;
  keyInfusions: string;
  isDlc?: boolean;
}

export interface DlcEntry {
  id: string;
  title: string;
  kind: 'Story Scenario' | 'Coliseum Opponent' | 'Omitted Licensed Item';
  pcIncluded: boolean;
  consoleAvailability: string;
  unlockAccess: string;
  warning?: string;
  clearLabel?: string;
  referenceTable?: ReferenceTable;
  beats: { title?: string; text: string; enemyIds?: string[] }[];
  tags: ScopeTag[];
}

export interface AchievementEntry {
  id: string;
  name: string;
  grade: 'Platinum' | 'Gold' | 'Silver' | 'Bronze';
  xboxGamerscore?: number;
  platforms: ('PS3' | 'Xbox' | 'Steam')[];
  category: 'Story' | 'Fragments & Paradox' | 'Combat & Monsters' | 'Serendipity & Exploration';
  conditionSafe: string;
  conditionReal?: string;
  isMissable: boolean;
  guideTip: string;
  tags: ScopeTag[];
}

export interface GuidePreferences {
  spoilerSafe: boolean;
  theme: 'dark' | 'light';
  platform?: GuidePlatform;
  reviewedCutoffs?: string[];
  activeEpisodeId: TimelineEpisodeId;
  routeBookmark?: string;
  hideCompleted: boolean;
  activeScopes: ScopeTag[];
}

export interface GuidePersistedState {
  checked: Record<string, true>;
  notes: Record<string, string>;
  preferences: GuidePreferences;
}

export type SyncStatus =
  | 'local-only'
  | 'signed-out'
  | 'loading-cloud'
  | 'saving'
  | 'saved'
  | 'conflict'
  | 'error';

export interface SyncConflict {
  local: GuidePersistedState;
  cloud: GuidePersistedState;
  merged: GuidePersistedState;
  base?: GuidePersistedState | null;
  reason?: 'initial-load' | 'concurrent-write';
  localOnlyKeys: string[];
  cloudOnlyKeys: string[];
  differingNoteKeys: string[];
}

export interface SearchResultItem {
  id: string;
  kind:
    | 'episode'
    | 'step'
    | 'fragment'
    | 'paradox'
    | 'artefact'
    | 'monster'
    | 'item'
    | 'dlc'
    | 'achievement';
  title: string;
  titleLower: string;
  subtitle: string;
  isMissable?: boolean;
  targetView: ActiveView;
  targetEpisodeId?: TimelineEpisodeId;
  targetAnchorId?: string;
  keywords: string;
}
