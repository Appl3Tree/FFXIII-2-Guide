import { describe, expect, it } from 'vitest';
import {
  buildSyncConflict,
  createDefaultState,
  EXPORT_FORMAT_ID,
  hashPersistedState,
  hasMeaningfulProgress,
  isSafeStorageKey,
  isSameProgress,
  MAX_IMPORT_BYTES,
  mergeStates,
  parseAndValidateBackupJson,
  parsePersistedState,
  sanitizePreferences,
  serializeBackupJson,
} from '../src/lib/storage';

describe('FFXIII-2 storage, sync conflict merge, and backup validation', () => {
  it('defaults to Spoiler-Safe Mode ON and dark theme', () => {
    const s = createDefaultState();
    expect(s.preferences.spoilerSafe).toBe(true);
    expect(s.preferences.theme).toBe('dark');
  });

  it('hashes deterministically and merges sync conflicts without dropping notes', () => {
    const local = parsePersistedState({
      checked: { 'frag-001': true, 'wild-01': true },
      notes: { 'ep-01': 'Collected New Bodhum fragments' },
    });
    const cloud = parsePersistedState({
      checked: { 'frag-001': true, 'paradox-01': true },
      notes: { 'ep-01': 'Ready for Atlas', 'ep-postgame': 'Silver Chocobo ready' },
    });
    expect(isSameProgress(local, cloud)).toBe(false);
    expect(hashPersistedState(local)).not.toBe(hashPersistedState(cloud));
    const conflict = buildSyncConflict(local, cloud);
    expect(conflict.localOnlyKeys).toEqual(['wild-01']);
    expect(conflict.cloudOnlyKeys).toEqual(['paradox-01']);
    const merged = mergeStates(local, cloud);
    expect(Object.keys(merged.checked).sort()).toEqual(['frag-001', 'paradox-01', 'wild-01']);
    expect(merged.notes['ep-postgame']).toBe('Silver Chocobo ready');
  });

  it('round-trips a saved route place without requiring it in older saves', () => {
    const older = parsePersistedState({ checked: { 'frag-009': true }, preferences: { activeEpisodeId: 'ep-04' } });
    const routeBookmark = 'ep-01:era-new-bodhum';
    const saved = parsePersistedState({ ...older, preferences: { ...older.preferences, routeBookmark } });
    expect(older.checked['frag-009']).toBe(true);
    expect(older.preferences).not.toHaveProperty('routeBookmark');
    expect(hashPersistedState(saved)).not.toBe(hashPersistedState(older));
    expect(parseAndValidateBackupJson(serializeBackupJson(saved, 'ff13-2'), 'ff13-2').preferences.routeBookmark).toBe(routeBookmark);
    for (const invalid of ['ep-99:era-valid', 'ep-01:../era-valid', 'ep-01:era-' + 'a'.repeat(150)]) {
      expect(parsePersistedState({ preferences: { routeBookmark: invalid } }).preferences).not.toHaveProperty('routeBookmark');
    }
  });
  it('refuses to download a backup the importer could not accept', () => {
    const notes = Object.fromEntries(Array.from({ length: 400 }, (_, index) => [`note-${index}`, '界'.repeat(1000)]));
    const state = parsePersistedState({ notes });
    expect(() => serializeBackupJson(state, 'ff13-2')).toThrow(/1 MB backup limit/i);
  });
  it('round-trips valid backups and rejects wrong slug, prototype pollution/shadowing, and oversize files', () => {
    const state = parsePersistedState({
      checked: { 'frag-160': true },
      notes: { global: 'Need Lucky Coin' },
      preferences: { spoilerSafe: false, theme: 'light', activeEpisodeId: 'ep-postgame' },
    });
    const json = serializeBackupJson(state, 'ff13-2');
    expect(parseAndValidateBackupJson(json, 'ff13-2')).toEqual(state);

    expect(() =>
      parseAndValidateBackupJson(
        JSON.stringify({ format: EXPORT_FORMAT_ID, guideSlug: 'ff13', schemaVersion: 2, checked: [] }),
        'ff13-2',
      ),
    ).toThrow(/expected "ff13-2"/i);

    expect(() =>
      parseAndValidateBackupJson(
        `{"__proto__":{"x":1},"format":"${EXPORT_FORMAT_ID}","guideSlug":"ff13-2","schemaVersion":2,"checked":[]}`,
        'ff13-2',
      ),
    ).toThrow(/disallowed/i);

    expect(() =>
      parseAndValidateBackupJson(
        JSON.stringify({ format: EXPORT_FORMAT_ID, guideSlug: 'ff13-2', schemaVersion: 2, checked: ['toString'] }),
        'ff13-2',
      ),
    ).toThrow(/invalid item keys/i);

    expect(() => parseAndValidateBackupJson('x'.repeat(MAX_IMPORT_BYTES + 1), 'ff13-2')).toThrow(
      /maximum allowed size/i,
    );
  });

  it('round-trips, compares, and 3-way merges reviewedCutoffs and platform fallback cleanly', () => {
    const reviewedOnly = parsePersistedState({
      preferences: {
        platform: 'win-store',
        reviewedCutoffs: ['cutoff-ep04', 'cutoff-ep01', 'cutoff-ep01'],
      },
    });
    expect(reviewedOnly.preferences.platform).toBe('win-store');
    expect(reviewedOnly.preferences.reviewedCutoffs).toEqual(['cutoff-ep04', 'cutoff-ep01']);
    expect(hasMeaningfulProgress(reviewedOnly)).toBe(true);
    expect(hasMeaningfulProgress(createDefaultState())).toBe(false);

    // Invalid platforms and unsafe/oversize reviewedCutoffs keys are stripped; empty array is omitted
    const sanitized = parsePersistedState({
      preferences: {
        platform: 'switch',
        reviewedCutoffs: ['__proto__', 'toString', 'k'.repeat(81)],
      },
    });
    expect(sanitized.preferences).not.toHaveProperty('platform');
    expect(sanitized.preferences).not.toHaveProperty('reviewedCutoffs');

    // Order-independent equality and deterministic hashing for reviewedCutoffs
    const sameDifferentOrder = parsePersistedState({
      preferences: {
        platform: 'steam',
        reviewedCutoffs: ['cutoff-ep01', 'cutoff-ep04'],
      },
    });
    expect(isSameProgress(reviewedOnly, sameDifferentOrder)).toBe(true);
    expect(isSameProgress(reviewedOnly, createDefaultState())).toBe(false);
    expect(hashPersistedState(reviewedOnly)).not.toBe(hashPersistedState(sameDifferentOrder));
    const samePlatformDifferentOrder = parsePersistedState({
      preferences: {
        platform: 'win-store',
        reviewedCutoffs: ['cutoff-ep01', 'cutoff-ep04'],
      },
    });
    expect(hashPersistedState(reviewedOnly)).toBe(hashPersistedState(samePlatformDifferentOrder));

    // Backup round-trip preserves platform and reviewedCutoffs
    const raw = serializeBackupJson(reviewedOnly, 'ff13-2');
    const restored = parseAndValidateBackupJson(raw, 'ff13-2');
    expect(restored.preferences.platform).toBe('win-store');
    expect(restored.preferences.reviewedCutoffs).toEqual(['cutoff-ep04', 'cutoff-ep01']);

    // Initial guest -> cloud merge (no base) unions reviewedCutoffs and falls back to cloud platform
    const guestLocal = parsePersistedState({
      preferences: { reviewedCutoffs: ['cutoff-ep01'] },
    });
    const cloudSave = parsePersistedState({
      preferences: { platform: 'ps3', reviewedCutoffs: ['cutoff-ep04', 'cutoff-serendipity'] },
    });
    const combinedInitial = mergeStates(guestLocal, cloudSave, null);
    expect(combinedInitial.preferences.platform).toBe('ps3');
    expect(combinedInitial.preferences.reviewedCutoffs).toEqual([
      'cutoff-ep01',
      'cutoff-ep04',
      'cutoff-serendipity',
    ]);

    // Explicit local platform wins over cloud platform
    const localWithPlatform = parsePersistedState({
      preferences: { platform: 'xbox', reviewedCutoffs: ['cutoff-ep01'] },
    });
    expect(mergeStates(localWithPlatform, cloudSave, null).preferences.platform).toBe('xbox');

    // 3-way merge honors intentional un-review, preserves new reviews, and adopts remote platform change when local kept base
    const base = parsePersistedState({
      preferences: { platform: 'steam', reviewedCutoffs: ['cutoff-ep01', 'cutoff-ep02', 'cutoff-ep03'] },
    });
    const deviceA = parsePersistedState({
      preferences: { platform: 'steam', reviewedCutoffs: ['cutoff-ep01', 'cutoff-ep03', 'cutoff-ep04'] },
    });
    const deviceB = parsePersistedState({
      preferences: { platform: 'ps3', reviewedCutoffs: ['cutoff-ep01', 'cutoff-ep02', 'cutoff-ep05'] },
    });
    const merged3Way = mergeStates(deviceA, deviceB, base);
    expect(merged3Way.preferences.platform).toBe('ps3');
    expect(merged3Way.preferences.reviewedCutoffs).toEqual([
      'cutoff-ep01',
      'cutoff-ep04',
      'cutoff-ep05',
    ]);
  });

  it('rejects case-folded prototype keys and invalid or polluted preferences objects on backup import', () => {
    expect(isSafeStorageKey('Constructor')).toBe(false);
    expect(isSafeStorageKey('PROTOTYPE')).toBe(false);
    expect(isSafeStorageKey('__PROTO__')).toBe(false);
    expect(isSafeStorageKey('toString')).toBe(false);
    expect(isSafeStorageKey('frag-001')).toBe(true);

    expect(() =>
      parseAndValidateBackupJson(
        JSON.stringify({
          format: EXPORT_FORMAT_ID,
          guideSlug: 'ff13-2',
          schemaVersion: 2,
          checked: ['Constructor'],
        }),
        'ff13-2',
      ),
    ).toThrow(/invalid item keys/i);

    expect(() =>
      parseAndValidateBackupJson(
        `{"Constructor":{},"format":"${EXPORT_FORMAT_ID}","guideSlug":"ff13-2","schemaVersion":2,"checked":[]}`,
        'ff13-2',
      ),
    ).toThrow(/disallowed/i);

    expect(() =>
      parseAndValidateBackupJson(
        JSON.stringify({
          format: EXPORT_FORMAT_ID,
          guideSlug: 'ff13-2',
          schemaVersion: 2,
          checked: [],
          preferences: ['not', 'a', 'record'],
        }),
        'ff13-2',
      ),
    ).toThrow(/preferences.*must be an object/i);

    expect(() =>
      parseAndValidateBackupJson(
        `{"format":"${EXPORT_FORMAT_ID}","guideSlug":"ff13-2","schemaVersion":2,"checked":[],"preferences":{"__proto__":{"polluted":true}}}`,
        'ff13-2',
      ),
    ).toThrow(/preferences.*disallowed/i);

    expect(() =>
      parseAndValidateBackupJson(
        `{"format":"${EXPORT_FORMAT_ID}","guideSlug":"ff13-2","schemaVersion":2,"checked":[],"preferences":{"Constructor":{}}}`,
        'ff13-2',
      ),
    ).toThrow(/preferences.*disallowed/i);

    // Evicts oldest reviewedCutoffs entry when > 60 so newest reviews stay intact
    const cutoffs = Array.from({ length: 62 }, (_, idx) => `cutoff-${idx + 1}`);
    const trimmed = sanitizePreferences({ reviewedCutoffs: cutoffs });
    expect(trimmed.reviewedCutoffs?.length).toBe(60);
    expect(trimmed.reviewedCutoffs?.[0]).toBe('cutoff-3');
    expect(trimmed.reviewedCutoffs?.[59]).toBe('cutoff-62');
  });
});
