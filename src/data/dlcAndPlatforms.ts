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
      { title: 'Get coins and play for medals', text: 'No battles. Talk to the owner in the Hall of Gaming for 10,000 starting Casino Coins; save before betting. If you want Chocolina’s scenes and bonus coins, talk to her before handing the owner the medals you earn. Play Serendipity Poker or Chronobind for 30 Fortune Medals; slots do not award medals. At the 1,000-coin poker table, opening all-in often forces folds; winning all-in bets and streaks award medals.' },
      { title: 'Find Haughty, Sloth and Wrath', text: 'Optional before handing them in: talk to Chocolina repeatedly in the Mystic’s Chamber. Return each chick to her for the next clue. Haughty: right of the racing entrance, compliment its feathers. Sloth: outside the casino entrance, say “Come with me!” on the first try for the 500-coin bonus. Wrath: chase and speak to it through the plaza, card hall, entrance and finally the races. Play more cards if Chocolina runs out of clues.' },
      { title: 'Find the remaining chicks', text: 'Neid and Luxuria: talk to Luxuria on the plaza roulette wheel, deliver her letter to Neid by the entrance, then bring Luxuria from the racing entrance to Neid. Greed: choose Greed at the table of three chicks in the Hall of Gaming. Back at Chocolina, answer “The green-colored Sloth” for the last medal and her cutscene.' },
      { title: 'Turn in the medal set and recruit Sazh', text: 'Give the owner 30 medals to finish and recruit Sazh (SYN; Cold Blood). After clearing, look behind the card-hall counter for the optional Glutton chick. Casino Coins can be spent in the main game, but the owner’s grant and card-game winnings do not count toward Serendipitous. Close the Sazh gate to replay or recover an infused Sazh.' },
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
    beats: [
      { title: 'Level Lightning and prepare', text: 'Fight as Lightning alone with a separate level starting at 1. Attempts grant CP even on defeat. Mighty Guard unlocks at Lv. 3, Aura at Lv. 5, and Lv. 9 is a good target for the recruit. Select Lv. 9 or lower before starting the attempt; use Chaos only if the ability is available. No Medic role: use Knight → Immortality to block big hits and save the five Potions and one Elixir for emergencies.' },
      { title: 'First solo fight', text: 'Caius: start with Mighty Guard once available; use a Paladin attack to hold the chain, then Mage or Shaman to raise it. Switch to Knight as soon as he snaps his fingers or queues a major attack. Push for stagger during his Medic stance, then launch with Paladin, raise the bonus with Shaman/Mage, and finish with Aura-boosted Paladin attacks and Legion of One. A 5★ win opens Chaos Bahamut immediately.' },
      { title: 'Second solo fight', text: 'Chaos Bahamut: use Mage’s lightning against Resist Wind and Shaman’s wind against Resist Lightning; use Knight’s Immortality for Obliterating Breath and Megaflare. Cast Aura before stagger and use Chaos during stagger if unlocked.' },
      { title: 'Check the clear and recruitment conditions', text: 'Any Bahamut win clears the episode and unlocks Lv. 0 and Lv. 10, but the Knight of Etro crystal (COM; Legion of One, Uncapped Damage) requires 5★ on Bahamut at Lv. 9 or below. If you clear it at Lv. 10 or miss the rating, select a lower earned level and retry. Close the Valhalla gate to reset the episode and reacquire the crystal if infused.' },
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
      { title: 'Build for two fights', text: 'Prepare for two battles on the first clear: Snow, then Valfodr Lv. 1. Bring a Sentinel monster (e.g. Silver Chocobo), a damage monster, Wound Potions and two different Provoke users in your deck. Start with Protect/Vigilance and a SEN tank; build chain with RAV/RAV/SEN and use MED/MED/SEN to recover.' },
      { title: 'Switch the target of Snow’s attacks', text: 'Snow powers up by hitting the same target. When “200% Energy” appears, have a different SEN (e.g. Noel if he is hitting your monster) use Provoke or Challenge until “Time to chill.” At MAX Energy he becomes immune to Provoke and Sovereign Fist can wipe the party; do not wait for that attack. Dispel “Here we go!” buffs and use Imperil, Deprotect and Deshell; launch at 500% stagger and keep him airborne with Commandos.' },
      { title: 'Check Snow’s result', text: 'Snow (SEN; Sovereign Fist) is a 30% base crystal roll, not the story clear reward. His spoils include Vitality Crystals and rare Snow’s Bandanna. The first Valfodr bout follows without another challenge selection.', enemyIds: ['bestiary-dlc-22'] },
      { title: 'Valfodr, Level 1', text: 'Defeat the Leyaks before they keep buffing him; Dispel existing buffs, apply Deprotect and Deshell and stagger him before switching to Commandos. Check Valfodr and Leyak only after defeating them. Leyak or Rangda can come from spoils, not a normal capture roll on the adds. After this win the Arbiter offers separate Snow rematches and the rest of the ladder.', enemyIds: ['bestiary-dlc-01', 'bestiary-dlc-06'] },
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
      { title: 'Guard Wave Cannon, then counter', text: 'Omega: keep a SEN active and attack with Thunder spells. Normally it cannot be staggered; Slow works before Overheat. Heal as charge builds and shift to Tortoise (SEN/SEN/SEN) by “Charging Power: 120%” to block Wave Cannon. Hit the overheated Omega to trigger stagger, apply Deprotect/Deshell/Imperil and deal damage with COMs; if it begins rampaging, heal and keep attacking while its defenses are down.' },
      { title: 'Check the fight and random crystal roll', text: 'Omega (COM; Wave Cannon) has a low base capture chance; repeat the match as needed. Monster Collector and a high-synch Feral Link landing the killing blow improve normal crystal rolls. Look for Power Generator and rare Kaiser Knuckles separately.', enemyIds: ['bestiary-dlc-15'] },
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
      { title: 'Choose which opponent to defeat last', text: 'Use fire, ice or wind on solo Lightning; after roughly a fifth of her HP is gone, the fight restarts with both opponents. Pick which crystal you want before attacking: only the last survivor yields its crystal and spoils. For Lightning, defeat Amodar first; for Amodar, reverse the order on a separate win.' },
      { title: 'Handle the duo and the last survivor', text: 'Keep Vigilance and Veil up, and bring Remedies for Amodar’s grenades. Use Poison/Imperil on Amodar and Deprotect/Deshell on Lightning; build chain with COM/RAV and RAV/RAV shifts, then launch and juggle with COMs at stagger. The survivor gains buffs, Dispel immunity and a finisher: brace for Army of One on Lightning or Iron Bear Claw on Amodar.' },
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
      { title: 'Defeat the adds before their sacrifice', text: 'Defeat each type yourself for its optional Enemy Report. Use Wide Ruinga or Blitz before Sacrifice Pawn. If you cannot clear the wave, prioritize PSICOM Wardens to prevent healing or Azure Behemoths to prevent Malicious Surge: absorbing two Behemoths upgrades the finisher. Nightblade Pumas cause damage and Daze when sacrificed. Guard when Sneer warns of Sacrifice Pawn or a finisher; clearing the adds does not prevent Sadistic Surge. Keep Remedies and Phoenix Downs ready.', enemyIds: ['bestiary-dlc-10', 'bestiary-dlc-11', 'bestiary-dlc-12'] },
      { title: 'Win against the summoner', text: 'Between waves, maintain the chain with COM/RAV/SEN and raise it with RAV/RAV/SEN. Strip Protect/Shell, apply Deprotect/Deshell and launch her at 500% stagger, then switch to COMs before the next wave. Repeat for Nabaat (SAB; Sadistic Surge), 10% base chance. Mana Crystals and rare Colonel’s Glasses are separate spoils.', enemyIds: ['bestiary-dlc-19'] },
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
      { title: 'Reach the two-opponent phase', text: 'Use fire or lightning on Ultros until half HP. He returns at full HP with Typhon; focus on Typhon, who heals Ultros if you try to finish him. Keep a SEN for defense and shift to Tortoise for Snort and Fireball. Use Remedies for Daze and Wound Potions if your max HP drops. Build Typhon’s chain near 300%, then stagger when “Motivation Lost” makes him debuff himself; follow with Cerberus while Ultros is busy.' },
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
      { title: 'Bring the UFO down', text: 'Use Cerberus-Wide and manual Ruinga/Blitz to thin the PuPus that the UFO heals and replaces. Keep COM hits on the ship to hold its chain, then use RAVs to reach 300% stagger; it crashes to ground level during stagger and the PuPus stop attacking, so focus your COMs on the UFO.', enemyIds: ['bestiary-dlc-18'] },
      { title: 'Clear the Meteor wave', text: 'Heal before the finishing blow: guard the UFO crash with Tortoise; it does damage and releases a final wave. Switch to Wide area attacks at once and guard if “Rain down, wayward stars!” signals their Meteor. Bring Wound Potions and do not rely on Provoke for the last wave. PuPu (MED; Items Please!) has one 10% base crystal roll per clear, not one per alien. Elixir is a rare PuPu drop; the UFO cannot join.', enemyIds: ['bestiary-dlc-17'] },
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
      { title: 'Gun form and sword form', text: 'Bring a strong COM, a durable SEN, Wound Potions and Remedies. Round 1: use Poison and COM/RAV damage against the gun form; guard Rocket Launcher. Round 2: the sword form has nearly 10 million HP and is immune to Wound. Buff your party before the 255% stagger; land Deprotect/Deshell/Imperil during stagger, drive up the chain with RAVs, then use Cerberus and finishers. Weapon Regen heals about a million HP after stagger, so you need more damage than that per cycle.' },
      { title: 'Survive the finishers and check the win', text: 'Heal between windows; shift to Tortoise before cinematic Divider when he hops back and strafes (especially after Enhance Power). Wound Potions restore your max HP after Death Claw or Zantetsuken. If you cannot outpace Weapon Regen, use COM/COM/SEN and let the chain reset before stagger for a slow clear without the heal. Only round 2 can recruit Gilgamesh (COM; Divider), 25.15% base; Power Crystals and rare Genji Glove are separate spoils.', enemyIds: ['bestiary-dlc-16'] },
    ],
    tags: ['dlc', 'postgame'],
  },
  {
    id: 'dlc-valfodr',
    title: 'No Mercy for the Judged — Valfodr’s remaining bouts',
    kind: 'Coliseum Opponent',
    pcIncluded: true,
    consoleAvailability: 'Included in Snow: Perpetual Battlefield; no separate add-on.',
    unlockAccess: 'Historia Crux → far-left Coliseum – ??? AF. Win “The One You Love” to fight Lv. 1 in the same visit. After winning Lv. 1, talk to the Arbiter and select “No Mercy for the Judged” for each next bout. Win to advance through 15, 45, 70 and 99.',
    warning: 'Save before accepting a lower-tier bout. A win advances the ladder even if the capture or item does not drop. Reset the DLC Coliseum gate and beat Snow again to restart; Lv. 99 remains repeatable.',
    clearLabel: 'Record the Lv. 99 ladder clear',
    beats: [
      { title: 'Prepare the deck', text: 'Bring a COM, SEN and elemental SYN, plus Wound Potions and Remedies for the last two bouts. Dispel his buffs and use Deprotect/Deshell/Imperil. Build to 300% stagger and switch to COMs. Before a fast kill, defeat each summoned species yourself for its optional Enemy Report.' },
      { title: 'Level 15', text: 'Kill the two Golden Chocobos quickly to avoid Supersonic Wave’s Daze/debuffs; watch for stronger gun attacks after Divine Trigger.', enemyIds: ['bestiary-dlc-02', 'bestiary-dlc-09'] },
      { title: 'Level 45', text: 'Clear the healing Cactuaramas with Wide Enfire or fire spells every time they appear; guard Bolverk.', enemyIds: ['bestiary-dlc-03', 'bestiary-dlc-08'] },
      { title: 'Level 70', text: 'Clear Chichus with Wide elemental attacks, remove Deprotect from your party and use Tortoise for Bolverk and Gagnrath.', enemyIds: ['bestiary-dlc-04', 'bestiary-dlc-07'] },
      { title: 'Level 99', text: 'No adds; Tortoise for Ultima, Gagnrath and Quasar, Dispel his Haste/Bravery/Faith immediately, and recover with MED/MED/SEN and Wound Potions between staggers.', enemyIds: ['bestiary-dlc-05'] },
      { title: 'Recruitment and lower-tier farming', text: 'Valfodr (RAV; Gagnrath) base roll by level: 0% / 0% / 2% / 5% / 100% if you do not already own him. His separate victory spoils can recover unique crystals (common / rare): Lv. 1 Leyak/Rangda; 15 Silver/Golden Chocobo; 45 Cactuarama/Cactuarina; 70 Nanochu/Chichu; 99 Gigantuar/Twilight Odin. These are drops from Valfodr, not tame rolls on his adds. Lv. 99 remains repeatable. For a lower-tier item, save before that round so you can reload without advancing; otherwise close the DLC Coliseum gate to reset the episode, then beat Snow again.' },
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
