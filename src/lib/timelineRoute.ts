import type { ActiveView, EraWalkthroughBlock, EraWalkthroughSection, TimelineEpisodeId } from '../types/guide';

const EPISODE_PATTERN = /^ep-(?:01|02|03a|03b|04|05|06|postgame)$/;
const STOP_PATTERN = /^era-[a-z0-9-]{1,96}$/;

export interface TimelinePosition {
  episodeId: TimelineEpisodeId;
  anchorId: string;
}

export interface TimelineReference {
  view: Exclude<ActiveView, 'walkthrough'>;
  id: string;
}

export function isTimelineEpisodeId(value: unknown): value is TimelineEpisodeId {
  return typeof value === 'string' && EPISODE_PATTERN.test(value);
}

export function parseRouteBookmark(bookmark: string): TimelinePosition | undefined {
  if (bookmark.length > 112) return undefined;
  const boundary = bookmark.indexOf(':');
  if (boundary < 0) return undefined;
  const episodeId = bookmark.slice(0, boundary);
  const anchorId = bookmark.slice(boundary + 1);
  if (isTimelineEpisodeId(episodeId) && STOP_PATTERN.test(anchorId)) return { episodeId, anchorId };
}

export function routeBeatId(sectionId: string, index: number): string {
  return `${sectionId}-beat-${index + 1}`;
}

export function routeItemId(beatId: string, checkedId: string): string {
  return `${beatId}-${checkedId}`;
}

export function referenceFor(id: string): TimelineReference | undefined {
  if (id.startsWith('frag-')) return { view: 'fragments', id };
  if (id.startsWith('bestiary-')) return { view: 'bestiary', id };
  if (id.startsWith('paradox-') || id.startsWith('skill-') || id === 'secret-ending') return { view: 'paradox', id };
  if (id.startsWith('ach-')) return { view: 'achievements', id };
  if (id.startsWith('dlc-')) return { view: 'dlc', id };
}

const NO_TRACKERS: readonly string[] = [];
export function trackedAt(beat: EraWalkthroughBlock): readonly string[] {
  if (beat.kind === 'collect') return [beat.id];
  return beat.kind === 'fight' || beat.kind === 'sweep' ? beat.enemyIds ?? NO_TRACKERS : NO_TRACKERS;
}

export function indexTimelineSections(sections: readonly EraWalkthroughSection[]) {
  const firstTrackPlacement = new Map<string, TimelinePosition>();
  const sectionById = new Map<string, EraWalkthroughSection>();
  const idsBySection = new Map<string, ReadonlySet<string>>();
  const latestBeforeGate = new Map<string, ReadonlyMap<string, TimelinePosition>>();
  const latestTrackPlacement = new Map<string, TimelinePosition>();

  for (const section of sections) {
    sectionById.set(section.id, section);
    const sectionIds = new Set<string>();
    for (const [index, beat] of section.narrative.entries()) {
      if (beat.kind === 'decision' && beat.beforeIds?.length) {
        const links = new Map<string, TimelinePosition>();
        for (const id of beat.beforeIds) {
          const placement = latestTrackPlacement.get(id);
          if (placement) links.set(id, placement);
        }
        latestBeforeGate.set(routeBeatId(section.id, index), links);
      }
      for (const id of trackedAt(beat)) {
        const placement = { episodeId: section.episodeId, anchorId: routeItemId(routeBeatId(section.id, index), id) };
        sectionIds.add(id);
        if (!firstTrackPlacement.has(id)) firstTrackPlacement.set(id, placement);
        latestTrackPlacement.set(id, placement);
      }
    }
    idsBySection.set(section.id, sectionIds);
  }
  return { firstTrackPlacement, sectionById, idsBySection, latestBeforeGate };
}
