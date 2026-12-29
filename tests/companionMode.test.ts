import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  BossQuickCardPanel,
  InlineShopPanel,
  PreCutoffGate,
} from '../src/components/ui/CompanionRoutePanels';
import { CHOCOLINA_SHOP_MILESTONES } from '../src/data/crystariumAndShops';
import {
  ALL_ACHIEVEMENT_IDS,
  ALL_FRAGMENT_IDS,
  ALL_PARADOX_IDS,
  ALL_SKILL_IDS,
  ALL_STEP_IDS,
  ALL_WILD_IDS,
  BASE_BESTIARY_IDS_LIGHT,
  DLC_BESTIARY_IDS_LIGHT,
  DLC_CLEAR_IDS,
  getPlaystyleProgressSummary,
  isTrackableInPlaystyle,
  STORY_MANDATORY_WILD_IDS,
  STORY_STEP_IDS,
} from '../src/data/progressIds';
import { REWARD_CHECKS, STEPPE_REWARD_ID } from '../src/data/rewardChecks';
import { ALL_ROUTE_PICKUP_IDS, routePickupId } from '../src/data/routePickups';
import { BOSS_QUICK_CARDS } from '../src/data/walkthrough/bossQuickCards';
import { TIMELINE_SECTIONS } from '../src/data/walkthrough/index';
import {
  computeNextCutoffCallout,
  evaluatePreCutoffGate,
  indexPreCutoffGates,
  recoveryForTrackable,
} from '../src/lib/companionRoute';
import {
  COMPANION_STORAGE_KEY,
  createCompanionStore,
  TIPUR_CHOICE_ID,
} from '../src/lib/companionStorage';
import { getProgressItemLabel } from '../src/lib/labels';
import {
  createDefaultState,
  hashPersistedState,
  mergeStates,
  parsePersistedState,
} from '../src/lib/storage';
import {
  GuideSyncEngine,
  type CloudSyncAdapter,
  type ConditionalWriteResult,
} from '../src/lib/syncEngine';
import { routeBeatId } from '../src/lib/timelineRoute';
import type { GuidePersistedState } from '../src/types/guide';

function createMemoryStorage() {
  const data = new Map<string, string>();
  return {
    data,
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => {
      data.set(key, value);
    },
  };
}

describe('Phase 5 companion cloud-sync isolation & cross-tab persistence', () => {
  it('stores playstyle and focusMode strictly outside GuideSyncEngine so cloud adoption never overwrites them', async () => {
    const storage = createMemoryStorage();
    const companionStore = createCompanionStore(() => storage);

    companionStore.patch({
      playstyle: 'story',
      focusMode: true,
      currentLabel: 'Episode 1 · The First Gate',
      nextCutoff: 'Tipur’s Sunny Live Trigger',
    });

    const rawStored = storage.getItem(COMPANION_STORAGE_KEY);
    expect(rawStored).toBeTruthy();
    expect(JSON.parse(rawStored!)).toMatchObject({
      playstyle: 'story',
      focusMode: true,
    });

    // Run real GuideSyncEngine cloud load + cloud conflict adoption ('cloud' choice)
    const cloudDoc = parsePersistedState({
      checked: { 'ep01-st-01': true, 'frag-009': true },
      notes: { 'ep-01': 'Cloud note' },
      preferences: {
        spoilerSafe: false,
        theme: 'light',
        activeEpisodeId: 'ep-03b',
        hideCompleted: true,
      },
    });
    const localDoc = parsePersistedState({
      checked: { 'frag-010': true },
    });

    const cloudStore = new Map<string, GuidePersistedState>([['user-42', cloudDoc]]);
    const localStore = new Map<string, GuidePersistedState>([['__guest__', localDoc]]);
    let activeState = localDoc;

    const adapter: CloudSyncAdapter = {
      readCloud: async (uid) => {
        const doc = cloudStore.get(uid);
        return doc ? parsePersistedState(structuredClone(doc)) : null;
      },
      writeCloudConditional: async (uid, nextState): Promise<ConditionalWriteResult> => {
        const clean = parsePersistedState(structuredClone(nextState));
        cloudStore.set(uid, clean);
        return { status: 'saved', hash: hashPersistedState(clean) };
      },
      readLocal: (uid) => localStore.get(uid ?? '__guest__') ?? createDefaultState(),
      hasLocalRecord: (uid) => localStore.has(uid ?? '__guest__'),
      writeLocal: (uid, next) => {
        localStore.set(uid ?? '__guest__', parsePersistedState(structuredClone(next)));
        return true;
      },
    };

    const engine = new GuideSyncEngine(localDoc, adapter, {
      onStateChange: (next) => {
        activeState = next;
      },
      onStatusChange: () => {},
      onErrorChange: () => {},
      onConflictChange: () => {},
    });

    await engine.handleAuthChange('user-42');
    await engine.resolveConflict('cloud');

    // Cloud preferences were adopted cleanly without touching companion keys
    expect(activeState.checked).toEqual({ 'ep01-st-01': true, 'frag-009': true });
    expect('playstyle' in activeState.preferences).toBe(false);
    expect('focusMode' in activeState.preferences).toBe(false);

    // Hashing and merging persisted state remain completely free of companion keys
    const merged = mergeStates(localDoc, cloudDoc);
    expect('playstyle' in merged.preferences).toBe(false);
    expect('focusMode' in merged.preferences).toBe(false);
    expect(hashPersistedState(activeState)).not.toContain('playstyle');
    expect(hashPersistedState(activeState)).not.toContain('focusMode');

    // Reloading companion store from localStorage still preserves local playstyle & focusMode!
    const reloaded = createCompanionStore(() => storage).getSnapshot();
    expect(reloaded.playstyle).toBe('story');
    expect(reloaded.focusMode).toBe(true);
  });

  it('preserves another tab’s playstyle write when updating an unrelated companion field', () => {
    const storage = createMemoryStorage();
    const tabA = createCompanionStore(() => storage);
    const tabB = createCompanionStore(() => storage);

    tabA.patch({ playstyle: 'platinum' });
    // Tab B writes focusMode before receiving a queued storage event
    tabB.patch({ focusMode: true });

    expect(tabB.getSnapshot().playstyle).toBe('platinum');
    expect(tabB.getSnapshot().focusMode).toBe(true);
  });
});

describe('Phase 5 Playstyle Mode denominators & permanent missable guardrails', () => {
  it('recalculates completion % dynamically for Story, Platinum, and True 100% while keeping permanent missables visible in Story', () => {
    expect(isTrackableInPlaystyle(STEPPE_REWARD_ID, 'story', 'steam')).toBe(true);
    expect(isTrackableInPlaystyle('frag-001', 'story', 'steam')).toBe(false);

    const storyDone: Record<string, true> = Object.fromEntries(
      [...STORY_STEP_IDS, ...STORY_MANDATORY_WILD_IDS, STEPPE_REWARD_ID].map((id) => [id, true]),
    );
    const storySummary = getPlaystyleProgressSummary(storyDone, 'story', 'steam', {});
    expect(storySummary.total).toBe(STORY_STEP_IDS.length + STORY_MANDATORY_WILD_IDS.length + 1);
    expect(storySummary.done).toBe(storySummary.total);
    expect(storySummary.percent).toBe(100);

    const coreIds = [
      ...ALL_STEP_IDS,
      ...ALL_WILD_IDS,
      ...ALL_FRAGMENT_IDS,
      ...ALL_PARADOX_IDS,
      ...ALL_SKILL_IDS,
      ...BASE_BESTIARY_IDS_LIGHT,
      ...ALL_ACHIEVEMENT_IDS.filter((id) => id !== 'ach-master-of-time'),
    ];
    const platChecked: Record<string, true> = Object.fromEntries(coreIds.map((id) => [id, true]));
    const platSteam = getPlaystyleProgressSummary(platChecked, 'platinum', 'steam', {});
    expect(platSteam.done).toBe(460);
    expect(platSteam.total).toBe(460);
    expect(platSteam.percent).toBe(100);

    const platPs3 = getPlaystyleProgressSummary(platChecked, 'platinum', 'ps3', {});
    expect(platPs3.total).toBe(461);
    expect(platPs3.done).toBe(460);

    const true100WithoutPickups = getPlaystyleProgressSummary(
      Object.fromEntries(
        [
          ...coreIds,
          ...DLC_BESTIARY_IDS_LIGHT,
          ...DLC_CLEAR_IDS,
          ...Object.keys(REWARD_CHECKS),
        ].map((id) => [id, true]),
      ),
      '100%',
      'steam',
      {},
    );
    expect(true100WithoutPickups.pickupsTotal).toBe(ALL_ROUTE_PICKUP_IDS.length);
    expect(true100WithoutPickups.done).toBe(
      true100WithoutPickups.total - ALL_ROUTE_PICKUP_IDS.length,
    );
    expect(true100WithoutPickups.percent).toBeLessThan(100);
  });
});

describe('Phase 5 Live Pre-Cutoff Gates & Gate Release Invariant', () => {
  it('keeps True 100% gate open when even a single route pickup/sphere is skipped, and turns Safe to Advance only when 0 remain', () => {
    const ep1Sections = TIMELINE_SECTIONS.filter((s) => s.episodeId === 'ep-01');
    const gates = indexPreCutoffGates(ep1Sections, getProgressItemLabel, true);
    const gateSection = ep1Sections.find((s) => s.id === 'era-new-bodhum-003-gate')!;
    const departureIdx = gateSection.narrative.findIndex(
      (b) => b.kind === 'decision' && b.title === 'Take the first story gate',
    );
    expect(departureIdx).toBeGreaterThan(-1);
    const gateSpec = gates.get(routeBeatId(gateSection.id, departureIdx))!;
    expect(gateSpec).toBeDefined();

    // Check every trackable requirement in the gate AND every pickup EXCEPT one sphere (Iron Bangle)
    const checked: Record<string, true> = {};
    const pickupChecks: Record<string, true> = {};
    const skippedPickupId = routePickupId('era-new-bodhum-003-gate', 'iron-bangle');

    for (const req of gateSpec.requirements) {
      if (req.kind === 'trackable') checked[req.id] = true;
      else if (req.kind === 'pickup' && req.id !== skippedPickupId) pickupChecks[req.id] = true;
    }

    // In True 100% mode, skipping that single sphere MUST keep the gate OPEN
    const withOneSkipped = evaluatePreCutoffGate(
      gateSpec,
      '100%',
      'steam',
      checked,
      pickupChecks,
    );
    expect(withOneSkipped.safeToAdvance).toBe(false);
    expect(withOneSkipped.remaining.map((r) => r.id)).toEqual([skippedPickupId]);

    // In Platinum mode (no sphere-level requirement), the same state is safe to advance
    const platEval = evaluatePreCutoffGate(
      gateSpec,
      'platinum',
      'steam',
      checked,
      pickupChecks,
    );
    expect(platEval.safeToAdvance).toBe(true);

    // Checking the skipped sphere flips True 100% gate to Safe to Advance!
    pickupChecks[skippedPickupId] = true;
    const allDone = evaluatePreCutoffGate(
      gateSpec,
      '100%',
      'steam',
      checked,
      pickupChecks,
    );
    expect(allDone.safeToAdvance).toBe(true);
    expect(allDone.remaining).toHaveLength(0);
  });

  it('keeps Tipur’s permanent Archylte Steppe gate open in Story mode until confirmed or recorded, and classifies Recovery Status accurately', () => {
    const ep3bSections = TIMELINE_SECTIONS.filter((s) => s.episodeId === 'ep-03b');
    const gates = indexPreCutoffGates(ep3bSections, getProgressItemLabel, true);
    const steppe = ep3bSections.find((s) => s.id === 'era-archylte-steppe-story')!;
    const tipurIdx = steppe.narrative.findIndex(
      (b) => b.kind === 'decision' && b.priority === 'missable',
    );
    const tipurSpec = gates.get(routeBeatId(steppe.id, tipurIdx))!;
    expect(tipurSpec.recovery).toBe('permanent');

    // Even in Story / Casual mode, Tipur's permanent missable gate is open before confirmation
    const beforeChoice = evaluatePreCutoffGate(tipurSpec, 'story', 'steam', {}, {});
    expect(beforeChoice.safeToAdvance).toBe(false);
    expect(beforeChoice.remaining.some((r) => r.id === TIPUR_CHOICE_ID)).toBe(true);

    // Confirming Tipur's conversation clears the pre-conversation gate in Story mode
    const afterConfirm = evaluatePreCutoffGate(
      tipurSpec,
      'story',
      'steam',
      {},
      { [TIPUR_CHOICE_ID]: true },
    );
    expect(afterConfirm.safeToAdvance).toBe(true);

    // Departure gate after Faeryl still requires adorn-steppe-reward in ALL modes (including Story!)
    const leaveIdx = steppe.narrative.findIndex(
      (b) => b.cutoff?.title === 'Leave the Steppe after Faeryl',
    );
    const leaveSpec = gates.get(routeBeatId(steppe.id, leaveIdx))!;
    const leaveWithoutCube = evaluatePreCutoffGate(
      leaveSpec,
      'story',
      'steam',
      { 'ep03b-st-02': true },
      {},
    );
    expect(leaveWithoutCube.safeToAdvance).toBe(false);
    expect(leaveWithoutCube.remaining.map((r) => r.id)).toEqual([STEPPE_REWARD_ID]);

    // Recovery classifications distinguish Permanent vs Gate Seal Replay vs Clear Save
    expect(recoveryForTrackable(STEPPE_REWARD_ID)).toBe('permanent');
    expect(recoveryForTrackable('paradox-01')).toBe('gate-seal');
    expect(recoveryForTrackable('adorn-crystal-heart')).toBe('gate-seal');
    expect(recoveryForTrackable('ach-chronosavior')).toBe('clear-save');

    // Live Next Missable Cutoff callout prioritizes Tipur's permanent gate inside Ep 3B
    const callout = computeNextCutoffCallout(
      gates,
      ep3bSections,
      'era-sunleth-300-first',
      'story',
      'steam',
      {},
      {},
    );
    expect(callout?.recovery).toBe('permanent');
    expect(callout?.title).toMatch(/Tipur/i);
  });

  it('tracks replay-window Bestiary checks before closing the Augusta Tower 200 AF summit loop', () => {
    const ep4Sections = TIMELINE_SECTIONS.filter((s) => s.episodeId === 'ep-04');
    const gates = indexPreCutoffGates(ep4Sections, getProgressItemLabel, true);
    const nucleus = ep4Sections.find((s) => s.id === 'era-augusta-tower-200-nucleus')!;
    const loopIdx = nucleus.narrative.findIndex(
      (b) => b.kind === 'decision' && b.cutoff?.title === 'End the summit fight loop?',
    );
    const spec = gates.get(routeBeatId(nucleus.id, loopIdx))!;
    const result = evaluatePreCutoffGate(spec, 'platinum', 'steam', {}, {});
    expect(result.safeToAdvance).toBe(false);
    expect(result.remaining.map((r) => r.id)).toEqual(
      expect.arrayContaining(['bestiary-202', 'bestiary-203', 'bestiary-204']),
    );
  });

  it('guards Noel’s 700 AF solo duel, Academia 500 AF northeast one-victory square, Serendipity skills + Chichu, and Advanced Moogle Hunt pickup gating', () => {
    // 1. Dying World 700 AF: Noel solo duel (bestiary-190) blocks both the pre-duel gate and era departure
    const ep5Sections = TIMELINE_SECTIONS.filter((s) => s.episodeId === 'ep-05');
    const ep5Gates = indexPreCutoffGates(ep5Sections, getProgressItemLabel, true);
    const dying = ep5Sections.find((s) => s.id === 'era-a-dying-world-700-af')!;
    const soloIdx = dying.narrative.findIndex(
      (b) => b.cutoff?.title === 'Noel’s solo-duel report',
    );
    const leaveDyingIdx = dying.narrative.findIndex(
      (b) => b.cutoff?.title === 'Leave A Dying World 700 AF',
    );
    const soloSpec = ep5Gates.get(routeBeatId(dying.id, soloIdx))!;
    const leaveDyingSpec = ep5Gates.get(routeBeatId(dying.id, leaveDyingIdx))!;

    expect(evaluatePreCutoffGate(soloSpec, 'platinum', 'steam', {}, {}).safeToAdvance).toBe(false);
    expect(
      evaluatePreCutoffGate(soloSpec, 'platinum', 'steam', { 'bestiary-190': true }, {})
        .safeToAdvance,
    ).toBe(true);
    expect(
      evaluatePreCutoffGate(leaveDyingSpec, 'platinum', 'steam', { 'frag-011': true }, {})
        .safeToAdvance,
    ).toBe(false);
    expect(
      evaluatePreCutoffGate(
        leaveDyingSpec,
        'platinum',
        'steam',
        { 'frag-011': true, 'bestiary-190': true },
        {},
      ).safeToAdvance,
    ).toBe(true);

    // 2. Serendipity Ep 5: skill-03 and skill-04 are required before leaving
    const serEp5 = ep5Sections.find((s) => s.id === 'era-serendipity-after-episode-five')!;
    const serEp5Idx = serEp5.narrative.findIndex((b) => Boolean(b.cutoff));
    const serEp5Spec = ep5Gates.get(routeBeatId(serEp5.id, serEp5Idx))!;
    const serEp5Open = evaluatePreCutoffGate(serEp5Spec, 'platinum', 'steam', {}, {});
    expect(serEp5Open.safeToAdvance).toBe(false);
    expect(serEp5Open.remaining.map((r) => r.id)).toEqual(['skill-03', 'skill-04']);

    // 3. Serendipity Ep 3B: skill-01, skill-02, and Chichu (in True 100%) are required even when skill-01 is unchecked
    const ep3bSections = TIMELINE_SECTIONS.filter((s) => s.episodeId === 'ep-03b');
    const ep3bGates = indexPreCutoffGates(ep3bSections, getProgressItemLabel, true);
    const mystic = ep3bSections.find((s) => s.id === 'era-serendipity-mystic')!;
    const mysticLeaveIdx = mystic.narrative.findIndex(
      (b) => b.cutoff?.title === 'Leave Serendipity for Episode 4',
    );
    const mysticSpec = ep3bGates.get(routeBeatId(mystic.id, mysticLeaveIdx))!;
    const mystic100 = evaluatePreCutoffGate(mysticSpec, '100%', 'steam', {}, {});
    const chichuId = routePickupId('era-serendipity-mystic', 'chichu');
    expect(mystic100.remaining.map((r) => r.id)).toEqual(
      expect.arrayContaining(['skill-01', 'skill-02', chichuId]),
    );

    // 4. Academia 500 AF northeast square: winning either Tezcatlipoca (069) OR Xolotl+Miquiztli (067+068) satisfies the run
    const ep6Sections = TIMELINE_SECTIONS.filter((s) => s.episodeId === 'ep-06');
    const ep6Gates = indexPreCutoffGates(ep6Sections, getProgressItemLabel, true);
    const north = ep6Sections.find((s) => s.id === 'era-academia-500-af-north-platforms')!;
    const neIdx = north.narrative.findIndex(
      (b) => b.cutoff?.title === 'One victory on the northeast square',
    );
    const neSpec = ep6Gates.get(routeBeatId(north.id, neIdx))!;
    expect(
      evaluatePreCutoffGate(
        neSpec,
        'platinum',
        'steam',
        { 'ach-promise-keeper': true, 'ach-obsidian-medal': true, 'frag-017': true },
        {},
      ).safeToAdvance,
    ).toBe(false);
    expect(
      evaluatePreCutoffGate(
        neSpec,
        'platinum',
        'steam',
        {
          'ach-promise-keeper': true,
          'ach-obsidian-medal': true,
          'frag-017': true,
          'bestiary-069': true,
        },
        {},
      ).safeToAdvance,
    ).toBe(true);
    expect(
      evaluatePreCutoffGate(
        neSpec,
        'platinum',
        'steam',
        {
          'ach-promise-keeper': true,
          'ach-obsidian-medal': true,
          'frag-017': true,
          'bestiary-067': true,
          'bestiary-068': true,
        },
        {},
      ).safeToAdvance,
    ).toBe(true);

    // 5. Vile Peaks 200 AF: Unicorn Horn (requires ep05-st-03 Advanced Moogle Hunt) is omitted until ep05-st-03 is checked
    const pgSections = TIMELINE_SECTIONS.filter((s) => s.episodeId === 'ep-postgame');
    const pgGates = indexPreCutoffGates(pgSections, getProgressItemLabel, true);
    const vp200 = pgSections.find((s) => s.id === 'era-vile-peaks-200')!;
    const vpIdx = vp200.narrative.findIndex(
      (b) => b.cutoff?.title === 'Leave Vile Peaks 200 AF with Falcon’s Compass',
    );
    const vpSpec = pgGates.get(routeBeatId(vp200.id, vpIdx))!;
    const unicornId = routePickupId('era-vile-peaks-200', 'unicorn-horn');

    const beforeAdvHunt = evaluatePreCutoffGate(vpSpec, '100%', 'steam', {}, {});
    expect(beforeAdvHunt.remaining.some((r) => r.id === unicornId)).toBe(false);

    const afterAdvHunt = evaluatePreCutoffGate(
      vpSpec,
      '100%',
      'steam',
      { 'ep05-st-03': true },
      {},
    );
    expect(afterAdvHunt.remaining.some((r) => r.id === unicornId)).toBe(true);
  });
});

describe('Phase 5 GameFAQs Content Parity, Spoiler Safety & Zero Inline Styles', () => {
  it('includes all newly added Chocolina era unlocks and all 5 missing field-only Improved Moogle Throw crystals inline', () => {
    const shopIds = new Set(CHOCOLINA_SHOP_MILESTONES.map((s) => s.id));
    expect(shopIds.has('shop-oerba-200')).toBe(true);
    expect(shopIds.has('shop-dying-world-700')).toBe(true);
    expect(shopIds.has('shop-archylte-steppe')).toBe(true);

    const steppeShop = CHOCOLINA_SHOP_MILESTONES.find((s) => s.id === 'shop-archylte-steppe')!;
    const steppeJson = JSON.stringify(steppeShop);
    expect(steppeJson).toContain('Durable Collector Catalog');
    expect(steppeJson).toContain('Durable Grimoire Hat');
    expect(steppeJson).toContain('Delicate Ribbon');

    const walkthroughText = JSON.stringify(TIMELINE_SECTIONS);
    for (const crystal of ['Cactuarina', 'Cactuarama', 'Leyak', 'Nanochu', 'Rangda']) {
      expect(walkthroughText).toContain(crystal);
    }

    const inlineShopBeats = TIMELINE_SECTIONS.flatMap((s) =>
      s.narrative.filter((b) => b.kind === 'shop'),
    );
    expect(inlineShopBeats.length).toBeGreaterThanOrEqual(9);
  });

  it('renders Boss Quick-Cards, Inline Shops, and Pre-Cutoff Gates spoiler-safely with zero inline style attributes', () => {
    const cardHtml = renderToStaticMarkup(
      createElement(BossQuickCardPanel, { card: BOSS_QUICK_CARDS.finalTrio, safe: true }),
    );
    expect(cardHtml).not.toContain('Jet Bahamut');
    expect(cardHtml).not.toMatch(/\bstyle=/i);

    const shopHtml = renderToStaticMarkup(
      createElement(InlineShopPanel, {
        shop: { milestoneId: 'shop-dying-world-700' },
        safe: true,
      }),
    );
    expect(shopHtml).not.toContain('A Dying World');
    expect(shopHtml).not.toMatch(/\bstyle=/i);

    const gateHtml = renderToStaticMarkup(
      createElement(PreCutoffGate, {
        gate: {
          spec: {
            beatId: 'era-new-bodhum-003-gate-beat-10',
            sectionId: 'era-new-bodhum-003-gate',
            episodeId: 'ep-01',
            title: 'Leave New Bodhum 003 AF',
            recovery: 'revisit',
            requirements: [],
          },
          remaining: [],
          safeToAdvance: true,
        },
        onPrerequisite: () => {},
      }),
    );
    expect(gateHtml).toContain('Safe to Advance');
    expect(gateHtml).not.toMatch(/\bstyle=/i);
  });
});
