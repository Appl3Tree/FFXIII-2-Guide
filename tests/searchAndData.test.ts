import { describe, expect, it } from 'vitest';
import { ACHIEVEMENTS } from '../src/data/achievements';
import { TOTAL_BASE_BESTIARY } from '../src/data/bestiary';
import { DLC_INVENTORY } from '../src/data/dlcAndPlatforms';
import { STORY_EPISODES, WILD_ARTEFACTS } from '../src/data/episodes';
import { FRAGMENTS, FRAGMENT_CATEGORIES } from '../src/data/fragments';
import { FRAGMENT_SKILLS, PARADOX_ENDINGS } from '../src/data/paradox';
import { routePickupsFor } from '../src/data/routePickups';
import { HANDS_OF_TIME_SETUP } from '../src/data/walkthrough/handsOfTime';
import { ALL_TRACKABLE_IDS, getProgressItemLabel, getProgressSummary } from '../src/lib/labels';
import { buildSearchIndex, runSearch } from '../src/lib/search';
import { redactSpoilers } from '../src/lib/spoiler';
import { sanitizePreferences } from '../src/lib/storage';

describe('FFXIII-2 dataset integrity, spoiler-safe mode, and search', () => {
  it('verifies exact canonical totals (160 Fragments, 10 Wild Artefacts, 8 Paradox + Secret, 14 Skills, 32 Trophies)', () => {
    expect(FRAGMENTS.length).toBe(160);
    expect(FRAGMENT_CATEGORIES.length).toBe(13);
    expect(WILD_ARTEFACTS.length).toBe(10);
    expect(PARADOX_ENDINGS.length).toBe(8);
    expect(FRAGMENT_SKILLS.length).toBe(14);
    expect(ACHIEVEMENTS.length).toBe(32);
    expect(STORY_EPISODES.length).toBe(8);
    expect(TOTAL_BASE_BESTIARY).toBe(212);
    expect(new Set(ALL_TRACKABLE_IDS).size).toBe(ALL_TRACKABLE_IDS.length);
  });

  it('redacts late-game spoilers in default search while keeping Lucky Coin & Wild Artefacts searchable', () => {
    const safe = buildSearchIndex(true);
    const full = buildSearchIndex(false);

    const safeStr = JSON.stringify(safe);
    for (const forbidden of ['Caius', 'Yeul', 'Etro', 'Valhalla', 'Proto fal', 'Goddess is Dead', 'Dying World', "Vanille's Truth", 'Bahamut']) {
      expect(safeStr.includes(forbidden)).toBe(false);
    }

    // ReferenceTable cells are indexed in Ctrl+K search while staying spoiler-safe
    const windstorm = runSearch('Windstorm', safe, 5);
    expect(windstorm.some((r) => r.id === 'dlc-dlc-lightning')).toBe(true);

    const fullStr = JSON.stringify(full);
    expect(fullStr.includes('Caius')).toBe(true);

    // Verify ep-03a and ep-03b survive preference sanitization (Pass 1)
    expect(sanitizePreferences({ activeEpisodeId: 'ep-03a' }).activeEpisodeId).toBe('ep-03a');
    expect(sanitizePreferences({ activeEpisodeId: 'ep-03b' }).activeEpisodeId).toBe('ep-03b');

    const lucky = runSearch('Lucky Coin', safe, 5);
    expect(lucky.some((r) => /Lucky Coin/i.test(r.title))).toBe(true);

    expect(getProgressItemLabel('frag-030', true)).toContain('Monster Professor');
    const sum = getProgressSummary({ 'frag-001': true, 'wild-01': true });
    expect(sum.fragmentsDone).toBe(1);
    expect(sum.wildDone).toBe(1);
  });

  it('keeps DLC progression tables spoiler-safe, verifies Hands of Time 6-spot math, and includes Academia 400/4XX spheres', () => {
    const lightning = DLC_INVENTORY.find((d) => d.id === 'dlc-lightning');
    expect(lightning?.referenceTable?.rows.length).toBe(11);
    const lightningSafe = redactSpoilers(JSON.stringify(lightning?.referenceTable), true);
    expect(lightningSafe).not.toMatch(/Chaos Bahamut|Knight of Etro/);

    const valfodr = DLC_INVENTORY.find((d) => d.id === 'dlc-valfodr');
    expect(valfodr?.referenceTable?.rows.length).toBe(5);
    expect(valfodr?.referenceTable?.rows[4]?.[1]).toBe('15,516,000');
    expect(valfodr?.referenceTable?.rows[4]?.[3]).toContain('None');
    const valfodrSafe = redactSpoilers(JSON.stringify(valfodr?.referenceTable), true);
    expect(valfodrSafe).not.toMatch(/Twilight Odin/);

    // Prove worked 6-spot Hands of Time board [3, 3, 1, 1, 1, 2] has EXACTLY ONE valid Hamiltonian path: A->D->C->B->E->F
    expect(HANDS_OF_TIME_SETUP.table?.rows.length).toBe(6);
    const vals = [3, 3, 1, 1, 1, 2];
    const solutions: number[][] = [];
    const dfs = (trail: number[]) => {
      if (trail.length === vals.length) {
        solutions.push([...trail]);
        return;
      }
      const cur = trail[trail.length - 1]!;
      const targets = new Set([
        (cur + vals[cur]!) % vals.length,
        (cur - vals[cur]! + vals.length) % vals.length,
      ]);
      for (const nxt of targets) {
        if (!trail.includes(nxt)) dfs([...trail, nxt]);
      }
    };
    for (let start = 0; start < vals.length; start += 1) dfs([start]);
    expect(solutions).toEqual([[0, 3, 2, 1, 4, 5]]);

    const travelGuidePickups = routePickupsFor('era-academia-400-travel-guides') ?? [];
    const elixir = travelGuidePickups.find(([k]) => k === 'elixir');
    expect(elixir?.[4]).toBe('ep05-st-03');
    expect((routePickupsFor('era-academia-400') ?? []).some(([k]) => k === 'elixir')).toBe(false);

    const ac4xxPickups = routePickupsFor('era-academia-4xx-af') ?? [];
    expect(ac4xxPickups.some(([k]) => k === 'avenue-gil')).toBe(true);
    expect(ac4xxPickups.some(([k]) => k === 'gold-gear')).toBe(true);
  });
});
