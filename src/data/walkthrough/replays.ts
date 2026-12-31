import type { EraWalkthroughSection } from '../../types/guide';
import { BOSS_QUICK_CARDS } from './bossQuickCards';

export const ROUTE_REPLAYS: EraWalkthroughSection[] = [
  {
    id: 'era-archylte-giants-fist', episodeId: 'ep-postgame', order: 64, era: 'The Archylte Steppe — Year Unknown',
    title: 'Aim for one capped hit during the sunny hunt', optional: true,
    narrative: [
      { kind: 'setup', title: 'Prepare this before walking up to Long Gui', text: 'At the Nomad Camp, set both levers down. Before approaching the enormous tortoise east of the camp toward the Sanctorium, set Noel as leader and equip your highest Strength weapon and Strength accessories. Pack a developed Ravager for chain, a Synergist monster that can give Noel Bravery (such as Yakshini), and a strong Commando.', tips: [
        'Bring a SAB/SYN combination and RAV/RAV/RAV plus COM/COM/COM (with the matching monsters in the pack). Deprotect and Bravery matter much more than the star result here.',
        'Break both forelegs first. On the downed body land Deprotect, give Noel Bravery, and build the stagger multiplier as close to 999.9% as you can. In COM, manually queue Attack near the very end of the stagger so Noel uses Scourge if learned. Look for one hit of 99,999, not the sum of a multi-hit ability.',
      ] },
      { kind: 'route-link', targetId: 'era-archylte-weather-hunts', targetEpisodeId: 'ep-postgame', label: 'Use the Long Gui encounter route for the hunt and its Fragment' },
      { kind: 'collect', id: 'ach-giants-fist', text: 'Check Giant’s Fist when the capped single hit awards it, even before the hunt ends. If needed, revisit the hunt with more Strength rather than trying to add up several hits.' },
    ],
  },
  {
    id: 'era-crystarium-finish', episodeId: 'ep-postgame', order: 68, era: 'Historia Crux',
    title: 'Spend the CP from your hunt and replay route', optional: true,
    narrative: [
      { kind: 'prose', text: 'When the Bresha and Yaschas fragment sweep is complete and the Mystic has granted Rolling in CP, enable it before any remaining hunts and Bestiary battles. After a hunt or replay, open both Crystaria and finish any missing role unlocks, then spend the accumulated CP on their lowest remaining roles. If you are only short of CP after clearing the other goals, take another high-CP hunt rather than replaying the credits for it.' },
      { kind: 'collect', id: 'ach-supreme-being', text: 'Check Supreme Being on filling the last role to Lv. 99 with every one of the six roles at Lv. 99 on both Serah and Noel. This does not require leveling your monsters.' },
    ],
  },
  {
    id: 'era-historia-crux-replay-setup', episodeId: 'ep-postgame', order: 70, era: 'Historia Crux',
    title: 'Keep your cleared timeline while replaying events', optional: true,
    narrative: [
      { kind: 'setup', title: 'Use Time Reversal on one destination at a time', text: 'Make a separate manual save from the Historia Crux before beginning the replays. Hover the destination in the gate map and use the displayed Close Gate command (PS3 R1 / Xbox RB) once its named Gate Seal is in Key Items. Enter the closed node, not its neighbor where you found the seal.', tips: [
        'A closed gate temporarily rolls back story access and can gray out downstream nodes, story items and fragments. It does not delete collected rewards. Use Reopen Gate on that same node after its detour and any newly unlocked ending scene; the original timeline returns with the new rewards retained.',
        'Do normal story/recovery beats with Paradox Scope off unless instructed otherwise. To toggle it, use the main menu’s Fragment Skills list after speaking to the Mystic, not another gate reset.',
        'A Cinematic Bonus is a cosmetic reward earned by hitting every on-screen prompt, including prompts before the HP bar empties. It is separate from your battle star rating. If you are still in the fight and can Retry, Retry fixes a missed prompt; otherwise use the Gate Seal and replay just to that fight. You never need to redo Valhalla or the final story Cinematic Action for Trigger Finger.',
        'For the medals, check the stars at the specific results screen. If you choose Easy to help a rating, put the difficulty back to Normal before facing Raspatil for Fair Fighter.',
      ] },
      { kind: 'route-link', targetId: 'era-serendipity-cleared', targetEpisodeId: 'ep-postgame', label: 'Unlock the Paradox Scope skill at the Serendipity Mystic' },
      { kind: 'route-link', targetId: 'era-bresha-replay', targetEpisodeId: 'ep-postgame', label: 'Start with the Bresha arm and giant' },
    ],
  },
  {
    id: 'era-bresha-replay', episodeId: 'ep-postgame', order: 71, era: 'Bresha Ruins 005 AF',
    title: 'A Giant Mistake and the two Bresha Cinematic Bonuses', safeTitle: 'The giant’s two routes and Cinematic Bonuses', optional: true,
    narrative: [
      { kind: 'prose', text: 'For a replay, take Scars from Yaschas Massif 010 AF: cross the searchlight basin in the Pass of Paddra, pass Chocolina at its north end, and open the cube in the next dark patch toward the north bluff before the lit treasure and barricades. Back in the Crux, close Bresha Ruins 005 AF. A clear save is not required for either Atlas form or this ending.' },
      { kind: 'fight', title: 'Paradox Alpha — arrival battle', text: 'The giant hand attacks as you arrive in the Excavation Site. If you are already past it on the first trip, skip this battle block; only reversing Bresha brings the opening fight back.', tactics: [
        'Follow the first two prompt sets in combat: left stick right, then right / up / confirm. The latter forces a stagger; use COM/COM to finish.',
        'After its HP empties, mash the displayed button (PS3 Triangle / Xbox Y) until the gauge completes. All three prompt sets are required for the Silver Gear Cinematic Bonus.',
      ], enemyIds: ['bestiary-149'] },
      { kind: 'collect', id: 'adorn-silver-gear', text: 'On the replay, confirm Silver Gear in Adornments after all three prompt windows.' },
      { kind: 'prose', text: 'On a reversed visit, speak to the red-armored Captain after the hand fight; in the cell talk to Noel and then the guard until Alyssa frees you. Follow her, go up into Echoes of the Past, pass the pillared gate and use the tunnels to exit north. Keep the scene where the giant hand hits the path a second time; two objective markers split the device from the boss.' },
      { kind: 'decision', title: 'At the two markers, decide which Atlas you want', priority: 'replay', text: 'At the scene discussing whether to fight Atlas head-on, taking the northern Control Device route is the safe story choice and the easiest medal recovery. Enter the tunnel off the road to Chocolina, clear the Tile Trial if prompted, then examine the device to actually shock Atlas. For the ending, leave it untouched and follow the boss marker east past Chocolina toward Lamentable Rest. Scope is not required; you can take this fork on the first visit, but a stronger party makes it much easier. Watch the junction scene; the Live Trigger reply does not substitute for using or bypassing the device.' },
      { kind: 'fight', quickCard: BOSS_QUICK_CARDS.atlasWeakened, title: 'Weakened Atlas — story or rank recovery', text: 'After activating the device, walk past Chocolina on the road toward Lamentable Rest for the weakened form. If you are taking the full-power fork on this pass, skip this fight.', tactics: [
        'Anchor chain with a Commando and build quickly with Ravagers (Fire and Ice work well). Shift to Commandos once staggered; use a Medic with Esuna if Yell’s Curse costs you your attack window.',
        'Finish every displayed left-stick and face-button prompt after the knockout for the Fragment Crystal adornment. It is not a Fragment. A quick win gives the best chance of five stars.',
      ], enemyIds: ['bestiary-151'] },
      { kind: 'collect', id: 'adorn-fragment-crystal', text: 'Confirm the Fragment Crystal after the finishing prompts on the weakened fight. The full-power fight can also award the same bonus.' },
      { kind: 'collect', id: 'ach-scarlet-medal', text: 'Check Scarlet Medal when Atlas’s results show five stars and the medal appears. Full-power Atlas can also award it; weakening him is the reliable recovery route if you still need the rating.' },
      { kind: 'fight', quickCard: BOSS_QUICK_CARDS.atlasFull, title: 'Full-power Atlas — leave the device alone', text: 'Only take this encounter on the unweakened fork, when the boss marker is still live beyond Chocolina at the Lamentable Rest approach.', tactics: [
        'Load a damage paradigm and SEN/SEN/SEN if you have a Sentinel monster (otherwise SEN/SEN with your healer). Shift defensively when he winds up consecutive ground punches. Wound Potions restore the lost maximum HP; heal in between.',
        'Full-power Atlas keeps 156,000 HP but jumps to a 900% Stagger threshold, halves physical, magic, Fire, and Ice damage, and resists Lightning and Wind—keeping a strong, buffed Commando offense rolling is faster than forcing a 900% stagger. A normal win suffices; complete the displayed finish prompts if you still need the Fragment Crystal bonus.',
      ], enemyIds: ['bestiary-150'] },
      { kind: 'collect', id: 'frag-153', text: 'The full-power win opens a new The Archylte Steppe ??? AF tile linked to Bresha. Select that newly revealed tile, not the regular Steppe from Sunleth, and watch to the Fragment Discovered screen for Transcript: A Giant Mistake.' },
      { kind: 'collect', id: 'paradox-01', text: 'Mark A Giant Mistake once you have watched the new Steppe scene. A five-star rating and a perfect Cinematic Action are not needed for the ending.' },
      { kind: 'prose', text: 'If this was a reversal, reopen Bresha Ruins 005 AF after you have the transcript or the missing Cinematic Bonus. If you took the early alternate on a first visit, return to the main 005 AF timeline and take the Control Device route to advance the story.' },
      { kind: 'route-link', targetId: 'era-bresha-005-atlas', targetEpisodeId: 'ep-02', label: 'Return to the Control Device directions on the story route' },
    ],
  },
  {
    id: 'era-oerba-rooftop-replay', episodeId: 'ep-postgame', order: 72, era: 'Oerba 200 AF',
    title: 'Vanille’s Truth', safeTitle: 'The rooftop rematch', optional: true,
    narrative: [
      { kind: 'prose', text: 'Pick up Encounters in Yaschas Massif 01X AF. At the arrival gate in the Pass of Paddra, jump up two rock terraces and open the cube on the second, before the ledge with Noel’s Live Trigger. In the Crux close Oerba 200 AF, not Yaschas Massif.' },
      { kind: 'decision', title: 'Switch Paradox Scope ON before the rooftop interaction', priority: 'replay', text: 'Previously cleared Temporal Rifts do not need replaying. Follow Village Proper down the stairs to The Ashensand, along the beach to the Deserted Schoolhouse, then take the outer steps to the roof. Toggle ON before examining the Oracle Drive pedestal. OFF would deliver only the ordinary story fight.' },
      { kind: 'fight', title: 'Empowered rooftop duel', realTitle: 'Caius Ballad — Oerba with Paradox Scope', text: 'Use the Oracle Drive on the Deserted Schoolhouse roof with the skill active; the battle opens with the Paradox Scope banner.', tactics: [
        'Use Serah’s SAB with Poison, Deprotect, and Wound while a Sentinel monster holds attention—inflicting Wound caps how much HP Heart of Chaos restores on Reraise. Dispel Haste and other removable buffs right after Body and Soul; do not waste spells on the locked Reraise.',
        'Use COM/RAV to anchor the chain, raise it with Ravagers, then burst with Commandos during Stagger. Heal and top up wounded HP if needed. He revives once, so repeat on the second health bar.',
      ], enemyIds: ['bestiary-193'] },
      { kind: 'collect', id: 'frag-154', text: 'Enter the new Oerba ??? AF tile after the victory. Watch the rooftop branch’s ending there to receive Transcript: Vanille’s Truth; the battle itself only unlocks the tile.' },
      { kind: 'collect', id: 'paradox-02', text: 'Mark the ending after the cutscene and transcript. Reopen Oerba 200 AF before your next replay.' },
    ],
  },
  {
    id: 'era-sunleth-replay', episodeId: 'ep-postgame', order: 73, era: 'Sunleth Waterscape 300 AF',
    title: 'Mog’s Marvelous Flan Plan and the opening Cinematic Bonus', safeTitle: 'The second flan fight and first Cinematic Bonus', optional: true,
    narrative: [
      { kind: 'prose', text: 'If you have already weakened the flan or need the opening Cinematic Bonus again, take Farewells in Academia 400 AF. From the Central Bridge arrival gate, reverse the east escalator to blue and ride up into the safe part of the Alley. Open the cube between Chocolina and Miss Horizon by the map terminals. In the Crux, close Sunleth Waterscape 300 AF with that seal.' },
      { kind: 'fight', quickCard: BOSS_QUICK_CARDS.royalFirst, title: 'Royal Ripeness — opening encounter', text: 'Follow Serah from Lush Woodland Path through Forest Crossroads into the Assembly Area. This is the first encounter with Snow as a guest; if you are already back at the Base of the Crystal, the first fight is behind you.', tactics: [
        'Clear Poison, use Wind instead of Fire and build chain with the usual Ravager/Commando mix. Shift to Sentinels if it raises both arms for the slam.',
        'Take the in-battle Protect prompt and complete every post-fight input, including the mashed buttons, for the Crystal Heart Cinematic Bonus. The first fight, not the second encounter or Mutantomato, counts.',
      ], enemyIds: ['bestiary-082'] },
      { kind: 'collect', id: 'adorn-crystal-heart', text: 'Check Crystal Heart if the first Sunleth battle awarded its Perfect bonus on the replay.' },
      { kind: 'decision', title: 'At the Base of the Crystal, decide whether to go back now', priority: 'replay', text: 'For the normal route, leave the red flan alone and get the Black Hole Gem at the Steppe and White Hole Gem at the Coliseum before the story rematch. For the ending, go south on Undergrown Path from the Base of the Crystal, swing across the vine into the Assembly Area and take “Fight His Royal Ripeness?” → Yes before weakening it. The earlier story dialogue choice is not the fight confirmation. Paradox Scope is not needed, even on the first visit, but take the normal route if you cannot handle the much stronger fight yet.' },
      { kind: 'fight', quickCard: BOSS_QUICK_CARDS.royalFull, title: 'Royal Ripeness — unweakened rematch', text: 'Approach the huge red flan in the Assembly Area before the Steppe/Coliseum objectives have weakened it. This is the second battle; Snow is still a guest.', tactics: [
        'This full-power Paradox form has 750,780 HP and cannot stagger. Bring Wound Potions, Esuna or Remedies for its opening Belch Poison, and a leveled Wind Ravager—apply Deprotect and Deshell, avoid Fire (which heals it), and skip Poison.',
        'Keep the chain stable with a Commando, drive the multiplier up with Wind Ravagers, and guard heavy arms-raised slams in SEN/SEN/SEN. Around 50% HP, Quivering Wrath clears its debuffs, grants Haste, and converts its attacks into heavy Wound damage: Do not waste time on Dispel; restore your HP cap with Wound Potions, reapply Deprotect and Deshell, and finish with sustained Commando damage.',
      ], enemyIds: ['bestiary-083'] },
      { kind: 'collect', id: 'frag-155', text: 'The unweakened victory returns you to the Crux. Enter the new Sunleth Waterscape ??? AF tile and let the scene play for Transcript: Mog’s Marvelous Flan Plan, not the Mutantomato story fragment.' },
      { kind: 'collect', id: 'paradox-03', text: 'Mark the flan ending when the new scene and its reward have finished.' },
      { kind: 'prose', text: 'Reopen Sunleth Waterscape 300 AF when the replay is done. If you won the early alternate on the first visit, return to 300 AF and follow the normal Steppe and Coliseum route; another win against the red flan does not advance the main story.' },
    ],
  },
  {
    id: 'era-academia-400-cinematic-replay', episodeId: 'ep-postgame', order: 74, era: 'Academia 400 AF',
    title: 'Recover the Crystal Petal Cinematic Bonus', optional: true,
    narrative: [
      { kind: 'prose', text: 'Flight is in Oerba 300 AF, opened with a Wild Artefact at the crystal gate on Augusta Tower 200 AF’s 49th Floor. In Oerba’s Village Proper, stand at the mailbox northwest of the big tree and look over the low wall at the nearby house’s northeast corner. Throw Mog down to the cube on the ledge. It is not the How Things Were cube near the scorched arrival gate.' },
      { kind: 'prose', text: 'Close Academia 400 AF only if you need the story boss again. From the arrival gate go east and ride the escalator into the Alley, through the robot barriers to Grand Avenue Square. Take Grand Avenue west, descend to and jump across the broken Central Bridge, then take the north escalator into New Town. Use panels to turn any blocking red escalator blue, eliminating its guards first.' },
      { kind: 'fight', quickCard: BOSS_QUICK_CARDS.zenobia, title: 'New Town’s story boss', realTitle: 'Zenobia and Vaballathus', text: 'At the upper New Town escalators, go west past Chocolina. Win the two set battles on the marked path (the first has a smaller Cie’th with the winged one; defeat it first). The tentacled boss follows the second battle.', tactics: [
        'Bring a Ravager monster and use elemental magic on the tentacles first. Kill any that grow back before returning to the body; they remove debuffs and restore the boss’s HP. Keep a Medic for ailments and Sentinels for attacks from multiple tentacles.',
        'Follow every post-fight Cinematic Action prompt. The reward to look for is Crystal Petal, an adornment rather than a new Fragment. Return to the Crux and reopen this gate before trying to trade maps with Miss Horizon or entering another replay.',
      ], enemyIds: ['bestiary-184', 'bestiary-185'] },
      { kind: 'collect', id: 'adorn-crystal-petal', text: 'Confirm Crystal Petal in Adornments after the Perfect sequence against the New Town boss.' },
    ],
  },
  {
    id: 'era-augusta-tower-replay', episodeId: 'ep-postgame', order: 75, era: 'Augusta Tower 200 AF',
    title: 'Test Subjects, Cerulean Medal and the Crystal Apple', safeTitle: 'Tower rematches and battle rewards', optional: true,
    narrative: [
      { kind: 'prose', text: 'Facts is in Academia 4XX AF, not 400 AF. From Central Bridge take the north walkways into the Academy Entrance. Stand at the main reception desk and throw Mog into the back-right side of the counter to open the cube. With the seal, close the 200 AF Tower node.' },
      { kind: 'prose', text: 'On 50F, use the panel that raises the walkway to the central elevator and speak to the attendant; there are three scripted lift battles on the ride to 51F. With the story Access Keys already obtained, operate the lift controls at 51F and 52F without rebuilding the puzzle rooms. The ride to the top adds the Greater Behemoth. If a key is still absent from a first run, finish the regular Tower route before using this shortcut.' },
      { kind: 'decision', title: 'Choose the fight before climbing the AI Nucleus stairs', priority: 'replay', text: 'Leave Scope OFF for the normal two-round battle, Crystal Apple and Cerulean Medal. Turn Scope ON before approaching the top landing for the empowered battle. If you need both branches, do one pass with Scope OFF, then reopen and close the Tower again for the other; finish both passes before closing Academia 4XX.' },
      { kind: 'fight', quickCard: BOSS_QUICK_CARDS.towerFirst, title: 'Tower boss — ordinary round one', realTitle: 'Proto fal’Cie Adam — first battle', text: 'With Scope OFF, climb the stairs from Chocolina in the AI Nucleus; the scene starts the first fight. Keep the same party prepared for the immediate second round.', tactics: [
        'Hit the left and right Manipulators first with RAV/RAV/COM, then Deprotect/Deshell the body, stagger it and use Commandos. Aim for an efficient five-star result here as well as in the second round.',
      ], enemyIds: ['bestiary-196', 'bestiary-197', 'bestiary-198'] },
      { kind: 'fight', quickCard: BOSS_QUICK_CARDS.towerEven, title: 'Tower boss — ordinary round two', realTitle: 'Proto fal’Cie Adam — second battle', text: 'The second bout starts after the first results. It is the medal and Cinematic Bonus bout.', tactics: [
        'Break both Manipulators, then land Deprotect and Deshell on the core to overwrite Protect and Shell (it is 100% immune to Dispel) rather than losing the stagger window to buffs. Build chain hard, then use COM/COM/COM for the stagger window. A second attack paradigm can buy a fresh ATB queue when the refill is ready.',
        'After the win, follow all displayed stick, button and mash prompts for the Crystal Apple. Answer the separate Live Trigger only after these prompts are finished.',
      ], enemyIds: ['bestiary-199', 'bestiary-200', 'bestiary-201'] },
      { kind: 'collect', id: 'adorn-crystal-apple', text: 'Confirm Crystal Apple in Adornments after the Perfect finishing sequence on the ordinary second fight.' },
      { kind: 'collect', id: 'ach-cerulean-medal', text: 'Check Cerulean Medal when it actually awards at the ordinary second fight’s five-star clear. Aim for five stars in both opening fights to cover the full normal sequence.' },
      { kind: 'collect', id: 'ach-trigger-finger', text: 'Check Trigger Finger as soon as the fifth Cinematic Bonus unlocks it, whether this is Crystal Apple now or a missed bonus recovered on another replay. The five bonuses are Silver Gear (Paradox Alpha), Fragment Crystal (Atlas), Crystal Heart (opening Royal Ripeness), Crystal Petal (Zenobia), and Crystal Apple (ordinary Tower round two). No battle rating or later Cinematic Action replaces one.' },
      { kind: 'decision', title: 'After round two: one more fight only if the odd variants are missing', priority: 'replay', text: 'At the regenerating boss Live Trigger, “Scream at Hope!” ends the loop. If any of the three odd-round entries is missing, pick another answer (for example “Throw Mog”) to get round three, then “Scream at Hope!” when asked again. This extra bout gives no new Cinematic Bonus.' },
      { kind: 'fight', quickCard: BOSS_QUICK_CARDS.towerOdd, title: 'Tower boss — optional ordinary round three', realTitle: 'Proto fal’Cie Adam — odd battles', text: 'Take a different answer instead of “Scream at Hope!” after the ordinary second battle to start the round-three report recovery.', tactics: [
        'Clear opening ailments with Esuna if they interfere, defeat the two Manipulators, then stagger and finish the body. After the three entries register, choose “Scream at Hope!” to leave the loop.',
      ], enemyIds: ['bestiary-202', 'bestiary-203', 'bestiary-204'] },
      { kind: 'prose', text: 'If the normal pass was all you needed, return to the Crux and reopen Augusta Tower 200 AF to restore the original timeline.' },
      { kind: 'fight', title: 'Tower boss — empowered form', realTitle: 'Proto fal’Cie Adam — Paradox Scope', text: 'Only take this branch on the Scope ON pass. At the top of the AI Nucleus stairs, confirm the Paradox Scope banner instead of the ordinary two rounds.', tactics: [
        'The Paradox Scope rematch jumps to a 551,200 HP core and two 16,320 HP Manipulator arms, yet the same arm-first plan solves it fast: delete both arms first, land Deprotect and Deshell on the exposed core to overwrite Protect and Shell (it is 100% immune to Dispel), shift from RAV/RAV/COM to COM/COM/COM on Stagger, and skip Poison. Heal promptly if arm barrages stack up.',
      ], enemyIds: ['bestiary-205', 'bestiary-206', 'bestiary-207'] },
      { kind: 'collect', id: 'frag-156', text: 'After the empowered victory, select the newly revealed Augusta Tower ??? AF tile and watch the scene for Transcript: Test Subjects.' },
      { kind: 'collect', id: 'paradox-04', text: 'Mark the Tower ending after watching its scene. Reopen Augusta Tower 200 AF before returning to Academia 4XX AF.' },
    ],
  },
  {
    id: 'era-academia-4xx-replay', episodeId: 'ep-postgame', order: 76, era: 'Academia 4XX AF',
    title: 'One Academia closure: The Future Is Hope', safeTitle: 'One Academia closure: the fifth core', optional: true,
    narrative: [
      { kind: 'prose', text: 'If Promises is missing, get it in A Dying World 700 AF. After the original duel in the Farseers’ Settlement, head through the big clearing, curl north toward the Farseers’ Relic and pass the steps on your right that led to the White Cape. Open the cube tucked behind the next low stone wall on the right/east side of that path. This is the seal for Academia 4XX, not Determination, which resets 700 AF only after the dream.' },
      { kind: 'decision', title: 'Keep the 4XX gate closed across the four endings', priority: 'replay', text: 'Restore any earlier closed nodes first. Make a Crux save and close Academia 4XX AF once. Keep that gate closed after each ending until you have finished this branch series; use the active 4XX replay or the story continuation it presents, not a different era that happens to have the same place name.' },
      { kind: 'prose', text: 'Go north across Central Bridge, through the Academy Entrance to the Research Facility. Meet Hope and talk to Alyssa until you can hand over the five cores. Use the cores you already won; you do not have to recollect them. Have Scope ON before giving her the fifth core.' },
      { kind: 'decision', title: 'After handing in the fifth core, do not skip the scene', priority: 'replay', text: 'Wait for Alyssa to offer the Vagabond Artefact. At the “Take the artefact?” Live Trigger choose No (PS3 Cross / Xbox A) for the alternate. It requires Scope ON in this replay. Yes (PS3 Triangle / Xbox Y) is the path to Episode 5 and the other branches.' },
      { kind: 'collect', id: 'frag-157', text: 'Transcript: The Future Is Hope is awarded in the refusal scene itself when it finishes. No battle, separate ending tile or standard Battle Results screen is involved.' },
      { kind: 'collect', id: 'paradox-05', text: 'Mark the refusal ending after the scene and its transcript, before changing the answer on the replay.' },
      { kind: 'prose', text: 'Resume the still-closed Academia 4XX replay. Accept the Vagabond Artefact this time; use the offer checkpoint rather than closing the gate again. If you are returned to the facility entrance, return to Alyssa to continue the hand-in and offer. Once accepted, leave the Academy, go back to the gold gate marked on Central Bridge southeast of the HQ, and use the artefact. Say you are ready to enter the story’s Void Beyond.' },
      { kind: 'route-link', targetId: 'era-void-beyond-replay', targetEpisodeId: 'ep-postgame', label: 'Take the story Void Beyond branch with Scope ON for the first duel' },
    ],
  },
  {
    id: 'era-void-beyond-replay', episodeId: 'ep-postgame', order: 77, era: 'The Void Beyond — Year Unknown',
    title: 'Beneath a Timeless Sky and the route through the dream', safeTitle: 'Two versions of the Void Beyond duel', optional: true,
    narrative: [
      { kind: 'prose', text: 'Enter from the Central Bridge Vagabond Artefact gate in the active 4XX replay, not from either short Episode 3 visit. As Serah, follow the figures east along the Walk of Time, between the stairways and up to the Throne of the Goddess. The first five conversations are the oracle checkpoints; prepare before speaking to the last figure upstairs at the throne.' },
      { kind: 'setup', title: 'Set up for Serah plus one active monster', text: 'There is no Noel in this duel. Use a leveled Sentinel (Silver Chocobo or Bunkerbeast), a strong Commando (Chichu or Golden Chocobo) and a Ravager if you want a RAV/RAV attack slot. Equip an ATB-rate weapon if you have one, and bring healing items, Remedies and Wound Potions.', tips: [
        'Core slots: SAB/SEN to debuff, RAV/SEN to build chain, MED/SEN to recover, and COM/COM to finish a stagger. Add COM/SEN to steady the chain and SEN/SEN for a heavy hit if needed.',
        'Prioritize Serah’s Deprotect, Dispel and Wound. Poison can block Regen if it lands, but do not spend an entire stagger window fishing for it. Use Wound Potions when the maximum HP bar shrinks; an ordinary Cure cannot fill the missing part.',
      ] },
      { kind: 'decision', title: 'Scope ON before speaking to the sixth figure', priority: 'replay', text: 'At the Throne of the Goddess, verify the main menu’s Fragment Skills setting before the last conversation. ON loads the empowered Serah duel and diverts to the ending. OFF loads the short story duel you need for the pier and Noel’s branch; do that one after watching this ending.' },
      { kind: 'fight', title: 'Serah’s empowered duel', realTitle: 'Caius Ballad — Void Beyond with Paradox Scope', text: 'Speak to the last figure upstairs at the Throne of the Goddess with Scope ON. The Paradox Scope banner and harder battle are the confirmation.', tactics: [
        'Let the Sentinel draw attacks; land Deprotect and build chain in RAV/SEN. Switch to COM/COM only for safe openings or the stagger, then back to Sentinel cover. When the boss clears the chain or rebuffs, Dispel what you can and reapply the debuff.',
        'Cleanse Eye of Bahamut debuffs immediately and shift to SEN/SEN for Inferno. If Chain Break keeps resetting you, Dispel Haste after Body and Soul and layer Wound from behind your Sentinel—Wound lowers the HP cap restored when Heart of Chaos revives him once.',
      ], enemyIds: ['bestiary-194'] },
      { kind: 'collect', id: 'frag-158', text: 'Back in the Crux, enter the newly unlocked New Bodhum ??? AF node tied to the Throne of the Goddess. Watch its cutscene to obtain Transcript: Beneath a Timeless Sky. Do not confuse this tile with the playable Hollow Seclusion dream.' },
      { kind: 'collect', id: 'paradox-06', text: 'Mark the Void Beyond ending when its separate scene has finished and its transcript is awarded.' },
      { kind: 'decision', title: 'Scope OFF before resuming the same 4XX replay', priority: 'replay', text: 'Do not reopen 4XX yet. Switch Scope OFF as soon as the ending movie is finished; resume the story Void Beyond from the active closed 4XX replay. If you are returned to Central Bridge, use the accepted artefact’s gold gate again. Use the story continuation, not the newly unlocked New Bodhum ??? AF ending movie. If you already reopened or the gate no longer offers the episode, close 4XX again and accept the artefact with Scope OFF; your watched ending is retained.' },
      { kind: 'fight', quickCard: BOSS_QUICK_CARDS.voidDuel, title: 'Serah’s ordinary duel — the way to the pier', realTitle: 'Caius Ballad — Void Beyond story fight', text: 'With Scope OFF, return to the last encounter at the Throne of the Goddess. Win the ordinary duel so the game continues into the playable New Bodhum dream instead of opening an ending tile.', tactics: [
        'Keep a Sentinel beside Serah, apply Deprotect and use the ordinary chain-to-stagger rotation. There should be no Paradox Scope banner on this entry. If already handed the normal story continuation, do not go back to fight the empowered form again.',
      ], enemyIds: ['bestiary-189'] },
      { kind: 'route-link', targetId: 'era-hollow-seclusion', targetEpisodeId: 'ep-05', label: 'At the pier: Yes (PS Triangle / Xbox Y) for the ending, then No (PS Cross / Xbox A) to continue' },
      { kind: 'prose', text: 'Keep Scope OFF through the pier decision. After answering No, go east to the Meteorite Impact Site and speak to the figure in the crater. Enter the distortion and select A Dying World 700 AF on the Historia Crux. If you need the ordinary 5,000-HP Noel duel, follow this path from closed Academia 4XX AF and keep Scope OFF through the fight. Only turn it on if you want the harder rematch below.' },
      { kind: 'route-link', targetId: 'era-dying-world-duel-replay', targetEpisodeId: 'ep-postgame', label: 'Continue to the next duel in A Dying World 700 AF' },
    ],
  },
  {
    id: 'era-dying-world-duel-replay', episodeId: 'ep-postgame', order: 78, era: 'A Dying World 700 AF',
    title: 'Heir to Chaos', safeTitle: 'The 700 AF solo rematch', optional: true,
    narrative: [
      { kind: 'decision', title: 'Scope ON on arrival at the Beaten Path', priority: 'replay', text: 'Arrive from the Hollow Seclusion distortion in the active 4XX replay. As soon as you control the party in 700 AF, toggle Scope ON, before following the scenes into the Farseers’ Settlement. Do not use Determination or load the normally reopened 700 AF node to enter: those start after the dream duel.' },
      { kind: 'setup', title: 'Prepare Noel without a monster or a partner', text: 'Equip Noel for survival and physical damage before entering the settlement. Bring Potions, Wound Potions and Remedies. Have developed COM/RAV and MED/SEN roles; Noel’s SAB learns Wound at Lv. 18 and Dispel at Lv. 38, and his early SYN levels give Protect and Shell.', tips: [
        'Noel fights alone and shifts one role at a time. There is no monster Feral Link or ally to revive him. If you want Poison, Noel learns his own at SAB Lv. 28, but the Wound or burst plans do not need it.',
      ] },
      { kind: 'fight', title: 'Noel’s empowered solo duel', realTitle: 'Caius Ballad — A Dying World with Paradox Scope', text: 'On the Beaten Path follow the west and east scenes, then speak to the swordsman. Go southeast into the Farseers’ Settlement, reveal Noel’s shadow with Moogle Hunt near the exit, and speak to the girl after the scene. Follow the shadow southeast to trigger the duel and verify the Scope banner.', tactics: [
        'Start with Protect/Shell in SYN, land Deprotect and Wound in SAB (Wound caps the HP restored by his Heart of Chaos Reraise), guard heavy combos or Inferno with SEN Mediguard, and keep Noel’s actual and max HP healthy with items. Dispel Haste and Regen right after Body and Soul so they cannot undo your progress.',
        'Anchor the chain with COM, spike it with RAV and return to COM for the stagger. If Chain Break keeps resetting you, use Wound during the pauses between attacks and finish with COM. After the first knockout he returns once; heal and repeat.',
      ], enemyIds: ['bestiary-195'] },
      { kind: 'collect', id: 'frag-160', text: 'Enter the newly unlocked A Dying World ??? AF tile from the Crux, distinct from A Dying World 700 AF. Let the scene finish and accept Transcript: Heir to Chaos.' },
      { kind: 'collect', id: 'paradox-08', text: 'Mark the 700 AF ending after its scene and the transcript, not merely after winning the duel.' },
      { kind: 'prose', text: 'Now reopen Academia 4XX AF to restore the cleared timeline and any temporarily inaccessible areas. Return normally to the Academy Entrance for Dr. M’s report when the Bestiary is ready; no need to finish the rest of Episode 5 again.' },
      { kind: 'route-link', targetId: 'era-academia-4xx-monster-report', targetEpisodeId: 'ep-postgame', label: 'Turn in the completed Enemy Report on the restored timeline' },
    ],
  },
  {
    id: 'era-academia-500-medal-replay', episodeId: 'ep-postgame', order: 79, era: 'Academia 500 AF',
    title: 'Recover the Pacos medal and the final battle rating', safeTitle: 'Recover the Final Episode battle ratings', optional: true,
    narrative: [
      { kind: 'prose', text: 'Final Battle is the cube on the large north platform just before the last I-block, by the northern Cactuar checkpoint and Chocolina. Open it on the normal trip or return after the credits if you missed it. The Determination cube at the south arrival platform and the Sisters cube on the way north are not this seal.' },
      { kind: 'decision', title: 'Only close 500 AF if you need the twins again', priority: 'replay', text: 'Use Final Battle to close Academia 500 AF for Obsidian Medal. If you only need Chronosavior, leave it open: the cleared area puts you back by the final approach. If you also need the post-credits ending, save the last fight for that pass rather than closing the era again.' },
      { kind: 'route-link', targetId: 'era-academia-500-af', targetEpisodeId: 'ep-06', label: 'For Obsidian, follow the first-platform route to the twin boss marker' },
      { kind: 'fight', quickCard: BOSS_QUICK_CARDS.pacos, title: 'Twin bosses — Obsidian Medal recovery', realTitle: 'Pacos Amethyst & Pacos Luvulite', text: 'On the closed visit, head from the south platform across the west moving blocks, past the southwest Cactuar and across the next L-block to the marked middle platform. Walk onto the yellow objective to start the twins. Skip this fight when you only need the final rating.', tactics: [
        'Set a fast Ravager and a strong Commando, with Deprotect/Deshell and a healer available. Take both twins to low HP before finishing the first; immediately kill the other before it can finish its revival chant.',
        'If the party is strong enough, use controlled single-target damage to avoid killing one early. Use a results-screen five-star win, not just clearing the fight, as the cue.',
      ], enemyIds: ['bestiary-011', 'bestiary-012'] },
      { kind: 'collect', id: 'ach-obsidian-medal', text: 'Check Obsidian Medal when the twins’ results are five stars and the trophy appears. Reopen Academia 500 AF after this recovery to use the normal final approach.' },
      { kind: 'route-link', targetId: 'era-academia-500-af-final-battles', targetEpisodeId: 'ep-06', label: 'Prepare at the north I-block and follow the gauntlet' },
      { kind: 'fight', quickCard: BOSS_QUICK_CARDS.finalTrio, title: 'Last trio — Chronosavior recovery', realTitle: 'Garnet Bahamut, Amber Bahamut and Jet Bahamut', text: 'On a cleared save re-enter open Academia 500 AF, take the last I-block north from the final checkpoint, and follow the intervening battles to the three-dragon fight. You can also take this fight on the Scope ON pass for the secret scene.', tactics: [
        'Set SAB/COM/SEN, RAV/RAV/COM, COM/COM/COM, MED/MED/SEN and SEN/SEN/SEN; bring a strong Commando, Sentinel and a healer or Ravager you use on your remaining slot. Focus the two front dragons until the center can be targeted, then poison and debuff the center and use the stagger window.',
        'Use your Sentinel deck on the flare countdown, then go straight back to offense. Defeat the front dragons again whenever the boss revives them. Only the final trio battle needs a five-star rating; earlier bridge fights and the closing Cinematic Action do not count toward it.',
      ], enemyIds: ['bestiary-210', 'bestiary-211', 'bestiary-212'] },
      { kind: 'collect', id: 'ach-chronosavior', text: 'Check Chronosavior at the five-star result from the final trio, before the credits. If you plan the 160-Fragment run now, continue into the post-credits scene instead of leaving after this result.' },
    ],
  },
  {
    id: 'era-academia-500-secret-ending', episodeId: 'ep-postgame', order: 93, era: 'Academia 500 AF',
    title: 'The Goddess is Dead', safeTitle: 'The 160-Fragment post-credits scene', optional: true,
    narrative: [
      { kind: 'prose', text: 'Before launching the replay, restore any closed story timeline and check your actual Fragments total in-game. If the total is short, check Paradox Ending in Categories for all eight transcripts, then use the era tabs to isolate missing quest or map rewards. The Monster Professor turn-in often comes after the empowered fights because those are distinct Enemy Report rows.' },
      { kind: 'collect', id: 'ach-defragmented', text: 'Check Defragmented when you acquire your 160th Fragment in the actual game. Do not expect another Fragment from the post-credits scene.' },
      { kind: 'decision', cutoff: { title: 'Final approach for the post-credits replay', recovery: 'clear-save' }, title: 'Scope ON at the final approach; leave 500 AF open', priority: 'route', text: 'With 160/160 already in the save, turn Paradox Scope ON before crossing the last I-block. Enter open Academia 500 AF from the Crux. If you closed it with Final Battle to replay the twins or the northeast square, use Reopen Gate before entering. An open clear-data visit puts you near the final battles; a sealed replay sends you back through the maze and twins. Leave Scope ON through the last win; you can earn Chronosavior in the same run.' },
      { kind: 'route-link', targetId: 'era-academia-500-af-final-battles', targetEpisodeId: 'ep-06', label: 'Cross the last I-block and beat the story gauntlet again' },
      { kind: 'collect', id: 'ach-chronosavior', text: 'If you still needed Chronosavior, check it on the final trio’s five-star results. If you did not earn five stars, stay for the credits anyway: the secret scene only needs the win with Scope ON and 160 Fragments.' },
      { kind: 'collect', id: 'secret-ending', text: 'After the final win, let the normal ending and credits run and wait for the extra scene. Check the Secret Ending only after seeing the scene itself. It has no Transcript Fragment or separate era tile.' },
      { kind: 'collect', id: 'ach-anomalous', text: 'Check Anomalous when the platform awards it after the extra scene. The eight earlier scenes give transcripts rather than individual ending trophies. The last transcript can complete a Fragment category or your total, but Anomalous requires the eight scenes and this one.' },
      { kind: 'collect', id: 'eppg-st-04', text: 'Complete the ending route once the eight transcripts, 160/160 collection and secret scene have all been recorded.' },
      { kind: 'collect', id: 'ach-master-of-time', text: 'PS3 only: check Master of Time when the last of the other trophies awards the Platinum. If other trophies remain, finish their routes; Xbox and PC have no Platinum check in-game.' },
    ],
  },
];
