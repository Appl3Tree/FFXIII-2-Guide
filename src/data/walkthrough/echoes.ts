import type { EraWalkthroughSection } from '../../types/guide';
import { BOSS_QUICK_CARDS } from './bossQuickCards';

export const ROUTE_ECHOES: EraWalkthroughSection[] = [
  {
    id: 'era-yaschas-010',
    episodeId: 'ep-03a',
    order: 1,
    era: 'Yaschas Massif — 010 AF',
    title: 'Through the eclipse to the research camp',
    narrative: [
      { kind: 'shop', shop: { milestoneId: 'shop-yaschas-010', note: 'Chocolina is at the lit exit on the north side of The Pass of Paddra.' } },
      { kind: 'collect', id: 'ach-future-espier', text: 'Future Espier unlocks on your first arrival in Yaschas Massif 010 AF through the Eclipse Gate.' },
      {
        kind: 'prose',
        text: 'In the arrival clearing at the south end of The Pass of Paddra, ask the researcher for the map, then talk to him again (“The fal’Cie wanted to meet you.” for the reward). Reveal the Metal Armband on the west side and take the 500 gil sphere at the east cliff. The north path is blocked; drop off the east ledge and wrap north, then west into the searchlights.',
      },
      {
        kind: 'fight',
        title: 'Feral Behemoth — the Fang for Brenda',
        text: 'Starting at the first moving searchlight, leave the beam only when ready to fight a Feral Behemoth in the dark. The beams keep encounters away and give you a way out if you step back into one before a battle starts.',
        tactics: [
          'Take a green-clock strike if you can. This 32,000-HP enemy hits much harder than the small field spawns. RAV/COM/SEN with a Pulsework Knight is the safer chain builder; without the Knight, use RAV/COM/MED and guard spikes in SEN/SEN/MED.',
          'Stagger at 300% before committing to COM/COM. The first defeat gives the Behemoth Fang regardless of whether it drops a monster crystal. Check the report after winning.',
          'If you cannot survive its hits yet, keep to the moving lights. Return to this same patch later; leave Brenda’s check incomplete until you have the Fang and hand it over.',
        ],
        enemyIds: ['bestiary-084'],
      },
      {
        kind: 'prose',
        text: 'Move between the lights: take 960 gil by the first track and 8 Mana Slivers by the second. From the second track hug the east rock wall to the southeast side of the dark basin. Open the square chest for the Tablet of Paddra (save it for Marlow in 01X AF) and the nearby sphere for 8 Mana Bolts.',
      },
      { kind: 'sweep', title: 'Field packs in the Pass of Paddra', text: 'Between the arrival ledges and the north exit to the research camp, take regular field fights. Mandrake and Spiranthes can share a pack, as can Gandayaks and Gahongas. All four also appear in the 01X AF Pass if you miss them here.', enemyIds: ['bestiary-052', 'bestiary-060', 'bestiary-042', 'bestiary-045'] },
      {
        kind: 'prose',
        text: 'Head to Chocolina at the northern lit exit: this era unlocks her first major weapon tier. Faerie’s Bow (Serah) and Rune Tooth (Noel) grant ATB Rate +25% and are strong buys as soon as you hold Moistened Scales (dropped by Oannes in Sunleth 300 AF); skip plain flat-stat weapons here. Then check the dark ledge just past her for the Scars Gate Seal cube. It closes Bresha Ruins 005 AF for Paradox Alpha or Atlas replays. Take the Greens beyond it and 540 gil near the northeast barricades. Reveal the Pearl Necklace behind the slab on the next ledge and speak to your partner there (“Boredom?”).',
      },
      {
        kind: 'fight',
        quickCard: BOSS_QUICK_CARDS.aloeidai, title: 'Aloeidai',
        text: 'Come back to the barrier near Chocolina at the north end of the Pass. Speaking to the researcher immediately left of the shop starts the fight. Set RAV/COM/MED, COM/COM/RAV and SEN/SEN/MED first; swap the monster to a Sentinel for a triple guard only if you have one slotted.',
        tactics: [
          'Aloeidai opens with party-wide Deprotect and Deshell and is immune to Poison, Deprotect, and Deshell—if you bring a Saboteur, use Debrave, Defaith, or Slow instead. Clear the opening debuffs with Cait Sith’s Esuna and build swiftly to its low 150% Stagger with RAV/COM/RAV or RAV/COM/MED. After the first stagger ends, Causality Barrier blocks chip damage until a second stagger shatters the shield.',
          'The Landshaker caption is your hard defensive telegraph: shift immediately into SEN/SEN/SEN (or SEN/SEN/MED without a Sentinel monster) to absorb the slam, mend lost max HP with Wound Potions, then cash out each exposed stagger window in COM/COM.',
          'Check Aloeidai’s report after the victory scene takes you to the research team.',
        ],
        enemyIds: ['bestiary-010'],
      },
      { kind: 'collect', id: 'frag-013', text: 'Aloeidai Fragment (3,500 CP) arrives after the fight, as the scene moves to The Paddraean Archaeopolis.' },
      {
        kind: 'prose',
        text: 'Speak to Hope twice before the blocked stairs (“Why are you so grown up?”), then speak to the marked guard to pass. Reveal the Serenity Sachet by the foot of the stairs and take the 3 Remedies and Carbuncle Figurine on the early part of the western ramp by the head excavation. The faint Pathos Jewel chest by the statue’s face takes both Hunt and Throw, so save that last step for the visit after Sunleth.',
      },
      {
        kind: 'prose',
        text: 'Follow Hope through camp and stop to talk when he does, including the memory prompt at the ramp. In the northeast of the ruins, reveal the Gysahl Greens and take the Warding Talisman opposite. Speak to Hope again at the end, by the Oracle Drive, to receive the Hollow Artefact after the scene.',
      },
      { kind: 'collect', id: 'ep03a-st-01', text: 'Check the Yaschas 010 AF story milestone when Hope hands over the Hollow Artefact.' },
      {
        kind: 'prose',
        text: 'Speak to Hope once more after the Oracle Drive scene for the fifth Live Trigger; “Tell us about the Paddra Ruins.” is one of the first-pass answers. At the foot of his ramp is Cole (needs an Old Battery from 01X AF); Shannon by the statue ramps needs her Outdoor Watch from 110 AF. Do not accept both jobs before finishing Brenda’s: only two can be active in this era.',
      },
      { kind: 'collect', id: 'frag-097', text: 'On the way back through the lit exit of the Pass, speak to Brenda south of the research base, near the northern Chocolina. She offers her quest after the Hollow Artefact scene. Hand her the Behemoth Fang for Misery’s Bead (300 CP). If you skipped the Behemoth, take this job first and keep a slot free for it.' },
      {
        kind: 'prose',
        text: 'If you want to start Cole’s and Shannon’s errands now, return to their ramps once Brenda is done, or accept them on the later turn-in trips. The Old Battery requires Throw, and the Outdoor Watch also requires opening 110 AF. Neither is on the way to the Oerba gate.',
      },
      { kind: 'route-link', targetId: 'era-yaschas-010-outdoor-watch', targetEpisodeId: 'ep-postgame', label: 'Later: deliver Shannon’s Outdoor Watch' },
      {
        kind: 'prose',
        text: 'Take the southeast path out of the searchlights to the east dead end halfway through the Pass. Examine the gold gate and agree to use the Hollow Artefact. Select “Bothered by the moogle?” in the conversation with Noel at the gate. Opening the route to Oerba 200 AF awards Blue Butterfly for all six prompts, or White Chocobo Chick with the four funny answers above.',
      },
      { kind: 'collect', id: 'adorn-blue-butterfly', text: 'Check the gate’s Live Trigger result or Adornments inventory. Answer all six prompts with fewer than four funny replies to earn Blue Butterfly.' },
      { kind: 'collect', id: 'adorn-white-chick', text: 'Mark White Chocobo Chick if the gate sequence awarded it after four funny replies. Use Visions if you want to replay for the other reward.' },
      {
        kind: 'prose',
        text: 'Before moving on to Oerba, reselect Yaschas Massif 010 AF without closing it. Take a yellow chocobo into the Pass and run-jump from the east onto the high ledge at the north edge of the searchlight basin, near Chocolina’s first position. Open the cube for the Fruit of Fenrir and keep it for Bridget in 01X AF; the other sphere on the ledge holds a Unicorn Horn. Leave via the Historia Crux when ready.',
      },
      { kind: 'route-link', cutoff: { title: 'Leave Yaschas Massif 010 AF for Oerba', recovery: 'revisit' }, targetId: 'era-oerba-200', targetEpisodeId: 'ep-03a', label: 'Continue through the Hollow Gate to Oerba' },
    ],
  },
  {
    id: 'era-oerba-200',
    episodeId: 'ep-03a',
    order: 2,
    era: 'Oerba — 200 AF',
    title: 'Three rifts and the schoolhouse roof',
    narrative: [
      { kind: 'shop', shop: { milestoneId: 'shop-oerba-200', note: 'In Village Proper, loot the free stat accessories before paying for upgrades.' } },
      { kind: 'collect', id: 'frag-103', text: 'At the arrival gate in The Ashensand, turn back to its southeast side and use Moogle Hunt. Open the revealed sphere for Giant Egg (300 CP) before crossing the first gap.' },
      { kind: 'sweep', title: 'Frag Leech along The Ashensand', text: 'Take a field encounter on the approach to the first gap, or look for Frag Leech on the beach below the wide village stairs before the schoolhouse.', enemyIds: ['bestiary-140'] },
      {
        kind: 'setup',
        title: 'Read the Crystal Bonds board before moving',
        text: 'Walk up from the arrival gate, jump the break in the road and use Moogle Hunt where Mog reacts in front of the missing section. This first rift is a one-board introduction to Crystal Bonds.',
        tips: [
          'Read the outlined constellation before pressing anything. When the two nodes at the ends of a missing line match in color and shape, hold Confirm (PS Cross / Xbox A) over one to freeze the board. Walk the floor to its partner while holding the button; go around any gaps even if the constellation line is straight. Release after the link registers.',
          'If the endpoints do not match, release and wait for the next cycle before grabbing a strand. Complete nearby links first, and connect remote pairs in the same trip when the pattern allows. Later Oerba and Yaschas rifts use a different puzzle, Hands of Time; the clock instructions are at those rifts.',
        ],
      },
      { kind: 'collect', id: 'frag-046', text: 'Solve that first Crystal Bonds rift in the road out of The Ashensand for Time’s Stardust (300 CP). The way into Village Proper fills in.' },
      {
        kind: 'prose',
        text: 'In Village Proper, take 2 Gysahl Greens from the right side of the main street. Turn west at the first intersection and take the Power Wristband beyond the roots in the dead end. Come back and drop through the gap in the stone fence by the Greens, then follow the lower path southeast to the plaza by the first house.',
      },
      { kind: 'sweep', title: 'Village Proper before the third rift', text: 'Walk the village street and plaza before clearing the third rift. Defeat Clione and Chelicerata, which can share a pack, and search the open lanes for Chonchon and Seeker. The two vermin lose this Oerba spawn after the third rift; look in the Steppe or the Void Beyond if they are missing later.', enemyIds: ['bestiary-002', 'bestiary-005', 'bestiary-179', 'bestiary-182'] },
      {
        kind: 'prose',
        text: 'Take the little stairs at the plaza into that house. The sphere on the lower landing holds the Map of Oerba; the cube on the upper balcony holds the Visions Gate Seal, which replays Yaschas Massif 010 AF. Walk back to the wide missing section beside the plaza and reveal the distortion with Moogle Hunt.',
      },
      { kind: 'collect', id: 'frag-047', text: 'Complete the two stages of the plaza’s Crystal Bonds rift for Time’s Shell (300 CP).' },
      {
        kind: 'prose',
        text: 'Circle behind the building just northwest of Chocolina for the Magician’s Mark; it helps Serah’s casting. Use a preemptive strike against street encounters; keep a Commando to hold the chain and use Cait Sith for longer fights.',
      },
      {
        kind: 'prose',
        text: 'Follow the uphill lane west to the big tree and take 550 gil at its roots. Turn right from the tree, descend the steps and use Moogle Hunt at the empty space at their foot. This is the last distortion. Note the raised building by Chocolina and the wing-like ledge on its east side for your later roof/Core and Moogle Throw return.',
      },
      { kind: 'collect', id: 'frag-048', text: 'Finish all three stages of the staircase Crystal Bonds rift to obtain Time’s Coral (300 CP) and open the rest of the route.' },
      { kind: 'sweep', title: 'Lucidon after Time’s Coral', text: 'After the third rift, loop Village Proper near the large tree. If Lucidon does not appear, check again on the way back from the schoolhouse. You can also return with Battlemania.', enemyIds: ['bestiary-141'] },
      {
        kind: 'prose',
        text: 'Take the sandy passage beyond for 3 Cie’th Tears on the north path west of the gold gate. Near the head of the stairs southwest of the gate, reveal the Hypnocrown. Go down the broad steps to The Ashensand, take the Librascope at their foot, then follow the beach to the Deserted Schoolhouse. Take 600 gil from the sphere at the top of the first stairs.',
      },
      {
        kind: 'setup',
        title: 'Prepare before examining the rooftop pedestal',
        text: 'Stop at the schoolhouse landing below the roof. Bring a Phoenix Down and Wound Potion forward, and use your recent Fragment CP.',
        tips: [
          'If you chose Saboteur for Serah at a Crystarium expansion, take it to level 9 for Poison. Register SAB/COM/MED to apply Poison and Deprotect while Cait Sith heals.',
          'Keep RAV/COM/RAV for chain and COM/COM/RAV for burst; Hoplite or another existing Commando can replace that last Ravager if slotted. RAV/COM/MED and SEN/SEN/MED keep healing available without requiring Serah or Noel to have Medic.',
        ],
      },
      {
        kind: 'fight',
        title: 'Oerba rooftop duel',
        realTitle: 'Caius Ballad — Oerba',
        text: 'Go to the roof of the Deserted Schoolhouse and examine the Oracle Drive, the many-sided object on the pedestal. This starts the duel.',
        tactics: [
          'The opponent opens with Heart of Chaos and uses Body and Soul to heal, wipe ailments, and stack Regen and Haste—this normal story duel ends after one HP bar (Heart of Chaos does not revive in normal story). Land Serah’s Poison and Deprotect if learned, and Dispel Haste right after Body and Soul if Serah has reached SAB Lv. 13; pressing offense through stagger beats waiting out his buffs.',
          'Start with a Commando for chain retention, drive to 300% Stagger with Ravagers, and bring both characters to COM for the damage window. Even without a Saboteur, this stagger-and-burst plan clears the duel cleanly.',
          'Blast Wave deals Wound damage, while Eye of Bahamut piles debuffs onto a single target—cleanse those ailments with Esuna or a Remedy before Giga-Graviton hits, shift into SEN/SEN/MED (or triple SEN) for heavy attacks, then snap straight back to offense. Confirm only the Oerba duel report after victory; this fight has no Fragment drop.',
        ],
        enemyIds: ['bestiary-188'],
      },
      {
        kind: 'decision',
        title: 'Take the rooftop artefact before leaving',
        text: 'The Artefact of Origins appears behind you on the roof after the duel. Pick it up; for Yellow Propeller, respond “How much would the artefact sell for?” to the prompt that follows. Freely choose a sincere answer instead if you want Whimsical Headdress.',
        priority: 'replay',
      },
      { kind: 'collect', id: 'ep03a-st-02', text: 'Check this story milestone once the Artefact of Origins is in your inventory.' },
      {
        kind: 'prose',
        text: 'Drop through the broken roof window for 10 Power Bolts. Save the ledge Wild Artefact for the Moogle Throw return. The Core needs only a chocobo and Moogle Hunt.',
      },
      {
        kind: 'prose',
        text: 'Return to Village Proper and take the eastern ramp down to its gold gate. Use the Artefact of Origins. Choose “Sorry, I drifted off.” for the second funny answer; both funny answers award Yellow Propeller, or answering both prompts without both funny choices gives Whimsical Headdress. Select Yaschas Massif 01X AF.',
      },
      { kind: 'collect', id: 'adorn-whimsical-headdress', text: 'Mark if opening the Village Proper gate gave Whimsical Headdress after both prompts. Use Encounters to replay if needed.' },
      { kind: 'collect', id: 'adorn-yellow-propeller', text: 'Mark Yellow Propeller if the gate sequence awarded it after both comedic replies. Check Adornments to confirm.' },
      { kind: 'collect', id: 'frag-120', text: 'Before moving on, choose Oerba 200 AF again if the gate put you in the Crux. Mount a yellow chocobo near the village tree. Run up the sand bank against the low stone wall southeast of the tree and hold Jump to glide onto the low roof beside Chocolina. Dismount and use Moogle Hunt where Mog reacts for Graviton Core Gamma (500 CP).' },
      { kind: 'route-link', targetId: 'era-oerba-200-wild-return', targetEpisodeId: 'ep-03b', label: 'Later, after Moogle Throw: return for the ledge Wild Artefact' },
      { kind: 'route-link', cutoff: { title: 'Leave Oerba 200 AF', recovery: 'revisit' }, targetId: 'era-yaschas-01x', targetEpisodeId: 'ep-03a', label: 'Visit Yaschas Massif 01X AF' },
    ],
  },
  {
    id: 'era-yaschas-01x',
    episodeId: 'ep-03a',
    order: 3,
    era: 'Yaschas Massif — 01X AF',
    title: 'A different Pass of Paddra',
    narrative: [
      {
        kind: 'prose',
        text: 'From the arrival gate in The Pass of Paddra, climb two low ledges and open the cube for the Encounters Gate Seal (replays Oerba 200 AF). Climb one further ledge and speak to your partner when they stop; choose “Isn’t that how it works?” for the funny answer.',
      },
      {
        kind: 'fight',
        title: 'Narasimha — optional Pass encounter',
        text: 'On the way north through The Pass of Paddra, a behemoth-like Narasimha can turn up as a rare encounter. You can run clear of it while the Mog Clock is active rather than fighting it underleveled.',
        tactics: ['If you take the fight, use a green-clock hit, defend with your Sentinel against the melee chains, and use Poison if learned. Its stagger threshold is 600%; keep a Commando in every chain-building cycle and heal early. Check the report once defeated, not on sight.'],
        enemyIds: ['bestiary-088'],
      },
      {
        kind: 'fight',
        title: 'Necrosis — optional Pass encounter',
        text: 'Necrosis is another field spawn in this era’s Pass of Paddra. Fight it if it appears during the trip to camp or back to the gates; no special weather or story replay is needed.',
        tactics: ['Use RAV/COM/MED if it has time to start draining HP. Check for Deprotect or Debrave if your damage or survival drops, clear the status with Esuna, then burst at 200% stagger. Check Necrosis after the victory.'],
        enemyIds: ['bestiary-053'],
      },
      {
        kind: 'prose',
        text: 'Follow the path north to The Paddraean Archaeopolis. Just after the scene before camp, talk to your partner again and pick the top answer (PS3 Triangle / Xbox Y / PC R by default). Talk to Hope in the control room, then speak to him again after the Oracle Drive scene for the third prompt. Walk out to trigger the next scene, return to the cube in the control room and open it: three answers give Academic’s Hat, with both funny answers upgrading it to Red Silk Hat.',
      },
      { kind: 'collect', id: 'adorn-academics-hat', text: 'Check if the cube gave Academic’s Hat for answering all three prompts with fewer than two funny choices.' },
      { kind: 'collect', id: 'adorn-red-silk-hat', text: 'Check if the cube gave Red Silk Hat for both funny replies. The Fall Gate Seal, behind the spinning wheel in Serendipity, lets you replay 01X AF for the other outcome.' },
      {
        kind: 'prose',
        text: 'Go up the metal ramp beside Hope’s tent. At the platform’s top, reveal the 600 gil sphere and use Hunt again on the smaller shimmer just to its right for the Mysterious Artefact. On the way down, note the crates in the southwest square below the control-room ramp: the Old Battery for Cole in 010 AF is behind them and needs Moogle Throw.',
      },
      { kind: 'collect', id: 'frag-100', text: 'Speak to Marlow at the northeast corner of the Archaeopolis and hand over the Tablet of Paddra you took from the southeast side of the searchlights in 010 AF. He gives Orb of Clotho (300 CP) at this turn-in.' },
      {
        kind: 'prose',
        text: 'Lester near the northeast statue ramp wants the Ivory, Onyx and Emerald Crystals for Mirror of Atropos. Start the job if you have a free slot; you can pick up Ivory and Onyx now but not retrieve Emerald from the pit until Throw. Keep a quest slot for Bridget before taking on a second unfinished job here.',
      },
      {
        kind: 'decision',
        title: 'Gorgyra is available, but not a story check',
        text: 'Duncan patrols near the bottom of the control-room ramp. He offers the Gorgyra hunt now, but leave it for later unless your party is ready for a long, high-HP fight. If you want to try it now, finish Marlow first. If you already accepted Lester’s job, do not start Duncan’s before turning in Bridget’s fruit: you have only two quest slots.',
        priority: 'route',
      },
      {
        kind: 'collect',
        id: 'frag-101',
        text: 'Ride a yellow chocobo into the Pass and hold Jump to glide onto the high ledge north of the old searchlight basin, where 010 AF had the Fruit of Fenrir. Speak to Bridget on the ledge and give her that fruit for Sword of Lachesis (300 CP). Take the Unicorn Horn sphere while you are there.',
      },
      {
        kind: 'fight',
        title: 'Gorgyra — optional hunt',
        text: 'Only with Duncan’s hunt active, enter the outlying southwest clearing of The Pass of Paddra for Gorgyra. This can be done on any open-gate visit. At ordinary first-pass strength, bypass the clearing and return with stronger roles and monsters rather than fighting through an 848,000-HP timer check.',
        tactics: [
          'Bring a durable Sentinel and a Medic, Wound Potions, and a Saboteur with Deshell. Poison does not work. Keep Deshell up and exploit elemental spells in RAV/COM/RAV or RAV/COM/SEN; straight physical attacks are halved.',
          'Guard the heavy non-elemental attacks and heal Wound or clear Daze before resuming the chain. Stagger at 300% and attack through the window. Do not plan around stalling: Doom punishes a long fight. Check Gorgyra’s report only after winning.',
        ],
        enemyIds: ['bestiary-186'],
      },
      { kind: 'collect', id: 'frag-025', text: 'If you defeated Duncan’s Gorgyra, check Gorgyra Fragment (500 CP) when the fight ends. If you deferred the hunt, this is the reward to mark on your return.' },
      {
        kind: 'prose',
        text: 'On the southern paths near the gates, open the cube below the T-junction bridge by the southern gold gate for Ivory Crystal. At the three-way fork east of the western blue gate, use Moogle Hunt by the rubble for Onyx Crystal. The triangular pit beside the blue gate holds Emerald Crystal; leave it for the Throw return before turning the three in to Lester.',
      },
      {
        kind: 'decision',
        cutoff: { title: 'Leave Yaschas Massif 01X AF', recovery: 'revisit' },
        title: 'Use the south gate, not the blue gate',
        text: 'The western blue crystal gate spends a Wild Artefact on Augusta Tower 300 AF, a branch needed later. Open it now if you like, or keep a spare until the Tower detour in Episode 4. For the current story go to the gold gate at the far south dead end, below the bridge, and answer “Yes”. Your Mysterious Artefact becomes the Illusionary Artefact and opens the route.',
        priority: 'route',
      },
      { kind: 'collect', id: 'ep03a-st-03', text: 'Check the Yaschas 01X AF story milestone once the Illusionary Artefact activates the southern gate and the two Year Unknown nodes appear.' },
      { kind: 'route-link', targetId: 'era-void-beyond-first', targetEpisodeId: 'ep-03a', label: 'Take the branch to The Void Beyond' },
    ],
  },
  {
    id: 'era-void-beyond-first',
    episodeId: 'ep-03a',
    order: 4,
    era: 'The Void Beyond — Year Unknown',
    title: 'The first stop at the Throne of the Goddess',
    narrative: [
      {
        kind: 'decision',
        title: 'Pick The Void Beyond on the temporary Crux',
        text: 'The two Year Unknown nodes appear after the southern gate in 01X AF. If Episode 3B is still pending, the left Locked Location is Serendipity’s entrance only; you can get a Casino Ticket there but cannot reach the casino floor. Pick The Void Beyond to finish this leg without the detour.',
        priority: 'route',
      },
      {
        kind: 'prose',
        text: 'After the scene at the Throne of the Goddess, open the Map of the Void Beyond sphere just south of where you gain control, near the exit gate. If you already learned Throw by taking Sunleth first, throw to the sphere off the left side for 6 Potent Chips and use Hunt then Throw on the right for 800 gil. Otherwise skip them. There are no Fragment or boss checks on this visit.',
      },
      {
        kind: 'prose',
        cutoff: { title: 'Leave the first throne visit', recovery: 'gate-seal' },
        text: 'Examine the spacetime distortion to the east and choose Yes to go back to the regular Historia Crux. The first Void visit is not a permanent node. Continue at Sunleth Waterscape 300 AF if you opened it in Bresha; if not, the Reunion Artefact goes in the gold gate in Bresha 005 AF’s southern tunnel cavern.',
      },
      { kind: 'route-link', targetId: 'era-sunleth-300-first', targetEpisodeId: 'ep-03b', label: 'Start the Sunleth branch and learn Moogle Throw' },
    ],
  },
];
