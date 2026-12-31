import type { MonsterBuildEntry } from '../types/guide';
import { growthMaterialList, MONSTER_GROWTH_RECIPES } from './crystariumAndShops';

export const BESTIARY_BREAKDOWN = [
  { category: 'Rift Beast', count: 12 },
  { category: 'Feral Creature', count: 113 },
  { category: 'Militarized Unit', count: 26 },
  { category: 'Ancient Automata', count: 16 },
  { category: 'Soldier', count: 0 },
  { category: 'Cie’th', count: 20 },
  { category: 'Special', count: 25 },
] as const;

export const TOTAL_BASE_BESTIARY = 212;

export const RARE_BESTIARY_ALERTS = [
  { era: 'Academia 500 AF', targets: 'Tezcatlipoca and the Xolotl + Miquiztli pair', tip: 'The far northeast square (not the final north checkpoint) allows one formation win per timeline. Step off to reroll before defeating the unwanted group; once you win, close with the Final Battle Gate Seal to get the other group. Battlemania helps find Tezcatlipoca; 3% is its base tame chance, not its spawn chance.' },
  { era: 'Augusta Tower 200 AF', targets: 'Four sets of Enemy Reports: rounds 1–3 and the Paradox Scope fight (boss and both Manipulators in each)', tip: 'With Scope OFF, deliberately choose an answer other than "Scream at Hope!" after round 2 to get round 3. After round 3, pick "Scream at Hope!" to finish. If you skipped it, close with the Facts Gate Seal and replay with Scope OFF. For the separate empowered fight, close with Facts and turn Scope ON before climbing the AI Nucleus stairs.' },
  { era: 'Academia 400 AF', targets: 'Fencer, Cocytus, Zenobia and Vaballathus; optional Geiseric', tip: 'The Alley Fencers are limited per timeline. Save before engaging if you want to retry taming. The New Town story fights and Fencers can be replayed with the Flight Gate Seal. Geiseric is on the north fork of northwest New Town; you can return for it if you leave it undefeated.' },
  { era: 'Bresha Ruins 005 AF', targets: 'Albino Lobo, Svarog, Amanojaku, Notsugo', tip: 'After clearing the local story, check the tunnels by the southwest gate and the surrounding ruins. These are not confined to one tunnel.' },
  { era: 'Bresha Ruins 100 AF', targets: 'Don Tonberry (Beast Tamer)', tip: 'Look for distortions in Echoes of the Past, outdoors or in the northwest tunnels. A win logs the report; Beast Tamer needs the crystal (10% base). Battlemania helps find it; Monster Collector or a well-synchronized Feral Link finish helps tame it.' },
  { era: 'Bresha Ruins 300 AF', targets: 'Purple Chocobo and Tonberry', tip: 'Try the northwest riding chocobo area; Tonberry appears in distortions. Purple Chocobo can also appear in Echoes of the Past in Bresha 100 AF.' },
  { era: 'Yaschas Massif 01X / 100 / 110 AF', targets: 'Narasimha and Necrosis (01X); Deathgaze and Green Chocobo (100); Kanna Kamuy (110)', tip: 'Search the Pass of Paddra in 01X for Narasimha and Necrosis. In 100 AF, check the Pass for Green Chocobo and the west clearing for Deathgaze distortions. In 110 AF, try the east corridor for a Kanna Kamuy distortion.' },
  { era: 'Sunleth 300 & 400 AF', targets: 'Calautidon and Sahagin Prince (300); Illuyankas and the colored Miniflan fight (400)', tip: 'Search the 300 AF Assembly Area after defeating Mutantomato for Calautidon and Sahagin Prince. In 400 AF, try the Assembly Area for Illuyankas and the scripted Miniflan fight.' },
  { era: 'Archylte Steppe ??? AF', targets: 'Cactuar, Giant Cactuar, Gigantuar, Metal Gigantuar and the four weather hunts', tip: 'In Sunny weather beat one ordinary Cactuar, then let another use Grow before defeating it for the Giant Cactuar report. The green statues instead start Gigantuar fights. For Metal Gigantuar, try rare distortions in the Stonestump trench near Clearwater Marshes in Sunny or Rainy weather.' },
  { era: 'Vile Peaks 010 & 200 AF', targets: 'Black Chocobo, Haguma, Shaguma, Dreadnought (010); Garuda, Koboldroid Yang, Lancer, Vespid, Viking (200)', tip: 'Look for Dreadnought on the ledge overlooking the starting area in 010 AF; stay on the ledge.' },
  { era: 'A Dying World 700 AF', targets: '5,000 HP Noel-only story duel, Apotamkin, Garganzola, Metallicactuar', tip: 'Win the Noel-only story duel to log it. If missed, close Academia 4XX AF with Promises and replay to the Settlement with Scope OFF there; closing the 700 AF node starts too late. Search the western areas on the return after New Bodhum for Apotamkin and Garganzola; try the Settlement for Metallicactuar and defeat it before it flees.' },
  { era: 'Oerba 400 AF', targets: 'Raspatil (Fair Fighter)', tip: 'Look for Raspatil in The Ashensand distortions near the beach and stairs. Normal is needed for Fair Fighter, not for the report. You can repeat the encounter if you first win on Easy.' },
];

export const ARCHYLTE_WEATHER_MATRIX = [
  {
    id: 'cloudy',
    weather: 'Cloudy',
    leftLever: 'Up',
    rightLever: 'Up',
    fixedBoss: 'Immortal (Stonestump Wastelands — accept Myta’s Fragment of Invincibility hunt after the three Gigantuar fights; defeat its Blade too)',
    keySpawns: 'Cloudburst, Pulsework Gladiator, Testudo, Barbed Specter, Samovira',
    statueNote: 'Use Moogle Hunt on the gold Forest Crystal Waystone to reach the marsh; it works in other weather once revealed and used. The green Stonestump Gigantuar statue works in any weather.',
  },
  {
    id: 'rainy',
    weather: 'Rainy',
    leftLever: 'Up',
    rightLever: 'Down',
    fixedBoss: 'Ochu (northeast Clearwater Marshes — accept Tipur’s Ochu Fragment hunt after the three Gigantuar fights)',
    keySpawns: 'Caterchipillar, Mud Frog, Navidon, Mewmao, Swampmonk; try the Stonestump trench for Metal Gigantuar',
    statueNote: 'Use Moogle Hunt on the green Gigantuar statue in central Clearwater Marshes. Defeat all three statue Gigantuars to lift the seal on the Grave Ridge gate.',
  },
  {
    id: 'stormy',
    weather: 'Stormy',
    leftLever: 'Down',
    rightLever: 'Up',
    fixedBoss: 'Yomi (win Ochu, leave and return for Tipur’s hunt, then glide by chocobo to the isolated Grave Ridge pillar — Yomi Fragment)',
    keySpawns: 'Cie’th sweep: Chonchon, Ghast, Seeker, Fomoire, Ispusteke, Malebranche, Vampire, Varcolaci, Wladislaus',
    statueNote: 'Use Moogle Hunt on the Violet Crystal Waystone in the southwest marsh. Stormy is for the first reveal, not later warps.',
  },
  {
    id: 'sunny',
    weather: 'Sunny',
    leftLever: 'Down',
    rightLever: 'Down',
    fixedBoss: 'Long Gui (Sanctorium — no quest to accept; Long Gui Fragment)',
    keySpawns: 'Cactuar (let another use Grow for Giant Cactuar), Flowering Cactuar, Flanbanero, Flangonzola, Reaver, Triffid; try the Stonestump trench for Metal Gigantuar',
    statueNote: 'Use Moogle Hunt on the green Gigantuar statue behind the rock in northeast Clearwater Marshes.',
  },
] as const;

export const SERENDIPITY_GUIDE = {
  slots: [
    'Lucky Coin counts 7,777 total coins paid out by the slots across sessions, before subtracting bets. Chocobo races do not count toward this fragment.',
    'Serendipitous counts a net gain of 10,000 coins from base-game slots and/or chocobo racing. Losses subtract, and purchased coins, ticket exchanges and Sazh DLC winnings do not count. Save before gambling and back out of the minigame to register the gain.',
    'Ask the attendant for “It’s like a hot summer’s day!” before playing. Return through the Historia Crux to reroll the mood, then save. Bank the fragment or a profitable session by exiting and saving again; reload the pre-spin save after a bad run only if you are willing to lose its payout progress. Manual play has the better long-run return.',
    'A line of three 7s moves normal play into 10-coin Victory Mode. In Victory, another 7 line or an Ochu/Microchu line can enter 100-coin Super Victory Mode.',
  ],
  chocoboRacing: [
    'No fragment is awarded for a race win. The five Serendipity fragments are Chocochick Down (chick at north Racing Reception), Lucky Coin (slots), and Chaos Crystal, Priceless Gift (the "Just 1 gil!" prize), and Setzer’s Dice at the east Hall of Gaming Prize Exchange.',
    `Raise Silver or Golden Chocobo to Lv. 45 with ${growthMaterialList(MONSTER_GROWTH_RECIPES.silver)}. Strength sets Speed, Magic sets Stamina, and HP affects race points (RP); the battle passive-slot limit is separate from those stats.`,
    'For the Silver materials, farm Buccaboos in sunny Stonestump or Grave Ridge for Orbs, frogs and Swampmonks in rainy Clearwater Marshes for Essences, and marsh Microchu in Sunny or Rainy for Crystals. You can also buy Grade 5 Potent Crystals (and Potent Generators) from any Chocolina after the story clear; Power/Mana/Vitality Crystals and Potent Orbs/Essences remain monster-drop or chocobo-race rewards (never sold).',
    'Infuse Lv. 1 Pulsework Gladiator (Second Wind), Lv. 1 Cactuar (Sprinter for 600 m) and Lv. 5 Microchu (Marathoner for 1,200/1,800 m). Lv. 24 Microchu is optional for Health Nut; Silver learns Dark Horse without a donor.',
    'Keep Silver’s Ally KO: Power Surge for Blue Streak; strategy 4/4 (stay back) reduces Boost cost near the finish. Second Wind helps. For Golden, pick Lead the Pack for a 600 m sprint if it can hold the lead, or strategy 2 to use Lightning Bolt. Boost with PS Cross / Xbox A; R1/RB only locks the chase camera. Retrieve and re-register when RP runs out.',
  ],
  infusionRules: [
    'Infusion sacrifices the donor to teach eligible role skills and passives. There are 10 passive slots in total, including red locks; active role skills use no passive slots.',
    'Passive priority: higher-ranked passives take precedence over lower-ranked ones; a new passive wins a tie. Preview the result before sacrificing a rare or unique donor.',
    'Red lock: a native passive that cannot be removed or transferred. A higher-ranked passive in the same family can upgrade it, but cannot remove the red lock.',
    'Yellow lock: infuse an equal- or higher-ranked passive of the same family to lock an unlocked passive and give it priority over ordinary passives. Infusing another equal- or lower-ranked match removes the yellow lock; a higher-ranked donor upgrades it and keeps it locked. A later Crystarium upgrade can also remove a yellow lock, so level first and check the preview.',
    'For grade-1 donor materials, Chocolina stocks Potent Droplets and Bolts once you reach Bresha Ruins 005 AF and Power/Mana Droplets after reaching Yaschas Massif 010 AF; those materials carry over to her shops in other eras. Her Academia 500 AF tier adds Grade 3–4 Power, Mana, and Vitality Orbs/Engines and Essences/Boosters globally, and Grade 5 Potent Crystals and Potent Generators unlock globally across Chocolina shops only on clear data after the main story (Power/Mana/Vitality Crystals and Potent Orbs/Essences are never sold). Match the grade and biological or mechanical type.',
  ],
};

export const MONSTER_BUILDS: MonsterBuildEntry[] = [
  { id: 'mon-chichu', name: 'Chichu', role: 'COM', location: 'Archylte Steppe ??? AF (Plains of Eternity; use Improved Moogle Throw into red flowers by the red Cactuar Waystone)', tameRateNote: 'One-time base-game crystal, not an encounter. Valfodr Lv. 70 can drop a recovery crystal.', growthBuild: `Lv. 70: ${growthMaterialList(MONSTER_GROWTH_RECIPES.chichu)}; +3 ATB.`, keyInfusions: 'Keep native Attack: ATB Charge II, Feral Speed II and Pack Mentality (all three pack monsters must share a constellation). To filter out Magic +35%, feed Tonberry 24, Green Chocobo 48, Mewmao 23, Frag Leech 30 and Forked Cat 54 to a Lv. 19 Mud Frog in that order. Feed the Frog to Chichu for locked HP +30% and Strength +35%, both +36% resistances and Role Resonance. Finish with Fencer 18 (Siphon Boost II) and Pink Lily 30 (Chain Bonus Boost II). Teach Ruinga/Lifesiphon with Scutari 20 and Adrenaline with Orion 13 or Dragoon 18.' },
  { id: 'mon-cloudburst', name: 'Cloudburst', role: 'RAV', location: 'Archylte Steppe ??? AF (Stonestump Wastelands — Cloudy weather)', tameRateNote: '10% base tame chance', growthBuild: `Lv. 40: ${growthMaterialList(MONSTER_GROWTH_RECIPES.cloudburst)}; +1 ATB (4 total).`, keyInfusions: 'Two native red locks: Critical: Faith and Auto-Enfrost. Eight open slots: HP +30%, Magic +35%, Role Resonance, Quick Stagger, Feral Speed II, Siphon Boost II, Chain Bonus Boost II and Attack: ATB Charge II. Donors: Forked Cat 54 (HP), Tonberry 22 (Magic, before it learns Strength +35%), Frag Leech 30 (Role Resonance), Fencer 19 (Quick Stagger and Siphon Boost II), Gancanagh 1 (Feral Speed II), Pink Lily 30 (Chain Bonus Boost II), and Yeoman 1 (Attack: ATB Charge II). Fencers are limited in Academia 400 AF; close with Flight if you used them all. Role Resonance only helps when all three active party members share its role.' },
  { id: 'mon-silver-chocobo', name: 'Silver Chocobo', role: 'SEN', location: 'Academia 4XX AF Research Facility (Improved Moogle Throw at the projector platform below Hope’s Cocoon hologram)', tameRateNote: 'One-time base-game crystal, not an encounter. Valfodr Lv. 15 can drop a recovery crystal.', growthBuild: `Lv. 45: ${growthMaterialList(MONSTER_GROWTH_RECIPES.silver)} for racing/hybrid; use the same counts of Vitality for a tank or Mana for Kweh Kweh. For battle, take both SEN Bonus Boosts.`, keyInfusions: 'Keep native red-locked Item Scavenger II. Battle options include Resist Elements +30%, HP +30%, Resilience +40%, Resist Physical/Magic +36% each, Role Resonance, Improved Guard II and Improved Ward. For a hybrid, reserve slots for the race-granting passives, including Ally KO: Power Surge for Blue Streak; do not stack a complete battle set on the race build.' },
  { id: 'mon-golden-chocobo', name: 'Golden Chocobo', role: 'COM', location: 'A Dying World 700 AF, The Dead Sands (Episode 5; use Moogle Hunt in the southwest alcove to reveal the treasure cube, no Throw)', tameRateNote: 'One-time base-game treasure; its Enemy Report is DLC-only. Valfodr Lv. 15 can drop a recovery crystal.', growthBuild: `Lv. 45: ${growthMaterialList(MONSTER_GROWTH_RECIPES.golden)} for racing; use the same counts of Power and take +2 ATB for battle.`, keyInfusions: 'Learns Armor Breaker at Lv. 40 and has native red-locked Critical: Tetradefense. Golden has Marathoner and can use Lightning Bolt with racing strategy 2. Use Buccaboo Lv. 20 if the race screen shows B Stamina and you want to raise it with Magic +20%.' },
  { id: 'mon-purple-chocobo', name: 'Purple Chocobo', role: 'SYN', location: 'Bresha Ruins 300 AF (try the northwest riding chocobo area) or Bresha Ruins 100 AF (Echoes of the Past)', tameRateNote: '15% base tame chance; Battlemania can help find it', growthBuild: 'All-Mana with +3 ATB and +1 SYN Bonus. Optionally stop at Lv. 98 to avoid adding Veil to its AI’s spell choices.', keyInfusions: 'Native red locks are Critical: Protect and Augment Maintenance II. Passive options: Auto-Haste, Auto-Tetradefense, Magic +35%, Auto-Bravery, Auto-Faith and First Strike. Teach Faithga with Sahagin Prince 45, Enfire with Amanojaku 1, and Enthunder/Enfrost with Oannes 20. Enaero is native; Boon takes 99 total SAB donor levels. Auto buffs need it in the active opening paradigm.' },
  { id: 'mon-yakshini', name: 'Yakshini', role: 'SYN', location: 'Vile Peaks 010 AF', tameRateNote: '15% base tame chance', growthBuild: 'Lv. 70; use Mana, with Potent at Lv. 11 and 21 to optimize Magic, or choose Vitality for more HP. Choose +3 ATB or +1 ATB/+2 SYN Bonus.', keyInfusions: 'Native red lock: First Strike. Passive options include Auto-Haste, Auto-Tetradefense, HP, Magic and Feral Speed II. Protectga, Shellga, En-spells and Boon (99 total SAB donor levels) are role skills. Fanatical Dance is its own party-wide buffing Feral Link.' },
  { id: 'mon-green-chocobo', name: 'Green Chocobo', role: 'MED', location: 'Yaschas Massif 100 AF (Pass of Paddra — rare spawn)', tameRateNote: '15% base tame chance; Battlemania can help find it', growthBuild: 'All-Mana, +3 ATB and +1 MED Bonus. Stop at Lv. 98 if you do not want Bonus CP competing for a passive slot at Lv. 99.', keyInfusions: 'Keep red-locked Improved Cure II and Critical: Faith. Add Critical: Haste/Tetradefense/Bravery, HP +30%, Magic +35% and Feral Speed II (8 passives including red locks). Use the last two slots for options such as native Resist Physical +36% and Resist Magic +36% from Mewmao 23. Blue Chocobo 45 teaches Esuna/Esunada; Curaja takes 99 total SEN donor levels, for example six Lv. 17 Pulsework Knights.' },
  { id: 'mon-lightning-com', name: 'Lightning (Knight of Etro)', role: 'COM', location: 'DLC: Requiem of the Goddess. Five-star Caius to reach the second fight; five-star Chaos Bahamut with Lightning at Lv. 9 or lower to recruit her.', tameRateNote: 'Guaranteed at the required rating and level. Select a lower earned level if needed; close the DLC gate to replay.', growthBuild: 'As an ally, all-Power to Lv. 13; starts with 6 ATB and cannot add more.', keyInfusions: 'Three red locks: Uncapped Damage, Immovable MAX and Enhanced Commando. Add HP +30%, Strength +35%, Role Resonance, Feral Speed II, Siphon Boost II, Chain Bonus Boost II and Attack: ATB Charge II. For both +36% resistances, replace Feral Speed II and Chain Bonus Boost II rather than adding two more passives.', isDlc: true },
  { id: 'mon-lightning-rav', name: 'Lightning (Coliseum)', role: 'RAV', location: 'DLC Coliseum ??? AF: Operation XIII-2. Defeat Amodar before Lightning in the duo phase.', tameRateNote: '7% base crystal roll if Lightning is defeated last', growthBuild: 'Lv. 13, 6 ATB from the start. All-Potent for a hybrid, all-Mana or all-Power for specialization. Elemental strikes and Blitzes plus Thundaga are native; infuse other upper-tier spells as needed.', keyInfusions: 'Red lock: Attack: ATB Charge II. Yellow-lock HP +30%, both +36% resistances, Role Resonance, Quick Stagger, Feral Speed II, Siphon Boost II and Chain Bonus Boost II. Leave the tenth passive slot for either Strength +35% or Magic +35%; preview donor combinations so other high-ranked passives do not displace the build.', isDlc: true },
  { id: 'mon-valfodr', name: 'Valfodr', role: 'RAV', location: 'DLC Coliseum ??? AF: Snow’s Story. The first Snow win leads into Lv. 1; later wins advance the ladder until Lv. 99, which is repeatable.', tameRateNote: 'Boss capture odds: Lv. 1/15 0%, Lv. 45 2%, Lv. 70 5%, Lv. 99 100%. Unique recovery crystals drop separately (reported 3% common / 3% rare per level — not confirmed across all guides). To revisit a spent lower tier for a recovery drop, use a pre-win save or close the DLC gate and replay the ladder.', growthBuild: 'Raise the recruited ally to Lv. 99 with Mana-focused materials, +3 ATB (6 total) and +1 RAV Bonus.', keyInfusions: 'Keep red-locked Weak Spot; add HP +30%, Magic +35%, Resist Physical +36%, Role Resonance, Quick Stagger, Feral Speed II, Siphon Boost II, Chain Bonus Boost II and Attack: ATB Charge II. Fel spells are native; teach Vigor with 99 total COM donor levels if wanted.', isDlc: true },
];
