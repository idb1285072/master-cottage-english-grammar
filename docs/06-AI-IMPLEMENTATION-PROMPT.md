# 06 — AI Implementation Prompt & Execution Checklist

Use this document to instruct an AI coding agent to build the entire **Master Cottage — English Grammar (JSC, SSC, HSC)** application cleanly, consistently, and production-ready.

---

## Master Prompt for AI Builder

> Read all specification files in `docs/` (`01-PRD-AND-CURRICULUM.md` through `05-PERFORMANCE-TESTING-AND-DEPLOYMENT.md`) before writing any code.
>
> Build the **Master Cottage English Grammar** web application in this workspace using **Svelte 5 (Runes)**, **TypeScript (strict mode)**, **Vite**, and **Tailwind CSS v4 + CSS Design Tokens**.
>
> **Strict Rules:**
>
> 1. Follow the exact folder structure and naming conventions in `docs/02-ARCHITECTURE-AND-CONVENTIONS.md`.
> 2. **Never use the `any` type in TypeScript** (`@typescript-eslint/no-explicit-any: "error"`). Always use explicit types, generics, or `unknown` with type narrowing.
> 3. Use Svelte 5 Runes (`$state`, `$derived`, `$effect`, `$props`, `{@render}`) exclusively—no legacy Svelte 4 syntax.
> 4. Follow the mobile-first UI/UX tokens, bottom navigation, and component specs in `docs/03-UI-UX-DESIGN-SYSTEM.md`.
> 5. Implement the TypeScript interfaces and chunked JSON structure from `docs/04-DATA-SCHEMA-AND-JSON-SPEC.md`, including `scripts/validate-data.ts` and rich sample seed data covering JSC, SSC, and HSC topics + real-style Board Questions.
> 6. Execute in the phases below, verifying `npm run validate:data`, `npm run check`, `npm run test:unit`, and `npm run build` after completion.

---

## Phased Execution Checklist

### Phase 1 — Project Scaffold & Tooling

- [ ] Initialize with the **latest** stable releases (`@latest`): Vite `8.x` + Svelte `5.x` + TypeScript `7.x` (`strict: true`, `noUncheckedIndexedAccess: true`) + Tailwind CSS `4.x` (`@tailwindcss/vite`) + `lucide-svelte@latest`.
- [ ] Configure path aliases (`@/*`, `@components/*`, `@features/*`, `@lib/*`, `@data/*`) in `tsconfig.json` and `vite.config.ts`.
- [ ] Add latest `eslint`, `eslint-plugin-svelte`, `prettier`, `prettier-plugin-svelte`, `svelte-check`, `vitest`, and `tsx`.
- [ ] Set up `src/app.css` with `@import "tailwindcss";` and all light/dark CSS Design Tokens (`--mc-*`).

### Phase 2 — Types, Seed JSON Data & Validator

- [ ] Create `src/lib/types/common.types.ts`, `curriculum.types.ts`, and `board-question.types.ts`.
- [ ] Create `src/data/topics.json` with all 17 NCTB grammar topics mapped to `jsc`, `ssc`, `hsc` and CEFR tags.
- [ ] Create initial production-quality lesson JSON files in `src/data/lessons/` (at least 4–6 complete lessons to start, e.g., `right-form-of-verbs.json`, `tenses.json`, `prepositions.json`, `transformation-of-sentences.json`, `narration.json`, `modifiers.json`).
- [ ] Create `src/data/board-questions/index.json` and sample Board Question chunks for `jsc`, `ssc`, and `hsc` across multiple Education Boards (`dhaka`, `rajshahi`, `cumilla`, `chattogram`, `sylhet`).
- [ ] Implement `scripts/validate-data.ts` and verify `npm run validate:data` passes.

### Phase 3 — State, Services & Client Router

- [ ] Implement `src/lib/utils/storage.ts`, `debounce.ts`, and `cn.ts`.
- [ ] Implement `src/lib/state/preferences.svelte.ts` (theme, active exam level, persisted in `localStorage`) and `src/lib/state/progress.svelte.ts` (completed lessons & bookmarked items).
- [ ] Implement `src/lib/services/curriculum.service.ts` and `src/lib/services/board-bank.service.ts` with dynamic `import()` lazy-loading and in-memory caching.
- [ ] Implement `src/lib/router/router.svelte.ts` and `routes.ts` (hash-based SPA routing with dynamic component imports).

### Phase 4 — Design System UI & Layout Shell

- [ ] Build `src/components/ui/*` (`AppButton`, `AppBadge`, `AppCard`, `AppChip`, `AppInput`, `AppSelect`, `AppSkeleton`, `EmptyState`).
- [ ] Build `src/components/layout/*` (`AppHeader`, `MobileBottomNav`, `DesktopSidebar`, `PageContainer`).
- [ ] Wire `src/App.svelte` with responsive mobile-first shell and theme attribute binding (`data-theme`).

### Phase 5 — Feature Pages

- [ ] **Home (`HomePage.svelte`):** Welcome hero, Exam Level quick selector (`JSC`, `SSC`, `HSC`), Continue Learning / Recent Bookmarks, and quick links to Lessons & Board Bank.
- [ ] **Lessons (`TopicsIndexPage.svelte`, `LessonDetailPage.svelte`):** Category & Exam Level filters, `RuleBlock`, `ExampleComparison`, `ExamTipCallout`, `MiniQuiz` with instant grading, and "Mark as Completed" + Bookmark toggle.
- [ ] **Board Bank (`BoardBankPage.svelte`):** `BoardFilterBar` (Level, Board, Year, Topic, debounced search), `BoardQuestionCard`, `PassageInteractive` (Study Mode + Practice Mode), and `SolutionDrawer` with rule explanations & deep-links to related lessons.
- [ ] **Bookmarks (`BookmarksPage.svelte`):** Saved lessons and board questions with quick remove & filter.

### Phase 6 — Verification & Production Build

- [ ] Write unit tests in `tests/unit/` for `board-bank.service.ts`, `curriculum.service.ts`, and `storage.ts`.
- [ ] Run `npm run validate:data`.
- [ ] Run `npm run check` (0 TypeScript / Svelte errors).
- [ ] Run `npm run lint`.
- [ ] Run `npm run test:unit` (all passing).
- [ ] Run `npm run build` and inspect `dist/` chunk sizes to confirm lazy-loading & small initial bundle.
