# 03 — Mobile-First UI/UX Design System

## 1. Design Philosophy

Students studying English grammar on phones need **high readability, zero visual clutter, and thumb-friendly controls**.

- **Academic & Approachable Aesthetic:** Clean off-white paper surfaces in light mode, low-glare slate surfaces in dark mode (for late-night exam prep), and an authoritative Indigo/Teal accent pair.
- **Mobile-First Layout:** Designed for `360px` width first. Every interactive target is at least `44×44px` (WCAG / Apple HIG touch target minimum).
- **Content Hierarchy:** Grammar formulas, example pairs (`✓` Correct vs `✗` Common Mistake), and Board Question passages use generous line-height (`1.65`) and clear visual separation.

---

## 2. CSS Design Tokens (`src/app.css`)

Define semantic CSS custom properties under `:root` and `[data-theme='dark']`, and expose them to Tailwind v4 via `@theme`:

```css
:root {
  /* Surfaces */
  --mc-surface-canvas: #f8fafc;
  --mc-surface-card: #ffffff;
  --mc-surface-elevated: #f1f5f9;
  --mc-surface-formula: #eef2ff;

  /* Text */
  --mc-text-primary: #0f172a;
  --mc-text-secondary: #475569;
  --mc-text-muted: #64748b;

  /* Brand & Accents */
  --mc-accent-primary: #4f46e5; /* Indigo 600 */
  --mc-accent-primary-hover: #4338ca;
  --mc-accent-soft: #e0e7ff;
  --mc-accent-secondary: #0d9488; /* Teal 600 */

  /* Semantic Feedback */
  --mc-success-bg: #ecfdf5;
  --mc-success-text: #065f46;
  --mc-error-bg: #fef2f2;
  --mc-error-text: #991b1b;
  --mc-warning-bg: #fffbeb;
  --mc-warning-text: #92400e;

  /* Borders & Radii */
  --mc-border-subtle: #e2e8f0;
  --mc-border-strong: #cbd5e1;
  --mc-radius-md: 0.75rem;
  --mc-radius-lg: 1rem;
  --mc-radius-full: 9999px;

  /* Shadows */
  --mc-shadow-card: 0 1px 3px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.04);
}

[data-theme='dark'] {
  --mc-surface-canvas: #0b1120;
  --mc-surface-card: #111827;
  --mc-surface-elevated: #1e293b;
  --mc-surface-formula: #1e1b4b;

  --mc-text-primary: #f8fafc;
  --mc-text-secondary: #cbd5e1;
  --mc-text-muted: #94a3b8;

  --mc-accent-primary: #818cf8;
  --mc-accent-primary-hover: #6366f1;
  --mc-accent-soft: #312e81;
  --mc-accent-secondary: #2dd4bf;

  --mc-success-bg: #064e3b;
  --mc-success-text: #a7f3d0;
  --mc-error-bg: #7f1d1d;
  --mc-error-text: #fecaca;
  --mc-warning-bg: #78350f;
  --mc-warning-text: #fde68a;

  --mc-border-subtle: #1e293b;
  --mc-border-strong: #334155;
  --mc-shadow-card: 0 1px 3px rgba(0, 0, 0, 0.4);
}
```

---

## 3. Typography & Bilingual Support

- **Primary UI & English Font:** `'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif`
- **Bangla Hint / Explanation Font (Optional Bilingual Notes):** `'Noto Sans Bengali', system-ui, sans-serif`
- **Monospace / Grammar Formula Markers:** `'JetBrains Mono', ui-monospace, monospace`
- **Scale (Mobile-First):**
  - Page Title (`h1`): `1.5rem` (`24px`), `font-weight: 700`, `line-height: 1.25`
  - Section Heading (`h2`): `1.125rem` (`18px`), `font-weight: 600`
  - Body & Passages: `1rem` (`16px`), `line-height: 1.65` (prevents iOS zoom and improves reading speed)
  - Meta / Badges: `0.75rem` (`12px`), `font-weight: 600`, `letter-spacing: 0.02em`
- **Font Loading:** Self-host or use `font-display: swap` with system fallbacks so CLS = 0.

---

## 4. Responsive Navigation Shell

### Mobile (`< 768px`)

- **Top `AppHeader` (`56px` height):** Brand mark + active Exam Level pill (`All | JSC | SSC | HSC`) + Dark/Light toggle.
- **Bottom `MobileBottomNav` (`64px` height + `env(safe-area-inset-bottom)`):**
  1. **Home** (`#/`)
  2. **Lessons** (`#/lessons`)
  3. **Board Bank** (`#/board-bank`)
  4. **Saved** (`#/bookmarks`)
- Main content adds `pb-20` so the bottom nav never overlaps the last card or button.

### Tablet & Desktop (`>= 768px`)

- Bottom nav hides; `DesktopSidebar` (`240px` fixed left rail) appears with the 4 primary routes + quick exam level switcher (`JSC`, `SSC`, `HSC`).
- `PageContainer` caps reading width at `max-w-4xl` (`896px`) for lessons so lines never exceed 75–85 characters.

---

## 5. Key Component Blueprints

### 5.1 `TopicCard.svelte`

- Displays: Category icon, Topic Title (e.g., _Right Form of Verbs_), short 1-line summary, Exam Level badges (`JSC`, `SSC`, `HSC`), CEFR pill (`B1–B2`), and completion checkmark if completed.
- Entire card is a semantic link/button with clear focus ring (`focus-visible:ring-2`).

### 5.2 `RuleBlock.svelte` (Inside `LessonDetailPage`)

- Numbered badge (`Rule 01`) + concise rule title.
- Optional **Formula Box** (`--mc-surface-formula` background, monospace/bold structure tokens like `[Subject] + [had] + [V3]`).
- Optional **Bangla Quick Note** collapsible or subtle muted line for tricky NCTB rules.
- List of `ExampleComparison` rows:
  - Green `✓` Correct sentence with highlighted target grammar phrase.
  - Red `✗` Common student mistake + 1-line "Why" note.

### 5.3 `BoardQuestionCard.svelte` (Inside `BoardBankPage`)

- **Header:** Exam badge (`SSC` / `HSC` / `JSC`), Board + Year (`Dhaka Board 2024`), Topic tag (`Prepositions`), and Bookmark toggle button.
- **Body (`PassageInteractive.svelte`):**
  - Renders passage with numbered blanks `(a) ____`, `(b) ____` or transformation sentences.
  - **Study Mode:** Tapping a blank reveals the answer inline; "Show All Answers" & "Explain Rules" buttons below.
  - **Practice Mode:** Inline `<input>` or tap-to-reveal self-check per blank, plus a "Check Answers" bar that grades accuracy (`8/10`) and opens rule-by-rule explanations.

### 5.4 `BoardFilterBar.svelte`

- Horizontally scrollable filter chips on mobile (`snap-x`) for Exam Level (`All`, `JSC`, `SSC`, `HSC`), compact dropdowns for **Board**, **Year**, and **Topic**, plus a debounced search input (`250ms`) and an active filter count with a one-tap "Reset" button.

---

## 6. States & Accessibility Checklist

- **Loading State:** `AppSkeleton.svelte` matching card/lesson dimensions (zero layout shift).
- **Empty State:** `EmptyState.svelte` when filters match 0 board questions, with a one-tap "Clear Filters" CTA.
- **Reduced Motion:** Wrap transitions in `@media (prefers-reduced-motion: reduce)` or Tailwind `motion-reduce:transition-none`.
- **Keyboard Support:** All filter chips, accordions, drawers, and modals support `Tab`, `Enter`/`Space`, and `Escape`.
