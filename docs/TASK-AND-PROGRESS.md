# Task & Progress Tracker — Tag Questions App (Svelte 5 + TS + Vite)

**Scope:** Interactive, mobile-first, production-ready **Tag Questions** learning & SSC Board Questions Bank application (latest Svelte 5 Runes, TypeScript strict with zero `any`, Vite, Tailwind CSS v4 + CSS Design Tokens, static JSON + `localStorage`).

**Status Legend:** `[ ]` Pending · `[~]` In Progress · `[x]` Done

---

## Phase 0 — Planning & Specification (Current)

- [x] Define PRD & NCTB curriculum map (`docs/01-PRD-AND-CURRICULUM.md`)
- [x] Define architecture, latest tech stack & strict no-`any` conventions (`docs/02-ARCHITECTURE-AND-CONVENTIONS.md`)
- [x] Define mobile-first UI/UX design system & tokens (`docs/03-UI-UX-DESIGN-SYSTEM.md`)
- [x] Redesign Tag Questions JSON schema for Rules + Board Examples + Exercises + Dynamic Board Bank (`docs/04-DATA-SCHEMA-AND-JSON-SPEC.md`)
- [x] Create this `docs/TASK-AND-PROGRESS.md` tracker

---

## Phase 1 — Project Scaffold & Tooling

- [x] Scaffold Vite (`^8.4.4`) + Svelte (`^5.61.1`) + TypeScript (`^7.1.2`) + Tailwind CSS (`^4.3.5` via `@tailwindcss/vite`) + `@lucide/svelte`
- [x] Configure `tsconfig.json` (`strict: true`, `noUncheckedIndexedAccess: true`, `exactOptionalPropertyTypes: true`, path aliases, `@sveltejs/ts-content-mapper`)
- [x] Configure `oxlint` (`typescript/no-explicit-any: "error"`), Prettier (`prettier-plugin-svelte`), `svelte-check`, and `vitest`
- [x] Configure `vite.config.ts` with path aliases and `manualChunks` optimization
- [x] Create `src/app.css` with Tailwind v4 `@import 'tailwindcss';` and `--mc-*` light/dark CSS Design Tokens

---

## Phase 2 — Tag Questions Data Redesign & Validation

- [x] Create strict TypeScript types (`src/lib/types/common.types.ts`, `tag-question.types.ts`) with zero `any`
- [x] Create `src/data/lessons/tag-questions.json` containing:
  - [x] **Rules 1–7:** Auxiliary/Yes↔No/Pronoun + Short Forms (`ain't/aren't`, `shan't`, `won't`, `can't`), Noun→Pronoun & V1/V2, Negative words (`hardly`, `seldom`, `scarcely`, `little`, `few`, `never`, `nobody`, `nothing`, `no`, `too...to` vs `a little`/`a few`), `-body/-one/each of`→`they` & `-thing`→`it`, Imperatives (`Let's`/`Let us`→`shall we?`, `Verb/Don't/Never/Plz/Kindly/Let me-him-them`→`will you?`), Exclamatory (`How/What`), Idiomatic Greetings & Wishes (`Thank you`, `Good morning, sir`)
  - [x] **Traps 1–3:** Special Subjects (abstract quality, quoted word, noun clause, `as well as`/`along with`, `Slow and steady`, `... of us/you/them`, personification, rhetorical `Who`), `V1 = V2` (`let`, `put`, `cut`, `cast`, `shut`), Complex sentences (`I think` / `We hope` vs main clause)
  - [x] **Linked Board Examples:** Each rule/trap references real SSC Board Question IDs
  - [x] **Interactive Exercises:** Per-rule practice drills with instant answer checking & explanations
- [x] Create `src/data/board-questions/ssc/tag-questions.json` with all 723 SSC Board Questions (2007–2026 across all 9 Boards + All Board 2018), enriched with `ruleIds` tags
- [x] Implement `scripts/validate-data.ts` to verify unique IDs, valid boards/years, and valid `ruleId`/`exampleId` references
- [x] Verify `npm run validate:data` passes

---

## Phase 3 — Core Services, Reactive State & Router

- [x] Implement `src/lib/utils/storage.ts`, `debounce.ts`, `cn.ts`, and `answer-matcher.ts` (normalizes case/punctuation/multiple accepted answers like `will you? / won't you?`)
- [x] Implement `src/lib/state/preferences.svelte.ts` (light/dark theme, study/practice mode)
- [x] Implement `src/lib/state/progress.svelte.ts` (mastered rules, completed exercises, bookmarked board questions, accuracy stats in `localStorage`)
- [x] Implement `src/lib/services/tag-lesson.service.ts` (lazy-loads `tag-questions.json` + resolves linked Board Question examples dynamically)
- [x] Implement `src/lib/services/board-bank.service.ts` (lazy-loads SSC Board Questions, dynamically groups by `(year, board)` set OR flat items, filters by Board, Year, Rule/Trap, Search)
- [x] Implement `src/lib/router/router.svelte.ts` & `routes.ts` (hash SPA routing: `#/`, `#/rules`, `#/exercises`, `#/board-bank`, `#/bookmarks`)

---

## Phase 4 — Mobile-First UI Shell & Design System Components

- [x] Build `src/components/ui/*` (`AppButton`, `AppBadge`, `AppCard`, `AppChip`, `AppInput`, `AppSelect`, `AppSkeleton`, `EmptyState`)
- [x] Build `src/components/layout/*` (`AppHeader`, `MobileBottomNav`, `DesktopSidebar`, `PageContainer`)
- [x] Wire `src/App.svelte` with responsive shell and `[data-theme]` switching

---

## Phase 5 — Interactive Tag Questions Feature Pages

- [x] **Home (`HomePage.svelte`):** Quick progress overview (Rules Mastered, Board Questions Practiced, Accuracy), quick jump to Rules, Exercises, and Board Bank
- [x] **Rules & Examples (`RulesPage.svelte`):**
  - [x] Interactive Rule 1–7 & Trap 1–3 cards with formula chips, short-form tables, and Bangla notes
  - [x] Dynamic **"Examples from Board Questions"** section on every Rule/Trap (shows Year + Board badge + statement + revealed tag)
  - [x] Quick "Practice This Rule" CTA
- [x] **Exercises (`ExercisesPage.svelte`):**
  - [x] Filter by specific Rule/Trap or Mixed Challenge
  - [x] Interactive input + instant feedback (`✓` / `✗` + rule explanation) + score summary
- [x] **Board Questions Bank (`BoardBankPage.svelte`):**
  - [x] Dynamic Filter Bar: Year (`2007–2026`), Board (`Dhaka`, `Rajshahi`, `Chattogram`, `Cumilla`, `Sylhet`, `Barishal`, `Dinajpur`, `Jashore`, `Mymensingh`, `All Board`), Rule/Trap filter, View Mode (`Board Set (a–e/g)` vs `Individual Items`), Study vs Practice Mode, debounced search
  - [x] Interactive solving with instant grading for multiple accepted answers (`answers[]`), bookmark toggle, and "See Rule" link
- [x] **Bookmarks (`BookmarksPage.svelte`):** Saved board questions & rules for quick exam revision

---

## Phase 6 — Verification, Performance & Production Build

- [x] Write Vitest unit tests (`answer-matcher`, `board-bank.service`, `tag-lesson.service`, `storage`)
- [x] Run `npm run validate:data` (0 errors)
- [x] Run `npm run check` (`svelte-check`, 0 errors)
- [x] Run `npm run lint` (0 `any`, 0 errors)
- [x] Run `npm run test:unit` (all passing)
- [x] Run `npm run build` and verify chunk splitting & bundle size

---

## Progress Log

- **2026-12-20:** Created full specification suite (`docs/01`–`06`), updated stack to latest versions + strict no-`any` TypeScript rule, redesigned Tag Questions JSON schema for Rules + Board Examples + Exercises + Dynamic Board Bank, and created `docs/TASK-AND-PROGRESS.md`.
- **2026-12-20 (Phase 1 Done):** Scaffolded Vite 8.4.4 + Svelte 5.61.1 + TypeScript 7.1.2 + Tailwind CSS 4.3.5 + `@lucide/svelte`; configured `tsconfig.json` (strict + `@sveltejs/ts-content-mapper`), `.oxlintrc.json` (`typescript/no-explicit-any: "error"`), Prettier, `vite.config.ts` (`manualChunks` + path aliases), and `src/app.css` design tokens. Verified `svelte-check`, `oxlint`, and `vite build` all pass with 0 errors.
- **2026-12-20 (Phase 2 Done):** Created strict types (`common.types.ts`, `tag-question.types.ts`), `src/data/lessons/tag-questions.json` (Rules 1–7, Traps 1–3, linked Board Examples, 19 targeted Exercises), `src/data/board-questions/ssc/tag-questions.json` (723 SSC Board Questions 2007–2026 tagged with `ruleIds`), and `scripts/validate-data.ts`. Verified `validate:data` and `oxlint` pass with 0 errors.
- **2026-12-20 (Phase 3 Done):** Implemented utilities (`storage.ts`, `debounce.ts`, `cn.ts`, `answer-matcher.ts`), Svelte 5 Runes state (`preferences.svelte.ts`, `progress.svelte.ts`), lazy-loading services (`tag-lesson.service.ts`, `board-bank.service.ts`), and hash SPA router (`routes.ts`, `router.svelte.ts`). Verified `oxlint`, `validate:data`, `svelte-check`, and `vite build` all pass with 0 errors.
- **2026-12-20 (Phase 4 Done):** Built all 8 UI primitives (`src/components/ui/*`), 4 responsive layout components (`AppHeader`, `MobileBottomNav`, `DesktopSidebar`, `PageContainer`), and wired `src/App.svelte` with hash navigation and light/dark theme switching. Verified `oxlint`, `validate:data`, `svelte-check`, and `vite build` all pass with 0 errors.
- **2026-12-20 (Phase 5 Done):** Implemented all 5 lazy-loaded feature pages (`HomePage`, `RulesPage`, `ExercisesPage`, `BoardBankPage`, `BookmarksPage`) with dynamic Board Examples, Study/Practice modes, Board Set vs Individual views, and local progress/bookmarks. Verified `oxlint`, `validate:data`, `svelte-check` (0 warnings), and `vite build` all pass cleanly.
- **2026-12-20 (Phase 6 Done):** Added 4 Vitest unit test suites (11 tests passing), verified `validate:data`, `svelte-check` (0 errors, 0 warnings), `oxlint` (0 errors on 40 files), and `vite build` (initial `index.js` 5.49 kB gzip, lazy page & JSON chunks). All 6 phases complete!
- **2026-12-20 (Phase 5 Done):** Implemented all 5 lazy-loaded feature pages (`HomePage`, `RulesPage`, `ExercisesPage`, `BoardBankPage`, `BookmarksPage`) with dynamic Board Examples, Study/Practice modes, Board Set vs Individual views, and local progress/bookmarks. Verified `oxlint`, `validate:data`, `svelte-check` (0 warnings), and `vite build` all pass cleanly.
- **2026-12-20 (Phase 6 Done):** Added 4 Vitest unit test suites (11 tests passing), verified `validate:data`, `svelte-check` (0 errors, 0 warnings), `oxlint` (0 errors on 40 files), and `vite build` (initial `index.js` 5.49 kB gzip, lazy page & JSON chunks). All 6 phases complete!
