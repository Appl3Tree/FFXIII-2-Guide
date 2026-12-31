import { useEffect, useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { MONSTER_BUILDS, SERENDIPITY_GUIDE } from '../../data/bestiary';
import {
  EquipmentCrestIcon,
  FragmentCrystalIcon,
  HistoriaCruxGateIcon,
  MogClockDialIcon,
  MonsterCrystalIcon,
} from '../ui/GameIcons';
import {
  CHARACTER_CRYSTARIUM_PLANS,
  CHOCOLINA_SHOP_MILESTONES,
  CHOCOLINA_STOCK_RULE,
  CRYSTARIUM_LARGE_NODE_RULES,
  CRYSTARIUM_REASSURANCE_NOTE,
  getLargeNodeBonus,
  growthMaterialList,
  MOG_ABILITY_MILESTONES,
  MONSTER_GROWTH_RECIPES,
  MONSTER_INFUSION_DONORS,
  type CrystariumRole,
} from '../../data/crystariumAndShops';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { redactSpoilers, scrollElementIntoView } from '../../lib/spoiler';
import { SpoilerText } from '../ui/SpoilerText';

export interface CrystariumJump {
  anchorId: string;
  nonce: number;
}

interface CrystariumPackViewProps {
  jumpRequest?: CrystariumJump | null;
  onJumpHandled?: (nonce: number) => void;
}

const OPTION_CLASS = 'bg-white text-slate-900 dark:bg-[#130f26] dark:text-slate-100';

const MONSTER_ROLE_FILTERS = ['ALL', 'COM', 'RAV', 'SEN', 'SYN', 'MED'] as const;

export function CrystariumPackView({
  jumpRequest,
  onJumpHandled,
}: CrystariumPackViewProps = {}) {
  const { state } = useGuideProgress();
  const spoilerSafe = state.preferences.spoilerSafe;

  const [calcRole, setCalcRole] = useState<CrystariumRole>('SAB');
  const [levelInput, setLevelInput] = useState('14');
  const [monsterRoleFilter, setMonsterRoleFilter] =
    useState<(typeof MONSTER_ROLE_FILTERS)[number]>('ALL');

  useEffect(() => {
    if (!jumpRequest?.anchorId) return;
    const { anchorId, nonce } = jumpRequest;
    const timer = window.setTimeout(() => {
      scrollElementIntoView(document.getElementById(anchorId));
      onJumpHandled?.(nonce);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [jumpRequest, onJumpHandled]);

  const levelValidation = useMemo(() => {
    const trimmed = levelInput.trim();
    if (!trimmed) {
      return {
        validLevel: null as number | null,
        error: 'Enter a current role level between 1 and 98.',
      };
    }
    if (!/^\d+$/.test(trimmed)) {
      return {
        validLevel: null as number | null,
        error: 'Enter whole numbers only (1–98).',
      };
    }
    const parsed = Number.parseInt(trimmed, 10);
    if (parsed < 1) {
      return {
        validLevel: null as number | null,
        error: 'Role levels start at Lv. 1.',
      };
    }
    if (parsed === 99) {
      return {
        validLevel: null as number | null,
        error: 'Lv. 99 is already maxed — no further large-node bonus can be gained in this role.',
      };
    }
    if (parsed > 99) {
      return {
        validLevel: null as number | null,
        error: 'Role levels max out at Lv. 99. Enter 1–98 to preview the next large-node bonus.',
      };
    }
    return { validLevel: parsed, error: null as string | null };
  }, [levelInput]);

  const calcBonus = useMemo(
    () =>
      levelValidation.validLevel !== null
        ? getLargeNodeBonus(calcRole, levelValidation.validLevel)
        : null,
    [calcRole, levelValidation.validLevel],
  );

  const activeRule = useMemo(
    () => CRYSTARIUM_LARGE_NODE_RULES.find((r) => r.role === calcRole)!,
    [calcRole],
  );

  const preparedShops = useMemo(
    () =>
      CHOCOLINA_SHOP_MILESTONES.map((shop) => ({
        id: shop.id,
        era: redactSpoilers(shop.era, spoilerSafe),
        episodeLabel: shop.episodeLabel,
        summary: redactSpoilers(shop.summary, spoilerSafe),
        buyList: shop.buyList.map((entry) => ({
          verdict: entry.verdict,
          item: redactSpoilers(entry.item, spoilerSafe),
          detail: redactSpoilers(entry.detail, spoilerSafe),
        })),
        skipList: shop.skipList.map((skip) => redactSpoilers(skip, spoilerSafe)),
        shopTip: redactSpoilers(shop.shopTip, spoilerSafe),
      })),
    [spoilerSafe],
  );

  const preparedMogAbilities = useMemo(
    () =>
      MOG_ABILITY_MILESTONES.map((mog) => ({
        id: mog.id,
        name: redactSpoilers(mog.name, spoilerSafe),
        whenUnlocked: mog.whenUnlocked,
        era: redactSpoilers(mog.era, spoilerSafe),
        howToUnlock: redactSpoilers(mog.howToUnlock, spoilerSafe),
        whatItEnables: redactSpoilers(mog.whatItEnables, spoilerSafe),
      })),
    [spoilerSafe],
  );

  const preparedInfusionRules = useMemo(
    () => SERENDIPITY_GUIDE.infusionRules.map((rule) => redactSpoilers(rule, spoilerSafe)),
    [spoilerSafe],
  );

  const preparedBuilds = useMemo(
    () =>
      MONSTER_BUILDS.map((mon) => ({
        id: mon.id,
        role: mon.role,
        isDlc: mon.isDlc,
        realName: mon.name,
        safeName: redactSpoilers(mon.name, spoilerSafe),
        location: redactSpoilers(mon.location, spoilerSafe),
        tameRateNote: redactSpoilers(mon.tameRateNote, spoilerSafe),
        growthBuild: redactSpoilers(mon.growthBuild, spoilerSafe),
        keyInfusions: redactSpoilers(mon.keyInfusions, spoilerSafe),
      })),
    [spoilerSafe],
  );

  const visibleBuilds = useMemo(
    () =>
      preparedBuilds.filter(
        (m) => monsterRoleFilter === 'ALL' || m.role === monsterRoleFilter,
      ),
    [preparedBuilds, monsterRoleFilter],
  );

  const statBadgeClass =
    calcBonus?.stat === 'STR'
      ? 'border-amber-500/45 bg-amber-500/12 text-amber-900 dark:text-amber-300'
      : calcBonus?.stat === 'MAG'
        ? 'border-fuchsia-500/45 bg-fuchsia-500/12 text-fuchsia-900 dark:text-fuchsia-300'
        : 'border-sky-500/45 bg-sky-500/12 text-sky-900 dark:text-sky-300';

  return (
    <div className="space-y-6">
      {/* Header & Reassurance */}
      <section className="crux-panel space-y-4 p-5 sm:p-6">
        <div className="space-y-1.5">
          <p className="crux-eyebrow">Crystarium &amp; Paradigm Pack</p>
          <h2 className="font-display text-xl font-bold tracking-[0.02em] text-[var(--text-primary)] sm:text-2xl">
            Crystarium Planning, Shops &amp; Monster Pack
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            Optimize Serah and Noel&apos;s large-node bonuses, prioritize stage expansions, follow Chocolina&apos;s ATB-weapon tiers by era, and infuse veteran Paradigm Pack allies.
          </p>
        </div>

        <div className="callout-crystal px-4 py-3 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
          {CRYSTARIUM_REASSURANCE_NOTE}
        </div>
      </section>

      {/* Interactive Large-Node Bonus Calculator */}
      <section aria-labelledby="large-node-calc-heading" className="crux-panel space-y-4 p-5 sm:p-6">
        <div>
          <p className="crux-eyebrow">Interactive Tool</p>
          <h3
            id="large-node-calc-heading"
            className="mt-1 flex items-center gap-2 font-display text-lg font-bold tracking-[0.02em] text-[var(--text-primary)] sm:text-xl"
          >
            <HistoriaCruxGateIcon className="h-5 w-5 text-fuchsia-700 dark:text-cyan-400" />
            Large-Node Bonus Calculator
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Choose the role you are about to level on a large Crystarium node and enter its current level before spending CP.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5">
            <div>
              <label
                htmlFor="crystarium-role-select"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                Role
              </label>
              <span className="relative mt-1.5 block">
                <select
                  id="crystarium-role-select"
                  value={calcRole}
                  onChange={(e) => setCalcRole(e.target.value as CrystariumRole)}
                  className="block min-h-11 w-full appearance-none rounded-[3px] border border-[#7c7295] bg-white py-2.5 pl-3 pr-9 text-base font-medium text-slate-900 focus:border-violet-600 dark:border-violet-300/55 dark:bg-[#130f26] dark:text-slate-100 dark:focus:border-violet-400 sm:text-sm"
                >
                  {CRYSTARIUM_LARGE_NODE_RULES.map((rule) => (
                    <option key={rule.role} value={rule.role} className={OPTION_CLASS}>
                      {rule.role} — {rule.roleName}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 dark:text-violet-300"
                  aria-hidden="true"
                />
              </span>
            </div>

            <div>
              <label
                htmlFor="crystarium-level-input"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                Current Role Level (1–98)
              </label>
              <input
                id="crystarium-level-input"
                type="text"
                inputMode="numeric"
                maxLength={3}
                value={levelInput}
                onChange={(e) => setLevelInput(e.target.value)}
                aria-invalid={Boolean(levelValidation.error)}
                aria-describedby={levelValidation.error ? 'crystarium-level-error' : undefined}
                className={`mt-1.5 block min-h-11 w-full rounded-[3px] border bg-white px-3 py-2 text-base font-medium tabular-nums text-slate-900 focus:border-violet-600 dark:bg-[#130f26] dark:text-slate-100 dark:focus:border-violet-400 sm:text-sm ${
                  levelValidation.error
                    ? 'border-rose-600 dark:border-rose-400'
                    : 'border-[#7c7295] dark:border-violet-300/55'
                }`}
              />
              {levelValidation.error && (
                <p
                  id="crystarium-level-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-rose-700 dark:text-rose-300"
                >
                  {levelValidation.error}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-3 rounded-[3px] border border-[#ddd6eb] bg-[#faf8fe] p-4 dark:border-violet-300/18 dark:bg-[#15112c] lg:col-span-7">
            <div aria-live="polite" className="space-y-2">
              {calcBonus && levelValidation.validLevel !== null ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`crux-stamp px-3 py-1 text-sm ${statBadgeClass}`}
                      >
                        +{calcBonus.amount} {calcBonus.stat}
                      </span>
                      <span className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">
                        {calcRole} Lv. {levelValidation.validLevel} → Lv. {calcBonus.nextLevel}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                      {activeRule.mode === 'odd-even' ? 'Odd/even level bonus' : 'Fixed bonus role'}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-slate-900 dark:text-violet-50">
                    {calcBonus.summary}
                  </p>
                </>
              ) : (
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  {levelValidation.error}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-2 border-t border-[#ebe6f4] pt-3 text-xs leading-relaxed dark:border-violet-300/12 sm:grid-cols-2">
              <p className="text-slate-700 dark:text-slate-300">
                <strong className="text-fuchsia-900 dark:text-fuchsia-300">Serah (Magic):</strong>{' '}
                {activeRule.serahUse}
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                <strong className="text-amber-900 dark:text-amber-300">Noel (Strength):</strong>{' '}
                {activeRule.noelUse}
              </p>
            </div>
          </div>
        </div>

        {/* 6-Role Large-Node Rules Table */}
        <div className="overflow-x-auto border-t border-[#ebe6f4] pt-4 dark:border-violet-300/12">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#ddd6eb] font-era text-[11px] uppercase tracking-wider text-slate-600 dark:border-violet-300/18 dark:text-slate-400">
                <th className="py-2.5 pr-4 font-bold">Role</th>
                <th className="py-2.5 pr-4 font-bold">Large-Node Bonus</th>
                <th className="py-2.5 pr-4 font-bold">Serah (MAG)</th>
                <th className="py-2.5 font-bold">Noel (STR)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ebe6f4] text-xs leading-relaxed dark:divide-violet-300/10">
              {CRYSTARIUM_LARGE_NODE_RULES.map((rule) => (
                <tr
                  key={rule.role}
                  className={
                    rule.role === calcRole
                      ? 'bg-violet-50/75 dark:bg-violet-400/[0.08]'
                      : undefined
                  }
                >
                  <td className="whitespace-nowrap py-3 pr-4 font-era font-bold text-slate-950 dark:text-violet-100">
                    {rule.role}{' '}
                    <span
                      className={`font-sans font-normal ${
                        rule.role === calcRole
                          ? 'text-slate-600 dark:text-slate-300'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      ({rule.roleName})
                    </span>
                  </td>
                  <td className="py-3 pr-4 font-medium text-amber-900 dark:text-amber-300">
                    {rule.bonusSummary}
                  </td>
                  <td className="py-3 pr-4 text-slate-700 dark:text-slate-300">
                    {rule.serahUse}
                  </td>
                  <td className="py-3 text-slate-700 dark:text-slate-300">
                    {rule.noelUse}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Serah & Noel Stage Expansion Plans */}
      <section aria-labelledby="character-plans-heading" className="crux-panel overflow-hidden">
        <div className="border-b border-[#ebe6f4] px-5 py-4 dark:border-violet-300/12 sm:px-6">
          <p className="crux-eyebrow">Character Roadmaps</p>
          <h3
            id="character-plans-heading"
            className="mt-1 flex items-center gap-2 font-display text-lg font-bold tracking-[0.02em] text-[var(--text-primary)] sm:text-xl"
          >
            <FragmentCrystalIcon className="h-5 w-5 text-violet-700 dark:text-cyan-400" />
            Serah &amp; Noel Stage Expansion Order
          </h3>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[#ebe6f4] dark:divide-violet-300/12 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          {CHARACTER_CRYSTARIUM_PLANS.map((plan) => (
            <article key={plan.id} id={`cryst-${plan.id}`} className="crux-anchor space-y-4 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-display text-2xl font-bold text-slate-950 dark:text-violet-50">
                  {plan.character}
                </h4>
                <span
                  className={`rounded-[2px] border px-2 py-0.5 font-era text-[11px] font-bold uppercase tracking-wider ${
                    plan.primaryStat === 'MAG'
                      ? 'border-fuchsia-500/45 bg-fuchsia-500/12 text-fuchsia-900 dark:text-fuchsia-300'
                      : 'border-amber-500/45 bg-amber-500/12 text-amber-900 dark:text-amber-300'
                  }`}
                >
                  {plan.focus} ({plan.primaryStat})
                </span>
              </div>

              <div className="space-y-2 text-xs leading-relaxed">
                <p className="font-era text-[11px] font-bold uppercase tracking-wider text-violet-800 dark:text-violet-300">
                  Large-Node Priority
                </p>
                <ol className="list-decimal space-y-1 pl-5 text-slate-700 dark:text-slate-300">
                  {plan.largeNodeOrder.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </div>

              <div className="space-y-2 text-xs leading-relaxed">
                <p className="font-era text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  Best Spent on Small Nodes
                </p>
                <ul className="list-disc space-y-1 pl-5 text-slate-700 dark:text-slate-300">
                  {plan.smallNodeRoles.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2 border-t border-[#ebe6f4] pt-3 dark:border-violet-300/12">
                <p className="font-era text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                  Stage Bonus Pick Order
                </p>
                <ol className="divide-y divide-[#ebe6f4] text-xs dark:divide-violet-300/10">
                  {plan.stageExpansionOrder.map((step) => (
                    <li key={step.step} className="flex gap-2.5 py-2">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] bg-violet-600/12 font-era text-[11px] font-bold text-violet-900 dark:bg-violet-400/18 dark:text-violet-200">
                        {step.step}
                      </span>
                      <div className="space-y-0.5">
                        <p className="font-semibold text-slate-900 dark:text-violet-100">
                          {step.pick}
                        </p>
                        <p className="text-slate-600 dark:text-slate-400">{step.reason}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <p className="callout-paradox px-3.5 py-2.5 text-xs text-slate-800 dark:text-slate-200">
                <strong>Stage 11 Signature:</strong> {plan.stage11Ability}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Chocolina Buy/Skip Progression by Era */}
      <section aria-labelledby="chocolina-shops-heading" className="crux-panel overflow-hidden">
        <div className="space-y-3 border-b border-[#ebe6f4] p-5 dark:border-violet-300/12 sm:p-6">
          <div>
            <p className="crux-eyebrow">Gear &amp; Supplies</p>
            <h3
              id="chocolina-shops-heading"
              className="mt-1 flex items-center gap-2 font-display text-2xl font-bold text-slate-950 dark:text-violet-50"
            >
              <EquipmentCrestIcon className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              Chocolina Buy &amp; Skip Progression by Era
            </h3>
          </div>
          <p className="callout-gold px-4 py-2.5 text-sm text-slate-800 dark:text-slate-200">
            {CHOCOLINA_STOCK_RULE}
          </p>
        </div>

        <div className="divide-y divide-[#ebe6f4] dark:divide-violet-300/12">
          {preparedShops.map((shop) => (
            <article key={shop.id} id={shop.id} className="crux-anchor space-y-3 p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-display text-xl font-bold text-slate-950 dark:text-violet-50">
                  {shop.era}
                </h4>
                <span className="font-era text-xs font-bold uppercase tracking-wider text-violet-800 dark:text-amber-300">
                  {shop.episodeLabel}
                </span>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300">{shop.summary}</p>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="space-y-2 lg:col-span-7">
                  <p className="font-era text-[11px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                    Recommended Stock
                  </p>
                  <ul className="divide-y divide-[#ebe6f4] text-xs dark:divide-violet-300/10">
                    {shop.buyList.map((entry) => (
                      <li key={entry.item} className="py-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-[2px] px-1.5 py-0.5 font-era text-[11px] font-bold uppercase tracking-wide ${
                              entry.verdict === 'Buy'
                                ? 'bg-emerald-500/15 text-emerald-900 dark:text-emerald-300'
                                : entry.verdict === 'Free Pickup'
                                  ? 'bg-sky-500/15 text-sky-900 dark:text-sky-300'
                                  : 'bg-amber-500/15 text-amber-900 dark:text-amber-300'
                            }`}
                          >
                            {entry.verdict}
                          </span>
                          <span className="font-semibold text-slate-900 dark:text-violet-100">
                            {entry.item}
                          </span>
                        </div>
                        <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-400">
                          {entry.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2 lg:col-span-5">
                  <p className="font-era text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    Skip / Hold Gil
                  </p>
                  <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {shop.skipList.map((skip) => (
                      <li key={skip}>{skip}</li>
                    ))}
                  </ul>
                  <p className="pt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    <strong>Tip:</strong> {shop.shopTip}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Mog Ability Unlocks */}
      <section aria-labelledby="mog-abilities-heading" className="crux-panel overflow-hidden">
        <div className="border-b border-[#ebe6f4] p-5 dark:border-violet-300/12 sm:p-6">
          <p className="crux-eyebrow">Field Exploration</p>
          <h3
            id="mog-abilities-heading"
            className="mt-1 flex items-center gap-2 font-display text-2xl font-bold text-slate-950 dark:text-violet-50"
          >
            <MogClockDialIcon className="h-5 w-5 text-sky-600 dark:text-sky-400" />
            Mog Ability Milestones
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[660px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#ddd6eb] font-era text-[11px] uppercase tracking-wider text-slate-600 dark:border-violet-300/18 dark:text-slate-400">
                <th className="px-5 py-3 font-bold">Ability</th>
                <th className="px-4 py-3 font-bold">When &amp; Era</th>
                <th className="px-4 py-3 font-bold">How to Unlock</th>
                <th className="px-5 py-3 font-bold">What It Enables</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ebe6f4] leading-relaxed dark:divide-violet-300/10">
              {preparedMogAbilities.map((mog) => (
                <tr key={mog.id} id={mog.id} className="crux-anchor">
                  <td className="px-5 py-3.5 font-semibold text-slate-950 dark:text-violet-100">
                    {mog.name}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <span className="block font-era font-bold text-violet-800 dark:text-amber-300">
                      {mog.whenUnlocked}
                    </span>
                    <span className="text-slate-600 dark:text-slate-400">{mog.era}</span>
                  </td>
                  <td className="px-4 py-3.5 text-slate-700 dark:text-slate-300">
                    {mog.howToUnlock}
                  </td>
                  <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">
                    {mog.whatItEnables}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Monster Infusion Rules & Top Veteran Builds */}
      <section aria-labelledby="pack-builds-heading" className="crux-panel overflow-hidden">
        <div className="space-y-4 border-b border-[#ebe6f4] p-5 dark:border-violet-300/12 sm:p-6">
          <div>
            <p className="crux-eyebrow">Paradigm Pack</p>
            <h3
              id="pack-builds-heading"
              className="mt-1 flex items-center gap-2 font-display text-2xl font-bold text-slate-950 dark:text-violet-50"
            >
              <MonsterCrystalIcon className="h-5 w-5 text-fuchsia-600 dark:text-fuchsia-400" />
              Infusion Rules &amp; Veteran Monster Builds
            </h3>
          </div>

          <ul className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {preparedInfusionRules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>

          <details className="border-y border-[#ebe6f4] dark:border-violet-300/12">
            <summary className="min-h-11 cursor-pointer py-2.5 text-sm font-semibold text-violet-900 dark:text-violet-200">
              Level-up material recipes and yellow-lock donors
            </summary>
            <div className="space-y-4 overflow-x-auto pb-4 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <table className="w-full min-w-[34rem] text-left">
                <caption className="pb-2 text-left font-semibold">Materials from Lv. 1 to the target level</caption>
                <thead className="border-b border-[#ebe6f4] dark:border-violet-300/12">
                  <tr><th scope="col" className="p-2">Monster</th><th scope="col" className="p-2">Shopping list</th><th scope="col" className="p-2">Growth choices</th></tr>
                </thead>
                <tbody className="divide-y divide-[#ebe6f4] dark:divide-violet-300/12">
                  {Object.values(MONSTER_GROWTH_RECIPES).map((recipe) => (
                    <tr key={recipe.name}>
                      <th scope="row" className="p-2 align-top">{redactSpoilers(recipe.name, spoilerSafe)} · Lv. {recipe.level}</th>
                      <td className="p-2 align-top">{growthMaterialList(recipe)}</td>
                      <td className="p-2 align-top">{redactSpoilers(recipe.development, spoilerSafe)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <table className="w-full min-w-[34rem] text-left">
                <caption className="pb-2 text-left font-semibold">Target passives and donors</caption>
                <thead className="border-b border-[#ebe6f4] dark:border-violet-300/12">
                  <tr><th scope="col" className="p-2">Recipient</th><th scope="col" className="p-2">Donor and level</th><th scope="col" className="p-2">Check in the infusion preview</th></tr>
                </thead>
                <tbody className="divide-y divide-[#ebe6f4] dark:divide-violet-300/12">
                  {MONSTER_INFUSION_DONORS.map(({ recipient, donor, payoff }) => (
                    <tr key={recipient}>
                      <th scope="row" className="p-2 align-top">{redactSpoilers(recipient, spoilerSafe)}</th>
                      <td className="p-2 align-top">{redactSpoilers(donor, spoilerSafe)}</td>
                      <td className="p-2 align-top">{redactSpoilers(payoff, spoilerSafe)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>

          <div role="group" aria-label="Filter monster builds by role" className="flex flex-wrap gap-1.5 pt-1">
            {MONSTER_ROLE_FILTERS.map((role) => {
              const active = monsterRoleFilter === role;
              return (
                <button
                  key={role}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setMonsterRoleFilter(role)}
                  className={`min-h-9 rounded-[3px] border px-3 font-era text-xs font-bold tracking-wide ${
                    active
                      ? 'border-violet-600 bg-violet-600/12 text-violet-950 dark:border-violet-400 dark:bg-violet-400/18 dark:text-violet-50'
                      : 'border-[#ddd6eb] text-slate-700 hover:bg-violet-50/50 dark:border-violet-300/18 dark:text-slate-300 dark:hover:bg-[#15112c]'
                  }`}
                >
                  {role === 'ALL' ? `All Builds (${MONSTER_BUILDS.length})` : role}
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y divide-[#ebe6f4] dark:divide-violet-300/12">
          {visibleBuilds.map((mon) => (
            <article key={mon.id} className="space-y-1.5 p-5 text-xs leading-relaxed sm:px-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-display text-xl font-bold text-slate-950 dark:text-violet-50">
                  <SpoilerText
                    safe={mon.safeName}
                    real={mon.realName}
                    spoilerSafe={spoilerSafe}
                  />
                </h4>
                <div className="flex items-center gap-1.5">
                  {mon.isDlc && (
                    <span className="rounded-[2px] border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 font-era text-[11px] font-bold uppercase tracking-wider text-violet-900 dark:text-violet-200">
                      Optional DLC
                    </span>
                  )}
                  <span className="rounded-[2px] border border-violet-500/35 bg-violet-500/12 px-2 py-0.5 font-era text-[11px] font-bold uppercase tracking-wider text-violet-900 dark:text-violet-200">
                    {mon.role}
                  </span>
                </div>
              </div>

              <p className="text-slate-700 dark:text-slate-300">
                <strong>Source:</strong> {mon.location}{' '}
                <span className="text-slate-600 dark:text-slate-400">
                  ({mon.tameRateNote})
                </span>
              </p>
              <p className="font-era text-xs font-semibold text-amber-900 dark:text-amber-300">
                Growth: {mon.growthBuild}
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                <strong className="text-slate-800 dark:text-slate-200">Key Infusions:</strong>{' '}
                {mon.keyInfusions}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
