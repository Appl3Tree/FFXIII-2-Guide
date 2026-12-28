# Final Fantasy XIII-2 — Historia Crux guide

## The walkthrough is the starting point

- **Read in the order you play.** Each episode is a sequence of route stops named for the places on the in-game map. Directions, party or paradigm changes, mandatory fights, hand-ins and pickups are interleaved. Take a story item where it is described; do not defer its checkbox to the end of an episode.
- **Separate an action from its result.** A quest item and its Fragment hand-in are different; a battle win, an Enemy Report, a monster crystal, a five-star medal and a perfect Cinematic Bonus are different. One field-enemy foldout covers enemies sharing an actionable subarea and visit. A boss card calls out summons or phase-specific report entries.
- **Read the warning before taking the action.** Pre-gate panels link to earlier unchecked pickups. A separate replay cue explains recoverable forms and rewards, including the fixed 500 AF square and the Tower’s third round. Tipur’s cosmetic choice appears at the weather controls before departure. Its one achievable reward slot is separate from 160-Fragment and trophy progress.
- **Optional routes are marked at the branch.** Open a detour where it becomes relevant or leave it collapsed. The Cleanup episode groups longer returns and the recommended post-credits route; listed access requirements distinguish pre-clear side eras from actual clear-save rewards. Time Reversal uses the same save; there is no New Game+ requirement.

## Bespoke Historia Crux Interface (Zero Template Clone)

`FFXIII-2-Guide` uses its own **Left-Spine Historia Crux Workspace** and **Astral Time-Gate & Temporal Fracture** identity inspired directly by the Historia Crux, Serah & Noel's time-gate travel, and Etro's clockwork astrolabe:
- **Persistent Left Historia Crux Navigation Spine (`268px` Desktop / Slide-Over Drawer `<1024px`):** Dedicated left navigation rail (`HistoriaCruxSpine.tsx`) combining the clockwork astrolabe crest, overall 100% progress bar, 8-section Compendium list with live counters, a live vertical **Time-Gate Rail** (Ep. 1 → Ep. 2 → split `3A` / `3B` branch → Ep. 4–6 → Postgame with active amber, complete emerald, and default violet node markers plus live milestone counts), and compact utility controls (Spoiler toggle, Theme toggle, Backup).
- **Slim Workspace Top Telemetry Bar (`52px`):** Sticky header carrying the live `HISTORIA CRUX / <Section>` breadcrumb, `Ctrl+K` quick-search command palette trigger, and Save & Sync status control.
- **Sharp Architectural Framing:** Crisp `3px` `.crux-frame` hero/header containers accented by `8px` astrolabe corner reticles, `.crux-panel` hairline ledgers, `.crux-chamfer-cta` chamfered gold primary calls to action, `2px` status bars, and solid surfaces with zero `backdrop-filter` `<select>` traps.
- **Surfaces & Palette:** Cosmic Void Dark Mode (`#060510` star-nebula canvas, `#090715` spine, `#0e0b1f` / `#15112c` solid panels, celestial gold `#f59e0b` Story Gates, crystal-ice `#38bdf8` Wild Artefact & branch gates, temporal magenta `#e879f9` Paradox fractures) paired with Astral Parchment Light Mode (`#f7f5fb` canvas, `#efebf8` spine, `#ffffff` panels).
- **Typography:** Self-hosted `Cormorant Garamond` for lyrical Etro/temporal display headings, `Exo 2` for AF year markers (`003 AF`, `4XX AF`, `700 AF`), and `Inter` (`tabular-nums`) for clean player prose and tables.
- **Custom Vector Art:** `HistoriaCruxCrest.tsx` (12-point clockwork astrolabe emblem), `EraHorizonBanner.tsx` (8 spoiler-safe FFXIII-2 era illustrations), and theme-adaptive Light + Dark schematics (`HistoriaCruxGraphSvg`, `ArchylteWeatherSvg`, `ParadoxScopeFlowSvg`).
- **8 Compendium Sections:**
  1. **`Historia Crux` (Asymmetric 8/4 Entry Hub):** Two-column desktop workspace (`minmax(0,1fr)_316px`). Left main column features the signature full-bleed active Time-Gate Hero (`.crux-frame`, `.crux-chamfer-cta` gold primary CTA, episode-gated & cross-episode bookmark resume), an attached 6-cell horizontal telemetry bar (`Fragments`, inline 10-item `Wild Artefacts` checklist toggle, `Bestiary`, `Endings`, `Skills`, `Trophies/Achievements`), and the sharp branching **Time-Gate Matrix** (`Ep. 1 → Ep. 2 → 3A/3B → Ep. 4–6 → Postgame` with `2px` left status bars). Right `316px` watch & rules column surfaces the eye-level **One-Time Cutoff Watch** (Tipur's Sunny Archylte Steppe Live Trigger with persisted review status & jump) above stacked **Edition & Display** controls (`Steam`, `Windows Store`, `PS3`, `Xbox`, Spoiler mode, Cosmic Dark / Astral Light).
  2. **`Timeline` (Walkthrough):** 89 ordered play-along stops across 8 episodes with inline Chocolina unlocks, Crystarium large-node reminders, Live Trigger reward pairs, Moogle Hunt/Throw targets, Enemy Report stats, and named boss attack telegraphs. The secondary right `RouteLedger` sidebar activates at `xl:` (`>= 1280px`, `15.5rem`) beside the persistent Left Spine so `1024–1279px` laptops enjoy a wide single reading column with the sticky collapsible Timeline dock.
  3. **`Fragments` (160 Fragments):** Hairline-divided 13-category ledger with search, category, and access filters.
  4. **`Paradox` (Paradox & Skills):** Collapsible `ParadoxScopeFlowSvg` + 8 Paradox Endings + Secret Ending + 14 Mystic Fragment Skills + Gate Seal reference.
  5. **`Crystarium` (Crystarium & Pack):** Interactive Large-Node Bonus Calculator, Serah & Noel Stage Expansion Bonus order, Chocolina Shop Unlock Progression by era, Mog Ability Milestones, and Veteran Monster Infusion Builds.
  6. **`Bestiary` (Bestiary & Steppe):** 212 base + 22 DLC Enemy Reports + 11 non-report playable encounters with collapsible Stats/Affinities/Status matrices, collapsible Light+Dark `ArchylteWeatherSvg`, rare spawn notes, Serendipity Slot/Chocobo Racing guide, and notable endgame ally sources.
  7. **`Items & Gear` (646-Entry Catalog):** Complete searchable equipment, battle/specialty consumable, monster material, component, key item, and adornment catalog with release/source/character filters, Chocolina stock triggers, and direct `Dropped By` Bestiary jumps.
  8. **`Trophies & DLC`:** Section switcher pairing persisted platform-aware Trophies/Achievements (`32` PS3 incl. `Master of Time` vs `31` PC/Xbox) with Story/Coliseum DLC routes and PC vs. Console edition comparison.

Spoiler-safe mode starts on. Encounter names and ending titles can be revealed individually; a global toggle shows all protected labels. Search indexes safe display text when protection is on. Route warnings, choice directions, controller positions and required pickups remain readable. Quiz answer-bank links clearly warn about external spoilers.

### Original inline schematics

| Diagram | Meaning |
| --- | --- |
| `HistoriaCruxGraphSvg` | Selectable timeline destinations bound to exact episode/stop IDs. Gold lines mark story gates; dotted violet lines mark continuations and the Episode 3 merge. Blue Crystal Gate lines consume one interchangeable Wild Artefact. Not a geographic map. |
| `ArchylteWeatherSvg` | Left/right lever positions, encounter selection and weather-gated statue cues. Weather selection changes the hunt readout. The four cards stack at narrow widths. |
| `ParadoxScopeFlowSvg` | The on/off/on sequence, where to watch separate ending tiles, and the independent 160-Fragment finale loop. Narrow screens get the same sequence read top to bottom. |

## Editions and completion scopes

| Edition | Base completion | Optional routes |
| --- | --- | --- |
| Steam PC | 31 achievements | Bundled episodes and Coliseum matches on clear data; some console bonus items are omitted. |
| Microsoft Store PC | 31 achievements, separate Windows Xbox list | Same playable bundle; separate save format and launcher. |
| PS3 | 31 common trophies plus Master of Time | Owned add-ons are accessible after reaching the Crux in Episode 2. Store availability depends on region. |
| Xbox 360 / Xbox backward compatibility | 31 achievements, shared console list | Same console add-ons. Use the modern Xbox store for listed compatible add-ons rather than the retired 360 marketplace. |

Core progress counts guide milestones, Fragments, Wild Artefacts, base Enemy Reports, Fragment Skills, endings and common achievements. PS3 Platinum, optional cosmetics, DLC clears and DLC Enemy Reports are tracked separately. These are guide checkmarks, not game save inspection or platform achievement synchronization.

## Data and storage invariants

- `EraWalkthroughSection` has a stable section ID, episode, visit order, display name and ordered beats. Beats are instructions, setup, fights, field sweeps, rewards, decisions or links. A `beforeIds` item must be earned earlier in the same episode. A one-time decision’s `rewardId` instead points to its later acquisition.
- `collect` and fight/sweep placements use the same IDs as the reference catalogs and backups. The 160 Fragments and 10 Wild Artefacts have a single acquisition row each. Repeating a battle for another reward can show the same Enemy Report again; it shares one progress key.
- The initial app loads only the current episode’s route and a generated, compact projection of checklist labels. `npm run generate:labels` derives the projection from the catalogs; CI verifies it with `npm run audit:labels`. Reference views, the gate schematic and search load on demand. Firebase is not downloaded in an unconfigured build. No artwork or maps are hosted by a third party.
- The progress document lives at `/users/{uid}/guides/ff13-2`. Standalone `firestore.rules` in this repo is strictly scoped to `ff13-2` (never overwriting sibling guides on the shared `ff-guides` Firebase project). `GuidePreferences` persists `platform` (`steam` | `win-store` | `ps3` | `xbox`) and `reviewedCutoffs`, both 3-way merged across devices. JSON backups validate size, format, slug, types and reserved keys before applying; old backups remain valid.
