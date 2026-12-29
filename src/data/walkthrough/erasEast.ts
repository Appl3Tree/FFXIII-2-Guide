import type { EraWalkthroughSection } from '../../types/guide';

export const ROUTE_ERAS_EAST: EraWalkthroughSection[] = [
  {
    id: 'era-bresha-300',
    episodeId: 'ep-postgame',
    order: 10,
    era: 'Bresha Ruins 300 AF',
    title: 'The snowy ruins and three bounties',
    optional: true,
    narrative: [
      {
        kind: 'prose',
        text: 'This detour opens as soon as you learn Moogle Throw on the Animal Trail in Sunleth Waterscape 300 AF. If you have not opened Bresha Ruins 300 AF, return to 005 AF without closing its gate. In the Excavation Site, throw Mog at the sphere over the giant hand in the central pit to get the Holding Cell Key.',
      },
      {
        kind: 'prose',
        text: 'Unlock the gate at the back of the holding cell by Morris. Follow the passage beyond it into Echoes of the Past; the two side dead ends hold the Butterfly Bow and a Unicorn Horn. Spend one Wild Artefact at the blue crystal gate at the end of the passage. Once the node is open, enter Bresha Ruins 300 AF from the Historia Crux.',
      },
      {
        kind: 'setup',
        title: 'Set a safe deck at the snowy arrival gate',
        text: 'The three local ring quests do not require a fight. Early in Episode 3, carry a few Gysahl Greens and be ready to leave stronger encounters rather than grind through them.',
        tips: [
          'For ordinary packs, Serah as Ravager, Noel as Commando, and a leveled Pulsework Knight as Sentinel make a safe opener. Bring a Medic such as Cait Sith and slot RAV/COM/MED for recovery.',
          'The dark distortions here can be regular Tonberry, not the Don Tonberry needed for Beast Tamer. Move away from the distortion while the Mog Clock is still running if you came just for the quests.',
        ],
      },
      {
        kind: 'prose',
        text: 'At the stairs beside the arrival gate in Echoes of the Past, look over the stone fence into the walled patch to the northeast. Throw Mog at the treasure cube for the Labyrinth Gate Seal, or ride the nearby red chocobo up the stairs and hold Jump to glide over. Red chocobos keep consuming Gysahl Greens as you ride.',
      },
      {
        kind: 'prose',
        text: 'Talk to Jonah on the stairs and accept his Recording Device job. Go to the northwest end of the tunnels where you fought Ghast in 005 AF. In the dead-end chamber, use Moogle Hunt when Mog lights up and open the revealed cube.',
      },
      { kind: 'sweep', title: 'Snowy tunnels: Circuitron and regular Tonberry', text: 'Take Circuitron packs on the way to Jonah’s Recording Device. The dark vortex in the northern tunnels can contain a regular Tonberry; take it only with a party that can handle the fight. Don Tonberry in 100 AF is a different report.', enemyIds: ['bestiary-161', 'bestiary-112'] },
      { kind: 'collect', id: 'frag-071', text: 'Bring the Recording Device back to Jonah on the arrival stairs for the Platinum Ring.' },
      {
        kind: 'prose',
        text: 'Take the middle underground branch of Echoes of the Past and accept the job from Thurston, the bounty hunter in the tunnel. Head back outside to the open pillars beyond Jonah’s stairs, where the Yaschas story gate stood in 005 AF. Talk to the patrolling soldier called Commander for the Commander’s Report.',
      },
      { kind: 'sweep', title: 'Snowy northern tunnel mouth', text: 'Walk outside Echoes of the Past around the northern tunnel entrance for a Maestro accompanied by two Munchkins. Defeat one ordinary Munchkin as well as the large Maestro; a plain Munchkin pack only records the former.', enemyIds: ['bestiary-091', 'bestiary-092'] },
      { kind: 'collect', id: 'frag-072', text: 'Take the Commander’s Report back underground to Thurston for the Mythril Ring.' },
      {
        kind: 'prose',
        text: 'Follow the open path east into Lamentable Rest, to the graveyard at the northeast end of the map. Use Moogle Hunt on the shadowy man to reveal Lex and accept his request to find his friend. Before leaving the graveyard, continue east to the flower near the monument and examine it to pick the Silver Petal for Jed in 005 AF.',
      },
      {
        kind: 'decision',
        title: 'Answer Brant with three jokes',
        text: 'Backtrack west into the middle tunnels of Echoes of the Past and find Brant, the man in green. Once Lex’s quest is active, talk to Brant and choose “A job as a shoe salesman would be your best fit.”, “Need an ark? I Noah guy.”, and “Salt merchants are movers and shakers.” in that order (PS: Triangle, Cross, Circle; Xbox: Y, A, B). Keep the resulting My Buddy’s Message. A wrong answer restarts the joke sequence; talk to Brant again.',
        priority: 'route',
      },
      { kind: 'collect', id: 'frag-070', text: 'Return to the revealed Lex in Lamentable Rest and give him My Buddy’s Message. He awards the Iridium Ring before vanishing.' },
      { kind: 'collect', id: 'wild-10', text: 'Examine the Wild Artefact that appears where Lex stood. The Iridium Ring hand-in makes it appear; it does not put the artefact straight into your inventory.' },
      {
        kind: 'decision',
        cutoff: { title: 'Open the next Crystal Gate', recovery: 'revisit' },
        title: 'Open the Yaschas Massif 110 AF gate when you have a spare artefact',
        text: 'The blue gate is in the small northeast clearing of Echoes of the Past, on the branch northwest of the old Atlas battlefield that was blocked in 005 AF. Pick up the Unicorn Horn east of it. You can spend any Wild Artefact here to open Yaschas Massif 110 AF now, or save it for a still-unopened story gate and open 110 AF when you return for Ronan’s Old Device.',
        priority: 'route',
      },
      { kind: 'route-link', targetId: 'era-bresha-005-silver-petal', targetEpisodeId: 'ep-postgame', label: 'Take the Silver Petal to Jed in Bresha Ruins 005 AF' },
      { kind: 'route-link', targetId: 'era-yaschas-110', targetEpisodeId: 'ep-postgame', label: 'Visit Yaschas Massif 110 AF if you opened its gate' },
    ],
  },
  {
    id: 'era-bresha-005-silver-petal',
    episodeId: 'ep-postgame',
    order: 11,
    era: 'Bresha Ruins 005 AF',
    title: 'Deliver Jed’s Silver Petal',
    optional: true,
    narrative: [
      {
        kind: 'prose',
        text: 'With the Silver Petal in hand, select the original Bresha Ruins 005 AF node. Go past the Atlas battlefield into Lamentable Rest to find Jed, the silver-haired man by the northeast monument near Alyssa. If you did not take his request on the first visit, accept it now after Atlas, Unio Mystica, Ghast and Ars Symphonica are complete.',
      },
      { kind: 'collect', id: 'frag-093', text: 'Talk to Jed with the Silver Petal from the snowy graveyard in 300 AF to receive Anima Miseria.' },
      { kind: 'route-link', targetId: 'era-bresha-100', targetEpisodeId: 'ep-postgame', label: 'Start the remaining bounty rings once Advanced Moogle Hunt is available' },
    ],
  },
  {
    id: 'era-bresha-100',
    episodeId: 'ep-postgame',
    order: 20,
    era: 'Bresha Ruins 100 AF',
    title: 'Three ring jobs and Ronan’s request',
    optional: true,
    narrative: [
      {
        kind: 'prose',
        text: 'You can start this after learning Advanced Moogle Hunt in New Bodhum 700 AF, before the finale. If Bresha Ruins 100 AF is still locked, return to A Dying World 700 AF. From the scorched gate in Abyssal Fissure head south, reveal the missing bridge with Moogle Hunt and cross southwest into The Black Sands. Spend a Wild Artefact at the blue gate in the southwest of The Black Sands to unlock Bresha Ruins 100 AF.',
      },
      {
        kind: 'prose',
        text: 'You arrive by the scorched gate in Lamentable Rest. Walk west into Echoes of the Past, speak to Pat on the road, and accept her weapon materials job. Enter the tunnel by Chocolina farther west and follow it into the northern tunnels. Where Mog reacts along the northern passage, use Advanced Moogle Hunt on the deeply hidden cube for the Weapon Material.',
      },
      { kind: 'collect', id: 'frag-068', text: 'Bring the Weapon Material back to Pat on the road west of Lamentable Rest for the Palladium Ring.' },
      {
        kind: 'prose',
        text: 'Find the Professor outside the southern tunnel entrance, near the red chocobo southwest of Chocolina. Accept his request, enter the tunnel by him, and take the east branch at its fork. Use Advanced Moogle Hunt on the phased-out Assistant at the east end, then talk to him for the Monster Analysis Report.',
      },
      { kind: 'sweep', title: 'Tempest on the Assistant route', text: 'Take field fights inside the Echoes of the Past tunnels on the way to or from the Assistant. Tempest can appear alone, in pairs or with Munchkins.', enemyIds: ['bestiary-164'] },
      { kind: 'collect', id: 'frag-069', text: 'Take the Monster Analysis Report back to the Professor at the tunnel mouth for the Osmium Ring.' },
      {
        kind: 'prose',
        text: 'Go east into the southern clearing with the stone pillars and open the cube by the wall for the Eternity Gate Seal, which lets you reset Serendipity. Continue east to Walter just outside the southeast pocket; accept his request before talking to the mercenary inside.',
      },
      { kind: 'sweep', title: 'A Purple Chocobo on the surface', text: 'While walking the surface route of Echoes of the Past, check ordinary spawns for a lone Purple Chocobo. It is not the red riding chocobo. Attack before it can flee; the stone-pillar clearing is a place to search, not a fixed spawn marker.', enemyIds: ['bestiary-124'] },
      {
        kind: 'decision',
        title: 'Flatter Raymond three times',
        text: 'Each time you talk to Raymond in the southeast pocket, choose the compliment: “Are you the famous Raymond?”, “That’s an extraordinary weapon!”, then “I’d love for you to teach me how to fight!” (PS: Square, Cross, Triangle; Xbox: X, A, Y). If he gets angry, start the conversation sequence again; the reward is not lost.',
        priority: 'route',
      },
      { kind: 'collect', id: 'frag-066', text: 'Raymond’s third successful Live Trigger awards the Ruthenium Ring immediately. Walter does not need a separate turn-in.' },
      {
        kind: 'prose',
        text: 'Open the sphere behind Raymond in the southeast corner for Serah’s Chrysalis Arc. Use Advanced Moogle Hunt across from it for the Elixir. Walk through this pocket before leaving so it counts towards the shared Bresha Ruins map.',
      },
      {
        kind: 'prose',
        text: 'After all three rings, leave the southeast pocket and follow the upper surface road back to the scorched arrival gate in Lamentable Rest. Accept Ronan’s request by the gravestone. He needs you to inspect the offering centuries later, not the one beside him.',
      },
      { kind: 'route-link', targetId: 'era-bresha-300-old-device', targetEpisodeId: 'ep-postgame', label: 'Find Ronan’s device in Bresha Ruins 300 AF' },
    ],
  },
  {
    id: 'era-bresha-300-old-device',
    episodeId: 'ep-postgame',
    order: 21,
    era: 'Bresha Ruins 300 AF',
    title: 'Read the grave offering in the future',
    optional: true,
    narrative: [
      {
        kind: 'prose',
        text: 'With Ronan’s Rhodium Ring quest active, select Bresha Ruins 300 AF and take the upper path to Lamentable Rest in the northeast. Beyond Lex’s spot, examine the tattered Carbuncle doll at the gravestone by the monument. It gives you the Old Device now; examining the offering on the first visit only describes it.',
      },
      {
        kind: 'prose',
        text: 'If you have a spare Wild Artefact and left Yaschas Massif 110 AF locked, open its blue gate in the adjacent northeast clearing of Echoes of the Past while you’re here. Select Bresha Ruins 100 AF next, not the new Yaschas node: Porter’s request must be active before the password hunt.',
      },
      { kind: 'route-link', targetId: 'era-bresha-100-porter', targetEpisodeId: 'ep-postgame', label: 'Give the Old Device to Ronan and meet Porter' },
    ],
  },
  {
    id: 'era-bresha-100-porter',
    episodeId: 'ep-postgame',
    order: 22,
    era: 'Bresha Ruins 100 AF',
    title: 'Unlock the control room and start the password hunt',
    optional: true,
    narrative: [
      { kind: 'collect', id: 'frag-067', text: 'Return to Ronan by the grave in Lamentable Rest and give him the Old Device. The Rhodium Ring hand-in removes the barrier to the control room.' },
      {
        kind: 'prose',
        text: 'Head west into Echoes of the Past and enter the northern tunnels. At the fork, take the east branch to the room with the Atlas Control Device. Use Advanced Moogle Hunt on the deeply hidden cube in the room for the Disaster Gate Seal.',
      },
      {
        kind: 'decision',
        title: 'Accept Porter’s mission before looking for either password',
        text: 'Talk to Porter in front of the device and answer Yes to take the Adamantite Ring quest. Now you can ask Uma in Yaschas Massif 100 AF about the first password; the second comes from the control device in the 300 AF ruins. Keep the quest active on the original timeline.',
        priority: 'route',
      },
      { kind: 'route-link', targetId: 'era-yaschas-100-rubies', targetEpisodeId: 'ep-postgame', label: 'Get Uma’s information and resolve the 100 AF Rubies of Grief' },
    ],
  },
  {
    id: 'era-yaschas-100-rubies',
    episodeId: 'ep-postgame',
    order: 23,
    era: 'Yaschas Massif 100 AF',
    title: 'Uma, four Rubies of Grief and two different rifts',
    optional: true,
    narrative: [
      {
        kind: 'prose',
        text: 'This area is accessible in Episode 4, before the core hand-in. If the node is still locked, go down from Chocolina to the lowest level of New Town in Academia 400 AF, follow the lower walkways to the blue gate at the south end and use one Wild Artefact. In 100 AF you arrive at the camp in the Paddraean Archaeopolis.',
      },
      {
        kind: 'prose',
        text: 'Go up to Hope’s old command tent. If Porter’s Adamantite Ring quest is active, talk to Uma here for Thorne’s Information; bring that to the man in 110 AF. On an early Episode 4 visit, skip Uma for now and return straight to this tent when Porter sends you. Before leaving the tent, use Moogle Hunt by the back of the conference table for the Bulb of Hope; you can bring it to Lambert once his Ruby is ready.',
      },
      {
        kind: 'prose',
        text: 'Accept Karl’s picture request from the Ruby of Grief in the main camp. On your way out, look behind the crates under the ramp to the giant fal’Cie head. Stand on the east side of the crates and throw Mog at the cube for the Sealed Tablet. On the entrance ramp near Chocolina, look over the side and throw Mog at the cube below for the Reminiscence Gate Seal.',
      },
      {
        kind: 'prose',
        text: 'Pass Chocolina and use Moogle Hunt by the two fallen rock slabs just south of her to reveal the Comm Device. From the fork south of her, take the path east to the dead end beneath the rocks. Use Moogle Hunt at the end and open the cube for the Picture Frame.',
      },
      { kind: 'collect', id: 'frag-078', text: 'Return to Karl’s red orb in the main camp and hand over the Picture Frame to receive Helmwige’s Nightshade. This makes Lambert and Sarina available.' },
      { kind: 'collect', id: 'frag-079', text: 'Back in the Pass of Paddra, speak to Lambert’s Ruby at the fork just south of Chocolina. Accept the request, then speak again to give him the Bulb of Hope from the command tent for Siegrune’s Spiritbloom.' },
      {
        kind: 'prose',
        text: 'If you still need Graviton Core Epsilon for the story, take the west route to the old searchlight clearing in the Pass of Paddra. Look on the west rim of the largest triangular crack and use Moogle Hunt where Mog’s bobble lights up. The Episode 4 core sweep tracks this pickup.',
      },
      { kind: 'collect', id: 'frag-077', text: 'Follow the pass to its southeast branch. At Sarina’s red orb just before the distortion, accept her request and hand her the Comm Device from the rock slabs for Schwertleite’s Flower.' },
      {
        kind: 'prose',
        text: 'The cube on the east turn off the central path north of Sarina holds Noel’s Blessed Blade. Open it there rather than looking for it beyond the crystal gate.',
      },
      {
        kind: 'setup',
        title: 'Plan the Hands of Time rifts',
        text: 'The clocks change between attempts. Once you pick a number, the two hands jump that many positions around the circle, one in each direction. Your next pick has to be an uncleared number under one of the hands.',
        tips: [
          'Count cleared positions when moving the hands. If an uncleared number cannot be reached from any other number, it has to be the first pick.',
          'Trace the last few moves before committing. If both hands point to cleared spaces before the clock is empty, restart the stage and plan a different route.',
        ],
      },
      { kind: 'collect', id: 'frag-083', text: 'Walk past Sarina to the distortion blocking the blue gate at the southeast end of the pass. Clear all four Hands of Time stages for the Book of Valhalla. This rift is available before the Ruby quests and does not give a Wild Artefact.' },
      {
        kind: 'prose',
        text: 'The gate beyond the cleared rift takes a Wild Artefact and leads to Sunleth Waterscape 400 AF. Leave it for that detour if you want to finish the Ruby chain on this visit first.',
      },
      { kind: 'collect', id: 'frag-080', text: 'With Lambert and Sarina helped, go to the red orb named Palmer near the north edge of the old searchlight clearing in the northwest Pass of Paddra. Accept the request and hand over the Sealed Tablet from beneath the fal’Cie ramp for Rossweisse Skyblossom.' },
      { kind: 'collect', id: 'frag-082', text: 'Return to the lower Archaeopolis camp and approach the new distortion below the ramp to the fal’Cie head. Finish its three Hands of Time stages to receive the Book of Shambala.' },
      { kind: 'collect', id: 'wild-06', text: 'The same clear of the camp rift awards the Wild Artefact directly alongside the Book of Shambala. You do not need to pick anything up from the ground.' },
      { kind: 'route-link', targetId: 'era-yaschas-110', targetEpisodeId: 'ep-postgame', label: 'Carry the clue and the Book of Shambala into Yaschas Massif 110 AF' },
      { kind: 'route-link', targetId: 'era-sunleth-400', targetEpisodeId: 'ep-postgame', label: 'Follow the blue gate beyond the Book of Valhalla rift to Sunleth Waterscape 400 AF' },
    ],
  },
  {
    id: 'era-yaschas-110',
    episodeId: 'ep-postgame',
    order: 24,
    era: 'Yaschas Massif 110 AF',
    title: 'The missing sister, the searchlights and the western hunt',
    optional: true,
    narrative: [
      {
        kind: 'prose',
        text: 'The blue gate in northeastern Echoes of the Past, Bresha Ruins 300 AF, unlocks this era with any Wild Artefact. You can start the three Ruby quests and get the Outdoor Watch as early as the Episode 3 Moogle Throw detour, but bring the Book of Shambala from 100 AF and Uma’s information once you want to finish everything on one visit.',
      },
      {
        kind: 'prose',
        text: 'From the arrival gate in the Paddraean Archaeopolis, speak to Marie, the nearby red Ruby, and accept her request to find Millie. At the old command tent, use Moogle Hunt for the Service Manual before leaving the camp. The treasure cube on the western ramp up to the statue holds the Maleficence Gate Seal.',
      },
      {
        kind: 'decision',
        title: 'Use Uma’s clue at the eastern dead end',
        text: 'On your way south from Chocolina, take the eastern branch to its rocky dead end if you have Thorne’s Information. Use Moogle Hunt to reveal the wandering man and talk to him. When he asks who he is, choose “Thorne” (PS Cross / Xbox A). Without Uma’s clue from 100 AF, leave this detour until Porter’s mission is active and you have spoken to her.',
        priority: 'route',
      },
      { kind: 'collect', id: 'frag-006', text: 'Thorne gives you Control Device Password 1 after you remind him of his name. Keep it for Porter in Bresha Ruins 100 AF.' },
      {
        kind: 'prose',
        text: 'Backtrack to the main path and head southwest to the old searchlight clearing. Follow the passage southeast of that clearing into the short spur that was closed in the earlier eras. Use Moogle Hunt on the wandering silhouette of Millie and speak to her for the Wedding Jewelry.',
      },
      { kind: 'sweep', title: 'Pass of Paddra on the way to Millie', text: 'A pack of two Imps and two Chunerpetons can give both ordinary reports. For Kanna Kamuy, check rare rifts along the approach to the clearing; Battlemania can help on a later visit. The quest-marked Ugallu is a different fight.', enemyIds: ['bestiary-031', 'bestiary-028', 'bestiary-064'] },
      { kind: 'collect', id: 'frag-075', text: 'Give Millie’s Wedding Jewelry to Marie by the camp’s arrival gate for Gerhilde’s Blossom.' },
      {
        kind: 'prose',
        text: 'Now accept Abraham’s searchlight request from the Ruby on the lower Archaeopolis level near the foot of the statue ramp. Take the Service Manual you picked up at the command tent and head back to the old searchlight clearing.',
      },
      {
        kind: 'prose',
        text: 'At the north edge of the clearing, look down into the deep gorge. Throw Mog at the square treasure cube below to retrieve the Outdoor Watch. Keep it for Shannon back in Yaschas Massif 010 AF; it is not a Ruby turn-in.',
      },
      {
        kind: 'decision',
        title: 'Show the engineer the manual',
        text: 'Ride a red chocobo and use a running jump with Jump held to reach the isolated high plateau northeast of the old searchlights. With the Service Manual in your inventory, speak to the Technical Engineer on top and choose “The manual” (PS Triangle / Xbox Y). He gives you the Technician’s Note. You can talk to him again if you chose something else or came without the manual.',
        priority: 'route',
      },
      { kind: 'collect', id: 'frag-074', text: 'Hand the Technician’s Note to Abraham’s Ruby at the foot of the statue ramp for Waltraute’s Flower.' },
      {
        kind: 'prose',
        text: 'Climb past the command tent to the upper ramp and accept Annaud’s request for evidence. Return to the old searchlight clearing and find the large crack with a pole sticking out. Use Moogle Hunt on the east side of the crack and open the treasure cube for the Terrorists’ Mark.',
      },
      { kind: 'collect', id: 'frag-076', text: 'Return to Annaud above the command tent and hand over the Terrorists’ Mark for Ortlinde’s Bloom.' },
      { kind: 'collect', id: 'frag-081', text: 'Go to the new distortion in the far southwest clearing of the Pass of Paddra. Clear its four Hands of Time stages for the Book of Avalon. If you also have the Book of Shambala from 100 AF, the last Ruby is ready.' },
      {
        kind: 'prose',
        text: 'After both books, talk to the new Ruby of Grief next to Chocolina in the Pass of Paddra. Accept the hunt and stop on the path before you enter its marked clearing. If the Ruby is not yet there because you came early, finish the four 100 AF Ruby requests and their camp rift, then return here.',
      },
      { kind: 'route-link', targetId: 'era-yaschas-100-rubies', targetEpisodeId: 'ep-postgame', label: 'Get the Book of Shambala if the last Ruby is absent' },
      {
        kind: 'fight',
        title: 'The beast in the western clearing',
        realTitle: 'Ugallu',
        text: 'The hunt places a blue target marker in the western clearing of the Pass of Paddra, by the old searchlight area. Set your deck before stepping onto the marker; you are looking for a fixed quest encounter, not a random pack.',
        tactics: [
          'Bring a sturdy Sentinel such as a leveled Pulsework Knight or Bunkerbeast, a Medic with Esuna, and a Commando monster. Queue RAV/COM/SEN to anchor the chain and RAV/RAV/SEN to push it to 160%.',
          'Roar gives it buffs you cannot dispel. If Serah has Deprotect, use SAB/COM/SEN to land it and let Noel keep the chain stable. Do not spend turns trying Poison or Launch.',
          'Keep a Sentinel in as Virulent Breath approaches, then shift to MED/MED/SEN if both characters have Medic, or SEN/SEN/MED with your healer monster, to clear ailments. Carry Remedies for emergency cleansing.',
          'Prefer Fire or Ice to Lightning and Wind while building the chain. At stagger, hit it with physical Commandos; keep the Sentinel in if you are still taking heavy damage.',
        ],
        enemyIds: ['bestiary-017'],
      },
      { kind: 'collect', id: 'frag-023', text: 'After you defeat Ugallu, record the Bestiary victory and the Ugallu Fragment. The fragment is awarded automatically; no return to the last Ruby is required.' },
      { kind: 'route-link', targetId: 'era-yaschas-010-outdoor-watch', targetEpisodeId: 'ep-postgame', label: 'Return the Outdoor Watch to Shannon in 010 AF' },
      { kind: 'route-link', targetId: 'era-bresha-300-password', targetEpisodeId: 'ep-postgame', label: 'Get the other control device password in Bresha Ruins 300 AF' },
    ],
  },
  {
    id: 'era-yaschas-010-outdoor-watch',
    episodeId: 'ep-postgame',
    order: 25,
    era: 'Yaschas Massif 010 AF',
    title: 'Return Shannon’s Outdoor Watch',
    optional: true,
    narrative: [
      {
        kind: 'prose',
        text: 'Take the Outdoor Watch from the northern gorge in 110 AF back to the original Yaschas Massif 010 AF. Cross the Pass of Paddra to the Archaeopolis and find Shannon on the lowest level of the camp, at the foot of the ramps to the fal’Cie head. If her request is not active, accept it now; it is available once you have the Hollow Artefact and a free quest slot.',
      },
      { kind: 'collect', id: 'frag-099', text: 'Talk to Shannon with the Outdoor Watch to earn Innocence’s Sacred Sphere. The fragment comes from the conversation in 010 AF, not the treasure cube in 110 AF.' },
      { kind: 'route-link', targetId: 'era-bresha-300-password', targetEpisodeId: 'ep-postgame', label: 'Resume the Adamantite Ring password hunt' },
    ],
  },
  {
    id: 'era-bresha-300-password',
    episodeId: 'ep-postgame',
    order: 26,
    era: 'Bresha Ruins 300 AF',
    title: 'The password hidden in the Atlas device',
    optional: true,
    narrative: [
      {
        kind: 'prose',
        text: 'With Password 1 in hand and Porter’s Adamantite Ring quest active, return to the snowy ruins. Take the east branch of the northern Echoes of the Past tunnels to the Atlas Control Device room. Talk to the Government Agent next to the machine for permission, then examine the machine itself to enter the Temporal Rift.',
      },
      {
        kind: 'setup',
        title: 'Cross the Tile Trial',
        text: 'This rift has three Tile Trial boards. Look at each board from the start and trace a path through every crystal that leaves you a route to the exit.',
        tips: [
          'Ordinary tiles collapse after you step off them once. Use the double-use tiles where your path must cross itself.',
          'Pick up the crystals in short dead ends first if you can exit them over a double-use tile. Only step onto the exit after collecting all the crystals.',
        ],
      },
      { kind: 'collect', id: 'frag-007', text: 'Finish the third board to receive Control Device Password 2. The agent grants access to the trial, not the password itself.' },
      { kind: 'route-link', targetId: 'era-bresha-100-kalavinka', targetEpisodeId: 'ep-postgame', label: 'Give Porter both passwords in Bresha Ruins 100 AF' },
    ],
  },
  {
    id: 'era-bresha-100-kalavinka',
    episodeId: 'ep-postgame',
    order: 27,
    era: 'Bresha Ruins 100 AF',
    title: 'Finish the last ring and clear the landing site',
    optional: true,
    narrative: [
      { kind: 'collect', id: 'frag-073', text: 'With both Control Device Password fragments, return to the eastern room in the northern tunnels and talk to Porter beside the device. His successful test awards the Adamantite Ring.' },
      {
        kind: 'prose',
        text: 'Speak to Porter again and say Yes to the new monster job after the tremor. Before surfacing, set a three-Sentinel guard paradigm using a Sentinel monster, and equip lightning-resistant accessories such as a Spark Ring if you have one. Leave a healing paradigm in the deck.',
      },
      {
        kind: 'fight',
        title: 'The airborne bounty',
        realTitle: 'Kalavinka',
        text: 'With Porter’s new quest active, leave the northern tunnels and approach the blue marker in the main pillars clearing of Echoes of the Past. The fight starts as you approach the target.',
        tactics: [
          'Guard with SEN/SEN/SEN when Hellstorm Bolt is announced. A Synergist who knows Shell can help, but still guard the charged hit and heal afterward.',
          'Land Deprotect or Deshell with a Saboteur if needed, then use RAV/COM/SEN to hold the chain and RAV/RAV/SEN to stagger at 150%. Lightning heals it, so use Fire or Ice instead of Thunder or Sparkstrike.',
          'Switch to Commandos in stagger and heal as needed with MED/MED/SEN or SEN/SEN/MED. Skip Poison and do not count on Launch.',
        ],
        enemyIds: ['bestiary-147'],
      },
      { kind: 'collect', id: 'frag-021', text: 'After the win, record Kalavinka’s Bestiary defeat and the Kalavinka Fragment. The victory also gives the Toilet Paper Coupon; there is no second reward to collect from Porter.' },
      {
        kind: 'prose',
        text: 'Visit the Mystic in Serendipity once you have cleared all four Yaschas eras for Encounter Master. Completing all three Bresha eras as well earns Rolling in CP from her. Don Tonberry is a separate, repeatable distortion hunt here; return with Battlemania and Monster Collector rather than waiting on a rare spawn during these jobs.',
      },
      { kind: 'route-link', targetId: 'era-bresha-100-don-tonberry', targetEpisodeId: 'ep-postgame', label: 'Return for the Don Tonberry hunt and Beast Tamer' },
    ],
  },
];
