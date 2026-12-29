import type { EraWalkthroughSection } from '../../types/guide';
import { BOSS_QUICK_CARDS } from './bossQuickCards';

export const ROUTE_BRESHA: EraWalkthroughSection[] = [
  {
    id: 'era-bresha-005',
    episodeId: 'ep-02',
    order: 1,
    era: 'Bresha Ruins — 005 AF',
    title: 'The excavation and your first monster pack',
    narrative: [
      {
        kind: 'fight',
        title: 'Paradox Alpha',
        text: 'Selecting Bresha Ruins 005 AF drops you into a battle in Excavation Site after the arrival scene. Spend CP and set RAV/COM, COM/COM and SEN/SEN before leaving New Bodhum; the monster slot is not unlocked yet.',
        tactics: [
          'Use RAV/COM and guard in SEN/SEN as the hand winds up. Wound reduces your maximum HP for the fight, so guard the heavy hits rather than depending on regular Potions.',
          'The first Cinematic Action is left stick right; success buffs Noel and Serah. The second is right, up, then Cross/A. That action staggers the hand: go to COM/COM and finish it.',
          'Keep watching after the HP bar empties: mash Triangle/Y on the last prompt. All three windows completed give Silver Gear, one Cinematic Bonus toward Trigger Finger. Check the Paradox Alpha report, not either Atlas report.',
        ],
        enemyIds: ['bestiary-149'],
      },
      { kind: 'shop', shop: { milestoneId: 'shop-bresha-005', note: 'The first shop is just beyond the holding-cell scenes, at the Excavation Site ramp.' } },
      { kind: 'collect', id: 'adorn-silver-gear', text: 'Check if the Paradox Alpha results awarded Silver Gear. If a prompt was missed, use Scars to replay this battle; it does not affect the story.' },
      { kind: 'collect', id: 'ach-time-traveler', text: 'Time Traveler unlocks after the arrival fight and its final Cinematic Action, before the detention sequence.' },
      {
        kind: 'prose',
        text: 'Talk to the red-armored Captain and follow the scene into the holding cell. Talk to Noel once, then to the guard twice: choose “I’m hungry!” and “Am I remembering things wrong?” on the respective guard prompts. Speak to him again when Alyssa intervenes, answer the release prompt, and follow Alyssa to the stair landing for the Academy Communicator and map.',
      },
      {
        kind: 'prose',
        text: 'From the Excavation Site arrival gate, take the south walkway to its west dead end for the Leaving Gate Seal cube. This reusable seal enables Close Gate on New Bodhum 003 AF. In the Historia Crux, Close Gate starts a replay; Open Gate again puts you back in your cleared timeline. Leave gates open for ordinary pickups and turn-ins.',
      },
      {
        kind: 'prose',
        text: 'Take 400 gil at the other end of the same walkway, 350 gil down the eastern hall and a Black Belt in the recess behind the boxes by Chocolina’s ramp. Her first weapon upgrades are Meteorblaze for Serah and Howling Soul for Noel. Buy a couple of Wound Potions if you can spare the gil. Leave the sphere suspended above the hand in the middle of the excavation until you can throw Mog.',
      },
      {
        kind: 'fight',
        title: 'Cait Sith and Zwerg Scandroid',
        text: 'Climb the northeast stairs past Chocolina into Echoes of the Past. Pick up the two Potions from the sphere on the southeast path; walking up this path starts the first taming battle.',
        tactics: [
          'Target Cait Sith first so it cannot keep healing the Scandroid. RAV/COM builds the Scandroid’s chain; COM/COM finishes the job after stagger.',
          'These two tutorial crystals are guaranteed. The Paradigm Pack puts only one monster on the field per paradigm. Equip Cait Sith (Medic) in the new third slot before closing the tutorial menu.',
          'Confirm both reports after the win; outside this tutorial a crystal is a separate drop, not a requirement for the report.',
        ],
        enemyIds: ['bestiary-114', 'bestiary-134'],
      },
      {
        kind: 'fight',
        title: 'Hoplite — Feral Link tutorial',
        text: 'Closing the Paradigm Pack lesson leads straight into the next tutorial battle, against Hoplite.',
        tactics: [
          'Use the on-screen Feral Link prompt with Cait Sith when it lights up. Build chain with the Ravager and Noel’s Commando; slot Cait Sith for healing when needed.',
          'Take the guaranteed Hoplite crystal and check its report. It gives you an early Commando monster until you prefer a different third slot.',
        ],
        enemyIds: ['bestiary-155'],
      },
      {
        kind: 'prose',
        text: 'Climb the next stairs. A hand comes down in front of you; turn left into the courtyard with rows of pillars. Examine the gold gate and answer “Alyssa?” for the funny-response count. Follow Mog a short way to the glowing spot near a soldier and talk to the soldier for Moogle Hunt (R1/RB on a pad).',
      },
      { kind: 'collect', id: 'ep02-st-01', text: 'Check the Moogle Hunt lesson once you can reveal out-of-phase objects.' },
      { kind: 'collect', id: 'wild-01', text: 'Before leaving the pillar courtyard or passing a gate, use Moogle Hunt where Mog stops beside the soldier. Examine the revealed Wild Artefact to add it to inventory.' },
      { kind: 'route-link', targetId: 'era-bresha-battle-habits', targetEpisodeId: 'ep-02', label: 'Optional: work on Feral Link and Paradigm Shift trophies as you fight' },
    ],
  },
  {
    id: 'era-bresha-005-capsules', episodeId: 'ep-02', order: 2,
    era: 'Bresha Ruins 005 AF', title: 'The pillar courtyard and the two Capsules',
    narrative: [
      {
        kind: 'decision',
        title: 'Save that Wild Artefact',
        text: 'A Wild Artefact is spent on a blue crystal gate, not on a gold story gate. Save one for either the first Moogle Throw detour or the Tower key in Episode 4. For this visit, the two gold gates need the named Eclipse and Reunion Artefacts instead.',
        priority: 'route',
      },
      {
        kind: 'prose',
        text: 'Ask the red-armored Captain beside the pillar gate for his Capsule job. Ask the yellow-armored soldier Chester for the Ghast hunt as you head west from the Moogle Hunt lesson. If you did not see Chester in the courtyard, check the lower side passage of the southern tunnel below it.',
      },
      {
        kind: 'setup',
        title: 'Put healing and a stagger deck on the same page',
        text: 'In the pillar courtyard, set up before taking the tunnel loop for the Capsules. Chocolina can sell the materials for your new monsters.',
        tips: [
          'Use Potent Droplets in Monster Crystarium to bring Cait Sith to level 7 for Esuna. Equip RAV/COM/MED for building chain while it heals and SEN/SEN/MED to ride out heavy hits.',
          'Use Zwerg Scandroid as the Ravager in RAV/COM/RAV. Keep COM/COM/RAV to cash in a stagger, or use the guaranteed Hoplite for COM/COM/COM if you want an early damage monster.',
          'If you win the Pulsework Knight crystal from the tunnels, slot it in place of Hoplite. Level it with Bolts, then use it for RAV/COM/SEN and optionally SEN/SEN/SEN. The deck order here is Serah / Noel / monster.',
        ],
      },
      { kind: 'sweep', title: 'The open paths around the pillar courtyard', text: 'Before the Capsule tunnel loop, take field fights along the open Echoes of the Past paths. Garchimacera can share a pack with Uridimmu. Gremlin and Dendrobium do not require the Atlas win either.', enemyIds: ['bestiary-015', 'bestiary-029', 'bestiary-030', 'bestiary-051'] },
      {
        kind: 'prose',
        text: 'At the first tunnel mouth west of the pillars, use Moogle Hunt on the path just to its left for the first Capsule. Enter the tunnel and check the lower dead-end side passage off the stairs for the second. In the cavern ahead, inspect the gold gate and answer “They’re really useful portals!”; this gate leads to Sunleth later. Reveal the Rune Bracelet just west of it and take 8 Mana Droplets at the passage’s east dead end.',
      },
      {
        kind: 'fight',
        title: 'Pulsework Knight in the tunnel loop',
        text: 'While passing through the Echoes of the Past tunnels for the Capsules, watch for a Pulsework Knight among the random encounters. Hoplites also appear here; do not confuse their Commando crystal with the Knight’s Sentinel crystal.',
        tactics: [
          'Keep a Commando on the Knight while the Ravagers build to stagger; it resists direct damage before that. If a Hoplite joins it, thin the smaller foe out first and use ice on it.',
          'Mark the Knight’s report once defeated, even if its crystal does not drop. Its Sentinel role is helpful but not required for the story battles.',
        ],
        enemyIds: ['bestiary-153'],
      },
      { kind: 'collect', id: 'frag-094', text: 'Bring both Capsules to the Captain at the gold gate among the pillars. His turn-in awards Unio Mystica (100 CP).' },
    ],
  },
  {
    id: 'era-bresha-005-atlas', episodeId: 'ep-02', order: 3,
    era: 'Bresha Ruins 005 AF', title: 'The Ghast tunnel, Control Device and Atlas',
    narrative: [
      {
        kind: 'decision',
        cutoff: { title: 'Control Device or full-power Atlas?', recovery: 'gate-seal' },
        title: 'Divert to the Control Device, not to Atlas',
        text: 'Use the north tunnel exit. When the hand strikes the path again, turn east to trigger the discussion. “What does Mog think?” is the funny answer, not a fighting commitment. Ignore the nearby marker at Atlas himself and follow the north marker into the tunnels to disable him. Facing him before using the device starts the full-strength Paradox fight (900% Stagger, massive offense, and broad physical/magic/elemental resistances); save that endgame challenge for a replay.',
        priority: 'route',
      },
      { kind: 'route-link', targetId: 'era-bresha-replay', targetEpisodeId: 'ep-postgame', label: 'Replay Bresha for missed battle rewards or the full-power fight' },
      {
        kind: 'prose',
        text: 'Take the 2 Gysahl Greens around the corner and the Phoenix Down in the clearing near Chocolina without approaching the giant. Turn into the nearby tunnel and take the Orange Newsboy Cap in the branching cavern. Take the west passage first, reveal the Star Pendant at its bend, and speak to your partner there for “Stop joking around!”.',
      },
      {
        kind: 'fight',
        title: 'Chester’s Ghast hunt',
        text: 'With Chester’s quest accepted, walk beyond the Star Pendant toward the northwest dead-end chamber. The Ghast encounter is there, not by the southern gate where you found the second Capsule.',
        tactics: [
          'Keep RAV/COM/MED active for steady healing; bring out the Knight in RAV/COM/SEN if you caught it. Elemental spells work well. Guard or heal immediately when Fira hits; do not leave the vulnerable party in an all-offense deck through it.',
          'Close out its 250% stagger with damage and confirm the Ghast report after victory.',
        ],
        enemyIds: ['bestiary-169'],
      },
      { kind: 'collect', id: 'frag-020', text: 'Defeat Chester’s Ghast to receive the Ghast Fragment (600 CP); no second trip to Chester is required.' },
      {
        kind: 'setup',
        title: 'Cross the Control Device’s three Tile Trial boards',
        text: 'Back in the cavern with the Newsboy Cap, take the east corridor to the Control Device and enter its Temporal Rift. Step off a tile and it vanishes. From the first tile of each board, count moves facing the exit; do not count the walk in from the entry platform.',
        tips: [
          'Board 1: up, left, up, right twice, up, left, up. Exit straight ahead.',
          'Board 2: right, up twice, left, down, left, up three times, right. Exit straight ahead.',
          'Board 3: up, left twice, up, right twice, up, right, up, left twice. Exit straight ahead.',
          'If you step the wrong way, restart the current board with the displayed reset command (Square/X on a pad). You must collect every crystal before leaving each board, but do not need to visit every blank tile.',
        ],
      },
      { kind: 'collect', id: 'frag-045', text: 'Completing the third Control Device Tile Trial awards Delicate Crystal (200 CP). The puzzle itself does not yet weaken Atlas.' },
      {
        kind: 'fight',
        quickCard: BOSS_QUICK_CARDS.atlasWeakened, title: 'Atlas — weakened',
        text: 'Examine the Control Device a second time after the rift to activate it. After the scene confirms the hit, return past Chocolina to the east end of Echoes of the Past and approach the giant. Spend the rift CP and set the deck before entering that clearing.',
        tactics: [
          'Weakened by the Control Device, Atlas starts at 15,600 HP out of 156,000 and drops from full-strength 900% Stagger down to 200% Stagger, loses most of his Strength/Magic, and gains Fire and Ice weaknesses. Open in RAV/COM/RAV (or RAV/COM/SEN with Pulsework Knight if the punches sting), drive quickly to 200% Stagger, then burst with COM/COM and your strongest attacker.',
          'Guard his heavy punch combos with SEN/SEN/MED or SEN/SEN/SEN. His yell inflicts Curse—shift immediately to a Medic paradigm for Cait Sith’s Esuna (or use a Remedy) so you keep momentum, and use a Wound Potion if lost max HP makes regular healing fall short.',
          'After dropping his HP, follow four finishing prompts: right then Circle/B, then right followed by Cross/A three times. A perfect sequence gives the Fragment Crystal adornment, a Cinematic Bonus, not a collectible Fragment. Check this report for the weakened Atlas only.',
        ],
        enemyIds: ['bestiary-151'],
      },
      { kind: 'collect', id: 'adorn-fragment-crystal', text: 'Check the Fragment Crystal in Adornments after Atlas’s on-screen prompts. This is a Cinematic Bonus, not a Fragment or the Scarlet Medal.' },
      { kind: 'collect', id: 'ach-scarlet-medal', text: 'Check Scarlet Medal only if Atlas’s battle results give five stars and the achievement unlocks. The cinematic adornment is a separate reward; replay later with Scars if you missed the rating.' },
      { kind: 'collect', id: 'ep02-st-02', text: 'Check the story milestone once Atlas falls after you used the Control Device; the victory does not require a five-star rating.' },
      { kind: 'collect', id: 'frag-012', text: 'Answer the post-fight Live Trigger to receive Atlas Fragment (2,500 CP) before going through to Lamentable Rest.' },
    ],
  },
  {
    id: 'era-bresha-005-after-atlas', episodeId: 'ep-02', order: 4,
    era: 'Bresha Ruins 005 AF', title: 'Lamentable Rest, new jobs and the two story gates',
    narrative: [
      {
        kind: 'prose',
        text: 'Follow the newly open path into Lamentable Rest and examine the marked monument for Alyssa’s scene. Open the Live Trigger cube just north of Alyssa: five or more prompts give Lucky Clover, or four funny responses among them give Chocobo Figurine. Reveal the Eclipse Artefact in the northeast corner with Moogle Hunt. Chocobos are now available.',
      },
      { kind: 'collect', id: 'adorn-lucky-clover', text: 'Mark if the Lamentable Rest cube gave Lucky Clover. For this variant answer at least five prompts and choose fewer than four funny answers.' },
      { kind: 'collect', id: 'adorn-chocobo-figurine', text: 'Mark if the Lamentable Rest cube gave Chocobo Figurine. On a Scars replay include the optional conversation near the Ghast dead end; the holding-cell prompts do not replay.' },
      {
        kind: 'prose',
        text: 'Head back to Echoes of the Past. Where the hand struck the ground a second time at the north tunnel exit, use Moogle Hunt to expose the Reunion Artefact. Keep both story artefacts until you finish this loop.',
      },
      { kind: 'collect', id: 'frag-119', text: 'On the way back toward Excavation Site, ride a yellow chocobo to the top of the big stairs south-east of the pillar gate. Take a running jump east and hold Jump to glide over the broken wall into the grassy enclosure. Dismount and use Moogle Hunt at its north end for Graviton Core Beta (500 CP); the other sphere in the enclosure holds 8 Power Droplets.' },
      {
        kind: 'prose',
        text: 'Downstairs in Excavation Site, use Moogle Hunt behind the crates at the foot of the northeast stairs for a Librascope. With Unio Mystica and Ghast done, find Cordelia walking on the south side of the fenced-off giant hand. Accept her job, then use Moogle Hunt next to the guard’s desk by the northwest holding cell to reveal the Personal Notes chest.',
      },
      { kind: 'collect', id: 'frag-095', text: 'Return the Personal Notes to Cordelia by the fenced hand for Ars Symphonica (100 CP).' },
      {
        kind: 'prose',
        text: 'Morris, the guard by the holding cell, can start Vita Lyrica, but the Holding Cell Key floats above the hand where you cannot reach it yet. Return with Moogle Throw to retrieve the key and open the passage. The blue gate at the far end of that passage is your later route to Bresha Ruins 300 AF.',
      },
      {
        kind: 'prose',
        text: 'With the local quests done, ride back to the northeast dead end of Lamentable Rest and speak to Jed beside the monument. Accept Anima Miseria now; the Silver Petal comes from the 300 AF graveyard, not this one. Leave the fragment unchecked until you hand him the flower on that inter-era trip.',
      },
      { kind: 'route-link', targetId: 'era-bresha-005-vita-lyrica', targetEpisodeId: 'ep-03b', label: 'After learning Moogle Throw: open Morris’s locked passage and finish Vita Lyrica' },
      { kind: 'route-link', targetId: 'era-bresha-005-silver-petal', targetEpisodeId: 'ep-postgame', label: 'Later: return the Silver Petal to Jed' },
      { kind: 'collect', cutoff: { title: 'Open the Sunleth Shining Gate', recovery: 'revisit' }, id: 'ep02-st-03', text: 'Return to the gold gate in the southern Echoes of the Past cavern where you found the Rune Bracelet. Use the Reunion Artefact to open Sunleth Waterscape 300 AF. In the Historia Crux, choose Bresha Ruins 005 AF again without closing its gate; this route plays Yaschas first.' },
      { kind: 'route-link', targetId: 'era-new-bodhum-003-af-graviton-core', targetEpisodeId: 'ep-02', label: 'First short return: use Moogle Hunt in New Bodhum’s Tidal Shallows' },
      {
        kind: 'fight',
        title: 'Albino Lobo — optional return encounter',
        text: 'After defeating Atlas and re-entering 005 AF from the Historia Crux, walk the open Echoes of the Past around the pillars or its southwest tunnels if you still need this report. Do not ride a chocobo while looking for random encounters.',
        tactics: ['If the Albino Lobo appears, capitalize on its fire weakness and stagger it with your RAV/COM/RAV deck. Mark the report after winning; there is no need to wait for the crystal.'],
        enemyIds: ['bestiary-018'],
      },
      {
        kind: 'fight',
        title: 'Svarog — optional return encounter',
        text: 'On the same open-gate return, Svarog can spawn in the Echoes of the Past exterior or the southwest tunnels. It is not required to open either story gate.',
        tactics: ['Use ice to stagger it and keep Cait Sith ready for damage from its spells. Check Svarog after defeating it; if it does not show up in a short pass, leave it for the Bestiary return.'],
        enemyIds: ['bestiary-062'],
      },
      {
        kind: 'fight',
        title: 'Amanojaku and Notsugo — optional return encounter',
        text: 'Watch for these two spooks together on the way through the Echoes of the Past exterior or southwest tunnels after the same re-entry.',
        tactics: ['Use fire on Amanojaku and ice on Notsugo. Concentrate both characters on one at a time; get rid of the support caster, Amanojaku, first. Only check each report after beating that foe. An Amanojaku crystal gives Enfire at Lv. 1, Enfrost at Lv. 2 and Enthunder at Lv. 20; raise one to Lv. 20 to infuse all three onto another Synergist.'],
        enemyIds: ['bestiary-037', 'bestiary-038'],
      },
      {
        kind: 'prose',
        cutoff: { title: 'Leave Bresha Ruins for Yaschas Massif', recovery: 'revisit' },
        text: 'Use the Eclipse Artefact on the gold gate among the central pillars, near the Wild Artefact lesson. Select Yaschas Massif 010 AF. Do not close Bresha just to go back: Scars, found on the next leg, is for replaying the battles, not ordinary travel.',
      },
      { kind: 'route-link', targetId: 'era-yaschas-010', targetEpisodeId: 'ep-03a', label: 'Enter Yaschas Massif 010 AF' },
    ],
  },
  {
    id: 'era-new-bodhum-003-af-graviton-core', episodeId: 'ep-02', order: 5,
    era: 'New Bodhum 003 AF', title: 'Tidal Shallows return with Moogle Hunt', optional: true,
    narrative: [
      { kind: 'prose', text: 'On the first convenient trip to the Historia Crux after learning Moogle Hunt, select New Bodhum 003 AF without closing its gate. Follow the eastern spur of Winding Way into Tidal Shallows by the Meteorite Impact Site.' },
      { kind: 'collect', id: 'frag-118', text: 'Stand on the raised square metal platform at the west side of the shallows. Use Moogle Hunt and interact with Graviton Core Alpha for 500 CP. No Academy quest is required.' },
      { kind: 'sweep', title: 'New encounters in the reopened shallows', text: 'On foot, search the flooded paths south of the platform for Tabasco Toad and the north end for Exoray. Exoray can also appear in Beachfront. The first visit’s Sarracenia is a different report.', enemyIds: ['bestiary-026', 'bestiary-061'] },
      { kind: 'setup', cutoff: { title: 'Leave the Tidal Shallows return', recovery: 'revisit' }, title: 'Improved Moogle Throw: Cactuarina and Rangda', text: 'On a later return, enable Mog’s Manifestation from the Serendipity Mystic; the ordinary throw alone does not find these crystals.', tips: ['Cactuarina (MED): at Meteorite Impact Site, aim into the shadow just north of the Time Gate, inside the crater. Re-aim if Mog brings back something else.', 'Rangda (SAB): stand at the end of the wooden pier by NORA House and throw east, straight out into the ocean. Neither crystal is a field battle or an Enemy Report.'] },
      { kind: 'route-link', targetId: 'era-bresha-005-after-atlas', targetEpisodeId: 'ep-02', label: 'Return to the two Bresha story gates' },
    ],
  },
  {
    id: 'era-bresha-battle-habits', episodeId: 'ep-02', order: 6, era: 'Bresha Ruins 005 AF',
    title: 'Practice with your first monster pack', optional: true,
    narrative: [
      { kind: 'prose', text: 'After the Hoplite tutorial on the path to Echoes of the Past, keep an active monster in the paradigms you actually use. When its gauge says Synchronized, fire its Feral Link and complete the on-screen inputs. Spend a ready Link on a normal encounter instead of keeping every gauge full for the next boss. A non-damaging Link such as a support monster’s is useful later if fights end before you can use one.' },
      { kind: 'collect', id: 'ach-wild-thing', text: 'Check Wild Thing when the game awards it for your successful Feral Links. Repeated uses of the same monster’s Link are fine.' },
      { kind: 'prose', text: 'Use a second copy of your common attack paradigm if there is a free slot. After a full ATB queue resolves, shift to it for a refill when the refresh is ready; use real defensive and recovery shifts in longer fights. If still missing near the end, bring two healing or defensive paradigms to a weak Winding Way encounter and switch between them without immediately killing it.' },
      { kind: 'collect', id: 'ach-strategist', text: 'Check Strategist when it unlocks from your cumulative Paradigm Shifts, including useful shifts made during boss fights.' },
      { kind: 'prose', text: 'At Chocolina by the Excavation Site stairs, buy the equipment you will actually use. Build the spend across later stops: stronger weapons, monster growth materials, then Wound Potions, Remedies and Phoenix Downs for the replay fights. If the award is still missing when you are buying endgame stock, buy the missing growth materials there rather than dumping early money.' },
      { kind: 'collect', id: 'ach-choco-boco-holic', text: 'Check Choco-boco-holic when your cumulative Chocolina purchases reach the 100,000 gil award. It is money spent, not the size of your current purse.' },
    ],
  },
];
