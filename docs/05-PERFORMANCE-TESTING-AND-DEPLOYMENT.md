# 05 — Performance Optimization, Testing & Deployment

## 1. Performance Budgets & Vite Optimization

Target **Lighthouse >= 95** across Performance, Accessibility, Best Practices, and SEO on mobile throttling.

### 1.1 Bundle & Asset Strategy

- **Initial JS Payload:** `< 65 KB` gzipped (shell + router + home page only).
- **Route-Level Code Splitting:** Every feature page (`TopicsIndexPage`, `LessonDetailPage`, `BoardBankPage`, `BookmarksPage`) is loaded via dynamic `import()`.
- **Data-Level Code Splitting:**
  - `topics.json` (`~5 KB`) is the only curriculum JSON loaded upfront.
  - Individual lessons (`src/data/lessons/<slug>.json`) and Board Question chunks (`src/data/board-questions/<level>/<file>.json`) are fetched on demand via Vite dynamic `import()` and cached in memory (`Map`).
- **Vite Build Config (`vite.config.ts`):**
  - Enable `build.target = 'es2022'` for smaller modern output.
  - Configure `manualChunks` to separate `svelte` runtime and `lucide-svelte` icons from feature chunks.
  - Keep `public/` assets minimal and compressed (SVG icons, WebP if any illustrations are added).
- **Zero Layout Shift (CLS = 0):**
  - Reserve explicit heights/aspect-ratios in `AppSkeleton.svelte` while dynamic chunks load.
  - Use `font-display: swap` with metric-compatible fallback fonts.

### 1.2 Runtime Performance

- Use Svelte 5 fine-grained `$state` and `$derived` so filtering 200+ board questions only re-renders the visible list.
- Debounce search input (`250ms`) in `BoardFilterBar.svelte`.
- Paginate or window Board Question results (e.g., 15 cards per page with "Load More") to keep DOM node count low on budget Android phones.

---

## 2. Testing Strategy

### 2.1 Static Checks (Fast, Every Save/CI)

```json
{
  "scripts": {
    "dev": "vite",
    "build": "npm run validate:data && npm run check && vite build",
    "preview": "vite preview",
    "check": "svelte-check --tsconfig ./tsconfig.json",
    "lint": "eslint .",
    "format": "prettier --check .",
    "validate:data": "tsx scripts/validate-data.ts",
    "test:unit": "vitest run",
    "test:e2e": "playwright test"
  }
}
```

### 2.2 Unit & Integration Tests (`Vitest`)

1. `tests/unit/board-bank.service.test.ts`:
   - Filter by `examLevel`, `board`, `year`, `topicSlug`, and search query.
   - Verify case-insensitive answer normalization & multiple accepted answers (`answers: ["have", "attain"]`).
2. `tests/unit/storage.test.ts`:
   - Verify `localStorage` fallback when unavailable/corrupted and schema migration safety.
3. `tests/unit/curriculum.service.test.ts`:
   - Verify topic grouping by `GrammarCategory` and `ExamLevel` filtering.

### 2.3 Component & E2E Tests (`Testing Library` + `Playwright`)

- **Mobile Viewport (`390×844`):**
  - Navigate Home -> Lessons -> Open a Lesson -> Complete MiniQuiz -> Bookmark.
  - Navigate to Board Bank -> Filter `SSC` + `Dhaka` -> Switch to Practice Mode -> Submit & verify explanation drawer.
  - Toggle Dark Mode -> Reload page -> Confirm theme & bookmarks persist.
- **Accessibility Audit:** Run `@axe-core/playwright` on main routes to ensure zero WCAG AA violations.

---

## 3. Static Deployment (Zero Backend)

Because the app uses hash routing (`#/`) and static assets:

- **Cloudflare Pages / Vercel / Netlify:**
  - Build command: `npm run build`
  - Output directory: `dist`
- **GitHub Pages (Subpath):**
  - Set `base: './'` (or `/<repo-name>/`) in `vite.config.ts`.
- **Caching Headers (Recommended):**
  - `/assets/*`: `Cache-Control: public, max-age=31536000, immutable` (Vite hashes filenames)
  - `/index.html`: `Cache-Control: no-cache`
