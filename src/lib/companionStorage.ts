import { useCallback, useSyncExternalStore } from 'react';
import type { PlaystyleMode } from '../types/guide';

export const COMPANION_STORAGE_KEY = 'ff-guides:companion:ff13-2';
export const TIPUR_CHOICE_ID = 'choice-steppe-tipur';

interface CompanionState {
  playstyle: PlaystyleMode;
  focusMode: boolean;
  currentLabel: string;
  nextCutoff: string;
  updatedAt: number;
}

type CompanionPatch = Partial<Omit<CompanionState, 'updatedAt'>>;
type LocalStorageAccess = Pick<Storage, 'getItem' | 'setItem'>;
type PickupChecks = Readonly<Record<string, true>>;

interface LocalStore<T> {
  getSnapshot: () => T;
  getServerSnapshot: () => T;
  subscribe: (listener: () => void) => () => void;
  update: (reduce: (current: T) => T) => void;
}

const DEFAULT_COMPANION: CompanionState = {
  playstyle: '100%',
  focusMode: false,
  currentLabel: '',
  nextCutoff: '',
  updatedAt: 0,
};
const NO_PICKUPS: PickupChecks = {};

function browserStorage(): LocalStorageAccess | undefined {
  return typeof window === 'undefined' ? undefined : window.localStorage;
}

function localStore<T>(
  key: string,
  defaultValue: T,
  decode: (raw: Record<string, unknown>) => T,
  storage: () => LocalStorageAccess | undefined,
): LocalStore<T> {
  let value = defaultValue;
  let seenRaw: string | null | undefined;
  const listeners = new Set<() => void>();
  function publish(next: T) {
    if (value === next) return;
    value = next;
    for (const listener of listeners) listener();
  }
  function readLatest() {
    let raw: string | null | undefined;
    try {
      raw = storage()?.getItem(key);
    } catch {
      return;
    }
    if (raw === undefined || raw === seenRaw) return;
    seenRaw = raw;
    let next = defaultValue;
    try {
      const decoded: unknown = raw ? JSON.parse(raw) : null;
      if (decoded && typeof decoded === 'object' && !Array.isArray(decoded)) {
        next = decode(decoded as Record<string, unknown>);
      }
    } catch {
      // Corrupt records reset only this local store.
    }
    publish(next);
  }
  function onStorage(event: StorageEvent) {
    if (event.key !== key && event.key !== null) return;
    try {
      if (event.storageArea && event.storageArea !== storage()) return;
    } catch {
      return;
    }
    readLatest();
  }
  readLatest();
  return {
    getSnapshot: () => value,
    getServerSnapshot: () => defaultValue,
    subscribe(listener) {
      if (listeners.size === 0 && typeof window !== 'undefined') {
        window.addEventListener('storage', onStorage);
      }
      listeners.add(listener);
      readLatest();
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0 && typeof window !== 'undefined') {
          window.removeEventListener('storage', onStorage);
        }
      };
    },
    update(reduce) {
      // Preserve a change from another tab even if its storage event is still queued.
      readLatest();
      const next = reduce(value);
      if (next === value) return;
      try {
        const target = storage();
        if (target) {
          const raw = JSON.stringify(next);
          target.setItem(key, raw);
          seenRaw = raw;
        }
      } catch {
        // Keep this tab usable when localStorage is disabled or full.
      }
      publish(next);
    },
  };
}

export function isPlaystyleMode(value: unknown): value is PlaystyleMode {
  return value === 'story' || value === 'platinum' || value === '100%';
}

export function createCompanionStore(storage = browserStorage) {
  const store = localStore(COMPANION_STORAGE_KEY, DEFAULT_COMPANION, (raw): CompanionState => ({
    playstyle: isPlaystyleMode(raw.playstyle) ? raw.playstyle : '100%',
    focusMode: raw.focusMode === true,
    currentLabel: typeof raw.currentLabel === 'string' ? raw.currentLabel : '',
    nextCutoff: typeof raw.nextCutoff === 'string' ? raw.nextCutoff : '',
    updatedAt: typeof raw.updatedAt === 'number' && Number.isFinite(raw.updatedAt) ? raw.updatedAt : 0,
  }), storage);
  return {
    ...store,
    patch(patch: CompanionPatch) {
      store.update((current) => {
        for (const key of Object.keys(patch) as (keyof CompanionPatch)[]) {
          if (patch[key] !== current[key]) return { ...current, ...patch, updatedAt: Date.now() };
        }
        return current;
      });
    },
  };
}

const companion = createCompanionStore();
export const updateCompanion = companion.patch;

export function useCompanionState() {
  return useSyncExternalStore(companion.subscribe, companion.getSnapshot, companion.getServerSnapshot);
}

export function usePlaystyle() {
  return useSyncExternalStore(companion.subscribe, getPlaystyle, getServerPlaystyle);
}
function getPlaystyle() { return companion.getSnapshot().playstyle; }
function getServerPlaystyle() { return DEFAULT_COMPANION.playstyle; }

function createPickupStore(uid: string | null): LocalStore<PickupChecks> {
  const owner = uid === null ? 'guest' : `uid:${uid}`;
  const key = `${COMPANION_STORAGE_KEY}:pickups:${owner}`;
  // These are individual acquisitions, not device preferences and never cloud data.
  return localStore<PickupChecks>(key, NO_PICKUPS, (raw) => {
    const checks: Record<string, true> = {};
    for (const [id, value] of Object.entries(raw)) {
      if (value === true && (id.startsWith('pickup-') || id === TIPUR_CHOICE_ID)) checks[id] = true;
    }
    return checks;
  }, browserStorage);
}

const pickupStores = new Map<string | null, LocalStore<PickupChecks>>();

function pickupStoreFor(uid: string | null) {
  let store = pickupStores.get(uid);
  if (!store) {
    store = createPickupStore(uid);
    pickupStores.set(uid, store);
  }
  return store;
}

export function clearCompanionPickups(uid: string | null): void {
  pickupStoreFor(uid).update((current) => Object.keys(current).length === 0 ? current : NO_PICKUPS);
}

export function useCompanionPickups(uid: string | null) {
  const { subscribe, getSnapshot, getServerSnapshot, update } = pickupStoreFor(uid);
  const checks = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const setPickup = useCallback((id: string, done: boolean) => {
    update((current) => {
      if (Boolean(current[id]) === done) return current;
      const next = { ...current };
      if (done) next[id] = true;
      else delete next[id];
      return next;
    });
  }, [update]);
  return { checks, setPickup };
}
