import {
  ALL_ACHIEVEMENT_IDS,
  ALL_FRAGMENT_IDS,
  ALL_PARADOX_IDS,
  ALL_SKILL_IDS,
  ALL_STEP_IDS,
  ALL_TRACKABLE_IDS_LIGHT,
  ALL_WILD_IDS,
  BASE_BESTIARY_IDS_LIGHT,
  DLC_BESTIARY_IDS_LIGHT,
  getProgressSummary,
  SHARED_ACHIEVEMENT_IDS,
} from '../data/progressIds';
import { PROGRESS_LABELS } from '../data/progressLabels';

export {
  ALL_ACHIEVEMENT_IDS,
  ALL_FRAGMENT_IDS,
  ALL_PARADOX_IDS,
  ALL_SKILL_IDS,
  ALL_STEP_IDS,
  ALL_WILD_IDS,
  BASE_BESTIARY_IDS_LIGHT,
  DLC_BESTIARY_IDS_LIGHT,
  getProgressSummary,
  SHARED_ACHIEVEMENT_IDS,
};

export const ALL_TRACKABLE_IDS = ALL_TRACKABLE_IDS_LIGHT;

export function getProgressItemLabel(key: string, spoilerSafe = true): string {
  if (!Object.prototype.hasOwnProperty.call(PROGRESS_LABELS, key)) return key;
  const entry = PROGRESS_LABELS[key];
  return typeof entry === 'string' ? entry : spoilerSafe ? entry[0] : entry[1];
}
