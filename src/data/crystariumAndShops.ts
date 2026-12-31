export type CrystariumRole = 'COM' | 'RAV' | 'SEN' | 'SAB' | 'SYN' | 'MED';

export type LargeNodeStat = 'STR' | 'MAG' | 'HP';

export interface LargeNodeBonusValue {
  stat: LargeNodeStat;
  amount: number;
}

export interface CrystariumLargeNodeRule {
  role: CrystariumRole;
  roleName: string;
  mode: 'fixed' | 'odd-even';
  bonusSummary: string;
  oddToEven: LargeNodeBonusValue;
  evenToOdd: LargeNodeBonusValue;
  serahUse: string;
  noelUse: string;
}

export interface LargeNodeBonusResult {
  stat: LargeNodeStat;
  amount: number;
  nextLevel: number;
  summary: string;
}

export interface StageExpansionStep {
  step: number;
  pick: string;
  reason: string;
}

export interface CharacterCrystariumPlan {
  id: 'serah' | 'noel';
  character: 'Serah' | 'Noel';
  focus: string;
  primaryStat: 'MAG' | 'STR';
  largeNodeOrder: string[];
  smallNodeRoles: string[];
  stageExpansionOrder: StageExpansionStep[];
  stage11Ability: string;
}

export interface ShopItemVerdict {
  item: string;
  verdict: 'Buy' | 'Optional' | 'Free Pickup';
  detail: string;
  laterVisitOnly?: boolean;
}

export interface ChocolinaShopMilestone {
  id: string;
  era: string;
  episodeLabel: string;
  summary: string;
  buyList: ShopItemVerdict[];
  skipList: string[];
  shopTip: string;
}

export interface MogAbilityMilestone {
  id: string;
  name: string;
  whenUnlocked: string;
  era: string;
  howToUnlock: string;
  whatItEnables: string;
}

type MaterialFocus = 'Potent' | 'Power' | 'Mana' | 'Vitality';

interface MonsterGrowthRecipe {
  name: string;
  level: number;
  focus: MaterialFocus;
  materials: readonly (readonly [quantity: number, family: string])[];
  development: string;
}

const CHOCOBO_GROWTH_MATERIALS = [[31, 'Orbs'], [46, 'Essences'], [23, 'Crystals']] as const;

export const MONSTER_GROWTH_RECIPES = {
  chichu: {
    name: 'Chichu (COM)', level: 70, focus: 'Power',
    materials: [[24, 'Slivers'], [32, 'Orbs'], [63, 'Essences'], [52, 'Crystals']],
    development: 'Choose +1 ATB at each of the three expansions. Power favors melee; same-grade Potent materials trade some Strength for HP and Magic.',
  },
  cloudburst: {
    name: 'Cloudburst (RAV)', level: 40, focus: 'Mana',
    materials: [[66, 'Engines'], [37, 'Boosters']],
    development: 'Take +1 ATB at the expansion. Use mechanical materials, not Orbs or Essences. Potent spreads the stats; Vitality trades damage for HP.',
  },
  silver: {
    name: 'Silver Chocobo (SEN)', level: 45, focus: 'Potent',
    materials: CHOCOBO_GROWTH_MATERIALS,
    development: 'Potent for racing or a racing/battle hybrid. Use the same counts of Vitality for a pure tank or Mana for Kweh Kweh; for battle, take both SEN Bonus Boosts.',
  },
  golden: {
    name: 'Golden Chocobo (COM)', level: 45, focus: 'Potent',
    materials: CHOCOBO_GROWTH_MATERIALS,
    development: 'Potent for racing or a hybrid. Use the same counts of Power and choose both extra ATB segments for a dedicated battle COM.',
  },
} satisfies Record<string, MonsterGrowthRecipe>;

export function growthMaterialList({ materials, focus }: MonsterGrowthRecipe): string {
  return materials.map(([quantity, family]) => `${quantity} ${focus} ${family}`).join(', ');
}

export const MONSTER_INFUSION_DONORS = [
  {
    recipient: 'Chichu (COM)',
    donor: 'Mud Frog Lv. 19 as a filter: feed it Tonberry Lv. 24 → Green Chocobo Lv. 48 → Mewmao Lv. 23 → Frag Leech Lv. 30 → Forked Cat Lv. 54.',
    payoff: 'Preview the Frog with Strength +35%, HP +30%, both +36% resistances and Role Resonance, but without Magic +35%. Feed it to Lv. 70 Chichu: its native Strength +25% upgrades to yellow-locked Strength +35%; yellow-locked HP +30% carries over. Keep Attack: ATB Charge II and Feral Speed II.',
  },
  {
    recipient: 'Cloudburst (RAV)',
    donor: 'Tonberry Lv. 22 for Magic +35%; Fencer Lv. 19 for Quick Stagger and Siphon Boost II.',
    payoff: 'At Lv. 40, Tonberry upgrades the native Magic bonus to a yellow-locked +35%. Stop Tonberry at 22 so Strength +35% does not compete for a slot. Critical: Faith and Auto-Enfrost already use two red-locked slots.',
  },
  {
    recipient: 'Silver Chocobo (SEN)',
    donor: 'Caterchipillar Lv. 33, from the rainy Clearwater Marshes.',
    payoff: 'First copy teaches Resist Elements +30%; a second copy of that passive locks it. For a hybrid racer check that Ally KO: Power Surge survives for Blue Streak before confirming.',
  },
  {
    recipient: 'Lightning (Coliseum RAV, DLC)',
    donor: 'Pink Lily Lv. 30 (Oerba 300 AF) for Chain Bonus Boost II.',
    payoff: 'The first copy teaches Chain Bonus Boost II; a second equal copy yellow-locks it. Attack: ATB Charge II is already red-locked. This is the Operation XIII-2 crystal, not the Requiem COM.',
  },
  {
    recipient: 'Yakshini / Purple Chocobo (SYN)',
    donor: 'Amanojaku Lv. 1 / 2 / 20 for Enfire / Enfrost / Enthunder; Gancanagh Lv. 1 for Feral Speed II.',
    payoff: 'Amanojaku teaches active role spells to another SYN, not passives, so there is no lock or passive-slot cost for the En-spells. If using Feral Links for buffs, a second copy of Feral Speed II yellow-locks it; stop once the padlock turns yellow.',
  },
] as const;

export const CRYSTARIUM_REASSURANCE_NOTE =
  'Large-node optimization is a strong long-term stat boost, never a missable lockout: imperfect large-node picks will never block 100% completion, all achievements, or any base-game superboss. Always unlock useful early abilities like Cure, Esuna, Poison, and Protect whenever a fight calls for them.';

export const CHOCOLINA_STOCK_RULE =
  'Chocolina’s standard stock expands globally across every era as the story progresses, while her Special tab stays specific to the era you are standing in. Turn on Bargain Hunter after Episode 5 for a 25% discount at both Chocolina and the Serendipity Prize Exchange.';

export const CRYSTARIUM_LARGE_NODE_RULES: CrystariumLargeNodeRule[] = [
  {
    role: 'COM',
    roleName: 'Commando',
    mode: 'fixed',
    bonusSummary: '+2 STR (every large node)',
    oddToEven: { stat: 'STR', amount: 2 },
    evenToOdd: { stat: 'STR', amount: 2 },
    serahUse: 'Backup large-node choice once RAV and even-level SAB/SYN are spent; fine on small nodes early.',
    noelUse: 'Top large-node priority. Put every early large node here until Commando is maxed.',
  },
  {
    role: 'RAV',
    roleName: 'Ravager',
    mode: 'fixed',
    bonusSummary: '+2 MAG (every large node)',
    oddToEven: { stat: 'MAG', amount: 2 },
    evenToOdd: { stat: 'MAG', amount: 2 },
    serahUse: 'Top large-node priority. Feed every early large node here to build Serah’s Magic.',
    noelUse: 'Late backup choice once COM and odd-level SAB are spent; advance on small nodes for early spell coverage.',
  },
  {
    role: 'SEN',
    roleName: 'Sentinel',
    mode: 'fixed',
    bonusSummary: '+6 HP (every large node)',
    oddToEven: { stat: 'HP', amount: 6 },
    evenToOdd: { stat: 'HP', amount: 6 },
    serahUse: 'Keep on small nodes—trading +2 MAG for +6 HP on a large node is a weak deal.',
    noelUse: 'Keep on small nodes—save large nodes for +2 STR roles instead of +6 HP.',
  },
  {
    role: 'SAB',
    roleName: 'Saboteur',
    mode: 'odd-even',
    bonusSummary: '+2 STR (odd → even) / +2 MAG (even → odd)',
    oddToEven: { stat: 'STR', amount: 2 },
    evenToOdd: { stat: 'MAG', amount: 2 },
    serahUse: 'Take on large nodes only when Serah’s current SAB level is even (even → odd gives +2 MAG); spend small nodes on odd levels.',
    noelUse: 'Take on large nodes only when Noel’s current SAB level is odd (odd → even gives +2 STR); spend small nodes on even levels.',
  },
  {
    role: 'SYN',
    roleName: 'Synergist',
    mode: 'odd-even',
    bonusSummary: '+6 HP (odd → even) / +2 MAG (even → odd)',
    oddToEven: { stat: 'HP', amount: 6 },
    evenToOdd: { stat: 'MAG', amount: 2 },
    serahUse: 'Strong large-node pick when Serah’s current SYN level is even (even → odd gives +2 MAG); advance odd levels on small nodes.',
    noelUse: 'Advance on small nodes for Protect, Shell, and Bravery; even-level large nodes give +2 MAG only as a secondary late option.',
  },
  {
    role: 'MED',
    roleName: 'Medic',
    mode: 'fixed',
    bonusSummary: '+6 HP (every large node)',
    oddToEven: { stat: 'HP', amount: 6 },
    evenToOdd: { stat: 'HP', amount: 6 },
    serahUse: 'Keep on small nodes so you unlock Cure and Esuna without spending large nodes on +6 HP.',
    noelUse: 'Keep on small nodes so you pick up recovery spells without giving up +2 STR large nodes.',
  },
];

export const CHARACTER_CRYSTARIUM_PLANS: CharacterCrystariumPlan[] = [
  {
    id: 'serah',
    character: 'Serah',
    focus: 'Magic Focus',
    primaryStat: 'MAG',
    largeNodeOrder: [
      'RAV (every large node gives +2 MAG)',
      'SAB when current SAB level is even (even → odd gives +2 MAG)',
      'SYN when current SYN level is even (even → odd gives +2 MAG)',
      'COM only as a late backup once Magic large-node options are done',
    ],
    smallNodeRoles: [
      'SEN and MED (avoid spending large nodes on +6 HP)',
      'SAB whenever current level is odd (moves it to even for the next large node)',
      'SYN whenever current level is odd (moves it to even for the next large node)',
    ],
    stageExpansionOrder: [
      {
        step: 1,
        pick: 'ATB +1 (first offer)',
        reason: 'Extra ATB segments immediately raise spell output, chain speed, and healing pace.',
      },
      {
        step: 2,
        pick: 'Role unlocks: SAB → MED → SYN (Stages 2–4)',
        reason: 'Required across Stages 2, 3, and 4 before later role bonuses open up; Saboteur brings Poison and Deprotect early, Medic adds Cure and Esuna, and Synergist rounds out her kit.',
      },
      {
        step: 3,
        pick: 'ATB +1 (second offer)',
        reason: 'Reaching 5 ATB segments (6 with an endgame ATB +1 weapon) lets Serah stack full spell strings and recover safely in solo fights.',
      },
      {
        step: 4,
        pick: 'Accessory Capacity (50 → 100)',
        reason: 'Take the +20, +20, and +10 capacity expansions before late-game multi-accessory builds come online.',
      },
      {
        step: 5,
        pick: 'Ultima Arrow (at Stage 11)',
        reason: 'Take Serah’s Stage 11 Ravager signature ahead of remaining Role Bonus Boosts for massive Stagger Chain Gauge spikes.',
      },
      {
        step: 6,
        pick: 'Remaining Role Bonus Boosts I & II',
        reason: 'Every Role Bonus becomes obtainable across the Crystarium stages once the Stage 2–4 role unlocks are complete, so early picks never lock out later boosts.',
      },
    ],
    stage11Ability: 'Ultima Arrow (7-hit Physical Ravager barrage that skyrockets the Chain Gauge)',
  },
  {
    id: 'noel',
    character: 'Noel',
    focus: 'Strength Focus',
    primaryStat: 'STR',
    largeNodeOrder: [
      'COM (every large node gives +2 STR)',
      'SAB when current SAB level is odd (odd → even gives +2 STR)',
      'SYN when current SYN level is even (+2 MAG) or RAV as late backups once Strength picks are complete',
    ],
    smallNodeRoles: [
      'SEN and MED (avoid spending large nodes on +6 HP)',
      'SYN for Protect, Shell, and Bravery (odd → even only gives +6 HP on a large node)',
      'SAB whenever current level is even (moves it to odd for the next large node)',
    ],
    stageExpansionOrder: [
      {
        step: 1,
        pick: 'ATB +1 (first offer)',
        reason: 'More ATB segments directly accelerate Commando combos, Launch juggles, and chain anchoring.',
      },
      {
        step: 2,
        pick: 'Role unlocks: SYN → MED → SAB (Stages 2–4)',
        reason: 'Required across Stages 2, 3, and 4 before later role bonuses open up; Synergist gives early Protect, Shell, and Bravery, Medic adds emergency healing, and Saboteur adds Wound and Dispel for later duels.',
      },
      {
        step: 3,
        pick: 'ATB +1 (second offer)',
        reason: 'Reaching 5 ATB segments (6 with an endgame ATB +1 weapon) maximizes Noel’s Stagger bursts and solo survivability.',
      },
      {
        step: 4,
        pick: 'Accessory Capacity (50 → 100)',
        reason: 'Expand capacity (+20, +20, +10) to stack Strength or HP accessories for postgame hunts.',
      },
      {
        step: 5,
        pick: 'Meteor Javelin (at Stage 11)',
        reason: 'Take Noel’s Stage 11 Commando signature ahead of remaining Role Bonus Boosts for heavy boss Stagger bursts and 99,999 setups.',
      },
      {
        step: 6,
        pick: 'Remaining Role Bonus Boosts I & II',
        reason: 'All Role Bonus boosts are earned by finishing the stages once the Stage 2–4 role unlocks are complete—pick Commando first, then fill the rest.',
      },
    ],
    stage11Ability: 'Meteor Javelin (heavy physical Stagger finisher, ideal for boss bursts and 99,999 single-hit setups)',
  },
];

export const CHOCOLINA_SHOP_MILESTONES: ChocolinaShopMilestone[] = [
  {
    id: 'shop-new-bodhum-003',
    era: 'New Bodhum 003 AF',
    episodeLabel: 'Episode 1',
    summary: 'Chocolina has not opened for business yet—loot every field sphere and bank your starting gil for Episode 2.',
    buyList: [
      {
        item: 'Potions, Phoenix Down, Gysahl Greens & Iron Bangle',
        verdict: 'Free Pickup',
        detail: 'Collected from Beachfront, Winding Way, and Tidal Shallows spheres; save the Gysahl Greens for chocobo jumps.',
      },
    ],
    skipList: ['Nothing to purchase here—hold onto all gil and spoils until Bresha Ruins 005 AF.'],
    shopTip: 'Keep the Iron Bangle on whichever leader needs extra HP during the rematch above the Meteorite Impact Site.',
  },
  {
    id: 'shop-bresha-005',
    era: 'Bresha Ruins 005 AF',
    episodeLabel: 'Episode 2',
    summary: 'The Excavation Site ramp is Chocolina’s first store. Her shared stock starts with basic consumables, Iron Bangle (300 gil), Black Belt and Rune Bracelet (500 gil each), and Grade 1 Potent Droplets and Bolts (80 gil each). The local Special tab carries Gysahl Greens (300 gil).',
    buyList: [
      {
        item: 'Wound Potions (300 gil each)',
        verdict: 'Buy',
        detail: 'Restores lost maximum HP from heavy boss hits when regular Potions and Cure fall short.',
      },
      {
        item: 'Potent Droplets',
        verdict: 'Buy',
        detail: 'Raises your guaranteed Cait Sith to Lv. 7 quickly so Esuna is ready for Curse and early ailments.',
      },
      {
        item: 'Meteorblaze (Serah) & Howling Soul (Noel) — 960 gil each',
        verdict: 'Optional',
        detail: 'Modest pure-gil weapon bumps if you want extra early damage, though Episode 3 weapons outclass them fast.',
      },
    ],
    skipList: [
      'Overbuying basic HP/stat bangles that field spheres already cover.',
      'Stockpiling Grade 1 monster materials beyond what your starter Medic and Sentinel need.',
    ],
    shopTip: 'Save most of your gil for the Yaschas Massif / Sunleth ATB-rate weapon tier.',
  },
  {
    id: 'shop-yaschas-010',
    era: 'Yaschas Massif 010 AF',
    episodeLabel: 'Episode 3A',
    summary: 'First major weapon power spike: +25% ATB-rate weapons outperform flat attack stats across the mid-game.',
    buyList: [
      {
        item: 'Faerie’s Bow (Serah) & Rune Tooth (Noel)',
        verdict: 'Buy',
        detail: 'Both grant ATB Rate +25%. Each needs 780 gil and 2 Moistened Scales from Oannes in Sunleth 300 AF; save four scales in total if you want both.',
      },
      {
        item: 'Amazon Bow (Serah) & Survivor’s Edge (Noel)',
        verdict: 'Optional',
        detail: 'Chain Bonus Lv. 1 weapons (780 gil + 2 Shattered Bones each)—useful early upgrades before picking up Moistened Scales.',
      },
      {
        item: 'Remedies & Phoenix Downs',
        verdict: 'Buy',
        detail: 'Keep a steady reserve for mid-game debuff barrages and rooftop duels.',
      },
    ],
    skipList: [
      'Plain raw-stat weapons without ATB Rate or Chain Bonus passives—faster ATB turns produce more chain, healing, and damage.',
    ],
    shopTip: 'Yaschas unlocks basic ailment remedies and Power Wristband/Magician’s Mark in shared stock. In 01X AF, the local Special tab has Silver Bangle (500 gil); Brawler’s Wristband and Shaman’s Mark (4,000 gil plus components each) come later, once Academia 500 AF opens.',
  },
  {
    id: 'shop-oerba-200',
    era: 'Oerba 200 AF',
    episodeLabel: 'Episode 3A',
    summary: 'First Delicate/Durable Power Wristband & Magician’s Mark upgrade tier, plus Oerba’s exclusive Special-tab adornments.',
    buyList: [
      {
        item: 'Magician’s Mark (behind NW building by Chocolina) & Power Wristband (west street)',
        verdict: 'Free Pickup',
        detail: 'Loot both base accessories free in Village Proper before considering any Chocolina upgrade.',
      },
      {
        item: 'Durable Power Wristband & Durable Magician’s Mark (500 gil + materials)',
        verdict: 'Optional',
        detail: 'Raises Strength/Magic from +10% to +12% once you hold 2 Begrimed Claws or 1 Tear of Woe; strong mid-game value for minimal gil.',
      },
      {
        item: 'Oerba Special Adornments (Fairy Wings 100 gil; Pink/Purple/Crimson Flower & Gold Padlock 300 gil)',
        verdict: 'Optional',
        detail: 'Also look here for Red Propeller (500 gil) and Headdress of Courage, Youthful Parasol, Sentimental Parasol, White Tree and Festive Tree (300 gil each). Delicate Hypnocrown costs 4,000 gil + 2 Tear of Remorse + Hypnocrown.',
      },
    ],
    skipList: [
      'Delicate status-resist variants (325 gil) unless you specifically need lower capacity cost for a tight accessory budget.',
    ],
    shopTip: 'Remember that Brawler’s Wristband (+16% STR) and Shaman’s Mark (+16% MAG) are free pickups later in Academia 500 AF (and unlock in Yaschas 01X AF’s Special tab once you reach 500 AF).',
  },
  {
    id: 'shop-archylte-steppe',
    era: 'Archylte Steppe ??? AF',
    episodeLabel: 'Episode 3B / Postgame',
    summary: 'Grab the camp’s free Grimoire Hat sphere first, then use Chocolina’s Steppe-exclusive Special tab for Durable upgrades—especially postgame Durable Collector Catalog.',
    buyList: [
      {
        item: 'Grimoire Hat (Nomad Camp stairs sphere)',
        verdict: 'Free Pickup',
        detail: 'Not sold by Chocolina—open the treasure sphere beside the camp stairs to double Potion healing for Faeryl, Gigantuars, and weather hunts.',
      },
      {
        item: 'Durable Grimoire Hat (Special: 20,000 gil + 2 Enigmatic Fluid + Grimoire Hat)',
        verdict: 'Optional',
        detail: 'Adds Weak Spot while keeping Improved Potions and Kill: Libra (15,000 gil with Bargain Hunter).',
        laterVisitOnly: true,
      },
      {
        item: 'Durable Guardian Amulet & Durable Auric Amulet',
        verdict: 'Optional',
        detail: 'After reaching Augusta Tower 200 AF, each costs 4,400 gil, 3 Cobaltite and its base amulet. They add Auto-Protect or Auto-Shell alongside the Critical versions.',
        laterVisitOnly: true,
      },
      {
        item: 'Durable Collector Catalog (Postgame Special: 40,000 gil + 2 Phoenix Blood + 2 Sunpetal + Collector Catalog)',
        verdict: 'Buy',
        detail: 'Unlocks on clear data (Valhalla trigger) at Steppe Chocolina ONLY—grants Gilfinder MAX + Item Collector + Item Scavenger MAX! Toggle Bargain Hunter ON to cut it to 30,000 gil.',
        laterVisitOnly: true,
      },
      {
        item: 'Delicate Ribbon & Durable Hermes Sandals (Postgame Special: 10,000 / 40,000 gil)',
        verdict: 'Optional',
        detail: 'Steppe-exclusive clear-data Special tab crafts: Delicate Ribbon (70 capacity, 10,000 gil + Tear of Woe + Ribbon—there is no Durable Ribbon in FFXIII-2) and Durable Hermes Sandals (Auto-Haste, 40,000 gil + 2 Sunpetal + Trapezohedron + Hermes Sandals).',
        laterVisitOnly: true,
      },
      {
        item: 'Wound Potions, Remedies & Phoenix Downs',
        verdict: 'Buy',
        detail: 'Top up outside Tipur’s stairs before the Sanctorium hunt and later four-weather superbosses.',
      },
    ],
    skipList: [
      'Crafting Durable Collector Catalog or Durable Grimoire Hat at full price before Bargain Hunter (-25%) is active.',
      'Generic stat accessories while camp treasures and Steppe hunt drops cover your capacity.',
    ],
    shopTip: 'Return to this era on clear data with Bargain Hunter ON. If you need the base Collector Catalog, win the 600 m Dahaka Stakes race at Serendipity.',
  },
  {
    id: 'shop-serendipity',
    era: 'Serendipity ??? AF',
    episodeLabel: 'Episode 3B / Postgame',
    summary: 'Chocolina does not sell here—Serendipity uses the Hall of Gaming Prize Exchange, where waiting saves over 10,000 coins.',
    buyList: [
      {
        item: 'Casino Wild Artefact (10,000 coins; 7,500 with Bargain Hunter)',
        verdict: 'Buy',
        detail: 'Interchangeable with every other Wild Artefact; wait until Bargain Hunter is active after Episode 5 unless you specifically want a side gate early.',
        laterVisitOnly: true,
      },
      {
        item: 'Chaos Crystal, Priceless Gift & Setzer’s Dice (7,500 / 7,350 / 7,500 discounted)',
        verdict: 'Buy',
        detail: 'Required for 160/160 Fragments. Buying Chaos Crystal awards its fragment immediately. Give the crystal to Hope in Academia 4XX AF and pick one weapon at the front desk; the other then appears here for 1,000 coins (750 discounted).',
        laterVisitOnly: true,
      },
    ],
    skipList: [
      'Paying full 10,000-coin list prices on your first Episode 3B visit—none of these prizes blocks main-story progress.',
      'Buying coins directly with early gil when racing payouts and Bargain Hunter cover the exchange effortlessly.',
    ],
    shopTip: 'Claim Haggler on your first visit to the Mystic (+10% sell price at Chocolina), then return after Episode 5 for Bargain Hunter (25% off purchases and casino prizes).',
  },
  {
    id: 'shop-academia-400',
    era: 'Academia 400 AF',
    episodeLabel: 'Episode 4',
    summary: 'Second ATB-weapon upgrade tier (+30% ATB Rate) plus Grade 2 monster materials for your core Paradigm Pack.',
    buyList: [
      {
        item: 'Rune Feather (Serah) & Sargatanas (Noel)',
        verdict: 'Buy',
        detail: 'ATB Rate +30%. Each costs 1,520 gil + 1 Abominable Wing + 3 Tears of Woe, not gil alone. Keep the +25% weapons until the ingredients drop.',
      },
      {
        item: 'Grade 2 monster materials (Slivers / Chips)',
        verdict: 'Buy',
        detail: 'Buy Power, Mana or Vitality Slivers and Chips (400 gil each) to finish the core pack’s mid-tier nodes. Potent Slivers and Chips are not part of this restock.',
      },
      {
        item: 'Raging Arc & Blazing Spirit',
        verdict: 'Optional',
        detail: 'Pure-gil backup weapons only if you skipped +25% ATB weapons and still lack materials for Rune Feather / Sargatanas.',
      },
    ],
    skipList: [
      'Spreading monster materials across spare bench monsters instead of focusing on your active three-slot pack.',
    ],
    shopTip: 'The safe Alley alcove by Miss Horizon is a good place to shop. In Academia 400 and 4XX AF, check Special for Guardian and Auric Amulets (2,200 gil each) and their Delicate versions (1,100 gil plus the base amulet and materials).',
  },
  {
    id: 'shop-dying-world-700',
    era: 'A Dying World 700 AF',
    episodeLabel: 'Episode 5',
    summary: 'Penultimate weapon tier (+35% ATB Rate & Chain Bonus Lv. 3) plus ailment-resist accessories before Gogmagog #3.',
    buyList: [
      {
        item: 'Angel’s Bow (Serah) & Nomad’s Machete (Noel) — 2,280 gil + 3 Segmented Carapace each',
        verdict: 'Optional',
        detail: 'ATB Rate +35% global unlock. Great mid-to-late bump if you already hold Segmented Carapaces; otherwise hold components one era for +40% ATB in Academia 500 AF.',
      },
      {
        item: 'Trollspike (Serah) & Shellbreaker (Noel) — 2,280 gil + 3 Mutant Extract each',
        verdict: 'Optional',
        detail: 'Chain Bonus Lv. 3 weapons if you prefer burst-chain output over ATB speed.',
      },
      {
        item: 'Remedies, Painkillers, Mallets & Wound Potions',
        verdict: 'Buy',
        detail: 'Restock at the hidden Settlement alcove or Sandy Highlands Chocolina so Hellish Breath’s transferred debuffs and Wound damage cannot stall your healer.',
      },
    ],
    skipList: [
      'Buying Pain Dampener, White Cape, or Obsidian Choker (650 gil)—all three are free spheres along the A Dying World 700 AF story path.',
    ],
    shopTip: 'Reveal Chocolina with Moogle Hunt in the Settlement entry street north of the map, then top off again in the Sandy Highlands right before Gogmagog #3.',
  },
  {
    id: 'shop-academia-500',
    era: 'Academia 500 AF',
    episodeLabel: 'Episode 6 / Postgame',
    summary: 'Chocolina’s final story stock tier: +40% ATB weapons, Grade 3–4 Power/Mana/Vitality monster materials, and elemental protection gear (plus clear-data Grade 5 Potent Crystals/Generators after the credits).',
    buyList: [
      {
        item: 'Eurytos’s Bow (Serah) & Orochi (Noel)',
        verdict: 'Buy',
        detail: 'ATB Rate +40%. Each costs 5,200 gil, 2 Starblossom Seeds and 2 Superconductors before discounts. These are the late-game shop picks for fast turns.',
      },
      {
        item: 'Grade 3–4 Power/Mana/Vitality materials (Orbs/Engines [Grade 3] & Essences/Boosters [Grade 4])',
        verdict: 'Buy',
        detail: 'Saves hours of farming when maxing Chichu, Cloudburst, Yakshini, or Green Chocobo. Grade 5 Potent Crystals and Potent Generators unlock globally across Chocolina shops ONLY on clear data after finishing the main story, while Power/Mana/Vitality Crystals and Potent Orbs/Essences remain monster-drop or chocobo-race rewards (never sold).',
      },
      {
        item: 'Fatal Barb, Fragarach, Izanami & Vajradanda',
        verdict: 'Optional',
        detail: 'Fatal Barb and Fragarach grant Chain Bonus Lv. 4 and each cost 5,200 gil + 3 Spined Horns + 2 Superconductors. Izanami and Vajradanda are 12,000 gil each with no components. Delicate/Durable Fire, Ice, Lightning and Wind rings are also added to shared stock.'
      },
    ],
    skipList: [
      'Making bulk endgame purchases without Bargain Hunter toggled ON in Fragment Skills.',
      'Overbuying clear-data Potent Crystals or Generators before checking your monster’s exact Potent vs. Power/Mana level breakdown.',
    ],
    shopTip: 'This final stock is also the cleanest place to finish the 100,000 gil cumulative spend for Choco-boco-holic using useful monster materials and consumables.',
  },
];

export const MOG_ABILITY_MILESTONES: MogAbilityMilestone[] = [
  {
    id: 'mog-hunt',
    name: 'Moogle Hunt',
    whenUnlocked: 'Episode 2',
    era: 'Bresha Ruins 005 AF',
    howToUnlock: 'Complete the soldier tutorial right beside the central pillar courtyard after the Hoplite fight.',
    whatItEnables: 'Reveals out-of-phase treasure chests, Temporal Rifts, Wild Artefacts, and Graviton Cores when Mog’s bobble lights up (R1 / RB).',
  },
  {
    id: 'mog-throw',
    name: 'Moogle Throw',
    whenUnlocked: 'Episode 3B',
    era: 'Sunleth Waterscape 300 AF',
    howToUnlock: 'Automatic tutorial during the Animal Trail beast ride.',
    whatItEnables: 'Launches Mog (L1 + R1 / LB + RB) to snag floating spheres and out-of-reach Wild Artefacts, including Sunleth’s Animal Trail and Oerba 200 AF’s roof ledge.',
  },
  {
    id: 'mog-manifestation',
    name: 'Mog’s Manifestation (Improved Moogle Throw)',
    whenUnlocked: 'Episode 3B (first Serendipity visit)',
    era: 'Serendipity ??? AF',
    howToUnlock: 'Speak to the Chocobo Mystic in the lower-left chamber off Temptation Plaza and switch the skill ON in Fragment Skills.',
    whatItEnables: 'Ensures Mog reliably retrieves hidden field items without missing and unlocks all 7 unique field-only monster crystals: Chichu (COM, Steppe red flowers), Nanochu (SYN, Clearwater Marshes island), Cactuarina (MED, New Bodhum 003 AF crater), Rangda (New Bodhum 003 AF pier), Leyak (SYN, Sunleth 300 AF Animal Trail Miniflans), Silver Chocobo (SEN, Academia 4XX hologram), and Cactuarama (MED, Dying World 700 AF Black Sands).',
  },
  {
    id: 'mog-advanced-hunt',
    name: 'Advanced Moogle Hunt',
    whenUnlocked: 'Episode 5',
    era: 'New Bodhum 700 AF',
    howToUnlock: 'Examine the spacetime distortion in front of the broken pier in Town Square.',
    whatItEnables: 'Materializes ring-enclosed treasures, late-game sealed Elixir spheres, and broken bridges across Episode 5’s ruined areas.',
  },
  {
    id: 'mog-antigrav',
    name: 'Anti-grav Jump',
    whenUnlocked: 'After Episode 5',
    era: 'Serendipity ??? AF',
    howToUnlock: 'Return to the Chocobo Mystic once Episode 5 reopens free travel to Academia 500 AF and toggle it ON in Fragment Skills.',
    whatItEnables: 'Hold Jump to glide farther in midair, making lower-ledge landings in Academia 500 AF safe and allowing an on-foot crossing over the Archylte Steppe ravine.',
  },
  {
    id: 'mog-mobile',
    name: 'Mobile Mog',
    whenUnlocked: 'Postgame',
    era: 'Serendipity ??? AF',
    howToUnlock: 'Collect all 24 Oerba Fragments (200 AF, 300 AF, 400 AF, and the Oerba Paradox Ending transcript), then speak to the Chocobo Mystic.',
    whatItEnables: 'Cuts Mog’s recovery wait between Moogle Throws so repeated field-item and crystal hunts run much faster.',
  },
];

export function getLargeNodeBonus(
  role: CrystariumRole,
  currentLevel: number,
): LargeNodeBonusResult {
  const safeCurrent = Number.isFinite(currentLevel)
    ? Math.min(98, Math.max(1, Math.floor(currentLevel)))
    : 1;
  const nextLevel = safeCurrent + 1;
  const isOddCurrent = safeCurrent % 2 === 1;

  switch (role) {
    case 'COM':
      return {
        stat: 'STR',
        amount: 2,
        nextLevel,
        summary: `COM Lv. ${safeCurrent} → ${nextLevel} grants +2 STR (fixed) — top large-node pick for Noel.`,
      };
    case 'RAV':
      return {
        stat: 'MAG',
        amount: 2,
        nextLevel,
        summary: `RAV Lv. ${safeCurrent} → ${nextLevel} grants +2 MAG (fixed) — top large-node pick for Serah.`,
      };
    case 'SEN':
      return {
        stat: 'HP',
        amount: 6,
        nextLevel,
        summary: `SEN Lv. ${safeCurrent} → ${nextLevel} grants +6 HP (fixed) — better spent on a small node.`,
      };
    case 'MED':
      return {
        stat: 'HP',
        amount: 6,
        nextLevel,
        summary: `MED Lv. ${safeCurrent} → ${nextLevel} grants +6 HP (fixed) — better spent on a small node.`,
      };
    case 'SAB':
      if (isOddCurrent) {
        return {
          stat: 'STR',
          amount: 2,
          nextLevel,
          summary: `SAB Lv. ${safeCurrent} → ${nextLevel} (odd → even) grants +2 STR — ideal large-node pick for Noel.`,
        };
      }
      return {
        stat: 'MAG',
        amount: 2,
        nextLevel,
        summary: `SAB Lv. ${safeCurrent} → ${nextLevel} (even → odd) grants +2 MAG — ideal large-node pick for Serah.`,
      };
    case 'SYN':
      if (isOddCurrent) {
        return {
          stat: 'HP',
          amount: 6,
          nextLevel,
          summary: `SYN Lv. ${safeCurrent} → ${nextLevel} (odd → even) grants +6 HP — better spent on a small node.`,
        };
      }
      return {
        stat: 'MAG',
        amount: 2,
        nextLevel,
        summary: `SYN Lv. ${safeCurrent} → ${nextLevel} (even → odd) grants +2 MAG — strong large-node pick for Serah.`,
      };
  }
}
