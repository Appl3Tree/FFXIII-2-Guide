import { describe, expect, it } from 'vitest';
import {
  createDefaultState,
  hashPersistedState,
  MAX_NOTE_LENGTH,
  mergeStates,
  parsePersistedState,
} from '../src/lib/storage';
import {
  GuideSyncEngine,
  type CloudSyncAdapter,
  type ConditionalWriteResult,
} from '../src/lib/syncEngine';
import type { GuidePersistedState, SyncConflict, SyncStatus } from '../src/types/guide';

function createHarness(initialCloud: Record<string, GuidePersistedState | null> = {}) {
  const cloudStore = new Map<string, GuidePersistedState | null>(Object.entries(initialCloud));
  const localStore = new Map<string, GuidePersistedState>();
  let failNextRead = false;
  let readCalls = 0;
  let writeCalls = 0;

  let currentState = createDefaultState();
  let currentStatus: SyncStatus = 'signed-out';
  let currentError: string | null = null;
  let currentConflict: SyncConflict | null = null;

  const adapter: CloudSyncAdapter = {
    readCloud: async (uid: string) => {
      readCalls += 1;
      if (failNextRead) {
        failNextRead = false;
        throw new Error('Simulated offline read failure');
      }
      const doc = cloudStore.get(uid) ?? null;
      return doc ? parsePersistedState(structuredClone(doc)) : null;
    },
    writeCloudConditional: async (
      uid: string,
      nextState: GuidePersistedState,
      expectedRemoteHash: string | null,
    ): Promise<ConditionalWriteResult> => {
      writeCalls += 1;
      const remote = cloudStore.get(uid) ?? null;
      const remoteHash = remote ? hashPersistedState(remote) : null;
      const nextHash = hashPersistedState(nextState);

      if (remoteHash === nextHash) return { status: 'saved', hash: nextHash };
      if (remoteHash !== expectedRemoteHash) {
        return {
          status: 'conflict',
          remoteState: remote ? parsePersistedState(structuredClone(remote)) : createDefaultState(),
          remoteHash,
        };
      }
      cloudStore.set(uid, parsePersistedState(structuredClone(nextState)));
      return { status: 'saved', hash: nextHash };
    },
    readLocal: (uid: string | null) => {
      const val = localStore.get(uid ?? '__guest__');
      return val ? parsePersistedState(structuredClone(val)) : createDefaultState();
    },
    hasLocalRecord: (uid: string | null) => localStore.has(uid ?? '__guest__'),
    writeLocal: (uid: string | null, state: GuidePersistedState) => {
      localStore.set(uid ?? '__guest__', parsePersistedState(structuredClone(state)));
      return true;
    },
  };

  const engine = new GuideSyncEngine(currentState, adapter, {
    onStateChange: (s) => {
      currentState = s;
    },
    onStatusChange: (st) => {
      currentStatus = st;
    },
    onErrorChange: (e) => {
      currentError = e;
    },
    onConflictChange: (c) => {
      currentConflict = c;
    },
  });

  return {
    engine,
    cloudStore,
    localStore,
    setFailNextRead: (v: boolean) => {
      failNextRead = v;
    },
    getReadCalls: () => readCalls,
    getWriteCalls: () => writeCalls,
    getState: () => currentState,
    getStatus: () => currentStatus,
    getError: () => currentError,
    getConflict: () => currentConflict,
  };
}

describe('FFXIII-2 GuideSyncEngine conflict safety & optimistic concurrency', () => {
  it('does not recreate a deleted cloud document without an explicit restore', async () => {
    const initial = parsePersistedState({ checked: { 'frag-009': true } });
    const h = createHarness({ 'u-1': initial });
    await h.engine.handleAuthChange('u-1');
    h.cloudStore.delete('u-1');
    h.engine.setLocalState(parsePersistedState({ checked: { 'frag-009': true, 'frag-010': true } }));
    await h.engine.drainCloudWrites();
    expect(h.getStatus()).toBe('conflict');
    expect(h.cloudStore.has('u-1')).toBe(false);
    await h.engine.resolveConflict('cloud');
    expect(h.getState().checked).toEqual({});
    await h.engine.drainCloudWrites();
    expect(h.cloudStore.has('u-1')).toBe(false);
    h.engine.setLocalState(parsePersistedState({ checked: { 'frag-010': true } }));
    await h.engine.drainCloudWrites();
    expect(h.cloudStore.get('u-1')?.checked).toEqual({ 'frag-010': true });
  });

  it('does not apply a backup read in a previous account session, even after returning to that account', async () => {
    const h = createHarness();
    await h.engine.handleAuthChange('u-1');
    const original = h.engine.getAuthGeneration();
    expect(h.engine.canImportBackup(original)).toBe(true);
    await h.engine.handleAuthChange('u-2');
    await h.engine.handleAuthChange('u-1');
    expect(h.engine.canImportBackup(original)).toBe(false);
    expect(h.engine.canImportBackup(h.engine.getAuthGeneration())).toBe(true);
  });

  it('blocks JSON replacement while the initial cloud read is unresolved', async () => {
    const h = createHarness();
    const pending = h.engine.handleAuthChange('u-1');
    expect(h.engine.canImportBackup(h.engine.getAuthGeneration())).toBe(false);
    await pending;
    expect(h.engine.canImportBackup(h.engine.getAuthGeneration())).toBe(true);
  });
  it('NEVER overwrites an existing cloud save when initial read fails and user retries sync', async () => {
    const cloudSave = parsePersistedState({
      checked: { 'frag-160': true, 'bestiary-212': true },
      notes: { 'ep-06': '160/160 Fragments complete!' },
    });
    const h = createHarness({ 'u-1': cloudSave });
    h.setFailNextRead(true);

    h.engine.setLocalState(parsePersistedState({ checked: { 'ep01-s1': true } }), true);
    await h.engine.handleAuthChange('u-1');
    expect(h.getStatus()).toBe('error');
    expect(h.getWriteCalls()).toBe(0);
    expect(h.localStore.has('u-1')).toBe(false);

    await h.engine.retrySync();
    expect(h.getReadCalls()).toBe(2);
    expect(h.getWriteCalls()).toBe(0);
    expect(h.getStatus()).toBe('conflict');
    expect(h.cloudStore.get('u-1')?.checked['frag-160']).toBe(true);
  });

  it('aborts write and opens 3-way conflict when another device updates Firestore concurrently', async () => {
    const h = createHarness({
      'u-1': parsePersistedState({ checked: { 'ep01-s1': true, 'ep01-s2': true } }),
    });
    await h.engine.handleAuthChange('u-1');
    expect(h.getStatus()).toBe('saved');

    h.cloudStore.set(
      'u-1',
      parsePersistedState({ checked: { 'ep01-s1': true, 'frag-001': true } }),
    );
    h.engine.setLocalState(
      parsePersistedState({ checked: { 'ep01-s1': true, 'ep01-s2': true, 'bestiary-001': true } }),
      true,
    );
    await h.engine.drainCloudWrites();

    expect(h.getStatus()).toBe('conflict');
    expect(h.getConflict()?.reason).toBe('concurrent-write');
    expect(h.getConflict()?.merged.checked['bestiary-001']).toBe(true);
    expect(h.getConflict()?.merged.checked['frag-001']).toBe(true);
    expect(h.getConflict()?.merged.checked['ep01-s2']).toBeUndefined();

    await h.engine.resolveConflict('merge');
    expect(h.getStatus()).toBe('saved');
    expect(h.cloudStore.get('u-1')?.checked['bestiary-001']).toBe(true);
    expect(h.cloudStore.get('u-1')?.checked['frag-001']).toBe(true);
  });

  it('preserves both long notes proportionally without truncation loss', () => {
    const merged = mergeStates(
      parsePersistedState({ notes: { 'ep-01': 'A'.repeat(MAX_NOTE_LENGTH) } }),
      parsePersistedState({ notes: { 'ep-01': 'B'.repeat(MAX_NOTE_LENGTH) } }),
    );
    expect(merged.notes['ep-01']!.length).toBeLessThanOrEqual(MAX_NOTE_LENGTH);
    expect(merged.notes['ep-01']).toContain('AAA');
    expect(merged.notes['ep-01']).toContain('[Cloud]: BBB');
  });

  it('persists guest edits to :guest during offline read failure and never deadlocks on authGen switch', async () => {
    const h = createHarness({ 'u-off': parsePersistedState({ checked: { 'frag-001': true } }) });
    h.setFailNextRead(true);
    h.engine.setLocalState(parsePersistedState({ checked: { 'ep01-s1': true } }), true);
    await h.engine.handleAuthChange('u-off');
    h.engine.setLocalState(
      parsePersistedState({ checked: { 'ep01-s1': true, 'bestiary-001': true } }),
      true,
    );
    expect(h.localStore.get('__guest__')?.checked['bestiary-001']).toBe(true);
    expect(h.localStore.has('u-off')).toBe(false);

    // Rapid auth switch during pending read
    let resolvePending: ((v: GuidePersistedState | null) => void) | null = null;
    const pendingPromise = new Promise<GuidePersistedState | null>((r) => {
      resolvePending = r;
    });
    let st: SyncStatus = 'signed-out';
    const e2 = new GuideSyncEngine(
      createDefaultState(),
      {
        readCloud: async (u) =>
          u === 'a' ? pendingPromise : parsePersistedState({ checked: { 'frag-010': true } }),
        writeCloudConditional: async (_u, next) => ({
          status: 'saved',
          hash: hashPersistedState(next),
        }),
        readLocal: () => createDefaultState(),
        writeLocal: () => true,
      },
      {
        onStateChange: () => {},
        onStatusChange: (s) => {
          st = s;
        },
        onErrorChange: () => {},
        onConflictChange: () => {},
      },
    );
    const p1 = e2.handleAuthChange('a');
    e2.dispose();
    const p2 = e2.handleAuthChange('b');
    resolvePending!(null);
    await Promise.all([p1, p2]);
    expect(st).toBe('saved');
  });

  it('auto-reconciles concurrent preference-only changes without raising a conflict modal', async () => {
    const h = createHarness({
      'u-pref': parsePersistedState({
        checked: { 'ep01-s1': true },
        preferences: { theme: 'dark', activeEpisodeId: 'ep-01' },
      }),
    });
    await h.engine.handleAuthChange('u-pref');
    h.cloudStore.set(
      'u-pref',
      parsePersistedState({
        checked: { 'ep01-s1': true },
        preferences: { theme: 'light', activeEpisodeId: 'ep-01' },
      }),
    );
    h.engine.setLocalState(
      parsePersistedState({
        checked: { 'ep01-s1': true },
        preferences: { theme: 'dark', activeEpisodeId: 'ep-03a' },
      }),
      true,
    );
    await h.engine.drainCloudWrites();
    expect(h.getWriteCalls()).toBe(2);
    expect(h.getConflict()).toBeNull();
    expect(h.getStatus()).toBe('saved');
    expect(h.cloudStore.get('u-pref')?.preferences.activeEpisodeId).toBe('ep-03a');
  });

  it('detects and merges differing reviewedCutoffs and preserves cloud platform during conflict resolution', async () => {
    const cloudSave = parsePersistedState({
      preferences: { platform: 'steam', reviewedCutoffs: ['cutoff-ep04'] },
    });
    const h = createHarness({ 'u-rev': cloudSave });

    const guestState = parsePersistedState({
      preferences: { reviewedCutoffs: ['cutoff-ep01'] },
    });
    h.engine.setLocalState(guestState, true);

    await h.engine.handleAuthChange('u-rev');
    expect(h.getStatus()).toBe('conflict');
    expect(h.getConflict()?.merged.preferences.platform).toBe('steam');
    expect(h.getConflict()?.merged.preferences.reviewedCutoffs).toEqual([
      'cutoff-ep01',
      'cutoff-ep04',
    ]);

    await h.engine.resolveConflict('merge');
    expect(h.getStatus()).toBe('saved');
    expect(h.cloudStore.get('u-rev')?.preferences.platform).toBe('steam');
    expect(h.cloudStore.get('u-rev')?.preferences.reviewedCutoffs).toEqual([
      'cutoff-ep01',
      'cutoff-ep04',
    ]);
  });

  it('keeps a new review and honors an undo of a base review when two devices save concurrently', async () => {
    const h = createHarness({
      'u-conc': parsePersistedState({ preferences: { reviewedCutoffs: ['cutoff-ep01'] } }),
    });
    await h.engine.handleAuthChange('u-conc');

    h.cloudStore.set(
      'u-conc',
      parsePersistedState({
        preferences: { platform: 'ps3', reviewedCutoffs: ['cutoff-ep01', 'cutoff-ep02'] },
      }),
    );
    h.engine.setLocalState(parsePersistedState({ preferences: { reviewedCutoffs: [] } }));
    await h.engine.drainCloudWrites();
    expect(h.getStatus()).toBe('conflict');

    await h.engine.resolveConflict('merge');
    expect(h.getStatus()).toBe('saved');
    expect(h.cloudStore.get('u-conc')?.preferences).toMatchObject({
      platform: 'ps3',
      reviewedCutoffs: ['cutoff-ep02'],
    });
  });

  it('formats permission-denied sync errors in plain English without leaking Firestore or UID details', async () => {
    const leakingAdapter: CloudSyncAdapter = {
      readCloud: async (uid: string) => {
        const err = new Error(`Missing permissions on /users/${uid}/guides/ff13-2`) as Error & {
          code?: string;
        };
        err.code = 'permission-denied';
        throw err;
      },
      writeCloudConditional: async () => ({ status: 'saved', hash: 'x' }),
      readLocal: () => createDefaultState(),
      writeLocal: () => true,
    };
    let errorMsg: string | null = null;
    let status: SyncStatus = 'signed-out';
    const engine = new GuideSyncEngine(createDefaultState(), leakingAdapter, {
      onStateChange: () => {},
      onStatusChange: (s) => {
        status = s;
      },
      onErrorChange: (e) => {
        errorMsg = e;
      },
      onConflictChange: () => {},
    });

    await engine.handleAuthChange('secret-uid-42');
    expect(status).toBe('error');
    expect(errorMsg).toBe(
      'Could not sync your save right now. Try signing in again or downloading a backup.',
    );
    expect(errorMsg).not.toMatch(/Firestore/i);
    expect(errorMsg).not.toContain('secret-uid-42');
  });

  it('raises a conflict instead of silently adopting cloud when progress is reset offline before cloud loads', async () => {
    const cloudSave = parsePersistedState({
      checked: { 'frag-001': true, 'frag-002': true },
      notes: { 'ep-01': 'Saved earlier' },
    });
    const h = createHarness({ 'u-reset': cloudSave });
    h.localStore.set('u-reset', parsePersistedState(structuredClone(cloudSave)));
    h.setFailNextRead(true);

    await h.engine.handleAuthChange('u-reset');
    expect(h.getStatus()).toBe('error');

    // Simulate offline resetProgress while cloud has not loaded yet
    h.engine.setLocalState(createDefaultState(), true);
    expect(h.getState().checked).toEqual({ 'frag-001': true, 'frag-002': true });

    await h.engine.retrySync();
    expect(h.getStatus()).toBe('conflict');
    expect(h.getConflict()?.reason).toBe('initial-load');
    expect(h.getConflict()?.local.checked).toEqual({});
    expect(h.getConflict()?.cloud.checked).toEqual({ 'frag-001': true, 'frag-002': true });
    expect(h.cloudStore.get('u-reset')?.checked).toEqual({ 'frag-001': true, 'frag-002': true });

    await h.engine.resolveConflict('local');
    expect(h.getStatus()).toBe('saved');
    expect(h.cloudStore.get('u-reset')?.checked).toEqual({});
  });

  it('surfaces a storage-full warning when writeLocal fails and preserves flushed edits during conflict merge', async () => {
    const initial = parsePersistedState({ checked: { 'frag-001': true } });
    const h = createHarness({ 'u-flush': initial });
    await h.engine.handleAuthChange('u-flush');

    h.cloudStore.set(
      'u-flush',
      parsePersistedState({ checked: { 'frag-001': true, 'frag-002': true } }),
    );
    h.engine.setLocalState(
      parsePersistedState({ checked: { 'frag-001': true, 'frag-003': true } }),
      true,
    );
    await h.engine.drainCloudWrites();
    expect(h.getStatus()).toBe('conflict');

    // Simulate a debounced scratchpad note flushing into latestState while the conflict modal is open
    h.engine.setLocalState(
      parsePersistedState({
        checked: { 'frag-001': true, 'frag-003': true },
        notes: { 'ep-02': 'Late flushed note' },
      }),
      true,
    );
    await h.engine.resolveConflict('merge');
    expect(h.getStatus()).toBe('saved');
    expect(h.cloudStore.get('u-flush')?.notes['ep-02']).toBe('Late flushed note');
    expect(h.cloudStore.get('u-flush')?.checked).toEqual({
      'frag-001': true,
      'frag-002': true,
      'frag-003': true,
    });

    // Storage full warning when writeLocal returns false
    let errMsg: string | null = null;
    const fullEngine = new GuideSyncEngine(
      createDefaultState(),
      {
        readCloud: async () => parsePersistedState({ checked: { 'frag-010': true } }),
        writeCloudConditional: async (_u, next) => ({
          status: 'saved',
          hash: hashPersistedState(next),
        }),
        readLocal: () => createDefaultState(),
        writeLocal: () => false,
      },
      {
        onStateChange: () => {},
        onStatusChange: () => {},
        onErrorChange: (e) => {
          errMsg = e;
        },
        onConflictChange: () => {},
      },
    );
    await fullEngine.handleAuthChange('u-full');
    expect(errMsg).toBe(
      'Browser storage is full or unavailable — download a backup to keep your progress safe.',
    );
  });

  it('syncs cross-tab cloud metadata so sibling tabs avoid false conflicts and suppressed undo writes', async () => {
    const initial = parsePersistedState({ checked: { 'frag-001': true } });
    const h = createHarness({ 'u-tabs': initial });
    await h.engine.handleAuthChange('u-tabs');

    // Simulate Tab A writing S2 to cloud and broadcasting state + syncMeta
    const s2 = parsePersistedState({ checked: { 'frag-001': true, 'frag-002': true } });
    const h2 = hashPersistedState(s2);
    h.cloudStore.set('u-tabs', s2);
    h.engine.applyExternalStorageState(s2);
    h.engine.applyExternalSyncMeta('u-tabs', { lastSyncedCloudHash: h2, lastSyncedBase: s2 });

    // Undoing back to initial state must NOT be suppressed as matching stale H1
    h.engine.setLocalState(initial, true);
    await h.engine.drainCloudWrites();
    expect(h.getStatus()).toBe('saved');
    expect(h.getConflict()).toBeNull();
    expect(h.cloudStore.get('u-tabs')?.checked).toEqual({ 'frag-001': true });
  });

  it('clears guest storage after guest migration resolves and formats quota/conflict/offline errors in plain English', async () => {
    let clearedGuest = false;
    const cloudStore = new Map<string, GuidePersistedState>([
      ['u-mig', parsePersistedState({ checked: { 'frag-050': true } })],
    ]);
    const localStore = new Map<string, GuidePersistedState>();
    let status: SyncStatus = 'signed-out';
    let lastError: string | null = null;
    const engine = new GuideSyncEngine(
      createDefaultState(),
      {
        readCloud: async (uid) => {
          const doc = cloudStore.get(uid) ?? null;
          return doc ? parsePersistedState(structuredClone(doc)) : null;
        },
        writeCloudConditional: async (uid, next) => {
          cloudStore.set(uid, parsePersistedState(structuredClone(next)));
          return { status: 'saved', hash: hashPersistedState(next) };
        },
        readLocal: (uid) => {
          const val = localStore.get(uid ?? '__guest__');
          return val ? parsePersistedState(structuredClone(val)) : createDefaultState();
        },
        hasLocalRecord: (uid) => localStore.has(uid ?? '__guest__'),
        writeLocal: (uid, state) => {
          localStore.set(uid ?? '__guest__', parsePersistedState(structuredClone(state)));
          return true;
        },
        clearLocal: (uid) => {
          if (uid === null) clearedGuest = true;
          localStore.delete(uid ?? '__guest__');
        },
      },
      {
        onStateChange: () => {},
        onStatusChange: (s) => {
          status = s;
        },
        onErrorChange: (e) => {
          lastError = e;
        },
        onConflictChange: () => {},
      },
    );

    engine.setLocalState(parsePersistedState({ checked: { 'frag-001': true } }), true);
    await engine.handleAuthChange('u-mig');
    expect(status).toBe('conflict');
    expect(clearedGuest).toBe(false);

    await engine.resolveConflict('merge');
    expect(status).toBe('saved');
    expect(clearedGuest).toBe(true);
    expect(localStore.has('__guest__')).toBe(false);

    // Plain-English error strings for resource-exhausted, aborted, and generic offline load failure
    const makeErr = (code?: string) => {
      const e = new Error('raw backend detail') as Error & { code?: string };
      if (code) e.code = code;
      return e;
    };
    for (const [code, expected] of [
      ['resource-exhausted', 'Cloud sync is temporarily busy. Your progress is still saved on this device.'],
      ['aborted', 'Your save was updated on another device. Click Try again to sync.'],
      [undefined, 'Could not reach cloud sync right now — your progress is still saved on this device.'],
    ] as const) {
      let msg: string | null = null;
      const errEngine = new GuideSyncEngine(
        createDefaultState(),
        {
          readCloud: async () => {
            throw makeErr(code);
          },
          writeCloudConditional: async () => ({ status: 'saved', hash: 'x' }),
          readLocal: () => createDefaultState(),
          writeLocal: () => true,
        },
        {
          onStateChange: () => {},
          onStatusChange: () => {},
          onErrorChange: (e) => {
            msg = e;
          },
          onConflictChange: () => {},
        },
      );
      await errEngine.handleAuthChange('u-err');
      expect(msg).toBe(expected);
      expect(lastError).toBeNull();
    }
  });
});
