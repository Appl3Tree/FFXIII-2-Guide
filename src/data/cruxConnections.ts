import type { TimelineEpisodeId } from '../types/guide';

interface CruxNode {
  id: string;
  label: string;
  safeLabel?: string;
  era: string;
  episodeId: TimelineEpisodeId;
  anchorId: string;
  x: number;
  y: number;
}

export const CRUX_NODES: readonly CruxNode[] = [
  { id: 'nb003', label: 'New Bodhum', era: '003 AF', episodeId: 'ep-01', anchorId: 'era-new-bodhum-003', x: 86, y: 188 },
  { id: 'br005', label: 'Bresha Ruins', era: '005 AF', episodeId: 'ep-02', anchorId: 'era-bresha-005', x: 268, y: 188 },
  { id: 'br300', label: 'Bresha Ruins', era: '300 AF', episodeId: 'ep-postgame', anchorId: 'era-bresha-300', x: 268, y: 83 },
  { id: 'ym110', label: 'Yaschas Massif', era: '110 AF', episodeId: 'ep-postgame', anchorId: 'era-yaschas-110', x: 450, y: 83 },
  { id: 'ym010', label: 'Yaschas Massif', era: '010 AF', episodeId: 'ep-03a', anchorId: 'era-yaschas-010', x: 450, y: 188 },
  { id: 'oe200', label: 'Oerba', era: '200 AF', episodeId: 'ep-03a', anchorId: 'era-oerba-200', x: 632, y: 188 },
  { id: 'ym01x', label: 'Yaschas Massif', era: '01X AF', episodeId: 'ep-03a', anchorId: 'era-yaschas-01x', x: 814, y: 188 },
  { id: 'at300', label: 'Augusta Tower', era: '300 AF', episodeId: 'ep-04', anchorId: 'era-augusta-tower-300', x: 814, y: 83 },
  { id: 'vb3a', label: 'Void Beyond', era: 'Episode 3A visit', episodeId: 'ep-03a', anchorId: 'era-void-beyond-first', x: 996, y: 188 },
  { id: 'sw300', label: 'Sunleth', era: '300 AF', episodeId: 'ep-03b', anchorId: 'era-sunleth-300-first', x: 268, y: 300 },
  { id: 'col', label: 'Coliseum', era: 'Story arena', episodeId: 'ep-03b', anchorId: 'era-coliseum-story', x: 86, y: 300 },
  { id: 'as', label: 'Archylte Steppe', era: 'First visit', episodeId: 'ep-03b', anchorId: 'era-archylte-steppe-story', x: 450, y: 300 },
  { id: 'vp200', label: 'Vile Peaks', era: '200 AF', episodeId: 'ep-postgame', anchorId: 'era-vile-peaks-200', x: 450, y: 410 },
  { id: 'vb3b', label: 'Void Beyond', era: 'Episode 3B visit', episodeId: 'ep-03b', anchorId: 'era-void-beyond-episode-three', x: 632, y: 300 },
  { id: 'merge', label: 'Route merge', era: 'Both 3A and 3B', episodeId: 'ep-03b', anchorId: 'era-void-beyond-episode-three', x: 996, y: 300 },
  { id: 'ser', label: 'Serendipity', era: 'First Mystic visit', episodeId: 'ep-03b', anchorId: 'era-serendipity-mystic', x: 814, y: 410 },
  { id: 'ac400', label: 'Academia', era: '400 AF', episodeId: 'ep-04', anchorId: 'era-academia-400', x: 996, y: 410 },
  { id: 'ym100', label: 'Yaschas Massif', era: '100 AF', episodeId: 'ep-04', anchorId: 'era-yaschas-massif-100-af-graviton-core', x: 814, y: 516 },
  { id: 'sw400', label: 'Sunleth', era: '400 AF', episodeId: 'ep-postgame', anchorId: 'era-sunleth-400', x: 632, y: 516 },
  { id: 'at200', label: 'Augusta Tower', era: '200 AF', episodeId: 'ep-04', anchorId: 'era-augusta-tower-200', x: 996, y: 516 },
  { id: 'oe300', label: 'Oerba', era: '300 AF', episodeId: 'ep-postgame', anchorId: 'era-oerba-300', x: 1180, y: 516 },
  { id: 'oe400', label: 'Oerba', era: '400 AF', episodeId: 'ep-postgame', anchorId: 'era-oerba-400', x: 1180, y: 410 },
  { id: 'ac4xx', label: 'Academia', era: '4XX AF', episodeId: 'ep-04', anchorId: 'era-academia-4xx-af', x: 996, y: 623 },
  { id: 'vp010', label: 'Vile Peaks', era: '010 AF', episodeId: 'ep-postgame', anchorId: 'era-vile-peaks-010', x: 1180, y: 623 },
  { id: 'vb5', label: 'Void Beyond', era: 'Episode 5 visit', episodeId: 'ep-05', anchorId: 'era-void-beyond-episode-five', x: 814, y: 623 },
  { id: 'hollow', label: 'New Bodhum', era: 'Year Unknown', episodeId: 'ep-05', anchorId: 'era-hollow-seclusion', x: 632, y: 623 },
  { id: 'dw700', label: 'A Dying World', safeLabel: 'Ruined Era', era: '700 AF', episodeId: 'ep-05', anchorId: 'era-a-dying-world-700-af', x: 450, y: 623 },
  { id: 'br100', label: 'Bresha Ruins', era: '100 AF', episodeId: 'ep-postgame', anchorId: 'era-bresha-100', x: 450, y: 728 },
  { id: 'nb700', label: 'New Bodhum', era: '700 AF', episodeId: 'ep-05', anchorId: 'era-new-bodhum-700-af', x: 268, y: 623 },
  { id: 'ac500', label: 'Academia', era: '500 AF', episodeId: 'ep-06', anchorId: 'era-academia-500-af', x: 86, y: 623 },
];

export const STORY_GATE_EDGES = [
  ['nb003', 'br005'], ['br005', 'ym010'], ['ym010', 'oe200'], ['oe200', 'ym01x'], ['ym01x', 'vb3a'],
  ['br005', 'sw300'], ['sw300', 'col'], ['sw300', 'as'],
  ['sw300', 'vb3b', 'Restoration gate after both Hole Gems'],
  ['ac400', 'at200'], ['at200', 'ac4xx'], ['ac4xx', 'vb5'], ['nb700', 'ac500'],
] as const;

export const STORY_TRANSITIONS = [
  ['vb3a', 'merge'], ['vb3b', 'merge'], ['merge', 'ser'], ['merge', 'ac400'],
  ['vb5', 'hollow'], ['hollow', 'dw700'], ['dw700', 'nb700'],
] as const;

export const WILD_GATE_EDGES = [
  ['br005', 'br300'], ['br300', 'ym110'], ['ym01x', 'at300'], ['at200', 'oe300'], ['oe300', 'oe400'],
  ['ac400', 'ym100'], ['ac4xx', 'vp010'], ['as', 'vp200'], ['ym100', 'sw400'], ['dw700', 'br100'],
] as const;
