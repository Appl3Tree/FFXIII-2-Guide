import type { EraWalkthroughSection } from '../../types/guide';
import { BOSS_QUICK_CARDS } from './bossQuickCards';

export const ROUTE_OPENING: EraWalkthroughSection[] = [
  {
    id: 'era-valhalla-prologue',
    episodeId: 'ep-01',
    order: 1,
    era: 'Valhalla — Year Unknown',
    title: 'Prologue',
    narrative: [
      {
        kind: 'fight',
        title: 'Valhalla’s two-round battle',
        realTitle: 'Chaos Bahamut',
        text: 'You start the first fight as Lightning. In Active Time Battle (ATB), the gauge fills as you fight. Queue commands yourself or pick Auto-battle to let the game choose them.',
        tactics: [
          'On the ground, attack until the boss starts diving and firing projectiles. Lightning’s healing command restores HP and gives her Protect and Shell to help her survive the next hit.',
          'After the first round, watch for a Cinematic Action: the game asks you to move the stick or press buttons during the scene. Tap once per prompt unless it tells you to press a button repeatedly.',
          'Keep attacking in the air and heal before or after Megaflare. Lightning’s healing command now also gives her Haste. Win the second round to reach New Bodhum. Neither fight adds an Enemy Report.',
        ],
      },
      {
        kind: 'prose',
        text: 'If the game detects a compatible Final Fantasy XIII save, look for the bonus Eternal Crystal in Serah’s starting inventory. You don’t need it for completion.',
      },
      { kind: 'route-link', cutoff: { title: 'Finish the prologue', recovery: 'gate-seal' }, targetId: 'era-new-bodhum-003', targetEpisodeId: 'ep-01', label: 'Wake up in New Bodhum' },
    ],
  },
  {
    id: 'era-new-bodhum-003',
    episodeId: 'ep-01',
    order: 2,
    era: 'New Bodhum — 003 AF',
    title: 'NORA House and the attack outside',
    narrative: [
      {
        kind: 'prose',
        text: 'Examine Serah’s bedroom door in NORA House. This starts a Live Trigger, a conversation where you pick what to say. Jump over the obstacles inside the house, then answer the next prompt as you enter Town Square. If you want the outfit decorations (Adornments), don’t skip these scenes. Answer too few prompts and you usually get a Potion instead.',
      },
      {
        kind: 'fight',
        title: 'Town Square tutorial waves',
        text: 'Fight the Nektons and Meonektons with Noel outside NORA House, then follow him north along Beachfront. A Paradigm is a set of battle roles for your party. Use Paradigm Shift to switch between those sets in a fight.',
        tactics: [
          'Use Double Trouble (two Commandos, or COM/COM) and take out the weakest enemy first. Try Slash & Burn (Ravager and Commando, or RAV/COM) on a tougher Meonekton. Ravager spells fill the chain gauge quickly; Commando hits keep it from draining. A filled gauge Staggers the enemy, making it take more damage for a short time.',
          'Use a Potion if your HP gets low. Check both Enemy Reports once the enemies are defeated.',
        ],
        enemyIds: ['bestiary-001', 'bestiary-004'],
      },
      { kind: 'collect', id: 'ach-early-riser', text: 'Early Riser unlocks in the scene after the scripted village fights, not when Lightning’s prologue ends.' },
      { kind: 'collect', id: 'ep01-st-01', text: 'The attack outside NORA House is over once Noel leads the way to Beachfront.' },
    ],
  },
  {
    id: 'era-new-bodhum-003-night', episodeId: 'ep-01', order: 3,
    era: 'New Bodhum 003 AF', title: 'Beachfront, Winding Way and the meteorite',
    narrative: [
      {
        kind: 'prose',
        text: 'Cross the low fence at Beachfront and talk to Noel. The Mog Clock gives you a moment to react when enemies appear. Strike while it’s green to get the first move, or run out of the circle to avoid the fight. Climb the wooden railing and hop onto the rock at the start of Winding Way. Take the three Potions from the sphere on the first ledge, then talk to Noel where he stops to look at Cocoon.',
      },
      { kind: 'sweep', title: 'Beachfront and Winding Way on the first night', text: 'Look for Gorgonopsid, Spiceacilian and Pulsework Soldier on the path between the fence and the next marker, or on lower Winding Way. Start fights while the Mog Clock is green and heal with Potions as needed.', enemyIds: ['bestiary-014', 'bestiary-025', 'bestiary-152'] },
      {
        kind: 'prose',
        text: 'Follow Mog to the map sphere near the lower building. Talk to Gadot after he jumps down and pick “This boss sounds like a bully!” for a funny answer. Take the Librascope at the sharp bend by the machinery, then cross the fallen trunks. Tell Yuj “You want to try them on?” and pick up the Phoenix Down beyond him. Take the left branch at the fork to ask Maqui “Where did the moogle come from?” Return to the fork and follow the right branch downhill.',
      },
      {
        kind: 'fight',
        quickCard: BOSS_QUICK_CARDS.gogmagogFirst, title: 'Gogmagog — first fight',
        text: 'Gogmagog attacks on the slope below Maqui, before you reach the meteorite. Serah and Noel’s starting Paradigms are enough to win.',
        tactics: [
          'Start in RAV/COM. Serah fills the chain gauge while Noel keeps it from draining. When the boss Staggers at 120%, switch to COM/COM and attack.',
          'When “Swipe” appears at the top of the screen, switch to two Sentinels (SEN/SEN) to guard. After the hit, heal with a Potion if needed and switch back to attacking. Check the first Gogmagog report when you win.',
        ],
        enemyIds: ['bestiary-007'],
      },
      { kind: 'collect', id: 'frag-009', text: 'Win to earn Gogmagog Fragment Alpha and 500 Crystarium Points (CP). Fragments are collectibles you earn from fights, quests and hidden pickups. The game lists them under Fragments in the menu, sorted by area and category.' },
      {
        kind: 'prose',
        text: 'Follow Noel downhill. Open the sphere on the ledge for 300 gil, then get the two Gysahl Greens from the sphere just below it. Keep both Greens.',
      },
      { kind: 'prose', cutoff: { title: 'End the first night at the meteorite', recovery: 'gate-seal' }, text: 'Answer any remaining night Live Triggers before examining the meteorite at Meteorite Impact Site. Examining it ends the night.' },
      { kind: 'route-link', targetId: 'era-new-bodhum-battle-rhythm', targetEpisodeId: 'ep-01', label: 'Optional: work on the green-clock streak while these encounters are weak' },
    ],
  },
  {
    id: 'era-new-bodhum-003-day', episodeId: 'ep-01', order: 4,
    era: 'New Bodhum 003 AF', title: 'Day two: the village errands and first artefact',
    narrative: [
      {
        kind: 'setup',
        title: 'Use the Crystarium on day two',
        text: 'When Serah wakes up, open the Crystarium from the menu. Spend your CP to level a role, learn moves and raise stats. You can also use Party Paradigms to choose the role sets you’ll switch between in battle.',
        tips: [
          'Spend Serah’s big nodes on Ravager for +2 Magic each and Noel’s on Commando for +2 Strength each. Save the small nodes for Sentinel and, once learned, Medic (MED): both give +6 HP on a big node. Don’t worry if you’ve already made a different choice. You can still earn everything.',
          'Take ATB +1 when it’s offered so you can queue more moves. For Serah, unlock Saboteur (SAB), then Medic, then Synergist (SYN). For Noel, take Synergist, Medic, then Saboteur. Once these roles are open, raise Accessory Capacity from 50 to 100. For later big nodes, Saboteur gives Noel +2 Strength from an odd level, while Saboteur and Synergist give Serah +2 Magic from an even level.',
          'Keep RAV/COM, COM/COM and SEN/SEN. Add a set with two Ravagers (RAV/RAV). Use it to fill the gauge faster after a Commando has slowed its drain.',
        ],
      },
      {
        kind: 'prose',
        text: 'Check the bedroom before leaving NORA House. The night answers determine whether the cube gives Lebreau’s Olive Tattoo, Golden Flower or a Potion.',
      },
      { kind: 'collect', id: 'adorn-lebreau-tattoo', text: 'Open the bedroom cube at the start of the morning and mark this if you received the Tattoo. On a replay, answer all five night prompts but give fewer than three funny answers for this variant.' },
      { kind: 'collect', id: 'adorn-golden-flower', text: 'Mark this instead if three funny night answers gave you the Golden Flower. You can replay the night later if you want the other decoration.' },
      {
        kind: 'prose',
        text: 'Go to the kitchen and say “Good morning, kupo!” to Lebreau to start the day’s prompts. Talk to Noel outside NORA House. In Town Square, let Mog lead you to the cat, then follow it to the southwest corner and choose “The cat is my only family!” Speak to Noel again after catching it. Examine the garden by the ruined house nearby and choose “So you’re like an endangered animal?” for another funny answer.',
      },
      {
        kind: 'prose',
        text: 'At the beach, examine the rocks under the palm with the yellow marker for Lightning’s Knife and answer its prompt. Start Nell’s Medical Kit quest now: she is sitting by the shore just east of that palm, before the fence. Talk to the children Mog flags in the village and follow the boy in the orange vest when he runs north into Winding Way.',
      },
      {
        kind: 'decision',
        title: 'Get Rhett to hand over the necklace',
        text: 'When you catch Rhett, choose “Talk to Miss Farron. Promise I won’t get mad.”, then “I don’t want to yell at you.” (Cross then Triangle on PlayStation, A then Y on Xbox). The prompt repeats if you pick a wrong answer. Answer the follow-up after receiving Snow’s Necklace, then talk to Noel by the ledge above Beachfront and pick “He’s like this really cool guy!” for the next reward.',
        priority: 'route',
      },
      {
        kind: 'prose',
        text: 'Follow the pier scene in Town Square back to Serah’s bedroom. Examine the mirror to get the Giant’s Artefact. Open the second bedroom cube before leaving: answer all the day-two prompts for Aqua Ribbon, or include at least four funny answers for Summery Parasol. The Lebreau, cat, garden and beach-ledge answers above can supply those four without a wrong answer to Rhett.',
      },
      { kind: 'collect', id: 'adorn-aqua-ribbon', text: 'Mark this if the second bedroom cube gave you Aqua Ribbon. To get it on a replay, answer every day prompt but give fewer than four funny answers.' },
      { kind: 'collect', id: 'adorn-summery-parasol', text: 'Mark if the second bedroom cube gave Summery Parasol after at least four funny day answers.' },
    ],
  },
  {
    id: 'era-new-bodhum-003-gate', episodeId: 'ep-01', order: 5,
    era: 'New Bodhum 003 AF', title: 'Tidal Shallows, Nell’s kit and the first Time Gate',
    narrative: [
      {
        kind: 'prose',
        text: 'Go north through Winding Way again. The tide is out east of the impact site, so take the new Tidal Shallows path between the Phoenix Down and Iron Bangle spheres. Equip the Bangle if your leader needs more HP. Leave the faint object above the square metal platform for a later visit; you can’t pick it up yet.',
      },
      { kind: 'sweep', title: 'First visit to Tidal Shallows', text: 'Look for Sarracenia around the exposed metal platforms. Strike while the Mog Clock is green if you can, then use RAV/COM to stagger it.', enemyIds: ['bestiary-059'] },
      {
        kind: 'fight',
        quickCard: BOSS_QUICK_CARDS.gogmagogSecond, title: 'Gogmagog — rematch',
        text: 'On the way back to the gate, approach the same slope above Meteorite Impact Site where Gogmagog intercepted you last night.',
        tactics: [
          'This time, Causality Barrier protects the boss until you Stagger it. Start in RAV/COM to slow the chain’s drain, then use RAV/RAV to reach 120%. Once the shield drops, switch to COM/COM and attack.',
          'Switch to SEN/SEN whenever “Swipe” appears. After the hit, use Potions as needed and go back to building the chain. This win fills a separate Gogmagog Enemy Report.',
        ],
        enemyIds: ['bestiary-008'],
      },
      { kind: 'collect', id: 'frag-010', text: 'Gogmagog Fragment Beta and 1,000 CP come from winning the rematch.' },
      { kind: 'collect', id: 'ep01-st-02', text: 'Check this after defeating Gogmagog at the impact site a second time.' },
      {
        kind: 'prose',
        text: 'A yellow chocobo now waits near the crater. Give it one Gysahl Green to ride, or walk back to the northwest edge of Winding Way. Near the slope down to the meteorite, take the branch opposite the Phoenix Down sphere and open the square chest for the Medical Kit. Go south through Beachfront and find Nell by the palm.',
      },
      { kind: 'collect', id: 'frag-091', text: 'Give Nell the Medical Kit at her spot by the shore to receive Heart Prism (50 CP). Picking up the kit alone does not award it.' },
      { kind: 'route-link', targetId: 'era-new-bodhum-chocobo-miles', targetEpisodeId: 'ep-01', label: 'Optional: use the chocobo return to work toward Saddle Sore' },
      {
        kind: 'decision',
        cutoff: { title: 'Leave New Bodhum 003 AF', recovery: 'revisit' },
        title: 'Take the first story gate',
        text: 'Return to the gold Time Gate beside the meteorite. Use the Giant’s Artefact and choose “I’m ready.” to leave, or “Maybe we should wait.” to stay. This opens the Historia Crux, the map you use to travel between places and years. Choose Bresha Ruins 005 AF to go on, or pick New Bodhum if you want to come back.',
        priority: 'route',
        beforeIds: ['frag-091'],
      },
      { kind: 'collect', id: 'ep01-st-03', text: 'Once the Giant’s Artefact opens the gate and Bresha Ruins 005 AF appears in the Historia Crux, check the first gate.' },
      { kind: 'route-link', targetId: 'era-bresha-005', targetEpisodeId: 'ep-02', label: 'Prepare before selecting Bresha Ruins 005 AF' },
    ],
  },
  {
    id: 'era-new-bodhum-battle-rhythm', episodeId: 'ep-01', order: 6, era: 'New Bodhum 003 AF',
    title: 'Build a streak from Winding Way', optional: true,
    narrative: [
      { kind: 'prose', text: 'After the Mog Clock tutorial beyond the Beachfront fence, move through Winding Way on foot. When a pack materializes, turn to face the nearest enemy and use Strike while the clock is green. Look for “Great!” outside and Preemptive Strike as the battle begins. If the target is out of reach, leave the encounter circle instead of letting the clock force a bad start.' },
      { kind: 'collect', id: 'ach-quick-draw', text: 'Check Quick Draw when the achievement pops from your preemptive battle starts. Keep winning these fights for the other counters; repeatedly retrying the same start is not the Quick Draw route.' },
      { kind: 'prose', text: 'Open with COM/RAV to keep the chain from draining; switch to RAV/RAV when the chain is steady, then COM/COM after Stagger. Use this on Pulsework Soldiers and other enemies that survive long enough to stagger. Win ordinary multi-enemy packs while passing through, rather than grinding one boss.' },
      { kind: 'collect', id: 'ach-staggering', text: 'Check Staggering when the award appears after building enemies to Stagger across your battles.' },
      { kind: 'collect', id: 'ach-budding-hunter', text: 'Check Budding Hunter when the cumulative enemy-defeat award appears. Each defeated enemy in a pack contributes.' },
      { kind: 'collect', id: 'ach-no-retreat', text: 'Check No Retreat when it unlocks from a run of wins without choosing Retry. If it has not fired by your next boss replay, deliberately finish a streak against early field packs first.' },
      { kind: 'decision', title: 'Build the green-clock streak if you still need it', priority: 'route', text: 'On a return to New Bodhum, walk along the water below the wooden ramp just past the Beachfront fence. Save after a run of Great! starts. If you start a fight without Great!, reload that save. Finish each battle until you earn No Retreat. After that, you can also pause after a Great! start and choose Retry to use the same slow enemy again for Clock Stopper.' },
      { kind: 'collect', id: 'ach-clock-stopper', text: 'Check Clock Stopper after 100 consecutive Great! openings, when the award appears. Avoid Retry-based medal practice until you are done with any No Retreat streak you are protecting.' },
    ],
  },
  {
    id: 'era-new-bodhum-chocobo-miles', episodeId: 'ep-01', order: 7, era: 'New Bodhum 003 AF',
    title: 'Ride a chocobo through Winding Way', optional: true,
    narrative: [
      { kind: 'prose', text: 'Ride the yellow chocobo from Meteorite Impact Site through Winding Way after the second fight. Use yellow chocobos for other long errands too: red ones keep eating Gysahl Greens while you ride. If you still need more distance much later, ride a yellow chocobo around the Plains of Eternity near Nomad Camp.' },
      { kind: 'collect', id: 'ach-saddle-sore', text: 'Check Saddle Sore when the game awards it for riding. Dismount if it hasn’t appeared yet. Only riding out in the field counts.' },
    ],
  },
];
