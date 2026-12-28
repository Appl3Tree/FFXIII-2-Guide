import { useCompactSchematic } from './useCompactSchematic';

interface ParadoxScopeFlowSvgProps {
  spoilerSafe: boolean;
}

export function ParadoxScopeFlowSvg({ spoilerSafe }: ParadoxScopeFlowSvgProps) {
  const isCompact = useCompactSchematic();

  const node4Title = spoilerSafe ? '700 AF Solo Paradox' : 'A Dying World 700 AF (Noel)';
  const secretTitleCompact = spoilerSafe
    ? 'Secret Post-Credits Ending'
    : 'Secret Ending: The Goddess is Dead';
  const secretTitleFull = spoilerSafe
    ? 'SECRET POST-CREDITS ENDING (160/160 FRAGMENTS)'
    : 'SECRET ENDING: THE GODDESS IS DEAD (160/160 FRAGMENTS)';

  const accessibleDesc = [
    'Single-close Academia 4XX AF Paradox Route covers 4 endings (#5 through #8) using Scope routing ON→OFF→ON:',
    '1. Close Academia 4XX AF (Scope ON): Refuse Artefact for Ending #5, then accept to enter the Void Beyond.',
    '2. Void Beyond 1st Pass (Scope ON): Beat Empowered Solo Boss and open the new tile for Ending #6.',
    '3. Return to the Void Beyond (Scope OFF): Win the ordinary duel, say YES on Pier for Ending #7, then re-enter and say NO to reach 700 AF.',
    `4. ${node4Title} (Scope ON at Beaten Path): Beat Empowered Solo Boss and open the new tile for Ending #8.`,
    `Independent 160/160 Finale (not part of the 4XX AF chain): ${secretTitleCompact} (160/160 Fragments) — with all 160 Fragments and Paradox Scope ON, enter Academia 500 AF with no Gate Seal needed and beat the Final Boss to unlock Anomalous.`,
    'Standalone Paradox Endings (close own gates): #1 Bresha 005, #2 Oerba 200 (Scope ON), #3 Sunleth 300, and #4 Augusta 200 (Scope ON).',
  ].join(' ');

  return (
    <div className="space-y-3">
      <div>
        <h3 className="font-display text-xl font-bold text-slate-950 dark:text-violet-50">
          Single-Close Academia 4XX AF Paradox Route
        </h3>
        <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
          Keep 4XX AF closed across Endings #5 through #8. Use Scope <strong>ON</strong> for the first two endings, <strong>OFF</strong> before returning to the ordinary Void Beyond duel, then <strong>ON</strong> upon arrival in 700 AF for Ending #8 ({spoilerSafe ? '700 AF Solo Paradox' : 'Heir to Chaos'}).
        </p>
      </div>

      <div
        role={isCompact ? undefined : 'region'}
        tabIndex={isCompact ? undefined : 0}
        aria-label={isCompact ? undefined : 'Scrollable Paradox Scope ON/OFF routing schematic'}
        className={isCompact ? 'pb-1' : 'overflow-x-auto pb-1'}
      >
        <svg
          viewBox={isCompact ? '0 0 360 844' : '0 0 960 250'}
          role="img"
          aria-labelledby="paradox-scope-svg-title"
          aria-describedby="paradox-scope-svg-desc"
          className={
            isCompact
              ? 'h-auto w-full rounded-[3px] border border-[#ddd6eb] bg-[#f3f0fa] dark:border-violet-300/20 dark:bg-[#090716]'
              : 'h-auto w-full min-w-[680px] rounded-[3px] border border-[#ddd6eb] bg-[#f3f0fa] dark:border-violet-300/20 dark:bg-[#090716]'
          }
        >
          <title id="paradox-scope-svg-title">
            Single-Close Academia 4XX AF Paradox Route
          </title>
          <desc id="paradox-scope-svg-desc">{accessibleDesc}</desc>

          <g aria-hidden="true">
          {isCompact ? (
            <>
              <text
                x="180"
                y="28"
                textAnchor="middle"
                className="fill-slate-800 dark:fill-slate-200"
                fontSize="11"
                fontWeight="700"
                fontFamily='"Exo 2", "Inter", sans-serif'
              >
                4XX AF CHAIN (4 ENDINGS: #5–#8) · ON → OFF → ON
              </text>

              {/* Step 1: Close 4XX */}
              <rect
                x="14"
                y="44"
                width="332"
                height="112"
                rx="10"
                className="fill-violet-50 stroke-violet-700 dark:fill-[#221042] dark:stroke-violet-400"
                strokeWidth="1.6"
              />
              <circle cx="34" cy="65" r="10" className="fill-violet-700 dark:fill-violet-400" />
              <text
                x="34"
                y="69"
                textAnchor="middle"
                className="fill-white dark:fill-[#060510]"
                fontSize="11.5"
                fontWeight="700"
                fontFamily='"Exo 2", "Inter", sans-serif'
              >
                1
              </text>
              <text x="52" y="70" className="fill-violet-950 dark:fill-violet-50" fontSize="14" fontWeight="700" fontFamily='"Inter", system-ui, sans-serif'>
                Close Academia 4XX
              </text>
              <text x="52" y="92" className="fill-amber-800 dark:fill-amber-300" fontSize="11.5" fontWeight="700" fontFamily='"Exo 2", "Inter", sans-serif'>
                SCOPE: ON
              </text>
              <text x="26" y="116" className="fill-slate-700 dark:fill-slate-200" fontSize="12.5" fontFamily='"Inter", system-ui, sans-serif'>
                Refuse Artefact → Ending #5
              </text>
              <text x="26" y="138" className="fill-emerald-800 dark:fill-emerald-300" fontSize="12.5" fontWeight="600" fontFamily='"Inter", system-ui, sans-serif'>
                Accept → Void Beyond
              </text>

              <line x1="180" y1="156" x2="180" y2="172" className="stroke-amber-700 dark:stroke-amber-400" strokeWidth="2.2" />
              <polygon points="174,172 180,181 186,172" className="fill-amber-700 dark:fill-amber-400" />

              {/* Step 2: Void Beyond Scope ON */}
              <rect
                x="14"
                y="182"
                width="332"
                height="112"
                rx="10"
                className="fill-fuchsia-50 stroke-fuchsia-700 dark:fill-[#390c30] dark:stroke-fuchsia-400"
                strokeWidth="1.6"
              />
              <circle cx="34" cy="203" r="10" className="fill-fuchsia-700 dark:fill-fuchsia-400" />
              <text
                x="34"
                y="207"
                textAnchor="middle"
                className="fill-white dark:fill-[#060510]"
                fontSize="11.5"
                fontWeight="700"
                fontFamily='"Exo 2", "Inter", sans-serif'
              >
                2
              </text>
              <text x="52" y="208" className="fill-fuchsia-950 dark:fill-fuchsia-50" fontSize="14" fontWeight="700" fontFamily='"Inter", system-ui, sans-serif'>
                Void Beyond (1st Pass)
              </text>
              <text x="52" y="230" className="fill-amber-800 dark:fill-amber-300" fontSize="11.5" fontWeight="700" fontFamily='"Exo 2", "Inter", sans-serif'>
                SCOPE: ON
              </text>
              <text x="26" y="254" className="fill-slate-700 dark:fill-fuchsia-100" fontSize="12.5" fontFamily='"Inter", system-ui, sans-serif'>
                Beat Empowered Solo Boss
              </text>
              <text x="26" y="276" className="fill-amber-900 dark:fill-amber-300" fontSize="12.5" fontWeight="700" fontFamily='"Inter", system-ui, sans-serif'>
                Open the new tile for #6
              </text>

              <line x1="180" y1="294" x2="180" y2="310" className="stroke-sky-700 dark:stroke-sky-400" strokeWidth="2.2" strokeDasharray="5 3" />
              <polygon points="174,310 180,319 186,310" className="fill-sky-700 dark:fill-sky-400" />

              {/* Step 3: Void Beyond Scope OFF -> Hollow Seclusion */}
              <rect
                x="14"
                y="320"
                width="332"
                height="112"
                rx="10"
                className="fill-sky-50 stroke-sky-700 dark:fill-[#0a273f] dark:stroke-sky-400"
                strokeWidth="1.6"
              />
              <circle cx="34" cy="341" r="10" className="fill-sky-700 dark:fill-sky-400" />
              <text
                x="34"
                y="345"
                textAnchor="middle"
                className="fill-white dark:fill-[#060510]"
                fontSize="11.5"
                fontWeight="700"
                fontFamily='"Exo 2", "Inter", sans-serif'
              >
                3
              </text>
              <text x="52" y="346" className="fill-sky-950 dark:fill-sky-50" fontSize="14" fontWeight="700" fontFamily='"Inter", system-ui, sans-serif'>
                Return to the Void Beyond
              </text>
              <text x="52" y="368" className="fill-sky-800 dark:fill-sky-300" fontSize="11.5" fontWeight="700" fontFamily='"Exo 2", "Inter", sans-serif'>
                SCOPE OFF → WIN DUEL
              </text>
              <text x="26" y="392" className="fill-slate-700 dark:fill-sky-100" fontSize="12.5" fontFamily='"Inter", system-ui, sans-serif'>
                Say YES on Pier → Ending #7
              </text>
              <text x="26" y="414" className="fill-emerald-800 dark:fill-emerald-300" fontSize="12.5" fontWeight="600" fontFamily='"Inter", system-ui, sans-serif'>
                Re-enter &amp; Say NO → 700 AF
              </text>

              <line x1="180" y1="432" x2="180" y2="448" className="stroke-amber-700 dark:stroke-amber-400" strokeWidth="2.2" />
              <polygon points="174,448 180,457 186,448" className="fill-amber-700 dark:fill-amber-400" />

              {/* Step 4: Dying World Scope ON -> Ending #8 */}
              <rect
                x="14"
                y="458"
                width="332"
                height="112"
                rx="10"
                className="fill-amber-50 stroke-amber-700 dark:fill-[#2e1c07] dark:stroke-amber-400"
                strokeWidth="1.6"
              />
              <circle cx="34" cy="479" r="10" className="fill-amber-700 dark:fill-amber-400" />
              <text
                x="34"
                y="483"
                textAnchor="middle"
                className="fill-white dark:fill-[#060510]"
                fontSize="11.5"
                fontWeight="700"
                fontFamily='"Exo 2", "Inter", sans-serif'
              >
                4
              </text>
              <text x="52" y="484" className="fill-amber-950 dark:fill-amber-50" fontSize="14" fontWeight="700" fontFamily='"Inter", system-ui, sans-serif'>
                {node4Title}
              </text>
              <text x="52" y="506" className="fill-amber-800 dark:fill-amber-300" fontSize="11.5" fontWeight="700" fontFamily='"Exo 2", "Inter", sans-serif'>
                SCOPE ON AT BEATEN PATH
              </text>
              <text x="26" y="530" className="fill-slate-700 dark:fill-amber-100" fontSize="12.5" fontFamily='"Inter", system-ui, sans-serif'>
                Beat Empowered Solo Boss
              </text>
              <text x="26" y="552" className="fill-emerald-800 dark:fill-emerald-300" fontSize="12.5" fontWeight="700" fontFamily='"Inter", system-ui, sans-serif'>
                Open the new tile for #8
              </text>

              {/* Visual break */}
              <line x1="14" y1="594" x2="72" y2="594" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.5" strokeDasharray="4 4" aria-hidden="true" />
              <text
                x="180"
                y="598"
                textAnchor="middle"
                className="fill-slate-600 dark:fill-slate-400"
                fontSize="11"
                fontWeight="700"
                fontFamily='"Exo 2", "Inter", sans-serif'
              >
                NOT PART OF 4XX CHAIN
              </text>
              <line x1="288" y1="594" x2="346" y2="594" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.5" strokeDasharray="4 4" aria-hidden="true" />

              {/* Independent 160/160 Secret Ending */}
              <rect
                x="14"
                y="614"
                width="332"
                height="130"
                rx="12"
                className="fill-emerald-50 stroke-emerald-700 dark:fill-[#083328] dark:stroke-emerald-400"
                strokeWidth="1.6"
              />
              <text
                x="180"
                y="637"
                textAnchor="middle"
                className="fill-emerald-800 dark:fill-emerald-300"
                fontSize="11"
                fontWeight="700"
                fontFamily='"Exo 2", "Inter", sans-serif'
              >
                INDEPENDENT FINALE · 160/160 FRAGMENTS
              </text>
              <text
                x="180"
                y="660"
                textAnchor="middle"
                className="fill-emerald-950 dark:fill-emerald-50"
                fontSize="14"
                fontWeight="700"
                fontFamily='"Exo 2", "Inter", sans-serif'
              >
                {secretTitleCompact}
              </text>
              <text x="180" y="684" textAnchor="middle" className="fill-slate-700 dark:fill-emerald-100" fontSize="12" fontFamily='"Inter", system-ui, sans-serif'>
                All 160 Fragments + Paradox Scope ON.
              </text>
              <text x="180" y="704" textAnchor="middle" className="fill-slate-700 dark:fill-emerald-100" fontSize="12" fontFamily='"Inter", system-ui, sans-serif'>
                Enter Academia 500 AF (no Gate Seal)
              </text>
              <text x="180" y="725" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200" fontSize="12" fontWeight="700" fontFamily='"Inter", system-ui, sans-serif'>
                &amp; beat Final Boss → unlocks Anomalous
              </text>

              {/* Standalone Paradox Endings */}
              <rect
                x="14"
                y="756"
                width="332"
                height="72"
                rx="10"
                className="fill-white stroke-violet-700 dark:fill-[#15112c] dark:stroke-violet-400/70"
                strokeWidth="1.4"
              />
              <text
                x="180"
                y="776"
                textAnchor="middle"
                className="fill-amber-800 dark:fill-amber-300"
                fontSize="10.5"
                fontWeight="700"
                fontFamily='"Exo 2", "Inter", sans-serif'
              >
                STANDALONE ENDINGS (CLOSE OWN GATES)
              </text>
              <text
                x="180"
                y="797"
                textAnchor="middle"
                className="fill-slate-800 dark:fill-slate-200"
                fontSize="11.5"
                fontFamily='"Inter", system-ui, sans-serif'
              >
                #1 Bresha 005 · #2 Oerba 200 (Scope ON)
              </text>
              <text
                x="180"
                y="816"
                textAnchor="middle"
                className="fill-slate-800 dark:fill-slate-200"
                fontSize="11.5"
                fontFamily='"Inter", system-ui, sans-serif'
              >
                #3 Sunleth 300 · #4 Augusta 200 (Scope ON)
              </text>
            </>
          ) : (
            <>
              {/* Node 1: Close 4XX */}
              <rect
                x="16"
                y="24"
                width="166"
                height="92"
                rx="10"
                className="fill-violet-50 stroke-violet-700 dark:fill-[#221042] dark:stroke-violet-400"
                strokeWidth="1.6"
              />
              <text x="99" y="48" textAnchor="middle" className="fill-violet-950 dark:fill-violet-50" fontSize="11.5" fontWeight="700" fontFamily='"Inter", system-ui, sans-serif'>
                Close Academia 4XX
              </text>
              <text x="99" y="67" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300" fontSize="10" fontWeight="700" fontFamily='"Exo 2", "Inter", sans-serif'>
                SCOPE: ON
              </text>
              <text x="99" y="86" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200" fontSize="9.5" fontFamily='"Inter", system-ui, sans-serif'>
                Refuse Artefact → #5
              </text>
              <text x="99" y="103" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300" fontSize="9.5" fontWeight="600" fontFamily='"Inter", system-ui, sans-serif'>
                Accept → Void Beyond
              </text>

              <line x1="182" y1="70" x2="216" y2="70" className="stroke-amber-700 dark:stroke-amber-400" strokeWidth="2" />
              <polygon points="216,65 226,70 216,75" className="fill-amber-700 dark:fill-amber-400" />

              {/* Node 2: Void Beyond Scope ON */}
              <rect
                x="228"
                y="24"
                width="174"
                height="92"
                rx="10"
                className="fill-fuchsia-50 stroke-fuchsia-700 dark:fill-[#390c30] dark:stroke-fuchsia-400"
                strokeWidth="1.6"
              />
              <text x="315" y="48" textAnchor="middle" className="fill-fuchsia-950 dark:fill-fuchsia-50" fontSize="11.5" fontWeight="700" fontFamily='"Inter", system-ui, sans-serif'>
                Void Beyond (1st Pass)
              </text>
              <text x="315" y="67" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300" fontSize="10" fontWeight="700" fontFamily='"Exo 2", "Inter", sans-serif'>
                SCOPE: ON
              </text>
              <text x="315" y="86" textAnchor="middle" className="fill-slate-700 dark:fill-fuchsia-100" fontSize="9.5" fontFamily='"Inter", system-ui, sans-serif'>
                Beat Empowered Solo Boss
              </text>
              <text x="315" y="103" textAnchor="middle" className="fill-amber-900 dark:fill-amber-300" fontSize="9.5" fontWeight="700" fontFamily='"Inter", system-ui, sans-serif'>
                Open the new tile for #6
              </text>

              <line x1="402" y1="70" x2="436" y2="70" className="stroke-sky-700 dark:stroke-sky-400" strokeWidth="2" strokeDasharray="5 3" />
              <polygon points="436,65 446,70 436,75" className="fill-sky-700 dark:fill-sky-400" />

              {/* Node 3: Void Beyond Scope OFF -> Hollow Seclusion */}
              <rect
                x="448"
                y="24"
                width="190"
                height="92"
                rx="10"
                className="fill-sky-50 stroke-sky-700 dark:fill-[#0a273f] dark:stroke-sky-400"
                strokeWidth="1.6"
              />
              <text x="543" y="48" textAnchor="middle" className="fill-sky-950 dark:fill-sky-50" fontSize="11.5" fontWeight="700" fontFamily='"Inter", system-ui, sans-serif'>
                Return to the Void Beyond
              </text>
              <text x="543" y="67" textAnchor="middle" className="fill-sky-800 dark:fill-sky-300" fontSize="10" fontWeight="700" fontFamily='"Exo 2", "Inter", sans-serif'>
                SCOPE OFF → WIN DUEL
              </text>
              <text x="543" y="86" textAnchor="middle" className="fill-slate-700 dark:fill-sky-100" fontSize="9.5" fontFamily='"Inter", system-ui, sans-serif'>
                Say YES on Pier → Ending #7
              </text>
              <text x="543" y="103" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300" fontSize="9.5" fontWeight="600" fontFamily='"Inter", system-ui, sans-serif'>
                Re-enter &amp; Say NO → 700 AF
              </text>

              <line x1="638" y1="70" x2="672" y2="70" className="stroke-amber-700 dark:stroke-amber-400" strokeWidth="2" />
              <polygon points="672,65 682,70 672,75" className="fill-amber-700 dark:fill-amber-400" />

              {/* Node 4: Dying World Scope ON -> Ending #8 */}
              <rect
                x="684"
                y="24"
                width="260"
                height="92"
                rx="10"
                className="fill-amber-50 stroke-amber-700 dark:fill-[#2e1c07] dark:stroke-amber-400"
                strokeWidth="1.6"
              />
              <text x="814" y="48" textAnchor="middle" className="fill-amber-950 dark:fill-amber-50" fontSize="11.5" fontWeight="700" fontFamily='"Inter", system-ui, sans-serif'>
                {node4Title}
              </text>
              <text x="814" y="67" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300" fontSize="10" fontWeight="700" fontFamily='"Exo 2", "Inter", sans-serif'>
                SCOPE ON AT BEATEN PATH
              </text>
              <text x="814" y="86" textAnchor="middle" className="fill-slate-700 dark:fill-amber-100" fontSize="9.5" fontFamily='"Inter", system-ui, sans-serif'>
                Beat Empowered Solo Boss
              </text>
              <text x="814" y="103" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300" fontSize="9.5" fontWeight="700" fontFamily='"Inter", system-ui, sans-serif'>
                Open the new tile for #8
              </text>

              {/* Bottom Bar: Independent 160-Fragment Secret Ending */}
              <rect
                x="16"
                y="146"
                width="928"
                height="82"
                rx="12"
                className="fill-emerald-50 stroke-emerald-700 dark:fill-[#083328] dark:stroke-emerald-400"
                strokeWidth="1.6"
              />
              <text
                x="480"
                y="174"
                textAnchor="middle"
                className="fill-emerald-950 dark:fill-emerald-50"
                fontSize="12.5"
                fontWeight="700"
                fontFamily='"Exo 2", "Inter", sans-serif'
              >
                INDEPENDENT FINALE (NOT PART OF 4XX CHAIN) — {secretTitleFull}
              </text>
              <text
                x="480"
                y="196"
                textAnchor="middle"
                className="fill-slate-700 dark:fill-emerald-100"
                fontSize="11"
                fontFamily='"Inter", system-ui, sans-serif'
              >
                With all 160 Fragments + Paradox Scope ON, enter Academia 500 AF (no Gate Seal needed) &amp; beat the Final Boss → unlocks Anomalous.
              </text>
              <text
                x="480"
                y="216"
                textAnchor="middle"
                className="fill-amber-900 dark:fill-amber-200"
                fontSize="10"
                fontWeight="600"
                fontFamily='"Exo 2", "Inter", sans-serif'
              >
                Standalone Paradox Endings (close own gates): #1 Bresha 005 · #2 Oerba 200 (Scope ON) · #3 Sunleth 300 · #4 Augusta 200 (Scope ON)
              </text>
            </>
          )}
          </g>
        </svg>
      </div>
    </div>
  );
}
