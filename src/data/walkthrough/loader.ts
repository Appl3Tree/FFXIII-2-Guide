import type { EraWalkthroughSection, TimelineEpisodeId } from '../../types/guide';

const opening = () => import('./opening').then((module) => module.ROUTE_OPENING);
const bresha = () => import('./bresha').then((module) => module.ROUTE_BRESHA);
const echoes = () => import('./echoes').then((module) => module.ROUTE_ECHOES);
const academy = () => import('./academy').then((module) => module.ROUTE_ACADEMY);
const beyond = () => import('./beyond').then((module) => module.ROUTE_BEYOND);
const crossroads = () => import('./crossroads').then((module) => module.ROUTE_CROSSROADS);
const throwReturns = () => import('./throwReturns').then((module) => module.ROUTE_THROW_RETURNS);
const finale = () => import('./finale').then((module) => module.ROUTE_FINALE);
const east = () => import('./erasEast').then((module) => module.ROUTE_ERAS_EAST);
const west = () => import('./erasWest').then((module) => module.ROUTE_ERAS_WEST);
const cleanup = () => import('./cleanup').then((module) => module.ROUTE_CLEANUP);
const replays = () => import('./replays').then((module) => module.ROUTE_REPLAYS);
const dlc = () => import('./dlc').then((module) => module.ROUTE_DLC);

const GROUPS = {
  'ep-01': [opening],
  'ep-02': [bresha],
  'ep-03a': [echoes],
  'ep-03b': [crossroads, throwReturns],
  'ep-04': [academy],
  'ep-05': [beyond],
  'ep-06': [finale],
  'ep-postgame': [east, west, cleanup, replays, dlc],
} satisfies Record<TimelineEpisodeId, (() => Promise<EraWalkthroughSection[]>)[]>;

const pending = new Map<TimelineEpisodeId, Promise<EraWalkthroughSection[]>>();
export function loadEpisodeSections(id: TimelineEpisodeId): Promise<EraWalkthroughSection[]> {
  const hit = pending.get(id);
  if (hit) return hit;
  const loaders = GROUPS[id];
  const content = loaders.length === 1 ? loaders[0]!()
    : Promise.all(loaders.map((load) => load())).then((modules) => modules.flat().sort((a, b) => a.order - b.order));
  const request = content.catch((error: unknown) => {
      pending.delete(id);
      throw error;
    });
  pending.set(id, request);
  return request;
}
