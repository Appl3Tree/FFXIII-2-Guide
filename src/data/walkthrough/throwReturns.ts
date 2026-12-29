import type { EraWalkthroughSection } from '../../types/guide';

export const ROUTE_THROW_RETURNS: EraWalkthroughSection[] = [
  {
    id: 'era-bresha-005-vita-lyrica', episodeId: 'ep-03b', order: 9,
    era: 'Bresha Ruins 005 AF', title: 'The locked passage behind Morris', optional: true,
    narrative: [
      { kind: 'prose', text: 'Once Mog can be thrown, select the open Bresha Ruins 005 AF node. Head down to the guard Morris next to the holding cell in Excavation Site. Accept Vita Lyrica if it is not active; you may have spoken to him on the first visit.' },
      { kind: 'prose', text: 'Walk to the fence along the excavation pit and aim at the sphere hanging over the giant hand. Wait for Mog to bring back the Holding Cell Key. Use it on the locked door in the back of the cell. Pick up the ten Vitality Chips inside, then follow the slope down toward Echoes of the Past.' },
      { kind: 'prose', text: 'Stop at the first left bend and use Moogle Hunt just before the turn. Open the revealed cube for the Army Comm Device. The passages farther on lead to a Butterfly Bow, a Unicorn Horn and a blue Crystal Gate; the device is the nearer, concealed cube.' },
      { kind: 'collect', id: 'frag-092', text: 'Backtrack through the cell and hand the Army Comm Device to Morris for Vita Lyrica (200 CP).' },
      { kind: 'route-link', cutoff: { title: 'Leave the holding-cell passage', recovery: 'revisit' }, targetId: 'era-bresha-300', targetEpisodeId: 'ep-postgame', label: 'If spending a Wild Artefact here, continue to the snowy ruins; bring another back for the Tower gate' },
    ],
  },
  {
    id: 'era-yaschas-01x-throw', episodeId: 'ep-03b', order: 10,
    era: 'Yaschas Massif 01X AF', title: 'The pit crystal, the Old Battery and the blue gate', optional: true,
    narrative: [
      { kind: 'prose', text: 'Return without closing the gate. If you did not start Mirror of Atropos, speak to Lester near the northeast statue ramp in the Paddraean Archaeopolis. At the southwest square below Hope’s control-room ramp, throw Mog behind the stacked crates for the Old Battery. Keep it for the other era.' },
      { kind: 'prose', text: 'Follow the path down to the southern gates. The cube under the T-bridge by the gold gate holds Ivory Crystal. Hunt along the rubble near the three-way fork east of the western blue gate for Onyx Crystal. Then stand at the rim of the triangular pit just east of the blue gate and throw Mog down to the third cube for Emerald Crystal.' },
      { kind: 'collect', id: 'frag-102', text: 'Bring all three named Crystals to Lester in the Archaeopolis for Mirror of Atropos (300 CP). The Old Battery is not part of this hand-in.' },
      { kind: 'prose', text: 'The western blue gate is the one you will need for Augusta Tower 300 AF. You can open it now for one Wild Artefact or wait until the story stops at 50F in Augusta Tower 200 AF.' },
      { kind: 'route-link', cutoff: { title: 'Leave Yaschas Massif 01X AF after the Throw return', recovery: 'revisit' }, targetId: 'era-yaschas-010-throw', targetEpisodeId: 'ep-03b', label: 'Deliver the battery and collect the suspended jewel in 010 AF' },
    ],
  },
  {
    id: 'era-yaschas-010-throw', episodeId: 'ep-03b', order: 11,
    era: 'Yaschas Massif 010 AF', title: 'Two pickups at the statue ramps', optional: true,
    narrative: [
      { kind: 'prose', text: 'Select 010 AF without closing it, not 01X or 100. Return north to the Paddraean Archaeopolis. Cole stands at the foot of Hope’s ramp; talk to him to accept his battery request if needed.' },
      { kind: 'collect', id: 'frag-098', text: 'Hand Cole the Old Battery from behind the 01X crates for Amur’s Sphere (300 CP).' },
      { kind: 'collect', id: 'frag-096', text: 'Climb the western ramp to the fal’Cie head. Use Moogle Hunt near its mouth and throw Mog at the suspended cube for Pathos Jewel (300 CP).' },
      { kind: 'route-link', cutoff: { title: 'Leave Yaschas Massif after Cole’s turn-in', recovery: 'revisit' }, targetId: 'era-academia-400', targetEpisodeId: 'ep-04', label: 'Continue the story at Academia 400 AF' },
    ],
  },
  {
    id: 'era-oerba-200-wild-return', episodeId: 'ep-03b', order: 12,
    era: 'Oerba 200 AF', title: 'The ledge below Village Proper', optional: true,
    narrative: [
      { kind: 'prose', text: 'With Moogle Throw learned on the Sunleth beast ride, return to the open Oerba 200 AF node. Walk to Village Proper and find the large tree beside Chocolina. Take the west street along the south side of the trees. Look down the east side of the northwest building at the wing-shaped sheet of metal beside the inaccessible ledge.' },
      { kind: 'collect', id: 'wild-03', text: 'Throw Mog at the floating Wild Artefact on that ledge and wait for him to return. The Core on the village roof is a different pickup.' },
      { kind: 'route-link', cutoff: { title: 'Leave the Oerba ledge return', recovery: 'revisit' }, targetId: 'era-oerba-200', targetEpisodeId: 'ep-03a', label: 'Return to the Oerba route if you also need Core Gamma' },
    ],
  },
];
