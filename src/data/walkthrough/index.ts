import { ROUTE_ACADEMY } from './academy';
import { ROUTE_BEYOND } from './beyond';
import { ROUTE_BRESHA } from './bresha';
import { ROUTE_ECHOES } from './echoes';
import { ROUTE_CLEANUP } from './cleanup';
import { ROUTE_CROSSROADS } from './crossroads';
import { ROUTE_DLC } from './dlc';
import { ROUTE_ERAS_EAST } from './erasEast';
import { ROUTE_ERAS_WEST } from './erasWest';
import { ROUTE_FINALE } from './finale';
import { ROUTE_OPENING } from './opening';
import { ROUTE_REPLAYS } from './replays';
import { ROUTE_THROW_RETURNS } from './throwReturns';

export const TIMELINE_SECTIONS = [
  ...ROUTE_OPENING, ...ROUTE_CROSSROADS, ...ROUTE_FINALE, ...ROUTE_ERAS_EAST,
  ...ROUTE_ERAS_WEST, ...ROUTE_CLEANUP, ...ROUTE_REPLAYS, ...ROUTE_THROW_RETURNS,
  ...ROUTE_ACADEMY, ...ROUTE_BEYOND, ...ROUTE_BRESHA, ...ROUTE_ECHOES, ...ROUTE_DLC,
].sort((a, b) => a.episodeId.localeCompare(b.episodeId) || a.order - b.order);
