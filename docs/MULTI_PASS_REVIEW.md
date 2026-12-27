# Final Fantasy XIII-2 — 6-Persona Independent Multi-Pass Review & Remediation Log

Six independent read-only specialist reviewers (`reviewer` × 5, `security-reviewer` × 1) audited the bespoke Wave 2 Historia Crux guide (`FFXIII-2-Guide`) before Browser QA and publishing. Every Critical, High, and Medium finding was remediated across Remediation Pass A (Data, Fact-Checks, Spoilers, Sync, Storage, Rules, CSP, Tests) and Remediation Pass B (UI, UX, Editorial Copy, SVG Contrast, Performance, WCAG 2.1 AA Accessibility), then verified by the full automated gate and 3-viewport Dark + Light browser QA.

---

## Summary Matrix

| Pass | Specialist Role | Agent | Critical | High | Medium | Low | Remediation Status |
| --- | --- | --- | :---: | :---: | :---: | :---: | --- |
| 1 | Senior Full-Stack Developer | `FF132Pass1FullStack` | 0 | 4 | 8 | 5 | **All High, Medium & Low fixed** |
| 2 | Principal UI/UX Designer & Copywriter | `FF132Pass2UiUxCopy` | 0 | 4 | 10 | 3 | **All High, Medium & Low fixed** |
| 3 | Veteran FF13-2 Completionist & Fact-Checker | `FF132Pass3Completionist` | 0 | 3 | 4 | 3 | **All High, Medium & Low fixed** |
| 4 | Application Security Engineer | `FF132Pass4Security` | 0 | 0 | 2 | 6 | **All Medium & actionable Low fixed** |
| 5 | Performance Engineer | `FF132Pass5Performance` | 0 | 4 | 6 | 2 | **All High, Medium & Low fixed** |
| 6 | QA & Accessibility Engineer | `FF132Pass6QaA11y` | 1 | 7 | 8 | 3 | **Critical + all High, Medium & Low fixed** |

---

## Pass 1 — Senior Full-Stack Developer (`FF132Pass1FullStack`)

| Severity | Finding & Location | Remediation Applied |
| --- | --- | --- |
| **High** | Cross-tab edits could suppress Firestore undo writes or trigger false conflicts (`useGuideProgress.tsx`, `syncEngine.ts`) | Added per-UID `SyncMeta` (`lastSyncedCloudHash`, `lastSyncedBase`) cross-tab synchronization via `localStorage` + `applyExternalSyncMeta` + regression test. |
| **High** | Local storage quota/access failures hidden in local-only / `!firebaseEnabled` UI (`App.tsx`, `AuthSyncModal.tsx`, `syncEngine.ts`) | Surfaced `writeLocal === false` in `GuideSyncEngine`, wired `syncError` warning state into `App.tsx` header button, and rendered `activeError` in `!firebaseEnabled` `AuthSyncModal`. |
| **High** | `mergeStates` 3-way merge of `preferences.platform` ignored `base` (`storage.ts:346-352`) | Implemented true 3-way `platform` resolution comparing `local` and `cloud` against `base`, plus updated regression test in `tests/storage.test.ts`. |
| **High** | Unguarded async `jumpToSteppeChoice` could hijack navigation if user switched views mid-load (`App.tsx`) | Added monotonic navigation-generation guard ref cancelling stale async jumps on view switch. |
| **Medium** | Offline `resetProgress` silently overwritten by cloud load; stale `:guest` re-raised conflicts (`syncEngine.ts`) | Gated `isGuestMigration` on `!hasUidRecord && !hasUidProgress`, cleared `:guest` after migration, and added `dirtyBeforeCloudLoad` guard + regression test. |
| **Medium** | `SyncConflictModal` dropped pending scratchpad edits flushed on blur; `loadingGen`/`writeInFlight` leaked across auth generations (`syncEngine.ts`) | Recomputed `mergeStates(this.latestState, ...)` inside `resolveConflict`, reset `loadingGen = null` on auth change, and added `drainPending` re-trigger. |
| **Medium** | Unsanitized in-memory `reviewedCutoffs` > 60 risked infinite Firestore transaction loop (`useGuideProgress.tsx`, `storage.ts`) | Sanitized `preferences` via `sanitizePreferences` inside `updatePreferences` and evicted oldest entries (`slice(-60)`). |
| **Medium** | `DLC & Trophies` inner switcher dropped `"Back to your route"` and violated WAI-ARIA tablist (`App.tsx`) | Switched to dedicated sub-tab handler preserving `returnTarget`/`routeReturn` and focus using `role="group"` + `aria-pressed`. |
| **Medium** | Unmemoized `onJumpHandled` callbacks restarted timers; Crystarium/Chocolina/Mog missing from Search; modals left background non-inert (`App.tsx`, `search.ts`) | Memoized all `onJumpHandled` callbacks with `useCallback`, indexed Crystarium/Shop/Mog targets in `search.ts`, and added `inert={Boolean(activeModal)}` on page shell. |
| **Medium** | Unconfigured Tailwind `/14` and `/16` opacity utilities compiled to empty CSS (`tailwind.config.js`) | Added `14: '0.14'` and `16: '0.16'` to `tailwind.config.js` opacity scale. |
| **Medium** | `HistoriaCruxHubView` omitted `overallDone/460` & `Fragment Skills`, misrouted `Wild Artefacts`, and broke `sm–md` `%` visibility | Surfaced `overallDone/460` + `Fragment Skills (0/14)`, wired `Wild Artefacts` to an interactive 10-item checklist panel, and fixed `md:hidden` `%` pill. |
| **Medium** | `CrystariumPackView` calculator silently clamped invalid/Lv. 99 input; `getLargeNodeBonus` lacked `[1, 98]` clamp | Switched to strict numeric parsing with inline validation + `aria-invalid`, and clamped `getLargeNodeBonus` to `[1, 98]`. |
| **Low** | Stale `returnPoint`, `TimelineStop` `memo` missing `rewardId`, `BackupModal` error regexes, `'ep-03'` no-op test, unused `@fontsource/jetbrains-mono` / `toggleScope` / `setDoc` | Remediated all 5 low findings cleanly and uninstalled `@fontsource/jetbrains-mono`. |

---

## Pass 2 — Principal UI/UX Designer & Editorial Copywriter (`FF132Pass2UiUxCopy`)

| Severity | Finding & Location | Remediation Applied |
| --- | --- | --- |
| **High** | Backend sync jargon (`concurrent update`, `Retry Sync`, `cached local state`, `quota limit`) leaked into `AuthSyncModal` (`syncEngine.ts`, `AuthSyncModal.tsx`) | Rewrote all three `syncEngine.ts` strings in plain player English matching `"Try again"` and broadened `toFriendlySyncError` sanitizer. |
| **High** | `HistoriaCruxGraphSvg` shrank to `6.2px` micro-type at `1024px–1279px` due to `lg:min-w-0` (`HistoriaCruxGraphSvg.tsx`) | Removed `lg:min-w-0` (retained `min-w-[920px]` inside horizontal scroll container) so node titles and eras stay legible at every desktop width. |
| **High** | Hub `Wild Artefacts X/10` counter was a dead-end (`HistoriaCruxHubView.tsx`) | Built interactive 10-item `WILD_ARTEFACTS` checklist & gate-use panel toggled directly from the Hub tile. |
| **High** | Sticky `"DLC & Trophies"` tab was a dead no-op while viewing `DlcView` (`App.tsx`) | Updated sticky tab click when `activeView === 'dlc'` to switch cleanly to `'achievements'` and scroll top. |
| **Medium** | `ViewBoundary` bundler jargon/unstyled buttons, `Backup & Restore` naming drift, lowercase Valfodr beats, `"Not on stock PC"`, `"One optional reward window not yet recorded"` | Unified naming on `Backup & Restore`, polished `ViewBoundary` copy/buttons, capitalized Valfodr beats, updated `"Console-only DLC"`, `"Optional cosmetic reward still unchecked below"`, and `"That bookmarked stop moved..."`. |
| **Medium** | Light Mode SVG contrast in `ProgressRing`, `HistoriaCruxCrest`, `HistoriaCruxGraphSvg`, `ParadoxScopeFlowSvg`, `ArchylteWeatherSvg`, plus `CruxCheckbox` / `SpoilerText` / placeholders | Bound `ProgressRing` & `HistoriaCruxCrest` stops to CSS variables, darkened Light Mode strokes/badges to `≥3:1`/`≥4.5:1`, raised `COMPACT_SCHEMATIC_QUERY` to `767px`, upgraded placeholders and Light Mode checked checkbox borders. |
| **Medium** | Non-Paradox redacted Fragments (`#015/#044/#083/#148`) lacked inline `<SpoilerText>` reveal | Rendered `<SpoilerText safe={f.displayName} real={f.name} />` for all Fragments and monster builds. |
| **Medium** | Multi-row `divide-x`/`divide-y` border bugs on Hub & DLC comparison grids | Replaced `divide-x/y` grids with `gap-px` hairline-background grids. |
| **Medium** | `BestiaryView` contradictory `"234-Entry"` label & duplicated Infusion builds; mobile `FragmentsView` 14-pill wall; `WalkthroughView` buried episode counter & two-line enemy cards | Fixed Bestiary button label to `"Show Enemy Report Checklist"`, converted mobile Fragment categories to a horizontal single-row scroll strip, surfaced episode `completed/total` + `"Hide completed"`, scoped Steppe button to `ep-03b`, and tightened single-row enemy title + `"Details →"`. |
| **Low** | Four `<select>` controls missing `text-base sm:text-*` (iOS Safari zoom); `<main>` focus-ring & Hub card theme-toggle lag | Added `text-base sm:text-sm` / `sm:text-xs` on all `<select>`s, removed broad `transition` on Hub cards, and fixed `"Sets trophy/achievement list"`. |

---

## Pass 3 — Veteran FF13-2 100% Completionist & Fact-Checker (`FF132Pass3Completionist`)

| Severity | Finding & Location | Remediation Applied |
| --- | --- | --- |
| **High** | `Proto fal'Cie Adam` Round 2 & Paradox Scope tactics recommended `Dispel` (100% immune across all 4 sets) (`academy.ts`, `replays.ts`) | Removed `Dispel`; instructed overwriting `Protect`/`Shell` with `Deprotect` and `Deshell` once both Manipulators fall. |
| **High** | Chocolina `Academia 500 AF` monster material grades (`Orbs` = Grade 3, `Essences` = Grade 4), non-shop Grade 5 Crystals, and postgame clear-save-only `Potent Crystal`/`Potent Generator` unlock (`crystariumAndShops.ts`, `finale.ts`, `bestiary.ts`, `CONTENT_VERIFICATION.md`) | Corrected Academia 500 AF to Grade 3–4 Power/Mana/Vitality materials, documented post-clear global `Potent Crystal`/`Potent Generator` unlock and drop/race-only Grade 5 Crystals & Potent Orbs/Essences. |
| **High** | Unredacted late-game spoiler `Hollow Seclusion` leaked in Spoiler-Safe mode (`spoiler.ts`, `beyond.ts`, `paradox.ts`, `audit-search.mjs`) | Added `Hollow Seclusion` → `the dream village` to `spoiler.ts`, `safeTitle` in `beyond.ts`, safe `paradox-07` title, `protectedNames` in `audit-search.mjs`, and regenerated `progressLabels.ts`. |
| **Medium** | `Vajradanda` misspelling (`Vairadanda`), false Chain Bonus on `Lunar Stinger`/`Volatile Spark`, and `Ultima Arrow` misclassified as Magic (`crystariumAndShops.ts`, `finale.ts`) | Fixed `Vairadanda`, swapped Yaschas 010 AF Chain Bonus pick to `Amazon Bow` & `Survivor's Edge`, and corrected `Ultima Arrow` to 7-hit Physical Ravager barrage. |
| **Medium** | Oerba 200 AF Caius referenced `Inferno` (actually `Giga-Graviton`) and non-reviving story-mode `Heart of Chaos` (`echoes.ts`, `beyond.ts`) | Fixed `Giga-Graviton`, qualified `Dispel` levels (Serah SAB Lv. 13 / Noel SAB Lv. 38), and clarified story vs. Paradox Scope Reraise revival. |
| **Medium** | `Twilight Odin` leaked in pre-Vile-Peaks prose and Bestiary (`cleanup.ts`, `bestiaryRoster.ts`, `spoiler.ts`) | Added `Twilight Odin` redaction + `spoilerSafeName: 'Vile Peaks Eidolon'` + spoiler-safe `cleanup.ts` prose + regenerated `progressLabels.ts`. |
| **Medium** | Selecting `Windows Store (31)` rendered PS3 Trophy grades instead of Xbox `1,000G` Gamerscore (`AchievementsView.tsx`) | Wired both `xbox` and `win-store` to Xbox Gamerscore (`1,000G`), `steam` to `'Achievement'`, and `ps3` to Trophy grades. |
| **Low** | `"5–6 ATB segments"` copy, Stage 11 signature in expansion order, `Zantetsuken` enrage reconciliation, defense-in-depth `redactSpoilers` on `CrystariumPackView`/`ParadoxView`/`DlcView` | All 3 low findings fixed cleanly. |

---

## Pass 4 — Application Security Engineer (`FF132Pass4Security`)

| Severity | Finding & Location | Remediation Applied |
| --- | --- | --- |
| **Medium** | Case-folding bypass (`"Constructor".toLowerCase()`) resolved `Object.prototype.constructor` in `SyncConflictModal` (`storage.ts`, `SyncConflictModal.tsx`) | Made `isSafeStorageKey` case-insensitive against `FORBIDDEN_KEYS` & `Object.prototype`, switched `EPISODE_NOTE_LABELS` to `new Map()`, and added regression test. |
| **Medium** | Unscoped `https://apis.google.com` in `script-src` and Firebase CSP origins left in unconfigured builds (`index.html`, `vite.config.ts`) | Updated `vite.config.ts` to emit strict `'self'`-only CSP when Firebase is unconfigured and path-restrict `https://apis.google.com/js/api.js https://apis.google.com/_/scs/` when configured. |
| **Low** | Backup `preferences` validation (`storage.ts`), fixed 8-key `validPreferences(p)` in `firestore.rules`, non-numeric DNS TLD in `firebaseAuthDomain.ts` | Implemented all three security hardenings + backup validation test. (Raw GitHub Pages `frame-ancestors` meta-CSP limitation documented as residual hosting constraint.) |

---

## Pass 5 — Performance Engineer (`FF132Pass5Performance`)

| Severity | Finding & Location | Remediation Applied |
| --- | --- | --- |
| **High** | `.dark body` `background-attachment: fixed` across 12 stacked gradients disabled GPU-composited scrolling (`index.css`) | Moved starfield gradients onto fixed `.dark body::before` with `contain: strict; pointer-events: none; z-index: -1;`. |
| **High** | `CommandPalette` statically bundled `search.ts` (~380 KB across 20 chunks) before modal mount (`CommandPalette.tsx`) | Dynamically `import('../../lib/search')` inside `useEffect` when opened so modal & input mount immediately. |
| **High** | Firebase 328 KB chunk downloaded eagerly on cold startup for anonymous visitors (`useGuideProgress.tsx`, `AuthSyncModal.tsx`) | Added lightweight `ff13-2Guide.authHint` flag + `ensureAuthReady()` called on sign-in / opening `AuthSyncModal`. |
| **High** | `WalkthroughView` scroll-spy re-ran hundreds of unmemoized `redactSpoilers` calls per stop boundary (`WalkthroughView.tsx`) | Memoized `visibleStops`, `episodeCounts`, `nextUnchecked`, `RouteLedger`, and `EraHorizonBanner`. |
| **Medium** | `BestiaryView` eagerly bundled `bestiaryRoster.ts` (83.5 KB) + 23,400 regex calls while collapsed; unused font weights/deps; broad `.transition` on 320–500 checkboxes; Light-mode first-paint flash; duplicate `ResizeObserver` & root `showScrollTop` state; duplicate `getProgressSummary` | Lazy-loaded `bestiaryRoster.ts` on open/jump + single-pass tally + memoized rows, removed `@fontsource/jetbrains-mono` & `cormorant-garamond/latin-600.css`, dropped broad `.transition` + added synchronous theme sync in `main.tsx`, isolated `<ScrollToTopButton />` + single cached `ResizeObserver`, and summed `getProgressSummary` in O(1) passed via prop. |
| **Low** | Closed `<details>` schematics eagerly mounting SVGs | Lazy-mounted schematics inside `<details>` on toggle and wrapped `HistoriaCruxCrest` in `React.memo`. |

---

## Pass 6 — QA & Accessibility Engineer (`FF132Pass6QaA11y`)

| Severity | Finding & Location | Remediation Applied |
| --- | --- | --- |
| **Critical** | `SpoilerText` hid revealed spoilers from screen readers and corrupted heading accessible names (`SpoilerText.tsx`) | Rendered persistent `<span id={contentId}>{revealed ? real : safe}</span>` BEFORE compact sibling `<button>` with `aria-expanded`/`aria-controls` and polite `role="status"` reveal announcement. |
| **High** | `<h1>` nested inside `<button aria-label="...">` violated HTML5/ARIA & WCAG 2.5.3 (`App.tsx`) | Inverted to `<h1><button type="button">...</button></h1>` with subtitle `<p>` outside `<button>` and visible title intact. |
| **High** | `DLC & Trophies` tablist, unmounted `"Scroll back to top"` stranding focus before `<footer>`, clipped `:focus-visible` in `overflow-x-auto` rails, Light/Dark WCAG AA contrast failures, and `forced-colors` checkbox/segmented states | Converted switcher to `role="group"` + `aria-pressed`, moved focus to `#main-content` on `ScrollToTopButton` click, added inset `focus-visible:outline-offset-[-2px]` on scrollable rails + `#main-content:focus { outline: none; }`, fixed all SVG/text/placeholder contrast ratios, and added `@media (forced-colors: active)` checked checkbox & active button styles. |
| **Medium** | `ArchylteWeatherSvg` active focus indicator + `aria-live`, form control 3:1 resting borders, `390px` horizontal wrap fixes, modal `inert` + `SyncConflictModal` error focus, accessible Clear search buttons + `Escape` clear + `onMouseMove` + `<search>`, `CrystariumPackView` narrow `aria-live` + explicit `id`/`htmlFor`, coarse-pointer touch targets, `ProgressRing`/`ParadoxScopeFlowSvg` `aria-hidden` cleanup | Remediated all 8 Medium findings and all 3 Low findings (`<summary>` contextual labels, `aria-labelledby`, memoized jump handlers). |
