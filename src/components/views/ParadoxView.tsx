import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FRAGMENT_SKILLS, PARADOX_ENDINGS, SECRET_ENDING } from '../../data/paradox';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { redactSpoilers, scrollElementIntoView } from '../../lib/spoiler';
import { ParadoxScopeFlowSvg } from '../svg/ParadoxScopeFlowSvg';
import { RecoveryBadge } from '../ui/CompanionRoutePanels';
import { CruxCheckbox } from '../ui/CruxCheckbox';
import {
  FragmentCrystalIcon,
  MogClockDialIcon,
  ParadoxHourglassIcon,
} from '../ui/GameIcons';
import { SpoilerText } from '../ui/SpoilerText';

export interface ParadoxJump {
  anchorId: string;
  nonce: number;
}

export function ParadoxView({
  jumpRequest,
  onJumpHandled,
}: {
  jumpRequest?: ParadoxJump | null;
  onJumpHandled?: (nonce: number) => void;
}) {
  const { state, isChecked, toggleChecked } = useGuideProgress();
  const [diagramOpen, setDiagramOpen] = useState(false);
  const spoilerSafe = state.preferences.spoilerSafe;

  useEffect(() => {
    if (!jumpRequest?.anchorId) return;
    const { anchorId, nonce } = jumpRequest;
    const timer = window.setTimeout(() => {
      scrollElementIntoView(document.getElementById(anchorId));
      onJumpHandled?.(nonce);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [jumpRequest, onJumpHandled]);

  const endingsDone =
    PARADOX_ENDINGS.filter((p) => isChecked(p.id)).length +
    (isChecked(SECRET_ENDING.id) ? 1 : 0);

  const skillsDone = FRAGMENT_SKILLS.filter((sk) => isChecked(sk.id)).length;

  return (
    <div className="space-y-6">
      {/* Collapsible Paradox Scope Routing Diagram */}
      <details
        className="crux-panel group"
        onToggle={(event) => setDiagramOpen(event.currentTarget.open)}
      >
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-5 py-3.5 text-sm font-semibold text-slate-900 dark:text-violet-100 [&::-webkit-details-marker]:hidden">
          <span className="flex items-center gap-2">
            <ParadoxHourglassIcon className="h-4 w-4 text-fuchsia-600 dark:text-fuchsia-400" />
            Single-Close Academia 4XX AF Paradox Route Diagram (Endings #5 → #8)
          </span>
          <ChevronDown
            className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-open:rotate-180 dark:text-violet-300"
            aria-hidden="true"
          />
        </summary>
        <div className="border-t border-[#ebe6f4] p-4 dark:border-violet-300/12 sm:p-5">
          {diagramOpen && <ParadoxScopeFlowSvg spoilerSafe={spoilerSafe} />}
        </div>
      </details>

      {/* 8 Paradox Endings + Secret Ending */}
      <section className="crux-frame overflow-hidden">
        <div className="space-y-1.5 border-b border-[var(--border-crux-subtle)] p-5 sm:p-6">
          <p className="crux-eyebrow">Alternate Timelines</p>
          <h2 className="flex items-center gap-2 font-display text-xl font-bold tracking-[0.02em] text-[var(--text-primary)] sm:text-2xl">
            <ParadoxHourglassIcon className="h-5 w-5 text-fuchsia-700 dark:text-fuchsia-400" />
            8 Paradox Endings &amp; Secret Ending ({endingsDone}/9)
          </h2>
          <p className="max-w-3xl text-sm text-[var(--text-secondary)]">
            Each Paradox Ending awards a Fragment. The separate post-credits scene requires all 160
            Fragments and Paradox Scope ON. Use Time Reversal for the eight alternate endings,
            and keep Academia 500 AF open for the post-credits replay.
          </p>
        </div>

        <div className="divide-y divide-[#ebe6f4] dark:divide-violet-300/12">
          {PARADOX_ENDINGS.map((p) => {
            const done = isChecked(p.id);
            const scopeLabel =
              p.id === 'paradox-08'
                ? 'Scope: OFF, then ON'
                : p.id === 'paradox-07'
                  ? 'Scope not needed'
                  : p.paradoxScopeRequired
                    ? 'Scope: ON'
                    : 'Scope optional';
            return (
              <article
                key={p.id}
                id={p.id}
                className={`crux-anchor flex items-start gap-2.5 px-4 py-4 sm:px-6 ${
                  done ? 'bg-emerald-500/[0.05] dark:bg-emerald-400/[0.05]' : ''
                }`}
              >
                <CruxCheckbox
                  id={`chk-${p.id}`}
                  checked={done}
                  onChange={() => toggleChecked(p.id)}
                  ariaLabel={`Mark Paradox Ending #${p.number} witnessed`}
                  accent="magenta"
                />
                <div className="min-w-0 flex-1 space-y-1.5 pt-0.5 text-xs sm:text-[13px]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3
                      className={`font-display text-base font-bold leading-snug tracking-[0.02em] ${
                        done
                          ? 'text-slate-500 line-through dark:text-slate-400'
                          : 'text-[var(--text-primary)]'
                      }`}
                    >
                      <SpoilerText
                        safe={p.title.safe}
                        real={`#${p.number}: ${p.title.real}`}
                        spoilerSafe={spoilerSafe}
                      />
                    </h3>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <RecoveryBadge status="gate-seal" />
                      <span
                        className={`crux-stamp text-[10px] ${
                          p.paradoxScopeRequired ? 'crux-stamp-magenta' : 'crux-stamp-cyan'
                        }`}
                      >
                        {scopeLabel}
                      </span>
                    </div>
                  </div>
                  <p className="font-mono text-xs font-medium text-violet-800 dark:text-cyan-300">
                    Gate: {redactSpoilers(p.gateToClose, spoilerSafe)}
                  </p>
                  <p className="leading-relaxed text-slate-800 dark:text-slate-200">
                    <strong>Trigger:</strong> {redactSpoilers(p.triggerCondition, spoilerSafe)}
                  </p>
                  <p className="leading-relaxed text-slate-600 dark:text-slate-400">
                    <strong>Tip:</strong> {redactSpoilers(p.combatOrChoiceTip, spoilerSafe)}
                  </p>
                </div>
              </article>
            );
          })}

          {/* Secret Ending #9 */}
          <article
            id={SECRET_ENDING.id}
            className={`crux-anchor p-4 sm:p-6 ${
              isChecked(SECRET_ENDING.id)
                ? 'bg-emerald-500/[0.06] dark:bg-emerald-400/[0.06]'
                : ''
            }`}
          >
            <div className="callout-gold flex items-start gap-2.5 px-4 py-3.5">
              <CruxCheckbox
                id={`chk-${SECRET_ENDING.id}`}
                checked={isChecked(SECRET_ENDING.id)}
                onChange={() => toggleChecked(SECRET_ENDING.id)}
                ariaLabel="Mark 160-Fragment Secret Ending witnessed"
                accent="gold"
              />
              <div className="min-w-0 flex-1 space-y-1 pt-0.5 text-xs sm:text-[13px]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 font-display text-xl font-bold text-slate-950 dark:text-amber-200">
                    <FragmentCrystalIcon className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                    <SpoilerText
                      safe={SECRET_ENDING.titleSafe}
                      real={SECRET_ENDING.titleReal}
                      spoilerSafe={spoilerSafe}
                    />
                  </h3>
                  <RecoveryBadge status="clear-save" />
                </div>
                <p className="leading-relaxed text-slate-800 dark:text-slate-200">
                  {redactSpoilers(SECRET_ENDING.requirement, spoilerSafe)}
                </p>
                <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                  {redactSpoilers(SECRET_ENDING.rewardNote, spoilerSafe)}
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* All 14 Fragment Skills */}
      <section className="crux-panel overflow-hidden">
        <div className="space-y-1 border-b border-[var(--border-crux-subtle)] p-5 sm:p-6">
          <p className="crux-eyebrow">Serendipity Mystic</p>
          <h2 className="flex items-center gap-2 font-display text-xl font-bold tracking-[0.02em] text-[var(--text-primary)] sm:text-2xl">
            <MogClockDialIcon className="h-5 w-5 text-violet-700 dark:text-cyan-400" />
            All 14 Fragment Skills ({skillsDone}/14)
          </h2>
        </div>

        <div className="divide-y divide-[#ebe6f4] dark:divide-violet-300/12">
          {FRAGMENT_SKILLS.map((sk) => {
            const done = isChecked(sk.id);
            return (
              <div
                key={sk.id}
                id={sk.id}
                className={`crux-anchor flex items-start gap-2.5 px-4 py-3.5 sm:px-6 ${
                  done ? 'bg-emerald-500/[0.05] dark:bg-emerald-400/[0.05]' : ''
                }`}
              >
                <CruxCheckbox
                  id={`chk-${sk.id}`}
                  checked={done}
                  onChange={() => toggleChecked(sk.id)}
                  ariaLabel={`Mark Fragment Skill unlocked: ${sk.name}`}
                />
                <div className="min-w-0 flex-1 space-y-1 pt-0.5 text-xs sm:text-[13px]">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span
                      className={`font-display text-[15px] font-bold tracking-[0.02em] ${
                        done
                          ? 'text-slate-500 line-through dark:text-slate-400'
                          : 'text-[var(--text-primary)]'
                      }`}
                    >
                      {sk.name}
                    </span>
                    <span className="crux-stamp crux-stamp-gold text-[10px]">
                      {sk.mustHaveFor}
                    </span>
                  </div>
                  <p className="font-era text-xs font-medium text-violet-800 dark:text-violet-300">
                    Unlock: {redactSpoilers(sk.unlockRequirement, spoilerSafe)}
                  </p>
                  <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                    {redactSpoilers(sk.effect, spoilerSafe)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
