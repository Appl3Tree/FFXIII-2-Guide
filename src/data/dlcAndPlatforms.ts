import type { DlcEntry } from '../types/guide';

const consoleDlc = 'Paid PS3 / Xbox 360 add-on; also sold for Xbox backward compatibility.';
const episodeAccess = 'Windows: clear the main story, save after the credits, then return to the Historia Crux. Console: install the add-on; available once you reach the Crux in Episode 2.';

function coliseumChallenge(challenge: string): string {
  return `Historia Crux → far-left Coliseum – ??? AF → speak to the Arbiter of Time in the arena → “${challenge}”. Windows: after the main story clear; console: from Episode 2 with the add-on installed.`;
}

export const DLC_INVENTORY: DlcEntry[] = [
  // Three story scenarios. The two Valhalla fights are not separate Enemy Reports.
  {
    id: 'dlc-sazh',
    title: 'Sazh: Heads or Tails?',
    kind: 'Story Scenario',
    pcIncluded: true,
    consoleAvailability: consoleDlc,
    unlockAccess: `Select Serendipity – ??? AF at the far-left end of the Historia Crux; use the Heads or Tails? node, not the main-story casino. ${episodeAccess}`,
    beats: [
      { title: 'Step 1 — Get 10,000 starting coins and save', text: 'No battles or Paradigm Pack. From the plaza enter the Hall of Gaming and speak to the Casino Owner for 10,000 starting Casino Coins (if you go bust early, he will top you back up a limited number of times). Save manually before wagering. Slot machines do not award Fortune Medals, and if you want Chocolina’s optional chocobo chick scenes, finish them before handing in 30 Fortune Medals.' },
      { title: 'Step 2 — How to play and win Chronobind', text: 'Chronobind uses a 13-spot clock (Ace = 1, Jack = 11, Queen = 12, King = 13; suits do not matter) with 1,000 / 10,000 / 100,000 buy-ins. Showdown order: highest number wins, except (1) a card matching the clock hand’s current spot beats higher cards, and (2) an Ace (1) beats both a King (13) and a clock-hand match. Tied high cards leave the hand in place and Charge every player’s wager once per tied card; otherwise the showdown winner moves the hand clockwise or counterclockwise by their card’s value, and passing or landing on 13 also Charges every wager. If nobody cashes out, each player binds 1 coin per card played onto that number (up to 4 coins). Landing the hand on an occupied Bind Point lets you Clock Out for 1, 2, 3 or all 4 of each opponent’s four wager stacks (25% / 50% / 75% / 100% of their pot) plus all coins bound on the clock. Play ends as soon as the first player busts (faster than Poker), awarding 2× buy-in and 5 Fortune Medals if you hold the most chips at the table (plus 1-medal bonuses for first play, Ace wins, streaks and 4-stack Full Binds). Winning tips: dump weak low pairs on turns 1–2 before Bind Points build, always Clock Out on rich spots, target the lowest-chip player when you are in first place, and use the Ace/Queen loop (moving +1 with Ace and +12, effectively −1, with Queen) to hop off and right back onto a stacked Bind Point.' },
      { title: 'Step 3 — How to win Serendipity Poker & fast 30-medal grind', text: 'Serendipity Poker is standard Texas Hold ’Em against three AI opponents (1,000 / 10,000 / 100,000 buy-ins); busting all three opponents pays 5 Fortune Medals plus their chips, with 1-medal bonuses for first play, streaks, bluffs and All-In wins. For the fastest 30 Fortune Medals, sit at the 1,000-coin table and open with All-In: low-stakes AI folds frequently, awarding 1 Fortune Medal per All-In win. Watch table types—cautious opponents auto-fold to a 4× Raise after the first three shared cards, while aggressive bluffers call All-Ins so trap them only with strong hands. Leave the table to collect medals, save profitable runs, and reload heavy losses.' },
      { title: 'Step 4 — Optional chicks: Haughty, Sloth and Wrath', text: 'Before handing in 30 Fortune Medals, talk to Chocolina in the Mystic’s Chamber (leftmost building) and return each chick for the next clue. Haughty: right of the Chocobo Racing entrance; compliment its feathers (Square / X). Sloth: south of the plaza roulette wheel outside the casino entrance; say “Come with me!” (Square / X) on the first try for 500 coins. Wrath (“Mayhem” on the clue menu): chase and catch it across Racing → Hall of Gaming → Balcony → Racing until it gives in.' },
      { title: 'Step 5 — Open the Lovebird and Conniving clues', text: 'After returning Wrath, ask Chocolina for more tips. If she has nothing new yet, play hands at Poker or Chronobind in the Hall of Gaming, then check back. Hands you already played earlier can count; exact medal thresholds are not confirmed across guides, so you do not need a fresh session if both clues already appear.' },
      { title: 'Step 6 — Find Neid, Luxuria and Greed', text: 'Neid & Luxuria: speak to Luxuria on the plaza roulette wheel, carry her letter to Neid by the entrance, then guide Luxuria from the racing entrance back to Neid. Greed: at the table of three chicks in the Hall of Gaming (Greed, Acedia and Faulheit), choose Greed (Square / X). Back at Chocolina, answer “The green-colored Sloth” for a bonus Fortune Medal and her backstory scene.' },
      { title: 'Step 7 — Turn in 30 medals & recruit Sazh', text: 'Give the Casino Owner 30 Fortune Medals to finish the episode and recruit Sazh (SYN; Cold Blood). Chronobind and Serendipity Poker stay exclusive to this Sazh ??? AF node (they do not appear in Serah and Noel’s main-game Serendipity), though you can re-enter anytime to play using your shared Casino Coins. After clearing, check behind the card-hall counter for the optional seventh chick (Glutton). Casino Coins carry into the main game, but the owner’s grant and DLC table winnings do not count toward Serendipitous. Close the Sazh gate to replay or recover an infused Sazh.' },
    ],
    tags: ['dlc', 'platform-specific'],
  },
  {
    id: 'dlc-lightning',
    title: 'Lightning: Requiem of the Goddess',
    kind: 'Story Scenario',
    pcIncluded: true,
    consoleAvailability: consoleDlc,
    unlockAccess: `Choose the separate Valhalla – ??? AF tile in the Historia Crux. ${episodeAccess} This episode spoils the ending; finish the main story first even on console.`,
    referenceTable: {
      title: 'Lightning Solo Progression (Levels 0–10, CP & Role Unlocks)',
      caption: 'CP accumulates automatically on both wins and losses (on defeat: seconds survived ÷ 3, capped at 100 CP; winning Chaos Bahamut grants 10,000 CP and opens Lv. 0 + Lv. 10). Select Lv. 5–9 before starting to earn the Knight of Etro crystal; Lv. 10 cannot drop the crystal.',
      headers: ['Lv.', 'CP', 'HP', 'STR / MAG', 'ATB', 'Unlocks & Role Notes'],
      rows: [
        ['0', '0', '15,000', '1,150', '4', 'Post-clear challenge level · Attack/Ruin/Launch (Paladin), Thunder (Mage), Galestrike (Shaman), Immortality (Knight)'],
        ['1', '0', '20,000', '1,250', '4', 'Starting level · adds Smite & Scourge (Paladin)'],
        ['2', '40', '25,000', '1,250', '5', '+1 ATB segment (5 total)'],
        ['3', '150', '31,000', '1,250', '5', 'Unlocks Conjurer role + Mighty Guard (5 ATB: Protect, Shell, Vigilance, Veil)'],
        ['4', '250', '37,000', '1,350', '5', 'Thundara (Mage, 2 ATB) & Windstorm (Shaman, 2 ATB)'],
        ['5', '330', '43,000', '1,350', '5', 'Aura (Conjurer, 5 ATB: Haste, Bravery, Faith) — recommended 5★ sweet spot'],
        ['6', '570', '49,000', '1,350', '5', 'Unlocks Sorcerer role + Chaos (5 ATB: 6 debuffs); Blitz & Ruinga (Paladin, 4 ATB)'],
        ['7', '730', '55,000', '1,500', '5', 'Thundaga (Mage, 4 ATB) & Bladestorm (Shaman, 4 ATB)'],
        ['8', '970', '75,000', '1,850', '6', '+1 ATB segment (6 total)'],
        ['9', '1,290', '120,000', '2,400', '6', 'Huge stat jump — highest level still eligible for Knight of Etro crystal'],
        ['10', '1,690', '999,999', '9,999', '6', 'Max stats — story clear only (cannot unlock Knight of Etro crystal)'],
      ],
    },
    beats: [
      { title: 'Step 1 — Learn the 6 exclusive roles & solo CP curve', text: 'Your main-game gear and monsters do not carry over; every fight (even a loss) banks solo CP toward Levels 1–10, and you can dial Lightning’s level down before starting for a bigger score bonus. Learn all six roles: Paladin (physical/Ruin offense & Launch), Shaman (Wind strikes that slow chain decay and speed ATB), Mage (Lightning spells that push chain quickly), Knight (heavy guard plus 1-ATB Immortality for full damage/debuff immunity), Conjurer (Lv. 3; slow ATB — Mighty Guard and Aura cancel each other out, so never try to stack both), and Sorcerer (Lv. 6; slow ATB — Chaos lands six debuffs at once). There is no Medic role: you get 5 Potions and 1 Elixir per run (restocked whenever an attempt ends, but shared across both phases—save the Elixir for Phase 2) plus light healing from Legion of One.' },
      { title: 'Step 2 — Phase 1: Caius Ballad (stance-by-stance plan)', text: 'Open in Conjurer for Aura (or Mighty Guard while leveling below Lv. 5) using a full ATB bar. Caius cycles three stances: (1) Commando (resists physical) — watch for his finger snap 1–2 seconds before Blast Wave, Inferno or sub-50% Ultima; hover Knight, shift in and queue Immortality, watching for double/triple Blast Waves before leaving guard, and poke between hits with Paladin Ruin + Mage Thunder. (2) Ravager (resists magic) — interrupt-heavy combos; push with Paladin + Shaman wind, shift to Knight on Graviton to block Giga-Graviton, and fire Legion of One if launched. (3) Medic — he stops attacking to heal heavily; rush Stagger with Shaman/Mage (+ Paladin to steady chain) and Launch him to break healing. At stagger, Launch, cast Chaos (Lv. 6+) and Aura, build chain past 550% with Mage/Shaman (or Legion of One), and finish with Paladin attacks into Smite. You MUST score 5★ here or the run ends before Phase 2.' },
      { title: 'Step 3 — Phase 2: Chaos Bahamut (Standard & Gestalt forms)', text: 'In Standard form, read its resistance banner: against Resist Wind use Mage Lightning + Paladin Ruin; against Resist Lightning use Shaman Wind + Paladin Attack, shifting to Knight whenever it swoops in for double swipes. Once chain builds, Metamorphosis shifts it into flying Gestalt form: keep Knight highlighted and pop Immortality for both Obliterating Breath (heavy hit + Launch) and Megaflare. After Megaflare it reverts to Standard form and pauses briefly—use that opening to refresh Aura before stagger, build chain with the non-resisted element, fire Legion of One, and unload Paladin Smite/Scourge.' },
      { title: 'Step 4 — 5★ scoring, Elixir trick & Knight of Etro crystal', text: 'Your 5★ rating depends on clear time, remaining HP percentage and level bonus: if Lightning is below 100% HP near the end of Phase 2, pop your saved Elixir right before the killing blow to lock in full-HP points. Any Chaos Bahamut win clears the episode, plays the extra epilogue scene and unlocks Lv. 0 and Lv. 10, while a 5★ win on Chaos Bahamut at Lv. 9 or lower recruits Lightning (Knight of Etro — COM; Legion of One, Uncapped Damage to 999,999). If you beat it at Lv. 10 or miss 5★, dial down to Lv. 5–9 and retry. Close the Valhalla gate to reset and reclaim her crystal if infused.' },
    ],
    tags: ['dlc', 'postgame', 'platform-specific'],
  },
  {
    id: 'dlc-snow',
    title: 'Snow: Perpetual Battlefield — The One You Love',
    kind: 'Story Scenario',
    pcIncluded: true,
    consoleAvailability: consoleDlc,
    unlockAccess: coliseumChallenge('The One You Love'),
    warning: 'Save before accepting Snow’s challenge if you want to retry the Lv. 1 reward. The second fight begins automatically on the first clear.',
    clearLabel: 'Record the episode clear after both fights',
    beats: [
      { title: 'Set the Snow and Lv. 1 deck before accepting', text: 'Snow has 9,999,999 HP, 500% Stagger, 100% normal affinities and immunity to Poison/Pain/Fog. Put Noel in the lead with Provoke or Challenge. Pack Silver Chocobo (SEN), Chichu (COM) and Cloudburst (RAV) or equivalents; carry Wound Potions and Remedies. In Serah / Noel / monster order use SAB/SYN/SEN to buff and debuff, RAV/COM/SEN to hold chain, RAV/RAV/RAV to stagger, COM/COM/COM for damage and adds, MED/MED/SEN to heal, and RAV/SEN/COM (or SEN/SEN/SEN Tortoise) to manage Snow’s Energy.' },
      { title: 'Reset Snow’s Energy before MAX Energy! Sovereign Fist', text: 'Hitting the same target repeatedly builds Snow’s Energy. At 200%–300% Energy, use either verified reset: (1) have a different Sentinel (Noel if he is hitting your monster) use Provoke or Challenge to swap targets until “Time to chill.” appears, OR (2) shift into Tortoise (SEN/SEN/SEN) and stop attacking until “Time to chill.” triggers on its own, resetting Energy and stripping his buffs. Reset him before he reaches MAX Energy!, where he turns Provoke-immune and unleashes Sovereign Fist for massive Wound damage. Dispel “Here we go!” buffs, apply Imperil, Deprotect and Deshell, Launch at 500% stagger and juggle him in COM/COM/COM so he cannot land and rebuff.' },
      { title: 'Check Snow’s result', text: 'Snow (SEN; Sovereign Fist, 6 ATB) is a 30% base crystal roll, not the story clear reward. His spoils include Vitality Crystal ×2 (25% reported) and rare Snow’s Bandanna (10% reported; one guide lists 3%). The first Valfodr bout follows automatically without another challenge selection.', enemyIds: ['bestiary-dlc-22'] },
      { title: 'Valfodr, Level 1 (5,172,000 HP)', text: 'Defeat the three summoned Leyaks before they keep buffing him; Dispel existing buffs, apply Deprotect and Deshell and stagger him at 300% before switching to Commandos. Check Valfodr and Leyak only after defeating them. Leyak or Rangda can drop from Valfodr’s victory spoils, not a normal capture roll on the adds. After this win, the Arbiter of Time offers separate Snow rematches and the rest of the ladder.', enemyIds: ['bestiary-dlc-01', 'bestiary-dlc-06'] },
    ],
    tags: ['dlc', 'postgame', 'platform-specific'],
  },

  // Six standalone opponent packs. On current versions the Arbiter runs the challenge menu.
  {
    id: 'dlc-omega',
    title: 'Bringer of the End — Omega',
    kind: 'Coliseum Opponent',
    pcIncluded: true,
    consoleAvailability: 'Paid console “Opponent: Omega” add-on; also offered as a launch promotion.',
    unlockAccess: coliseumChallenge('Bringer of the End'),
    beats: [
      { title: 'Optional supply sphere', text: 'The DLC arena is the far-left ??? AF tile, not the Year Unknown story visit for the White Hole Gem. Optional supply cube by the DLC entrance: Hope’s Message (New Bodhum 700 AF, Moogle Hunt at the large west rock in Town Square) opens it for five each of the Power, Mana and Vitality Crystals and Generators.' },
      { title: 'Set a Wave Cannon & Lightning deck before the fight', text: 'Omega has 882,500 HP and takes 200% damage from Lightning. Pack a durable SEN (Silver Chocobo) and a COM (Chichu). In Serah / Noel / monster order set SAB/SYN/SEN to dispel and buff, RAV/COM/SEN and RAV/RAV/RAV (Thunder spells) for chain and Rampage, MED/MED/SEN to heal, SEN/SEN/SEN (Tortoise) for Wave Cannon, and COM/COM/COM for Overheat. Bring Remedies, Wound Potions and Phoenix Downs.' },
      { title: 'Phase 1 → Overheat → Phase 3 Rampage (<35% HP)', text: 'Normal mode (Operation Ω): Omega is unstaggerable and immune to Deprotect, Deshell, Imperil and Poison (Slow, Debrave, Defaith and Dispel still work); maintain Protect/Shell/Vigilance while chipping with Thunder. Watch the charge warnings (50% → 99% → 120%) and shift into Tortoise by “Charging Power: 120%” to absorb Wave Cannon. Right afterward Omega Overheats—its stagger drops to 100% (instant stagger) and Deprotect, Deshell and Imperil stick; heal, debuff and unload Commandos until Pilebunker ends stagger with Launch + Wound. Below 35% HP it turns red and Rampages: it no longer overheats, sprints away from melee attackers, and takes 200% Physical, Magical and Lightning damage—switch to ranged RAV/RAV/RAV Thunder spells and heal through Accelerator + Wave Cannon to finish it.' },
      { title: 'Check the fight and random crystal roll', text: 'Omega (COM; Wave Cannon) has a 10% base capture chance (one guide lists 7%); repeat the match as needed. Monster Collector and a high-synch Feral Link landing the killing blow improve crystal rolls. If you train Omega, infuse Attack: ATB Charge II and Siphon Boost II to offset its innate Leadenstrike ATB slowdown. Power Generator (33% reported) and rare Kaiser Knuckles (8% reported) are separate drops.', enemyIds: ['bestiary-dlc-15'] },
    ],
    tags: ['dlc', 'postgame'],
  },
  {
    id: 'dlc-op132',
    title: 'Operation XIII-2 — Lightning & Lt. Amodar',
    kind: 'Coliseum Opponent',
    pcIncluded: true,
    consoleAvailability: consoleDlc,
    unlockAccess: coliseumChallenge('Operation XIII-2'),
    beats: [
      { title: 'Set a deck that can tank both fighters', text: 'Bring a SEN and a strong COM with Launch. Equip fast ATB weapons and pack Remedies or Unicorn Horns (for Amodar’s Pain/Fog/Slow/Wound grenades). In Serah / Noel / monster order set SAB/SYN/SEN for ailments and buffs, RAV/COM/SEN for chain retention, RAV/RAV/SEN for buildup, COM/COM/COM for a focused stagger burst, MED/MED/SEN for recovery and SEN/SEN/SEN for finishers.' },
      { title: 'Choose which opponent to defeat last', text: 'Use fire, ice or wind on solo Lightning; around 80–85% HP the fight restarts with both opponents. Pick which crystal you want before attacking: only the last survivor yields its crystal and spoils. For Lightning (RAV), defeat Amodar first; for Amodar (COM), defeat Lightning first on a separate win.' },
      { title: 'Handle the duo and Limit Breach', text: 'Keep Vigilance and Veil up and cleanse Amodar’s grenades immediately. Focus only the first kill: Poison/Imperil for Amodar, Deprotect/Deshell for Lightning. Strip removable buffs before the first opponent falls, then Launch at stagger and alternate COM queues to keep them airborne. Once one falls, the survivor triggers Limit Breach (undispellable buffs + signature attack): guard Army of One (Lightning) or Iron Bear Claw (Amodar) in Tortoise, heal, and finish.' },
      { title: 'Record both opponents and check the last drop', text: 'Eligible last kill: Lightning (RAV; Army of One) or Amodar (COM; Iron Bear Claw), 7% base each. Aim a high-synch Feral Link at the last opponent. Rare gear likewise follows kill order: Lightning Cross or Sergeant’s Badge.', enemyIds: ['bestiary-dlc-20', 'bestiary-dlc-21'] },
    ],
    tags: ['dlc', 'postgame'],
  },
  {
    id: 'dlc-nabaat',
    title: 'A Study in Elegant Death — Jihl Nabaat',
    kind: 'Coliseum Opponent',
    pcIncluded: true,
    consoleAvailability: consoleDlc,
    unlockAccess: coliseumChallenge('A Study in Elegant Death'),
    beats: [
      { title: 'Defeat the summons before Sacrifice Pawn (and force a backfire)', text: 'Nabaat has 781,000 HP, 500% Stagger and 50% Physical/Magic resistance. Defeat each summoned troop type yourself for its optional Enemy Report, using Wide Ruinga or Blitz before Sneer → Sacrifice Pawn. Priority order: PSICOM Wardens heal her 99,999 HP each if absorbed; Nightblade Pumas inflict party-wide Daze; Azure Behemoths upgrade her finisher to Malicious Surge if two are absorbed—and wiping all Azure Behemoths before Sacrifice Pawn makes the move backfire for 25% of Nabaat’s max HP (down to a 10% floor). Guard Sadistic Surge / Malicious Surge with Tortoise and keep Remedies and Phoenix Downs ready.', enemyIds: ['bestiary-dlc-10', 'bestiary-dlc-11', 'bestiary-dlc-12'] },
      { title: 'Win against the summoner', text: 'Between waves, maintain the chain with COM/RAV/SEN and raise it with RAV/RAV/SEN. Strip Protect/Shell, apply Deprotect/Deshell and launch her at 500% stagger, then switch to COMs before the next wave. Repeat for Nabaat (SAB; Sadistic Surge, Poisonga), 10% base chance. Mana Crystals and rare Colonel’s Glasses are separate spoils.', enemyIds: ['bestiary-dlc-19'] },
    ],
    tags: ['dlc', 'postgame'],
  },
  {
    id: 'dlc-ultros',
    title: 'Uninvited Invertebrate — Ultros & Typhon',
    kind: 'Coliseum Opponent',
    pcIncluded: true,
    consoleAvailability: consoleDlc,
    unlockAccess: coliseumChallenge('Uninvited Invertebrate'),
    beats: [
      { title: 'Reach the two-opponent phase & punish Motivation Lost', text: 'Use Fire or Lightning on Ultros (892,800 HP) until half HP. He returns at full HP alongside Typhon (3,720,000 HP, debuff-immune except Curse while motivated). Focus Typhon—dropping Ultros below 40% makes Typhon cast a full Renew. Guard Snort (50% Wound + Dispel + Daze) and sub-60% Fireball with Tortoise, and bring Remedies + Wound Potions. Build Typhon’s chain near 300%; when Typhon loses all buffs or hits 180 seconds, “Motivation Lost” inflicts eight debuffs on him (including Deprotect, Deshell, Imperil, Pain and Fog; you can also stagger Ultros at 200% so he cannot cleanse Typhon), opening a huge Cerberus burst window.' },
      { title: 'Win and finish the prompts', text: 'Typhon (COM; Snort) is a 15% base crystal roll. After Typhon falls, complete every Cinematic Action prompt for the guaranteed Ultros crystal (SYN; Octopus Ink). Direction and button sequence: →, confirm, →, ←, cancel, →, cancel, mash cancel, →, cancel (PS3 Cross/Circle; Xbox A/B; use your displayed keys on PC). Missing the Perfect bonus means replaying the match for Ultros.', enemyIds: ['bestiary-dlc-13', 'bestiary-dlc-14'] },
    ],
    tags: ['dlc', 'postgame'],
  },
  {
    id: 'dlc-pupu',
    title: 'Take Me to Your Leader — PuPu & UFO',
    kind: 'Coliseum Opponent',
    pcIncluded: true,
    consoleAvailability: consoleDlc,
    unlockAccess: coliseumChallenge('Take Me to Your Leader'),
    beats: [
      { title: 'Bring the UFO down (3,534,200 HP)', text: 'Use Cerberus-Wide and manual Ruinga/Blitz to thin the PuPus that the UFO heals (Potion) and replaces (Ejection) every 30 seconds. Keep COM hits on the ship to hold its chain, then use RAVs to reach 300% stagger; it crashes to ground level during stagger and all PuPus panic and stop attacking, letting your COMs unload safely on the UFO.', enemyIds: ['bestiary-dlc-18'] },
      { title: 'Clear the Abandon Ship & Meteor wave', text: 'Heal before the finishing blow: killing the UFO triggers Abandon Ship (heavy crash damage → guard with Tortoise) and releases a final wave of ten PuPus. Switch to Wide area attacks immediately and guard when “Rain down, wayward stars!” warns of Meteor (~4,000 party-wide damage). Bring Wound Potions and do not rely on Provoke for the final wave. PuPu (MED; Items Please!) has one 10% base crystal roll per clear, not one per alien. PuPu is also a repeatable rare Elixir farm (0.5% reported); the UFO cannot join.', enemyIds: ['bestiary-dlc-17'] },
    ],
    tags: ['dlc', 'postgame'],
  },
  {
    id: 'dlc-gilgamesh',
    title: 'Clash on the Big Bridge — Gilgamesh',
    kind: 'Coliseum Opponent',
    pcIncluded: true,
    consoleAvailability: consoleDlc,
    unlockAccess: coliseumChallenge('Clash on the Big Bridge'),
    beats: [
      { title: 'Set two-phase offense and guard', text: 'Combined HP is 10,999,998 (999,999 gun form + 9,999,999 sword form). Use a high-damage COM (Chichu), fast RAV (Cloudburst with Enfrost or Lightning) and durable SEN (or Goblin Chieftain for fast Feral Link buffs). Pack Wound Potions, Phoenix Blood, Phoenix Downs and Remedies/Painkillers/Mallets. Set SAB/SYN/COM for setup, RAV/COM/RAV for chain, COM/COM/COM for burst, COM/COM/SEN for safe chip damage, MED/MED/SEN for recovery and SEN/SEN/SEN (Tortoise) for finishers.' },
      { title: 'Phase 1 (Firearms) → Phase 2 (Six-Sword Stances)', text: 'Round 1 (999,999 HP, unstaggerable): apply Poison and burn with COM/RAV while guarding sub-85% Rocket Launcher. Round 2 (9,999,999 HP, 255% Stagger, Wound-immune, 50% resist all until staggered): watch his sword tells—Muramasa heals him for 150% of damage dealt, Zantetsuken and Death Claw deal 50% Wound (100% Wound if Death Claw follows Vendetta), and Eerie Soundwave inflicts Pain/Fog/Curse. Buff before 255% stagger; once his swords shatter, apply Deprotect, Deshell and Imperil (30% res while staggered), push chain with Ravagers and unload Cerberus. Weapon Regen cleanses debuffs and restores 999,999 HP (10%) when stagger ends, so your burst must exceed 1 million per cycle.' },
      { title: 'Skip Divider (two-stagger trick) or guard it in Tortoise', text: 'Below 45% HP (4.5M), Enhance Power permanently boosts his stats and triggers Divider (3-hit cinematic Dispel + 30s Daze). Fast two-stagger trick: stop damage on stagger #1 around 4.6M HP (just above 4.5M), let Weapon Regen heal him to ~5.6M, then kill him cleanly in stagger #2 before Enhance Power or Divider ever fires. If he does hop back and strafe for Divider, shift to Tortoise before the cinematic locks input. Slower fallback if your damage cannot outpace Weapon Regen: stay in COM/COM/SEN and let the chain reset below 255% so he never heals. Only Round 2 can recruit Gilgamesh (COM; Divider, 50% all resistances), 25.15% base; Power Crystals ×5 (40% reported) and rare Genji Glove (15% reported) are separate spoils.', enemyIds: ['bestiary-dlc-16'] },
    ],
    tags: ['dlc', 'postgame'],
  },
  {
    id: 'dlc-valfodr',
    title: 'No Mercy for the Judged — Valfodr’s remaining bouts',
    kind: 'Coliseum Opponent',
    pcIncluded: true,
    consoleAvailability: 'Included in Snow: Perpetual Battlefield; no separate add-on.',
    unlockAccess: 'Historia Crux → far-left Coliseum – ??? AF. Win “The One You Love” to fight Lv. 1 in the same visit. After winning Lv. 1, talk to the Arbiter of Time and select “No Mercy for the Judged” for each next bout. Win to advance through 15, 45, 70 and 99.',
    warning: 'Save before accepting a lower-tier bout. A win advances the ladder even if the capture or item does not drop. Reset the DLC Coliseum gate and beat Snow again to restart; Lv. 99 remains repeatable.',
    clearLabel: 'Record the Lv. 99 ladder clear',
    referenceTable: {
      title: 'Valfodr Lv. 1–99 Ladder Breakdown (HP, Summons & Crystal Drops)',
      caption: 'All five tiers share 300% Stagger and 80 Chain Resistance. Unique monster crystal drops are separate victory spoils from Valfodr (3% common / 3% rare reported; not tame rolls on adds).',
      headers: ['Tier', 'HP', 'Affinities', 'In-Battle Summons', 'Valfodr %', 'Unique Crystal Spoils (Reported)'],
      rows: [
        ['Lv. 1', '5,172,000', '100% all', '3× Leyak (every 60s)', '0%', 'Leyak (3%) / Rangda (3%)'],
        ['Lv. 15', '6,896,000', '100% all', '2× Golden Chocobo (every 180s)', '0%', 'Silver Chocobo (3%) / Golden Chocobo (3%)'],
        ['Lv. 45', '7,758,000', '100% all', '3× Cactuarama (<80% HP, heal/cleanse)', '2%', 'Cactuarama (3%) / Cactuarina (3%)'],
        ['Lv. 70', '8,620,000', '50% Phys/Mag · 100% Elem', '3× Chichu (<80% HP, every 30s)', '5%', 'Nanochu (3%) / Chichu (3%)'],
        ['Lv. 99', '15,516,000', '50% Phys/Mag & all Elem', 'None (solo superboss)', '100%', 'Gigantuar (3%) / Twilight Odin (3%)'],
      ],
    },
    beats: [
      { title: 'Set a ladder deck with an elemental Wide shift', text: 'Bring a trained COM (Chichu), durable SEN (Snow, Silver Chocobo or Pulsework Gladiator) and a Synergist with Enfire (Yakshini infused from Amanojaku Lv. 1, or Sazh). In Serah / Noel / monster order use SAB/SYN/SYN for Dispel and buffs, RAV/COM/SEN for safe pressure, RAV/RAV/SEN to build chain, COM/COM/COM (Wide for adds) for damage, MED/MED/SEN for recovery and Tortoise for finishers. Stock Wound Potions and Remedies. Clear adds yourself for their reports before killing the boss; apply Deprotect, Deshell and Imperil and push toward 300% stagger when he is alone.' },
      { title: 'Level 15 — Golden Chocobos (6,896,000 HP)', text: 'Kill the two Golden Chocobos first so Supersonic Wave cannot keep applying Daze and defenses-down. Cleanse ailments and start building Valfodr’s chain. When Divine Trigger powers his gun up later, keep your Sentinel out between stagger windows.', enemyIds: ['bestiary-dlc-02', 'bestiary-dlc-09'] },
      { title: 'Level 45 — Cactuarama healers (7,758,000 HP)', text: 'Below 80% HP, waves of three Cactuaramas arrive to heal and cleanse Valfodr. Use Enfire and Wide COM attacks to clear them immediately, then refresh Deprotect and Deshell. Guard Bolverk in Tortoise and heal before pushing another stagger.', enemyIds: ['bestiary-dlc-03', 'bestiary-dlc-08'] },
      { title: 'Level 70 — Chichu waves (8,620,000 HP)', text: 'Valfodr now halves Physical and Magic damage while remaining normal to elements. Keep Veil up and wipe each 3× Chichu wave (<80% HP) with En-element Wide attacks before they exploit Bravega. Cleanse after Deprotega and shift to Tortoise for Bolverk and sub-20% Gagnrath (defense-piercing Launch + 33% Wound). Use Wound Potions before resuming chain buildup.', enemyIds: ['bestiary-dlc-04', 'bestiary-dlc-07'] },
      { title: 'Level 99 — Solo superboss, no summons (15,516,000 HP)', text: 'Highest HP in FFXIII-2, halving all Physical, Magic and Elemental damage, with no summoned allies. Open immediately in Tortoise for Divine Awakening → Ultima. Keep Vigilance and a Sentinel up against Cursega, Slowga, Firaga/Thundaga and Bolverk, using Cerberus only when healthy during 300% stagger. Below 60% HP, Dispel his Haste, Bravery and Faith right away and shift into Tortoise whenever his eyes light up for Gagnrath or 6-hit area Quasar (Launch + Wound). Recover with MED/MED/SEN and Wound Potions before the next cycle.', enemyIds: ['bestiary-dlc-05'] },
      { title: 'Recruitment and lower-tier farming', text: 'Valfodr (RAV; Gagnrath, learns all four Fel- abilities and Weak Spot; highest Magic Ravager in the game) base capture rate by level: 0% / 0% / 2% / 5% / 100% if you do not already own him. His separate victory spoils can recover unique crystals (3% common / 3% rare reported): Lv. 1 Leyak/Rangda; 15 Silver/Golden Chocobo; 45 Cactuarama/Cactuarina; 70 Nanochu/Chichu; 99 Gigantuar/Twilight Odin. Lv. 99 remains repeatable. For a lower-tier drop, save before that round so you can reload without advancing; otherwise close the DLC Coliseum gate to reset the ladder and beat Snow again.' },
    ],
    tags: ['dlc', 'postgame'],
  },

  {
    id: 'dlc-omitted-costumes',
    title: 'Omitted outfits — N7 Armor ×2, Ezio Auditore, Style and Steel',
    kind: 'Omitted Licensed Item',
    pcIncluded: false,
    consoleAvailability: 'Original console add-ons; availability varies. The Xbox DLC Bundle Pack excludes all four.',
    unlockAccess: 'Not included in stock Steam or Microsoft Store PC.',
    beats: [
      { text: 'The Mass Effect N7 Armor for Serah and Noel, Noel’s Assassin’s Creed Ezio Auditore outfit and Serah’s Style and Steel outfit are absent. Both Windows versions include Serah’s Summoner’s Garb, Beachwear and White Mage; Noel’s Battle Attire, Spacetime Guardian and Black Mage; and Mog’s A Wondrous Wardrobe. None is needed for completion.' },
    ],
    tags: ['dlc', 'platform-specific'],
  },
  {
    id: 'dlc-omitted-weapons',
    title: 'Omitted DLC weapons and Japanese promo accessories',
    kind: 'Omitted Licensed Item',
    pcIncluded: false,
    consoleAvailability: 'Original console add-ons and promotions. The Xbox DLC Bundle Pack excludes Seraphic Wing and Azrael; they are listed separately.',
    unlockAccess: 'Not included in stock Steam or Microsoft Store PC.',
    beats: [
      { text: 'The five DLC weapons are Serah’s Seraphic Wing, Genji Bow and Azrael and Noel’s Catastrophe Blade and Muramasa. The five Japanese promo accessories are Delicate Diva’s Microphone and Headphones, Delicate Goddess’s Bangle and Earring, and Stiltzkin’s Diary. None is required for trophies or fragments. The community Console Content Patch is not official DLC.' },
    ],
    tags: ['dlc', 'platform-specific'],
  },
];

const windowsDlc = 'Includes Heads or Tails?, Requiem of the Goddess and Perpetual Battlefield (Snow + all five Valfodr levels), all six standalone Coliseum packs and seven outfit packs. Episodes and matches unlock on the main-story clear save. No additional weapons, licensed outfits, Japanese promo accessories or Lost Report (a separate six-part Japanese recap video series, not a playable scenario).';

export const PLATFORM_COMPARISON = [
  {
    id: 'plat-pc-steam',
    edition: 'Steam PC (Windows)',
    achievements: '31 Steam achievements; no Platinum or DLC achievements.',
    dlcModel: windowsDlc,
    techNotes: 'The store’s XP SP2 minimum / Vista–8 recommendation describes the original game, not current Steam. Steam ended pre-Windows 10 support on January 1, 2024 and 32-bit Windows support on January 1, 2026; use 64-bit Windows 10 or 11. The game is still 32-bit, with up to 60 FPS and English/Japanese voices in the Western build. Steam Deck is Playable via Proton, not a native Linux release. Back up saves before modding: FF13NovaFix is a community option for frame pacing and Steam Cloud crashes on Steam only; follow its version-specific LAA guidance rather than blindly patching the executable.',
  },
  {
    id: 'plat-pc-ms',
    edition: 'Microsoft Store / Xbox on PC',
    achievements: '31 Xbox achievements, 1,000G; separate from the Xbox 360 / backward-compatible list.',
    dlcModel: windowsDlc,
    techNotes: 'The current Xbox PC app requires Windows 10/11 version 22H2 or later. The game listing specifically requires the DirectX End-User Runtimes (June 2010); use Microsoft’s installer if setup did not install them. Separate build with Xbox cloud saves and an in-game Quit option. The listing also confirms the XIII save bonuses are included without a prior save. FF13NovaFix does not support this build.',
  },
  {
    id: 'plat-xbox-bc',
    edition: 'Xbox One / Xbox Series X|S (Backward Compatibility)',
    achievements: '31 Xbox achievements, 1,000G; same Xbox 360 list, not the Windows list.',
    dlcModel: 'Console add-ons, not bundled with the base game. Buy the DLC Bundle Pack for all nine playable add-ons, or buy specific packs on the current Xbox console store/Xbox.com. Highlight the game → Manage game and add-ons → select and install the owned packs. Installed content appears in the Crux from Episode 2. The bundle excludes the four licensed outfits and two bows listed above.',
    techNotes: 'Xbox One X and Series X render this enhanced title at 4K; Series S at 1440p. Series X|S can run gameplay at 60 FPS with FPS Boost (Manage game and add-ons → Compatibility options). Use a digital copy on disc-less hardware. Xbox 360 cloud saves carry into the backward-compatible release, not into the native Windows game.',
  },
  {
    id: 'plat-ps3-360',
    edition: 'PlayStation 3 / Original Xbox 360',
    achievements: 'PS3: 32 trophies, including Master of Time (Platinum). Xbox 360: 31 achievements, 1,000G. No DLC trophies or achievements.',
    dlcModel: 'Install owned add-ons and enter the Historia Crux in Episode 2. The old Xbox 360 Marketplace closed July 29, 2024; use Xbox.com/current Xbox Store for listed backward-compatible add-ons and Download History on 360 for owned content. On PS3, use the regional PS3 Store where still open and pay from pre-funded wallet balance. Use a Device Setup Password for PS3 sign-in. Sony announced phased closures starting in 2026 and a July 2027 window for other markets; check your regional support notice. Owned downloads remain available for the foreseeable future.',
    techNotes: 'Original 720p rendering with a 30 FPS gameplay target. Base completion is still 160 Fragments and 212 Monster Professor Enemy Reports on all listed editions; the DLC battles and crystals are optional.',
  },
];
