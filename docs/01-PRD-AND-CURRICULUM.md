# 01 — Product Requirements Document (PRD) & Curriculum Map

## 1. Product Vision

**Master Cottage English Grammar** is a fast, distraction-free, mobile-first web application designed for **Bangladeshi students** studying for **JSC (Class 8)**, **SSC (Class 9–10)**, and **HSC (Class 11–12)** English 2nd Paper exams.

Because most students access study materials on budget Android smartphones over variable mobile data, the app must be:

- **Instant-loading** (static SPA, zero backend round-trips, chunked JSON).
- **Clear & Exam-Focused** (structured around NCTB English 2nd Paper grammar items and real Education Board questions).
- **Self-Contained** (works with zero login, zero paywall, and persists bookmarks/reading progress locally via `localStorage`).

---

## 2. Target Audience & Personas

| Exam Level | Class       | Student Needs                                                                                                                                                                                                                               |
| :--------- | :---------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **JSC**    | Class 8     | Clear foundational rules (Parts of Speech, Articles, Tense, Voice, Narration, Suffix-Prefix, Punctuation) with simple examples.                                                                                                             |
| **SSC**    | Class 9–10  | Exam-oriented practice (Gap filling with/without clues, Substitution table, Right form of verbs, Changing sentences, Tag questions, Connectors, Suffix-Prefix) + past Board Questions.                                                      |
| **HSC**    | Class 11–12 | Advanced grammar mastery (Prepositions, Special uses of words/phrases, Completing sentences, Right form of verbs, Narration, Modifiers, Sentence connectors, Synonym/Antonym, Punctuation) + Board Questions across all 9 Education Boards. |

---

## 3. Core Features (v1 Scope)

### 3.1 Interactive Grammar Lessons

- **Topic Directory:** Organized by Grammar Category (e.g., _Tenses & Verbs_, _Sentence Structure_, _Modifiers & Determiners_, _Speech & Voice_) and tagged with:
  - **Exam Levels:** `jsc`, `ssc`, `hsc`
  - **CEFR Level:** `A2`, `B1`, `B2`, `C1`
- **Lesson Anatomy:**
  1. **Overview & Exam Weightage:** Short summary + which exams test this topic.
  2. **Structured Rules:** Numbered rules with formula boxes (e.g., `Subject + had + V3 + before + Subject + V2`).
  3. **Examples & Contrastive Pairs:** Correct vs. Common Mistake (`✓` vs `✗`) with concise explanations.
  4. **Quick Exam Tips / Exceptions:** Highlighted callout cards for board-exam traps.
  5. **Mini Self-Check:** 3–5 interactive quick-check questions at the end of each lesson with instant reveal & explanation.

### 3.2 Board Questions Bank (JSC / SSC / HSC)

- **Multi-Faceted Filtering:**
  - Exam Level (`All`, `JSC`, `SSC`, `HSC`)
  - Education Board (`Dhaka`, `Rajshahi`, `Chattogram`, `Cumilla`, `Sylhet`, `Barishal`, `Dinajpur`, `Jashore`, `Mymensingh`)
  - Year (e.g., `2024`, `2023`, `2022`, `2019`, ...)
  - Grammar Topic / Question Type (e.g., `Right Form of Verbs`, `Prepositions`, `Modifiers`, `Narration`, `Transformation`, `Connectors`, `Tag Questions`)
  - Full-text search across passage/question text.
- **Interactive Solving Modes:**
  - **Study Mode:** View the passage/question, toggle individual blanks or full answer key, and read the **rule-by-rule explanation** for every answer.
  - **Practice Mode:** Attempt blanks/MCQs or self-grade before revealing the official solution, with instant accuracy summary.
- **Bookmarks:** Save tricky board questions or lessons locally (`localStorage`) for quick revision before exams.

---

## 4. NCTB Grammar Curriculum & Topic Map

Every grammar topic in `src/data/topics.json` maps to one of four top-level categories:

### Category 1: Verbs & Tenses (`verbs-tenses`)

- `tenses` — All 12 Tenses & Sequence of Tenses (`jsc`, `ssc`, `hsc` | `A2–B2`)
- `right-form-of-verbs` — Right Form of Verbs (`jsc`, `ssc`, `hsc` | `B1–B2`)
- `conditionals` — Zero, 1st, 2nd, 3rd Conditionals (`ssc`, `hsc` | `B1–B2`)
- `subject-verb-agreement` — Subject–Verb Agreement (`jsc`, `ssc`, `hsc` | `A2–B2`)

### Category 2: Parts of Speech & Word Formation (`parts-of-speech`)

- `articles` — Articles (`a`, `an`, `the`, zero article) (`jsc`, `ssc`, `hsc` | `A2–B1`)
- `prepositions` — Appropriate Prepositions & Uses (`jsc`, `ssc`, `hsc` | `B1–B2`)
- `suffix-prefix` — Suffixes & Prefixes (Word Formation) (`jsc`, `ssc` | `A2–B1`)
- `special-phrases` — Special Uses of Words & Phrases (`was born`, `had better`, `would rather`, `let alone`, `as soon as`, etc.) (`hsc` | `B2`)
- `pronoun-reference` — Pronoun Referencing (`hsc` | `B2`)

### Category 3: Sentence Structure & Transformation (`sentence-structure`)

- `transformation-of-sentences` — Affirmative/Negative, Assertive/Interrogative/Exclamatory, Simple/Complex/Compound, Degree (`jsc`, `ssc`, `hsc` | `B1–B2`)
- `voice-change` — Active & Passive Voice (`jsc`, `ssc`, `hsc` | `A2–B2`)
- `narration` — Direct & Indirect Speech (`jsc`, `ssc`, `hsc` | `B1–B2`)
- `completing-sentences` — Completing Sentences (Clauses & Idiomatic Structures) (`ssc`, `hsc` | `B1–B2`)
- `tag-questions` — Tag Questions (`ssc` | `A2–B1`)

### Category 4: Cohesion, Modifiers & Mechanics (`cohesion-mechanics`)

- `modifiers` — Pre-modifiers & Post-modifiers (`hsc` | `B2–C1`)
- `sentence-connectors` — Linking Words & Connectors (`ssc`, `hsc` | `B1–B2`)
- `punctuation-capitalization` — Punctuation & Capitalization (`jsc`, `ssc`, `hsc` | `A2–B1`)

---

## 5. Non-Functional Requirements

1. **No Backend / No Auth:** 100% static bundle + local JSON + `localStorage` persistence.
2. **Mobile-First UX:** Designed for `360px`–`430px` viewports first, scaling cleanly to tablet (`768px`) and desktop (`1024px+`).
3. **Performance:** First Contentful Paint < 1.2s on simulated 4G; Lighthouse Performance, Accessibility, Best Practices, and SEO all >= 95.
4. **Accessibility:** WCAG 2.1 AA contrast, full keyboard navigation, semantic HTML5 landmarks, and `prefers-reduced-motion` support.
