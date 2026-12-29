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
        text: 'The opening scene puts you in control of Lightning and starts the first round automatically. Take the Active Time Battle tutorial if this is your first XIII game; there is no Paradigm Pack or equipment setup here.',
        tactics: [
          'On the ground, use Auto-battle or queue Lightning’s attacks yourself. Her healing command restores HP and adds Protect and Shell; use it when the boss starts diving and firing projectiles.',
          'When the first round ends, keep the controller in hand for the entire Cinematic Action. Follow the displayed directions, tap the attack buttons when prompted, and mash only when the prompt repeats. This tutorial does not award a Cinematic Bonus for Trigger Finger.',
          'In the air, keep attacking and heal before or after Megaflare; the healing command now also grants Haste. Finish the second round to reach New Bodhum. Neither tutorial phase is a separate Enemy Report checkbox in this guide.',
        ],
      },
      {
        kind: 'prose',
        text: 'If the game detects a compatible Final Fantasy XIII save, Eternal Crystal shows up in Serah’s starting inventory. This optional save bonus is not one of the 160 Fragments.',
      },
      { kind: 'route-link', cutoff: { title: 'Prologue → New Bodhum', recovery: 'gate-seal' }, targetId: 'era-new-bodhum-003', targetEpisodeId: 'ep-01', label: 'Wake up in New Bodhum' },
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
        text: 'In Serah’s room in NORA House, examine the bedroom door for a Live Trigger, jump over the obstacles in the house, and answer the next one as you step into Town Square. Do not skip scenes if collecting Live Trigger rewards. Most answers change only the adornment; answering too few prompts usually gives a Potion instead.',
      },
      {
        kind: 'fight',
        title: 'Town Square tutorial waves',
        text: 'The attack starts outside NORA House. Clear the scripted Nekton and Meonekton groups with Noel before following him north along Beachfront.',
        tactics: [
          'Use Double Trouble (COM/COM) to remove the weakest target first. Try Slash & Burn (RAV/COM) to build chain quickly on a sturdier Meonekton. A Potion is your healing option; no one has Medic yet.',
          'Check both Enemy Reports after defeating them. Monster crystal drops are not enabled here yet.',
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
        text: 'Cross the low fence and talk to Noel at Beachfront. From here, swing while the Mog Clock is green for a preemptive strike, or leave its encounter radius to pass. Climb the wooden railing and hop onto the rock into Winding Way. Open the 3 Potions sphere at the starting ledge and speak to Noel again where he stops to look at Cocoon.',
      },
      { kind: 'sweep', title: 'Beachfront and Winding Way on the first night', text: 'Between the fence and the next waypoint, take green-clock field fights. Gorgonopsid, Spiceacilian and Pulsework Soldier appear here and on the lower Winding Way path. Heal with Potions if needed.', enemyIds: ['bestiary-014', 'bestiary-025', 'bestiary-152'] },
      {
        kind: 'prose',
        text: 'Follow Mog’s lit bobble to the map sphere near the lower building. Speak to Gadot after he jumps down and choose “This boss sounds like a bully!” if you want the funny-answer prize. At the hairpin by the machinery take the Librascope, then cross the trunks and choose “You want to try them on?” with Yuj. Take the Phoenix Down past him, turn left at that split to talk to Maqui (“Where did the moogle come from?”), then take the right branch downhill.',
      },
      {
        kind: 'fight',
        quickCard: BOSS_QUICK_CARDS.gogmagogFirst, title: 'Gogmagog — first fight',
        text: 'Gogmagog intercepts you on the slope after Maqui, before you reach the fallen meteorite. The two-character starting deck is all you need.',
        tactics: [
          'Begin with RAV/COM so Serah drives up the chain while Noel keeps it from draining. Once it staggers at 120%, switch straight to COM/COM to cash out the damage window.',
          'Watch the top of the screen for the Swipe caption: that is your clear defensive telegraph. Shift briefly into SEN/SEN to absorb the hit, then jump right back into offense and top up with Potions. Check the first Gogmagog report after the results.',
        ],
        enemyIds: ['bestiary-007'],
      },
      { kind: 'collect', id: 'frag-009', text: 'The first Gogmagog victory awards Gogmagog Fragment Alpha and 500 CP.' },
      {
        kind: 'prose',
        text: 'Continue downhill after Noel. Open the 300 gil sphere on the ledge and the 2 Gysahl Greens just below it; keep the Greens for chocobo jumps later.',
      },
      { kind: 'prose', cutoff: { title: 'End the first night at the meteorite', recovery: 'gate-seal' }, text: 'Examine the meteorite at Meteorite Impact Site to end the night. Finish your night Live Triggers first; the Leaving Seal can replay the opening.' },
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
        text: 'Serah wakes in NORA House with Crystarium and Party Paradigms available. Spend the first fight’s CP before going back out.',
        tips: [
          'Large-node focus: put Serah’s large nodes into RAV (+2 MAG) first—and later SAB or SYN only when their current level is even—while putting Noel’s large nodes into COM (+2 STR) and odd-level SAB. Spend small nodes on SEN and MED (+6 HP on large nodes is a weak trade), though imperfect picks never lock you out of 100% completion.',
          'Stage-expansion priority: grab ATB +1 immediately whenever offered, then unlock roles early (Serah: SAB → MED → SYN; Noel: SYN → MED → SAB) before expanding Accessory Capacity (50 → 100).',
          'Keep RAV/COM, COM/COM and SEN/SEN. Add a fourth RAV/RAV paradigm for short chain-building bursts once a Commando has stabilized the gauge.',
        ],
      },
      {
        kind: 'prose',
        text: 'Check the bedroom before leaving NORA House. The night answers determine whether the cube gives Lebreau’s Olive Tattoo, Golden Flower or a Potion.',
      },
      { kind: 'collect', id: 'adorn-lebreau-tattoo', text: 'Open the bedroom cube at the start of the morning and mark this if you received the Tattoo. On a replay, answer all five night prompts but give fewer than three funny answers for this variant.' },
      { kind: 'collect', id: 'adorn-golden-flower', text: 'Mark this instead if three funny night answers gave you the Golden Flower. The Leaving Gate Seal lets you return for the other variant.' },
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
      { kind: 'collect', id: 'adorn-aqua-ribbon', text: 'Mark if the second bedroom cube gave Aqua Ribbon. On a replay using Leaving, answer all the day prompts but use fewer than four funny answers for this variant.' },
      { kind: 'collect', id: 'adorn-summery-parasol', text: 'Mark if the second bedroom cube gave Summery Parasol after at least four funny day answers.' },
    ],
  },
  {
    id: 'era-new-bodhum-003-gate', episodeId: 'ep-01', order: 5,
    era: 'New Bodhum 003 AF', title: 'Tidal Shallows, Nell’s kit and the first Time Gate',
    narrative: [
      {
        kind: 'prose',
        text: 'Go north through Winding Way again. The tide has gone out east of the impact site; take the new Tidal Shallows path between the Phoenix Down and Iron Bangle spheres. Equip the Bangle if your leader is struggling for HP. The faint object above the square metal platform is Graviton Core Alpha: leave it for the Moogle Hunt return, not this chapter.',
      },
      { kind: 'sweep', title: 'First exposed Tidal Shallows', text: 'Walk around the exposed metal platforms on day two to meet Sarracenia. Land a green-clock hit if you can, then aim for stagger from RAV/COM. The toad and Exoray only appear on a later open-gate visit.', enemyIds: ['bestiary-059'] },
      {
        kind: 'fight',
        quickCard: BOSS_QUICK_CARDS.gogmagogSecond, title: 'Gogmagog — rematch',
        text: 'On the way back to the gate, approach the same slope above Meteorite Impact Site where Gogmagog intercepted you last night.',
        tactics: [
          'Round 2 adds Causality Barrier, a non-stagger damage shield that blocks raw COM/COM chip damage. Open with RAV/COM to anchor the chain, alternate into RAV/RAV to push rapidly to 120% Stagger, then switch to COM/COM the moment stagger drops the shield.',
          'Whenever the Swipe caption appears, shift briefly into SEN/SEN to absorb the blow before resuming your chain, and use Potions for recovery. This victory logs the separate second Gogmagog Enemy Report.',
        ],
        enemyIds: ['bestiary-008'],
      },
      { kind: 'collect', id: 'frag-010', text: 'Gogmagog Fragment Beta and 1,000 CP come from winning the rematch.' },
      { kind: 'collect', id: 'ep01-st-02', text: 'Check this after defeating Gogmagog at the impact site a second time.' },
      {
        kind: 'prose',
        text: 'A yellow chocobo is now near the impact site. It costs a Gysahl Green to mount; ride it or walk back up to the northwest edge of Winding Way. Take the Medical Kit from the square chest on the fork opposite the Phoenix Down side of the ridge, near the descent to the meteorite. From there go south through Beachfront to the palm and Nell.',
      },
      { kind: 'collect', id: 'frag-091', text: 'Give Nell the Medical Kit at her spot by the shore to receive Heart Prism (50 CP). Picking up the kit alone does not award it.' },
      { kind: 'route-link', targetId: 'era-new-bodhum-chocobo-miles', targetEpisodeId: 'ep-01', label: 'Optional: use the chocobo return to work toward Saddle Sore' },
      {
        kind: 'decision',
        cutoff: { title: 'Leave New Bodhum 003 AF', recovery: 'revisit' },
        title: 'Take the first story gate',
        text: 'Return to the gold Time Gate beside the meteorite. Present the Giant’s Artefact and choose “I’m ready.” to leave or “Maybe we should wait.” if you still have something to do. Regular travel back to New Bodhum remains available afterward.',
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
      { kind: 'decision', title: 'Only grind the green-clock streak if it is still missing', priority: 'route', text: 'On a return to New Bodhum, patrol the waterline below the wooden ramp just beyond the Beachfront fence rather than chasing wolves up the ridge. Keep Field Killer off if you have it. Save your streak in batches; if you start a fight without Great!, reload your last streak save. Finish fights normally until No Retreat is done; after that, another option is to pause after a Great! opening and choose Retry to repeat the same slow spawn for Clock Stopper.' },
      { kind: 'collect', id: 'ach-clock-stopper', text: 'Check Clock Stopper after 100 consecutive Great! openings, when the award appears. Avoid Retry-based medal practice until you are done with any No Retreat streak you are protecting.' },
    ],
  },
  {
    id: 'era-new-bodhum-chocobo-miles', episodeId: 'ep-01', order: 7, era: 'New Bodhum 003 AF',
    title: 'Make the backtrack count on chocoboback', optional: true,
    narrative: [
      { kind: 'prose', text: 'Once the yellow chocobo appears after the second encounter at the Meteorite Impact Site, use it for the return through Winding Way and other long errands. Dismount near the next search target. Yellow field chocobos are better for distance than red ones, which keep eating greens during the ride. If still short late in the game, use a yellow bird in the open Plains of Eternity near the Nomad Camp when you are already at the Steppe for hunts.' },
      { kind: 'collect', id: 'ach-saddle-sore', text: 'Check Saddle Sore when the field-riding award appears. Dismount if it has not appeared while riding; Serendipity races are not the field-ride route.' },
    ],
  },
];
