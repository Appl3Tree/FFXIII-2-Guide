import type { EraWalkthroughSection } from '../../types/guide';
import { BOSS_QUICK_CARDS } from './bossQuickCards';

export const ROUTE_BRESHA: EraWalkthroughSection[] = [
  {
    id: 'era-bresha-005',
    episodeId: 'ep-02',
    order: 1,
    era: 'Bresha Ruins — 005 AF',
    title: 'The excavation and Echoes of the Past',
    narrative: [
      {
        kind: 'fight',
        title: 'Paradox Alpha',
        text: 'Spend your CP and set RAV/COM, COM/COM and SEN/SEN before selecting Bresha Ruins 005 AF. The arrival scene leads straight into a fight at the Excavation Site.',
        tactics: [
          'Build the chain with RAV/COM. When the hand pulls back to strike, switch to SEN/SEN. Its heavy hits can inflict Wound, which lowers your maximum HP. A regular Potion can’t restore the missing part.',
          'For the first Cinematic Action, push the left stick right to boost Serah and Noel. For the second, press right, up, then Cross on PlayStation or A on Xbox. This staggers the hand. Switch to COM/COM and finish it.',
          'When the HP bar empties, press Triangle on PlayStation or Y on Xbox repeatedly for the last prompt. Completing all three earns Silver Gear, a Cinematic Bonus. Earn five different bonuses for Trigger Finger. Check the Paradox Alpha report here, not either Atlas report.',
        ],
        enemyIds: ['bestiary-149'],
      },
      { kind: 'collect', id: 'adorn-silver-gear', text: 'Check this if Paradox Alpha’s prompts gave you Silver Gear. If you missed a prompt, keep going. You can retry the fight later.' },
      { kind: 'collect', id: 'ach-time-traveler', text: 'Time Traveler unlocks after the arrival fight and its final Cinematic Action, before the detention sequence.' },
      {
        kind: 'prose',
        text: 'Speak to the Captain in red armor and follow the scene into the holding cell. Talk to Noel once, then to the guard twice. Pick “I’m hungry!” the first time and “Am I remembering things wrong?” the second time. Talk to the guard again when Alyssa steps in. Answer the release prompt, then follow Alyssa to the stair landing for the Academy Communicator and map.',
      },
      {
        kind: 'prose',
        text: 'From the Excavation Site arrival gate, follow the south walkway to its west dead end and open the cube for the Leaving Gate Seal. A Gate Seal lets you choose Close Gate in the Historia Crux to replay that area’s story. Use Reopen Gate to return to your current story progress without losing the rewards you’ve picked up. Leave the gate open for normal visits. Leaving replays New Bodhum 003 AF.',
      },
      {
        kind: 'prose',
        text: 'Pick up 400 gil at the other end of the walkway, then 350 gil down the eastern hall. Look behind the boxes by Chocolina’s ramp for a Black Belt. Her shop sells Meteorblaze for Serah and Howling Soul for Noel. Buy a couple of Wound Potions if you can spare the gil. You can’t reach the sphere hanging above the giant hand yet, so leave it for a later visit.',
      },
      {
        kind: 'fight',
        title: 'Cait Sith and Zwerg Scandroid',
        text: 'Climb the northeast stairs past Chocolina into Echoes of the Past. Pick up two Potions on the southeast path and follow it into the fight.',
        tactics: [
          'Defeat Cait Sith first so it can’t heal Zwerg Scandroid. Build the Scandroid’s chain with RAV/COM, then switch to COM/COM once it staggers.',
          'Both monsters drop a crystal here. That’s how monster taming works: a crystal lets the defeated monster join you. Add up to three allies to your Paradigm Pack, then choose which one fights beside Serah and Noel in each Paradigm. Equip Cait Sith as the Medic in the new third slot before closing the lesson.',
          'Check both Enemy Reports after you win. Later fights don’t always drop crystals, but a win still fills the report.',
        ],
        enemyIds: ['bestiary-114', 'bestiary-134'],
      },
      {
        kind: 'fight',
        title: 'Hoplite and your first Feral Link',
        text: 'Close the Paradigm Pack lesson to start the Hoplite fight. A Feral Link is a monster ally’s special move. Use it when its gauge fills and follow the prompts that appear.',
        tactics: [
          'Use Cait Sith’s Feral Link when it lights up. Build the chain with your Ravager and Noel’s Commando. Switch to a Paradigm with Cait Sith when you need healing.',
          'Win to get the guaranteed Hoplite crystal and its report. You can add Hoplite to your pack as a Commando.',
        ],
        enemyIds: ['bestiary-155'],
      },
      { kind: 'shop', shop: { milestoneId: 'shop-bresha-005', note: 'Chocolina is by the ramp just below the Echoes of the Past stairs. Stop by on your way back to the Excavation Site to buy supplies for your new allies.' } },
      {
        kind: 'prose',
        text: 'Climb the next stairs. When the hand lands in front of you, turn left into the pillar courtyard. Examine the gold gate and pick “Alyssa?” if you want a funny answer. Follow Mog to the glowing spot and talk to the soldier beside it.',
      },
      { kind: 'collect', id: 'ep02-st-01', text: 'The soldier teaches Moogle Hunt. When Mog’s red pom-pom lights up near a faint object, press R1 on PlayStation or RB on Xbox to reveal what’s hidden.' },
      { kind: 'collect', id: 'wild-01', text: 'Use Moogle Hunt where Mog stops beside the soldier, then pick up the Wild Artefact. Each blue Crystal Gate takes one Wild Artefact. You can use any Wild Artefact at any blue gate.' },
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
        text: 'Keep your Wild Artefact for later. The two gold gates here don’t take it. They need their own keys, the Eclipse and Reunion Artefacts.',
        priority: 'route',
      },
      {
        kind: 'prose',
        text: 'Ask the red-armored Captain beside the pillar gate for his Capsule job. Ask the yellow-armored soldier Chester for the Ghast hunt as you head west from the Moogle Hunt lesson. If you did not see Chester in the courtyard, check the lower side passage of the southern tunnel below it.',
      },
      {
        kind: 'setup',
        title: 'Train your first monster allies',
        text: 'Set up your party before entering the tunnels. In the Crystarium, use monster materials instead of CP to level your allies. The Infusion menu lets you give up one monster to teach another some of its abilities. Check what will transfer before you confirm: you lose the monster you give up.',
        tips: [
          'Buy Potent Droplets from Chocolina and use them to raise Cait Sith to Lv. 7 for Esuna. Use RAV/COM/MED to build the chain while it heals, and SEN/SEN/MED to survive heavy hits.',
          'Put Zwerg Scandroid in RAV/COM/RAV to build the chain. Use COM/COM/RAV to deal damage during Stagger, or bring Hoplite for COM/COM/COM. From here on, roles are listed in Serah, Noel, then monster order.',
          'If you recruit Pulsework Knight from the tunnels, use Bolts to level it. Try replacing Hoplite with the Knight and setting up RAV/COM/SEN or SEN/SEN/SEN.',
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
        text: 'Leave by the north tunnel exit. When the hand strikes the path, turn east for a conversation. “What does Mog think?” is the funny answer; it doesn’t start a fight. To follow the story, ignore the marker at Atlas and follow the north marker to the Control Device. Beating Atlas before weakening him opens a Paradox Ending, an optional “what if” scene you can see by taking a different path. At full power he takes less physical, magic and elemental damage and staggers at 900%, so come back for that fight with a stronger party.',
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
        text: 'Return to the cavern with the Newsboy Cap and take the east corridor to the Control Device. Enter the Temporal Rift, a puzzle you solve to clear the way. In this Tile Trial, each tile vanishes once you step off it. Start counting from the first tile of each board, facing the exit. Don’t count the walk in from the entry platform.',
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
          'After you use the device, Atlas starts at 15,600 of 156,000 HP. He loses most of his Strength and Magic, becomes weak to Fire and Ice, and staggers at 200% instead of 900%. Start in RAV/COM/RAV, or use RAV/COM/SEN with Pulsework Knight for more protection. Then switch to two Commandos and your strongest attacker once he staggers.',
          'Use SEN/SEN/MED or SEN/SEN/SEN for the heavy punches. His Yell inflicts Curse. Have Cait Sith cast Esuna, or use a Remedy. If Wound cuts your maximum HP, use a Wound Potion.',
          'After his HP runs out, press right then Circle (PlayStation) or B (Xbox). Then repeat right followed by Cross or A three times. Get all four prompts right to earn the Fragment Crystal adornment. It’s a Cinematic Bonus, not a collectible Fragment. Mark the report for weakened Atlas after the win.',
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
        text: 'Talk to Morris by the holding cell if you want to start Vita Lyrica. The Holding Cell Key is in the sphere above the giant hand. Leave it for a later visit; the passage behind that door leads to the blue gate to Bresha Ruins 300 AF.',
      },
      {
        kind: 'prose',
        text: 'With the local quests done, ride back to the northeast dead end of Lamentable Rest and speak to Jed beside the monument. Accept Anima Miseria now; the Silver Petal comes from the 300 AF graveyard, not this one. Leave the fragment unchecked until you hand him the flower on that inter-era trip.',
      },
      { kind: 'route-link', targetId: 'era-bresha-005-vita-lyrica', targetEpisodeId: 'ep-03b', label: 'Later: get the key to Morris’s locked passage and finish Vita Lyrica' },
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
      { kind: 'collect', id: 'frag-118', text: 'Stand on the raised square metal platform on the west side of Tidal Shallows. Use Moogle Hunt and pick up Graviton Core Alpha for 500 CP—you don’t have to wait for a later quest.' },
      { kind: 'sweep', title: 'New encounters in the reopened shallows', text: 'On foot, search the flooded paths south of the platform for Tabasco Toad and the north end for Exoray. Exoray can also appear in Beachfront. The first visit’s Sarracenia is a different report.', enemyIds: ['bestiary-026', 'bestiary-061'] },
      { kind: 'route-link', cutoff: { title: 'Leave the Tidal Shallows return', recovery: 'revisit' }, targetId: 'era-bresha-005-after-atlas', targetEpisodeId: 'ep-02', label: 'Return to the two Bresha story gates' },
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
