import { describe, expect, it } from 'vitest';
import { ACHIEVEMENTS } from '../src/data/achievements';
import { TOTAL_BASE_BESTIARY } from '../src/data/bestiary';
import { STORY_EPISODES, WILD_ARTEFACTS } from '../src/data/episodes';
import { FRAGMENTS, FRAGMENT_CATEGORIES } from '../src/data/fragments';
import { FRAGMENT_SKILLS, PARADOX_ENDINGS } from '../src/data/paradox';
import { ALL_TRACKABLE_IDS, getProgressItemLabel, getProgressSummary } from '../src/lib/labels';
import { buildSearchIndex, runSearch } from '../src/lib/search';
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
    for (const forbidden of ['Caius', 'Yeul', 'Etro', 'Valhalla', 'Proto fal', 'Goddess is Dead', 'Dying World', "Vanille's Truth"]) {
      expect(safeStr.includes(forbidden)).toBe(false);
    }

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
});
