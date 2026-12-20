# 02 — Architecture, Folder Structure & Naming Conventions

## 1. Tech Stack & Latest Versions

Always install the latest stable releases (`@latest`) at scaffold time (Node.js `20.19+` or `22.12+` required):

- **Framework:** Svelte `^5.61.1` (`svelte@latest`, using **Svelte 5 Runes**: `$state`, `$derived`, `$effect`, `$props`, `{@render children()}` snippets — **never** legacy `export let` or `svelte/store` `writable` unless wrapping external browser APIs).
- **Language:** TypeScript `^7.1.2` (`typescript@latest`) with `"strict": true`, `"noUncheckedIndexedAccess": true`, `"exactOptionalPropertyTypes": true`, and **zero `any` types allowed** (enforce `@typescript-eslint/no-explicit-any: "error"` in ESLint; use `unknown` + type guards/narrowing instead).
- **Bundler:** Vite `^8.4.4` (`vite@latest`) with `@sveltejs/vite-plugin-svelte@latest`.
- **Styling:** Tailwind CSS `^4.3.5` (`tailwindcss@latest` + `@tailwindcss/vite@latest`) + semantic CSS custom properties (Design Tokens).
- **Icons:** `lucide-svelte@latest` (tree-shakable SVG icons).
- **Testing:** `vitest@latest` + `@testing-library/svelte@latest` + `playwright@latest`.
- **Linting & Formatting:** `eslint@latest` + `eslint-plugin-svelte@latest` + `prettier@latest` + `prettier-plugin-svelte@latest` + `svelte-check@latest`.

---

## 2. Production Folder Structure (Feature-Driven)

```text
master-cottage-english-grammar/
├── docs/                                # Architecture, PRD, UI/UX, and Data specs
├── public/
│   ├── favicon.svg
│   ├── manifest.webmanifest             # PWA-ready metadata
│   └── icons/                           # App icons (192x192, 512x512)
├── scripts/
│   └── validate-data.ts                 # Build-time JSON schema & referential integrity validator
├── src/
│   ├── app.css                          # Tailwind entry + CSS Design Tokens (light/dark)
│   ├── main.ts                          # App mount entry point
│   ├── App.svelte                       # Root layout shell + client-side router outlet
│   │
│   ├── lib/                             # Shared, domain-agnostic & core app utilities
│   │   ├── router/
│   │   │   ├── router.svelte.ts         # Lightweight type-safe hash/history SPA router using $state
│   │   │   └── routes.ts                # Route definitions & lazy component loaders
│   │   ├── state/
│   │   │   ├── preferences.svelte.ts    # Theme (light/dark), exam-level filter, font-size ($state + localStorage)
│   │   │   └── progress.svelte.ts       # Completed lessons, bookmarked questions/lessons ($state + localStorage)
│   │   ├── services/
│   │   │   ├── curriculum.service.ts    # Lazy dynamic import() loaders + in-memory cache for lessons
│   │   │   └── board-bank.service.ts    # Lazy loaders & pure filter/search engine for Board Questions
│   │   ├── types/
│   │   │   ├── curriculum.types.ts      # Topic, Lesson, Rule, Example, MiniQuiz interfaces
│   │   │   ├── board-question.types.ts  # BoardQuestion, PassageBlank, QuestionSolution interfaces
│   │   │   └── common.types.ts          # ExamLevel, CefrLevel, EducationBoard, RouteName
│   │   └── utils/
│   │       ├── storage.ts               # Safe JSON localStorage wrapper with schema versioning
│   │       ├── debounce.ts              # Search input debounce helper
│   │       └── cn.ts                    # Class name merger helper
│   │
│   ├── components/                      # Reusable UI primitives (Design System)
│   │   ├── ui/
│   │   │   ├── AppButton.svelte
│   │   │   ├── AppBadge.svelte
│   │   │   ├── AppCard.svelte
│   │   │   ├── AppChip.svelte
│   │   │   ├── AppInput.svelte
│   │   │   ├── AppSelect.svelte
│   │   │   ├── AppSkeleton.svelte
│   │   │   └── EmptyState.svelte
│   │   └── layout/
│   │       ├── AppHeader.svelte         # Top bar (search trigger, exam level pill, theme toggle)
│   │       ├── MobileBottomNav.svelte   # Fixed bottom tab bar (< 768px)
│   │       ├── DesktopSidebar.svelte    # Collapsible/fixed left nav (>= 768px)
│   │       └── PageContainer.svelte     # Consistent max-width & responsive padding wrapper
│   │
│   ├── features/                        # Domain-specific feature modules
│   │   ├── home/
│   │   │   ├── HomePage.svelte
│   │   │   └── components/
│   │   │       ├── ExamLevelSelector.svelte
│   │   │       └── ContinueLearningCard.svelte
│   │   ├── lessons/
│   │   │   ├── TopicsIndexPage.svelte
│   │   │   ├── LessonDetailPage.svelte
│   │   │   └── components/
│   │   │       ├── TopicCard.svelte
│   │   │       ├── RuleBlock.svelte
│   │   │       ├── ExampleComparison.svelte
│   │   │       ├── ExamTipCallout.svelte
│   │   │       └── MiniQuiz.svelte
│   │   ├── board-bank/
│   │   │   ├── BoardBankPage.svelte
│   │   │   └── components/
│   │   │       ├── BoardFilterBar.svelte
│   │   │       ├── BoardQuestionCard.svelte
│   │   │       ├── PassageInteractive.svelte
│   │   │       └── SolutionDrawer.svelte
│   │   └── bookmarks/
│   │       └── BookmarksPage.svelte
│   │
│   └── data/                            # Static JSON curriculum & Board Questions (chunked!)
│       ├── topics.json                  # Master topic index (lightweight metadata only)
│       ├── lessons/                     # One JSON file per topic slug (lazy-loaded on demand)
│       │   ├── tenses.json
│       │   ├── right-form-of-verbs.json
│       │   └── ...
│       └── board-questions/             # Chunked by exam level & year/topic (lazy-loaded)
│           ├── index.json               # Manifest of available board question chunks
│           ├── jsc/
│           │   └── jsc-2019-2024.json
│           ├── ssc/
│           │   ├── ssc-2024.json
│           │   └── ssc-2023.json
│           └── hsc/
│               ├── hsc-2024.json
│               └── hsc-2023.json
│
├── tests/
│   ├── unit/                            # Vitest unit tests (services, filters, storage)
│   ├── components/                      # Svelte component tests
│   └── e2e/                             # Playwright mobile & desktop E2E flows
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── svelte.config.js
```

---

## 3. Strict Naming Conventions (Zero Exceptions)

| Artifact                     | Convention                                                           | Example                                                         |
| :--------------------------- | :------------------------------------------------------------------- | :-------------------------------------------------------------- |
| **Svelte Components**        | `PascalCase.svelte`                                                  | `BoardQuestionCard.svelte`, `AppButton.svelte`                  |
| **Svelte Reactive Modules**  | `kebab-case.svelte.ts`                                               | `preferences.svelte.ts`, `router.svelte.ts`                     |
| **TypeScript Modules**       | `kebab-case.ts`                                                      | `curriculum.service.ts`, `board-question.types.ts`              |
| **JSON Data Files**          | `kebab-case.json`                                                    | `right-form-of-verbs.json`, `ssc-2024.json`                     |
| **Types & Interfaces**       | `PascalCase` (no `I` prefix)                                         | `LessonRule`, `BoardQuestion`, `ExamLevel`                      |
| **Constants & Enums/Unions** | `UPPER_SNAKE_CASE` for const arrays/maps; `kebab-case` string unions | `EDUCATION_BOARDS`, `'dhaka' \| 'rajshahi'`                     |
| **CSS Custom Properties**    | `--mc-<category>-<role>`                                             | `--mc-surface-card`, `--mc-text-primary`, `--mc-accent-primary` |
| **Component Props**          | `camelCase` via `let { ... }: Props = $props()`                      | `isBookmarked`, `onSelectTopic`                                 |
| **Event Callbacks**          | `on<Action>` prop naming (Svelte 5 standard)                         | `onToggleBookmark`, `onFilterChange`                            |
| **Route Paths**              | Lowercase `kebab-case`                                               | `#/lessons/right-form-of-verbs`, `#/board-bank`                 |
| **Git Commits**              | Conventional Commits                                                 | `feat(board-bank): add board and year filters`                  |

---

## 4. Svelte 5 Runes & State Architecture Rules

1. **Always use Runes (`$state`, `$derived`, `$effect`, `$props`):**
   ```svelte
   <script lang="ts">
     interface Props {
       title: string;
       level: ExamLevel;
       isCompleted?: boolean;
       onSelect: () => void;
     }

     let { title, level, isCompleted = false, onSelect }: Props = $props();
   </script>
   ```
2. **Global State in `.svelte.ts` Modules:**
   Encapsulate reactive state inside a class or factory returning getters/methods so components cannot mutate state arbitrarily.
3. **Pure Services for Data:**
   `curriculum.service.ts` and `board-bank.service.ts` must remain framework-agnostic TypeScript modules (easy to unit test with Vitest without mounting Svelte).
4. **No Barrel File Bloat:**
   Avoid giant `index.ts` re-export barrels inside `src/components` or `src/features` so Vite tree-shaking stays optimal.

---

## 5. Client-Side Routing & Lazy Loading

- Use **hash-based routing** (`#/`, `#/lessons`, `#/lessons/:slug`, `#/board-bank`, `#/bookmarks`) by default so the app works on **any** static host (GitHub Pages subpaths, Cloudflare Pages, Netlify, `vite preview`, or `file://`) without server-side rewrite rules.
- Route components (`TopicsIndexPage`, `LessonDetailPage`, `BoardBankPage`, `BookmarksPage`) must be **dynamically imported** (`() => import(...)`) so the initial bundle only loads the shell and home view.
- JSON data files in `src/data/lessons/*.json` and `src/data/board-questions/**/*.json` must be loaded via **dynamic `import()`** on demand and cached in a `Map<string, T>` inside the service layer.

---

## 6. Path Aliases (`tsconfig.json` & `vite.config.ts`)

Configure clean path aliases consistently in both `tsconfig.json` and `vite.config.ts`:

- `@/*` -> `./src/*`
- `@components/*` -> `./src/components/*`
- `@features/*` -> `./src/features/*`
- `@lib/*` -> `./src/lib/*`
- `@data/*` -> `./src/data/*`
