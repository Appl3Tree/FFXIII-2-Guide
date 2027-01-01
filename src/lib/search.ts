import { ACHIEVEMENTS } from '../data/achievements';
import { MONSTER_BUILDS } from '../data/bestiary';
import { EXTRA_ENCOUNTERS } from '../data/bestiaryProfiles';
import { BESTIARY_ROSTER } from '../data/bestiaryRoster';
import {
  CHARACTER_CRYSTARIUM_PLANS,
  CHOCOLINA_SHOP_MILESTONES,
  MOG_ABILITY_MILESTONES,
} from '../data/crystariumAndShops';
import { DLC_INVENTORY } from '../data/dlcAndPlatforms';
import { STORY_EPISODES, WILD_ARTEFACTS } from '../data/episodes';
import { FRAGMENTS } from '../data/fragments';
import { FF132_ACCESSORIES, FF132_ITEMS, FF132_WEAPONS } from '../data/itemsCatalog';
import { FRAGMENT_SKILLS, PARADOX_ENDINGS, SECRET_ENDING } from '../data/paradox';
import { REWARD_CHECKS } from '../data/rewardChecks';
import { TIMELINE_SECTIONS } from '../data/walkthrough';
import type { ReferenceTable, SearchResultItem } from '../types/guide';
import { redactSpoilers } from './spoiler';
import { indexTimelineSections, routeBeatId } from './timelineRoute';

const routeIndex = indexTimelineSections(TIMELINE_SECTIONS);
const routeTarget = (id: string, view: SearchResultItem['targetView']): Pick<SearchResultItem, 'targetView' | 'targetEpisodeId' | 'targetAnchorId'> => {
  const placement = routeIndex.firstTrackPlacement.get(id);
  return placement ? { targetView: 'walkthrough', targetEpisodeId: placement.episodeId, targetAnchorId: placement.anchorId }
    : { targetView: view, targetAnchorId: id };
};

function foldSearch(value: string): string {
  return value.normalize('NFKD').replace(/\p{M}/gu, '').replace(/[‘’]/g, "'").replace(/[‐‑–—]/g, '-').toLowerCase();
}

function makeItem(base: Omit<SearchResultItem, 'titleLower'>): SearchResultItem {
  return { ...base, keywords: foldSearch(base.keywords), titleLower: foldSearch(base.title) };
}

export function buildSearchIndex(spoilerSafe: boolean): SearchResultItem[] {
  const items: SearchResultItem[] = [];
  const clean = (s: string) => redactSpoilers(s, spoilerSafe);
  const formatTable = (table?: ReferenceTable) =>
    table
      ? [table.title, table.caption ?? '', ...table.headers, ...table.rows.flat()]
          .map(clean)
          .join(' ')
      : '';

  for (const ep of STORY_EPISODES) {
    const title = spoilerSafe ? ep.safeTitle : ep.realTitle;
    items.push(
      makeItem({
        id: `ep-${ep.id}`,
        kind: 'episode',
        title: `${ep.episodeCode}: ${title}`,
        subtitle: clean(ep.erasVisited),
        targetView: 'walkthrough',
        targetEpisodeId: ep.id,
        keywords: `${ep.episodeCode} ${title} ${clean(ep.erasVisited)}`.toLowerCase(),
      }),
    );
  }

  for (const stop of TIMELINE_SECTIONS) {
    const title = spoilerSafe && stop.safeTitle ? stop.safeTitle : clean(stop.title);
    const era = clean(stop.era);
    const track = stop.narrative.map((beat, i) => {
      if (beat.kind === 'route-link') return clean(beat.label);
      if (beat.kind === 'shop') return clean(beat.shop.heading ?? 'Chocolina shop stock and recommended buys');
      const direction = clean(beat.text);
      if (beat.kind === 'prose' || beat.kind === 'collect') return direction;
      const name = beat.kind === 'fight' && !spoilerSafe ? beat.realTitle ?? beat.title : clean(beat.title);
      const anchor = routeBeatId(stop.id, i);
      const content = `${name} ${direction} ${beat.kind === 'fight' ? beat.tactics.map(clean).join(' ') : beat.kind === 'setup' ? `${beat.tips.map(clean).join(' ')} ${formatTable(beat.table)}` : ''}`;
      items.push(makeItem({ id: anchor, kind: 'step', title: name, subtitle: `${era} · ${direction}`, keywords: `${era} ${content}`.toLowerCase(),
        isMissable: beat.kind === 'decision' && beat.priority === 'missable', targetView: 'walkthrough', targetEpisodeId: stop.episodeId, targetAnchorId: anchor }));
      return content;
    }).join(' ');
    items.push(makeItem({ id: stop.id, kind: 'step', title, subtitle: `${era}${stop.optional ? ' · Detour' : ''}`, keywords: `${title} ${era} ${track}`.toLowerCase(),
      targetView: 'walkthrough', targetEpisodeId: stop.episodeId, targetAnchorId: stop.id }));
  }

  for (const w of WILD_ARTEFACTS) {
    const loc = clean(w.location);
    items.push(
      makeItem({
        id: `wild-${w.id}`,
        kind: 'artefact',
        title: `Wild Artefact #${w.number}: ${loc}`,
        subtitle: `${loc} · ${clean(w.requirement)}`,
        ...routeTarget(w.id, 'walkthrough'),
        keywords: `wild artefact artifact ${w.number} ${loc} ${clean(w.requirement)} ${clean(w.notes)}`.toLowerCase(),
      }),
    );
  }

  for (const f of FRAGMENTS) {
    const fName =
      f.isParadox && spoilerSafe
        ? `Paradox Ending Transcript #${f.number - 152}`
        : clean(f.name);
    const cat = clean(f.category);
    const era = clean(f.era);
    const how = clean(f.howToObtain);
    const padded = String(f.number).padStart(3, '0');
    items.push(
      makeItem({
        id: `f-${f.id}`,
        kind: 'fragment',
        title: `#${padded} ${fName}`,
        subtitle: `${cat} · ${era} — ${how}`,
        ...routeTarget(f.id, 'fragments'),
        keywords: `fragment ${f.number} #${padded} ${fName} ${spoilerSafe ? '' : f.name} ${cat} ${era} ${how}`.toLowerCase(),
      }),
    );
  }

  for (const p of PARADOX_ENDINGS) {
    const title = spoilerSafe && p.title.isSpoiler ? p.title.safe : p.title.real;
    items.push(
      makeItem({
        id: `px-${p.id}`,
        kind: 'paradox',
        title,
        subtitle: clean(p.triggerCondition),
        ...routeTarget(p.id, 'paradox'),
        keywords: `paradox ending ${p.number} ${title} ${spoilerSafe ? '' : p.title.real} ${clean(p.gateToClose)} ${clean(p.triggerCondition)}`.toLowerCase(),
      }),
    );
  }

  items.push(
    makeItem({
      id: 'px-secret-ending',
      kind: 'paradox',
      title: spoilerSafe ? SECRET_ENDING.titleSafe : SECRET_ENDING.titleReal,
      subtitle: clean(SECRET_ENDING.requirement),
      ...routeTarget(SECRET_ENDING.id, 'paradox'),
      keywords: `secret ending 160 fragments anomalous ${spoilerSafe ? 'post credits' : 'the goddess is dead'}`.toLowerCase(),
    }),
  );

  for (const sk of FRAGMENT_SKILLS) {
    items.push(
      makeItem({
        id: `sk-${sk.id}`,
        kind: 'paradox',
        title: `Fragment Skill: ${sk.name}`,
        subtitle: `${clean(sk.unlockRequirement)} — ${clean(sk.effect)}`,
        ...routeTarget(sk.id, 'paradox'),
        keywords: `fragment skill mystic serendipity ${sk.name} ${clean(sk.unlockRequirement)} ${clean(sk.effect)} ${clean(sk.mustHaveFor)}`.toLowerCase(),
      }),
    );
  }

  for (const b of BESTIARY_ROSTER) {
    const displayName = clean(
      spoilerSafe && b.spoilerSafeName ? b.spoilerSafeName : b.name,
    );
    const safeVariant = b.variantLabel ? clean(b.variantLabel) : '';
    const locs = b.locations.map((l) => clean(l)).join(' · ');
    items.push(
      makeItem({
        id: `bst-${b.id}`,
        kind: 'monster',
        title: `${displayName}${safeVariant ? ` (${safeVariant})` : ''} — ${b.isDlc ? 'DLC' : `Bestiary #${String(b.baseSlot).padStart(3, '0')}`}`,
        subtitle: `${b.category} / ${b.subcategory} · HP ${b.hp} · ${b.tamedRole} · ${locs}`,
        ...(b.isDlc ? { targetView: 'dlc', targetAnchorId: b.id } : routeTarget(b.id, 'bestiary')),
        keywords: `bestiary enemy report monster professor ${displayName} ${spoilerSafe ? '' : b.name} ${safeVariant} ${b.category} ${b.subcategory} ${b.tamedRole} ${locs} ${clean(b.commonDrop)} ${clean(b.rareDrop)} ${b.isDlc ? 'dlc coliseum' : 'base 212'}`.toLowerCase(),
      }),
    );
  }

  for (const ex of EXTRA_ENCOUNTERS) {
    const displayName = clean(spoilerSafe ? ex.spoilerSafeName : ex.name);
    const era = clean(ex.era);
    const commonDrop = ex.commonDrop ? clean(ex.commonDrop) : '';
    const rareDrop = ex.rareDrop ? clean(ex.rareDrop) : '';
    const note = ex.note ? clean(ex.note) : '';
    items.push(
      makeItem({
        id: `bst-${ex.id}`,
        kind: 'monster',
        title: `${displayName} — Lookup Encounter`,
        subtitle: `${ex.category} / ${ex.subcategory} · HP ${ex.hp} · ${era}`,
        targetView: 'bestiary',
        targetAnchorId: ex.id,
        keywords: `bestiary lookup non-report encounter ${displayName} ${spoilerSafe ? '' : ex.name} ${ex.category} ${ex.subcategory} ${era} ${commonDrop} ${rareDrop} ${note}`.toLowerCase(),
      }),
    );
  }

  for (const m of MONSTER_BUILDS) {
    const mName = clean(m.name);
    const loc = clean(m.location);
    const tame = clean(m.tameRateNote);
    const growth = clean(m.growthBuild);
    const infusions = clean(m.keyInfusions);
    items.push(
      makeItem({
        id: `mon-${m.id}`,
        kind: 'monster',
        title: `${mName} (${m.role})`,
        subtitle: `${loc} · ${growth}`,
        targetView: 'bestiary',
        targetAnchorId: m.id,
        keywords: `monster infusion ${mName} ${m.role} ${loc} ${tame} ${growth} ${infusions}`.toLowerCase(),
      }),
    );
  }

  for (const w of FF132_WEAPONS) {
    const name = clean(w.name);
    const passive = clean(w.passiveAbility);
    const bonus = clean(w.bonusAbility);
    const components = clean(w.components);
    const price = clean(w.price);
    const shopText = (w.shopOffers ?? [])
      .map((o) => clean(`${o.category} ${o.triggerEra} ${o.exclusiveEra ?? ''}`))
      .join(' ');
    const dropText = (w.droppedBy ?? []).map((d) => clean(d.enemyName)).join(' ');
    const note = w.note ? clean(w.note) : '';
    const passivePart = passive && passive !== '—' ? ` · ${passive}` : '';
    items.push(
      makeItem({
        id: `item-${w.id}`,
        kind: 'item',
        title: name,
        subtitle: `${w.character} Weapon · STR ${w.strength} / MAG ${w.magic}${passivePart} · ${price}`,
        targetView: 'items',
        targetAnchorId: w.id,
        keywords: `item weapon gear ${name} ${w.character} ${passive} ${bonus} ${components} ${price} ${shopText} ${dropText} ${note}`.toLowerCase(),
      }),
    );
  }

  for (const a of FF132_ACCESSORIES) {
    const name = clean(a.name);
    const passives = a.passiveAbilities.map(clean).join(' · ');
    const bonus = clean(a.bonusAbility);
    const components = clean(a.components);
    const price = clean(a.price);
    const shopText = (a.shopOffers ?? [])
      .map((o) => clean(`${o.category} ${o.triggerEra} ${o.exclusiveEra ?? ''}`))
      .join(' ');
    const dropText = (a.droppedBy ?? []).map((d) => clean(d.enemyName)).join(' ');
    const note = a.note ? clean(a.note) : '';
    items.push(
      makeItem({
        id: `item-${a.id}`,
        kind: 'item',
        title: name,
        subtitle: `Accessory · Capacity ${a.equipCost}${passives ? ` · ${passives}` : ''} · ${price}`,
        targetView: 'items',
        targetAnchorId: a.id,
        keywords: `item accessory gear ${name} ${passives} ${bonus} ${components} ${price} ${shopText} ${dropText} ${note}`.toLowerCase(),
      }),
    );
  }

  for (const it of FF132_ITEMS) {
    const name = clean(it.name);
    const price = clean(it.price);
    const effect = it.effect ? clean(it.effect) : '';
    const removed = it.removedStatus ? clean(it.removedStatus) : '';
    const granted = it.grantedStatus ? clean(it.grantedStatus) : '';
    const shopText = (it.shopOffers ?? [])
      .map((o) => clean(`${o.category} ${o.triggerEra} ${o.exclusiveEra ?? ''}`))
      .join(' ');
    const dropText = (it.droppedBy ?? []).map((d) => clean(d.enemyName)).join(' ');
    const note = it.note ? clean(it.note) : '';
    const detailPart = effect ? ` · ${effect}` : note ? ` · ${note}` : '';
    items.push(
      makeItem({
        id: `item-${it.id}`,
        kind: 'item',
        title: name,
        subtitle: `${it.type} · ${price}${detailPart}`,
        targetView: 'items',
        targetAnchorId: it.id,
        keywords: `item ${it.type} ${name} ${effect} ${removed} ${granted} ${price} ${shopText} ${dropText} ${note}`.toLowerCase(),
      }),
    );
  }

  for (const plan of CHARACTER_CRYSTARIUM_PLANS) {
    const title = `${plan.character} Crystarium Plan (${plan.focus})`;
    const stageText = plan.stageExpansionOrder
      .map((s) => clean(`${s.pick} ${s.reason}`))
      .join(' ');
    const largeText = plan.largeNodeOrder.map(clean).join(' ');
    const smallText = plan.smallNodeRoles.map(clean).join(' ');
    const sig = clean(plan.stage11Ability);
    items.push(
      makeItem({
        id: `cryst-${plan.id}`,
        kind: 'step',
        title,
        subtitle: `Crystarium · ${plan.primaryStat} large-node roadmap & ${sig}`,
        targetView: 'crystarium',
        targetAnchorId: `cryst-${plan.id}`,
        keywords: `crystarium large node stage expansion ${plan.character} ${plan.focus} ${plan.primaryStat} ${largeText} ${smallText} ${stageText} ${sig}`.toLowerCase(),
      }),
    );
  }

  for (const shop of CHOCOLINA_SHOP_MILESTONES) {
    const era = clean(shop.era);
    const summary = clean(shop.summary);
    const buyText = shop.buyList
      .map((entry) => clean(`${entry.item} ${entry.verdict} ${entry.detail}`))
      .join(' ');
    const skipText = shop.skipList.map(clean).join(' ');
    const tip = clean(shop.shopTip);
    items.push(
      makeItem({
        id: shop.id,
        kind: 'step',
        title: `Chocolina Shop: ${era}`,
        subtitle: `${shop.episodeLabel} · ${summary}`,
        targetView: 'crystarium',
        targetAnchorId: shop.id,
        keywords: `chocolina shop weapons materials gear ${era} ${shop.episodeLabel} ${summary} ${buyText} ${skipText} ${tip}`.toLowerCase(),
      }),
    );
  }

  for (const mog of MOG_ABILITY_MILESTONES) {
    const name = clean(mog.name);
    const era = clean(mog.era);
    const how = clean(mog.howToUnlock);
    const enables = clean(mog.whatItEnables);
    items.push(
      makeItem({
        id: mog.id,
        kind: 'step',
        title: `Mog Ability: ${name}`,
        subtitle: `${mog.whenUnlocked} (${era}) — ${enables}`,
        targetView: 'crystarium',
        targetAnchorId: mog.id,
        keywords: `mog moogle ability field exploration ${name} ${mog.whenUnlocked} ${era} ${how} ${enables}`.toLowerCase(),
      }),
    );
  }

  for (const d of DLC_INVENTORY) {
    const dTitle = clean(d.title);
    const tips = d.beats.map((beat) => clean(`${beat.title ?? ''} ${beat.text}`)).join(' ');
    const tableText = formatTable(d.referenceTable);
    items.push(
      makeItem({
        id: `dlc-${d.id}`,
        kind: 'dlc',
        title: dTitle,
        subtitle: `${d.kind} · ${clean(d.unlockAccess)}`,
        targetView: 'dlc',
        targetAnchorId: d.id,
        keywords: `dlc coliseum ${dTitle} ${d.kind} ${tips} ${tableText}`.toLowerCase(),
      }),
    );
  }

  for (const [id, name] of Object.entries(REWARD_CHECKS)) {
    const title = clean(name);
    items.push(makeItem({ id, kind: 'step', title, subtitle: 'Optional reward · Walkthrough',
      ...routeTarget(id, 'walkthrough'), keywords: `${title} cosmetic adornment reward cube`.toLowerCase() }));
  }

  for (const a of ACHIEVEMENTS) {
    const desc = spoilerSafe || !a.conditionReal ? clean(a.conditionSafe) : a.conditionReal;
    const tip = clean(a.guideTip);
    items.push(
      makeItem({
        id: `ach-${a.id}`,
        kind: 'achievement',
        title: a.name,
        subtitle: `${a.grade} · ${desc}`,
        ...routeTarget(a.id, 'achievements'),
        keywords: `achievement trophy ${a.name} ${desc} ${tip}`.toLowerCase(),
      }),
    );
  }

  return items;
}

const indexes: [SearchResultItem[]?, SearchResultItem[]?] = [];

export function getSearchIndex(spoilerSafe: boolean): SearchResultItem[] {
  const slot = spoilerSafe ? 0 : 1;
  return indexes[slot] ??= buildSearchIndex(spoilerSafe);
}

export function runSearch(
  query: string,
  index: SearchResultItem[],
  limit = 24,
): SearchResultItem[] {
  const q = foldSearch(query.trim().slice(0, 120));
  if (!q) {
    return index.filter((i) => i.kind === 'episode' || i.kind === 'artefact').slice(0, limit);
  }

  const tokens = Array.from(new Set(q.split(/\s+/).filter(Boolean))).slice(0, 8);
  const scored: { item: SearchResultItem; score: number }[] = [];

  for (const item of index) {
    let score = 0;
    if (item.titleLower === q) score += 120;
    else if (item.titleLower.startsWith(q)) score += 85;
    else if (item.titleLower.includes(q)) score += 55;
    else if (item.keywords.includes(q)) score += 30;

    let allMatch = true;
    for (const tok of tokens) {
      if (item.titleLower.includes(tok)) score += 18;
      else if (item.keywords.includes(tok)) score += 9;
      else allMatch = false;
    }
    if (allMatch && tokens.length > 1) score += 25;
    if (score > 0) {
      scored.push({ item, score: item.kind === 'item' ? score - 15 : score });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
  return scored.slice(0, limit).map((s) => s.item);
}
