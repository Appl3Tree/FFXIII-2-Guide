import type { StoryEpisode, WildArtefactEntry } from '../types/guide';

export const WILD_ARTEFACTS: WildArtefactEntry[] = [
  { id: 'wild-01', number: 1, location: 'Bresha Ruins 005 AF · Echoes of the Past', requirement: 'Moogle Hunt', recommendedGate: 'Bresha Ruins 005 AF → Bresha Ruins 300 AF, or keep it for Augusta Tower 300 AF', notes: 'Reveal it beside the pillars after the Moogle Hunt lesson. Reaching the 300 AF gate requires returning once you can grab the Holding Cell Key hanging above the giant hand.' },
  { id: 'wild-02', number: 2, location: 'Sunleth Waterscape 300 AF · Animal Trail', requirement: 'Moogle Throw during the beast ride', recommendedGate: 'Yaschas Massif 01X AF → Augusta Tower 300 AF', notes: 'Throw toward the floating artefact as the beast passes the side ledge. The ride can be taken again if you miss the throw.' },
  { id: 'wild-03', number: 3, location: 'Oerba 200 AF · Village Proper', requirement: 'Moogle Throw', recommendedGate: 'Academia 400 AF → Yaschas Massif 100 AF for the Graviton Core', notes: 'Walk west along the south side of the village trees and throw to the ledge on the east face of the northwest building.' },
  { id: 'wild-04', number: 4, location: 'Augusta Tower 200 AF · 50F west ring', requirement: 'Reach the 50F ring from the west room', recommendedGate: 'Augusta Tower 200 AF → Oerba 300 AF', notes: 'At the password-room outer path, cross the western room onto the next ring and follow the west segment north.' },
  { id: 'wild-05', number: 5, location: 'Academia 4XX AF · southeast end of the Alley', requirement: 'Moogle Hunt', recommendedGate: 'Academia 4XX AF → Vile Peaks 010 AF, once the 100 AF core gate is funded', notes: 'Phase it in just north of the Watchman’s Amulet sphere. Keep a spare for the 100 AF gate if it is still closed.' },
  { id: 'wild-06', number: 6, location: 'Yaschas Massif 100 AF · Paddraean Archaeopolis', requirement: 'Finish all four Ruby of Grief quests, then solve the rift below the fal’Cie ramp', recommendedGate: 'Oerba 300 AF → Oerba 400 AF', notes: 'The same rift awards Book of Shambala. The separate rift at the south gate awards Book of Valhalla.' },
  { id: 'wild-07', number: 7, location: 'A Dying World 700 AF · Farseers’ Relic', requirement: 'Revisit after the 700 AF pier gate; Moogle Hunt and “I can do this”', recommendedGate: 'A Dying World 700 AF → Bresha Ruins 100 AF', notes: 'Reveal and examine the Oracle Drive, choose the top answer, then pick up the artefact beside it. No clear save is needed.' },
  { id: 'wild-08', number: 8, location: 'Archylte Steppe · Clearwater Marshes, far-west cliff', requirement: 'Moogle Throw; Cloudy gold waystone or later Anti-grav Jump to cross', recommendedGate: 'Yaschas Massif 100 AF → Sunleth Waterscape 400 AF', notes: 'Cross via the gold Forest Crystal waystone. Throw down to the ledge at the far-west cliff, rather than jumping down yourself.' },
  { id: 'wild-09', number: 9, location: 'Serendipity · Casino Prize Exchange', requirement: '10,000 Casino Coins, or 7,500 with Bargain Hunter on', recommendedGate: 'Any remaining blue gate', notes: 'Claim Bargain Hunter from the Mystic after Episode 5 and enable it before buying. The ten Wild Artefacts are interchangeable.' },
  { id: 'wild-10', number: 10, location: 'Bresha Ruins 300 AF · Lamentable Rest graveyard', requirement: 'Reveal Lex with Moogle Hunt and hand in My Buddy’s Message', recommendedGate: 'Bresha Ruins 300 AF → Yaschas Massif 110 AF', notes: 'The Iridium Ring hand-in reveals the artefact where Lex stood. Pick it up separately before leaving.' },
];

export const STORY_EPISODES: StoryEpisode[] = [
  { id: 'ep-01', episodeCode: 'Episode 1', safeTitle: 'The First Gate', realTitle: 'A World Without Cocoon', erasVisited: 'Prologue → New Bodhum 003 AF', steps: [
    { id: 'ep01-st-01', label: 'Clear the attack on New Bodhum' },
    { id: 'ep01-st-02', label: 'Defeat Gogmagog a second time' },
    { id: 'ep01-st-03', label: 'Open the gate to Bresha Ruins 005 AF' },
  ] },
  { id: 'ep-02', episodeCode: 'Episode 2', safeTitle: 'The Ruins', realTitle: 'Unseen Intruder', erasVisited: 'Bresha Ruins 005 AF', steps: [
    { id: 'ep02-st-01', label: 'Learn Moogle Hunt in Echoes of the Past' },
    { id: 'ep02-st-02', label: 'Defeat weakened Atlas' },
    { id: 'ep02-st-03', label: 'Open the gate to Sunleth Waterscape 300 AF' },
  ] },
  { id: 'ep-03a', episodeCode: 'Episode 3A', safeTitle: 'Echoes of the Past', realTitle: 'Prophecy of Hope', erasVisited: 'Yaschas 010 AF → Oerba 200 AF → Yaschas 01X AF → The Void Beyond', steps: [
    { id: 'ep03a-st-01', label: 'Obtain the Hollow Artefact from Hope' },
    { id: 'ep03a-st-02', label: 'Obtain the Artefact of Origins' },
    { id: 'ep03a-st-03', label: 'Use the southern gold gate in Yaschas Massif 01X AF' },
  ] },
  { id: 'ep-03b', episodeCode: 'Episode 3B', safeTitle: 'New Paths', realTitle: 'Oathbrand', erasVisited: 'Sunleth 300 AF → Coliseum → Archylte Steppe → Sunleth return → Serendipity', steps: [
    { id: 'ep03b-st-01', label: 'Retrieve the Thundering Artefact from the Overgrown Forest' },
    { id: 'ep03b-st-02', label: 'Win Faeryl’s hunt and inspect the reward cube' },
    { id: 'ep03b-st-03', label: 'Meet the Mystic at Serendipity' },
  ] },
  { id: 'ep-04', episodeCode: 'Episode 4', safeTitle: 'Academy Route', realTitle: 'Skyborne Paradise', erasVisited: 'Academia 400 AF → Augusta Tower → Academia 4XX AF → Graviton Core sweep', steps: [
    { id: 'ep04-st-01', label: 'Clear the way through Academia 400 AF' },
    { id: 'ep04-st-02', label: 'Complete the Augusta Tower 200 AF route' },
    { id: 'ep04-st-03', label: 'Accept the Vagabond Artefact for five cores' },
  ] },
  { id: 'ep-05', episodeCode: 'Episode 5', safeTitle: 'Beyond Time', realTitle: 'Time in Motion', erasVisited: 'The Void Beyond → Hollow Seclusion → the 700 AF eras', steps: [
    { id: 'ep05-st-01', label: 'Finish the trial at the throne' },
    { id: 'ep05-st-02', label: 'Open both crater cubes in Hollow Seclusion' },
    { id: 'ep05-st-03', label: 'Restore travel at the New Bodhum 700 AF pier' },
  ] },
  { id: 'ep-06', episodeCode: 'Final Episode', safeTitle: 'The Final Crossroads', realTitle: 'The Promised Eternity', erasVisited: 'Academia 500 AF', steps: [
    { id: 'ep06-st-01', label: 'Finish mapping the final platforms' },
    { id: 'ep06-st-02', label: 'Complete the finale and keep the clear data' },
  ] },
  { id: 'ep-postgame', episodeCode: 'Cleanup', safeTitle: 'The Remaining Gates', realTitle: 'Timeline Cleanup and Paradox Endings', erasVisited: 'Crystal Gates, side eras, Serendipity and Gate Seal replays', steps: [
    { id: 'eppg-st-01', label: 'Claim Battlemania and Rolling in CP' },
    { id: 'eppg-st-02', label: 'Win the four weather hunts and defeat Raspatil on Normal' },
    { id: 'eppg-st-03', label: 'Complete the Serendipity coin goals and unique prizes' },
    { id: 'eppg-st-04', label: 'Finish the eight replays and the extra post-credits scene' },
  ] },
];
