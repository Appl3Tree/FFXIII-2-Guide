import { describe, expect, it } from 'vitest';
import { ACHIEVEMENTS } from '../src/data/achievements';
import { MONSTER_BUILDS } from '../src/data/bestiary';
import { BESTIARY_ROSTER } from '../src/data/bestiaryRoster';
import { DLC_INVENTORY } from '../src/data/dlcAndPlatforms';
import { WILD_ARTEFACTS } from '../src/data/episodes';
import { FRAGMENTS } from '../src/data/fragments';
import { FF132_ACCESSORIES, FF132_ITEMS, FF132_WEAPONS } from '../src/data/itemsCatalog';
import { FRAGMENT_SKILLS, PARADOX_ENDINGS, SECRET_ENDING } from '../src/data/paradox';
import { REWARD_CHECKS } from '../src/data/rewardChecks';
import { TIMELINE_SECTIONS } from '../src/data/walkthrough';
import { redactSpoilers } from '../src/lib/spoiler';
import { trackedAt } from '../src/lib/timelineRoute';
import { dossierKindFor, peekDossier, resolveDossier } from '../src/lib/walkthroughDossier';

describe('Inline walkthrough dossier resolution', () => {
  it('resolves every canonical Bestiary enemy, Fragment, Wild Artefact, Paradox Ending, Skill, Achievement, and DLC entry', async () => {
    for (const enemy of BESTIARY_ROSTER) {
      expect(dossierKindFor(enemy.id)).toBe('enemy');
      const data = await resolveDossier(enemy.id);
      expect(data?.kind).toBe('enemy');
      if (data?.kind === 'enemy') {
        expect(data.entry.id).toBe(enemy.id);
        expect(data.profile).toBeDefined();
      }
      expect(peekDossier(enemy.id)).toBeDefined();
    }

    const prologueBoss = await resolveDossier('extra-chaos-bahamut-1');
    expect(prologueBoss?.kind).toBe('extra-enemy');

    for (const frag of FRAGMENTS) {
      expect(dossierKindFor(frag.id)).toBe('fragment');
      const data = await resolveDossier(frag.id);
      expect(data?.kind).toBe('fragment');
      if (data?.kind === 'fragment' && frag.isParadox) {
        expect(data.linkedParadox).toBeDefined();
      }
    }

    for (const wild of WILD_ARTEFACTS) {
      expect(dossierKindFor(wild.id)).toBe('wild');
      const data = await resolveDossier(wild.id);
      expect(data?.kind).toBe('wild');
    }

    for (const paradox of PARADOX_ENDINGS) {
      expect(dossierKindFor(paradox.id)).toBe('paradox');
      const data = await resolveDossier(paradox.id);
      expect(data?.kind).toBe('paradox');
    }

    const secret = await resolveDossier(SECRET_ENDING.id);
    expect(secret?.kind).toBe('secret-ending');

    for (const skill of FRAGMENT_SKILLS) {
      expect(dossierKindFor(skill.id)).toBe('skill');
      const data = await resolveDossier(skill.id);
      expect(data?.kind).toBe('skill');
    }

    for (const ach of ACHIEVEMENTS) {
      expect(dossierKindFor(ach.id)).toBe('achievement');
      const data = await resolveDossier(ach.id);
      expect(data?.kind).toBe('achievement');
    }

    for (const dlc of DLC_INVENTORY) {
      expect(dossierKindFor(dlc.id)).toBe('dlc');
      const data = await resolveDossier(dlc.id);
      expect(data?.kind).toBe('dlc');
    }

    for (const build of MONSTER_BUILDS) {
      expect(dossierKindFor(build.id)).toBe('monster');
      const data = await resolveDossier(build.id);
      expect(data?.kind).toBe('monster');
    }

    expect((await resolveDossier(FF132_WEAPONS[0]!.id))?.kind).toBe('weapon');
    expect((await resolveDossier(FF132_ACCESSORIES[0]!.id))?.kind).toBe('accessory');
    expect((await resolveDossier(FF132_ITEMS[0]!.id))?.kind).toBe('item');
  });

  it('attaches related boss sub-targets, Paradigm Pack builds, and rare encounter tips accurately', async () => {
    const atlas = await resolveDossier('bestiary-151');
    expect(atlas?.kind).toBe('enemy');
    if (atlas?.kind === 'enemy') {
      expect(atlas.relatedExtras.map((e) => e.id)).toEqual(['extra-giant-fist']);
    }

    const longGui = await resolveDossier('bestiary-070');
    expect(longGui?.kind).toBe('enemy');
    if (longGui?.kind === 'enemy') {
      expect(longGui.relatedExtras.map((e) => e.id)).toEqual([
        'extra-left-foreleg',
        'extra-right-foreleg',
      ]);
    }

    const odin = await resolveDossier('bestiary-209');
    expect(odin?.kind).toBe('enemy');
    if (odin?.kind === 'enemy') {
      expect(odin.relatedExtras.map((e) => e.id)).toEqual(['extra-twilight-odin-2']);
    }

    const cloudburst = await resolveDossier('bestiary-163');
    expect(cloudburst?.kind).toBe('enemy');
    if (cloudburst?.kind === 'enemy') {
      expect(cloudburst.monsterBuild?.id).toBe('mon-cloudburst');
    }

    const donTonberry = await resolveDossier('bestiary-113');
    expect(donTonberry?.kind).toBe('enemy');
    if (donTonberry?.kind === 'enemy') {
      expect(donTonberry.rareAlert?.era).toBe('Bresha Ruins 100 AF');
    }

    const plainChocobo = await resolveDossier('bestiary-118');
    expect(plainChocobo?.kind).toBe('enemy');
    if (plainChocobo?.kind === 'enemy') {
      expect(plainChocobo.rareAlert).toBeUndefined();
    }
  });

  it('leaves cosmetic rewards and episode steps without redundant empty dossiers and preserves spoiler-safe redaction', async () => {
    for (const id of Object.keys(REWARD_CHECKS)) {
      expect(dossierKindFor(id)).toBeUndefined();
    }
    expect(dossierKindFor('ep01-st-01')).toBeUndefined();

    // Every walkthrough tracked item with a dossier kind must resolve to non-null data.
    const routeIds = new Set<string>();
    for (const section of TIMELINE_SECTIONS) {
      for (const beat of section.narrative) {
        for (const id of trackedAt(beat)) routeIds.add(id);
      }
    }
    for (const id of routeIds) {
      if (!dossierKindFor(id)) continue;
      expect(await resolveDossier(id)).not.toBeNull();
    }

    // Spoiler-safe redaction check on late-game boss & paradox dossiers
    const caius = await resolveDossier('bestiary-189');
    expect(caius?.kind).toBe('enemy');
    if (caius?.kind === 'enemy') {
      const safeName = redactSpoilers(caius.entry.spoilerSafeName ?? caius.entry.name, true);
      expect(safeName).not.toMatch(/Caius/i);
    }

    const paradox02 = await resolveDossier('paradox-02');
    expect(paradox02?.kind).toBe('paradox');
    if (paradox02?.kind === 'paradox') {
      expect(paradox02.entry.title.safe).not.toMatch(/Vanille/i);
    }
  });
});
