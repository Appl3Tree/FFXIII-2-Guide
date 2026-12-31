import type { EraWalkthroughBlock, EraWalkthroughSection } from '../../types/guide';
import { DLC_INVENTORY } from '../dlcAndPlatforms';

export const ROUTE_DLC: EraWalkthroughSection[] = DLC_INVENTORY
  .filter((entry) => entry.pcIncluded)
  .map((entry, index) => {
    const narrative: EraWalkthroughBlock[] = [
      { kind: 'prose', text: `${entry.unlockAccess} This optional DLC does not count toward base-game Fragments, Enemy Reports or trophies.` },
    ];
    if (entry.warning) {
      narrative.push({ kind: 'decision', title: 'Before accepting the challenge', text: entry.warning, priority: 'replay' });
    }
    for (const beat of entry.beats) {
      if (beat.enemyIds?.length) {
        narrative.push({ kind: 'fight', title: beat.title ?? entry.title, text: beat.text, tactics: [], enemyIds: beat.enemyIds });
      } else {
        narrative.push({ kind: 'prose', text: beat.title ? `${beat.title}: ${beat.text}` : beat.text });
      }
    }
    narrative.push({ kind: 'collect', id: entry.id, text: `${entry.clearLabel ?? 'Record the clear after finishing the route'}. Optional DLC clears do not count toward base completion.` });
    if (entry.id === 'dlc-snow') {
      narrative.push({ kind: 'route-link', targetId: 'era-dlc-valfodr', targetEpisodeId: 'ep-postgame', label: 'Continue to Valfodr Lv. 15 and the later bouts' });
    }

    return {
      id: `era-${entry.id}`,
      episodeId: 'ep-postgame',
      order: 100 + index,
      era: entry.id === 'dlc-sazh' ? 'DLC · Serendipity ??? AF'
        : entry.id === 'dlc-lightning' ? 'DLC · Valhalla ??? AF' : 'DLC · Coliseum ??? AF',
      title: entry.title,
      optional: true,
      narrative,
    };
  });
